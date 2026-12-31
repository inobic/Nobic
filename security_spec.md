# NoBiC Play — Firestore Security Specification

## 1. Data Invariants

1. **Private User Isolation (`/users/{userId}`)**: A user profile document may only be read, created, or updated by its authenticated owner (`request.auth.uid == userId`), and writes require `email_verified == true`. Listing `/users` is strictly denied.
2. **Immutable Ownership & Timestamps**: `uid`, `createdAt` on `/users/{userId}` and `game`, `rank`, `creatorUid`, `creatorNick`, `maxSize`, `createdAt` on `/lobbies/{lobbyId}` are immutable after creation. All `createdAt`, `updatedAt`, and `sentAt` fields must equal `request.time`.
3. **Bounded Arrays & Strict Schemas**: No shadow fields are permitted (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update). `savedKeys <= 250`, `blockedUids <= 100`, `members <= maxSize (4 or 5)`, `memberIds <= maxSize`, `neededRoles <= 5`.
4. **Action-Based Lobby Transitions (`/lobbies/{lobbyId}`)**:
   - **Create**: Verified user creates a lobby with exactly themselves in `members` and `memberIds`, `status == 'open'`, `maxSize == 5` for `MLBB` or `4` for other games.
   - **Join**: Only on `status == 'open'`, caller must not already be in `existing().memberIds`, must be added to `incoming().memberIds` (`+1`), `members` (`+1`), keeping all prior members, and `status` must transition accurately to `'full'` if `memberIds.size() >= maxSize`.
   - **Leave**: Caller must be in `existing().memberIds`, removed from `incoming().memberIds` (`-1`), `members` (`-1`), leaving at least 1 member, and updating `status` accurately.
   - **Delete**: Only allowed when the caller is the sole remaining member (`memberIds.size() == 1 && request.auth.uid in memberIds`).
5. **Query-Level Enforcement (`allow list` on `/lobbies`)**: No blanket reads. Callers must be signed in, and only documents matching `status == 'open'` or where `request.auth.uid in resource.data.memberIds` may be returned.
6. **Write-Only Verified Reports (`/reports/{reportId}`)**: Only verified signed-in users may create a report with `reporterUid == request.auth.uid`, `reportedUid != request.auth.uid`, and `lobbyId` verified to exist in `/lobbies/{lobbyId}`. Read, list, update, and delete are denied to all clients.
7. **Default Deny & ID Poisoning Guard**: Catch-all denies everything by default. Single-document operations validate document IDs with `^[a-zA-Z0-9_\-]+$` and length `<= 128`.

## 2. The "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)

1. **Cross-user profile read**: User B reads `/users/userA`.
2. **Shadow field on user profile create**: `{ uid: "userA", ..., isAdmin: true }`.
3. **Unverified email write**: Token with `email_verified: false` writes `/users/userA` or `/lobbies/l1`.
4. **Forged `createdAt` timestamp**: Client passes `new Date('2020-01-01')` instead of `serverTimestamp()`.
5. **Oversized document ID (ID poisoning)**: Create `/lobbies/${'a'.repeat(200)}`.
6. **Create lobby spoofing another creator**: `{ creatorUid: "userB", memberIds: ["userA"], ... }`.
7. **Create lobby exceeding game `maxSize`**: `{ game: "BGMI", maxSize: 5, ... }` (BGMI max is 4).
8. **Join a full lobby**: Update `/lobbies/l1` when `existing.status == 'full'`.
9. **Remove another player from lobby**: User B updates `/lobbies/l1` dropping `userA` from `memberIds`.
10. **Mutate immutable lobby fields on join**: Change `game` or `rank` during join update.
11. **Report referencing non-existent lobby**: Create `/reports/r1` with `lobbyId: "does_not_exist"`.
12. **Read or list moderation reports**: Signed-in user calls `getDoc` or `getDocs` on `/reports`.
