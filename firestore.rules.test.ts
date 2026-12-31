import { readFileSync } from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

const PROJECT_ID = 'nobic-39010';

describe('NoBiC Play Firestore Security Rules (Dirty Dozen)', () => {
  let testEnv: RulesTestEnvironment;

  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        rules: readFileSync('firestore.rules', 'utf8'),
      },
    });
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  const authed = (uid: string, emailVerified = true) =>
    testEnv.authenticatedContext(uid, {
      email: `${uid}@example.com`,
      email_verified: emailVerified,
    });

  const baseProfile = (uid: string) => ({
    uid,
    savedKeys: ['mlbb_1'],
    brand: 'poco',
    fps: 90,
    gyro: true,
    blockedUids: [],
    theme: 'dark-grey',
    lang: 'en',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const baseLobby = (creatorUid: string, game = 'MLBB', maxSize = 5) => ({
    game,
    rank: 'Mythic',
    status: 'open',
    creatorUid,
    creatorNick: 'Alpha',
    members: [{ uid: creatorUid, nick: 'Alpha', role: 'EXP' }],
    memberIds: [creatorUid],
    neededRoles: ['Jungle', 'Mid'],
    maxSize,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  it('allows owner to create and read own profile, denies cross-user read (#1)', async () => {
    const dbA = authed('userA').firestore();
    const dbB = authed('userB').firestore();
    await assertSucceeds(setDoc(doc(dbA, 'users', 'userA'), baseProfile('userA')));
    await assertSucceeds(getDoc(doc(dbA, 'users', 'userA')));
    await assertFails(getDoc(doc(dbB, 'users', 'userA')));
  });

  it('denies shadow field on profile create (#2)', async () => {
    const dbA = authed('userA').firestore();
    await assertFails(
      setDoc(doc(dbA, 'users', 'userA'), { ...baseProfile('userA'), isAdmin: true })
    );
  });

  it('denies writes when email_verified is false (#3)', async () => {
    const dbUnverified = authed('userA', false).firestore();
    await assertFails(setDoc(doc(dbUnverified, 'users', 'userA'), baseProfile('userA')));
    await assertFails(setDoc(doc(dbUnverified, 'lobbies', 'l1'), baseLobby('userA')));
  });

  it('denies forged createdAt timestamp (#4)', async () => {
    const dbA = authed('userA').firestore();
    await assertFails(
      setDoc(doc(dbA, 'users', 'userA'), {
        ...baseProfile('userA'),
        createdAt: new Date('2020-01-01'),
      })
    );
  });

  it('denies oversized document ID (#5)', async () => {
    const dbA = authed('userA').firestore();
    await assertFails(setDoc(doc(dbA, 'lobbies', 'a'.repeat(160)), baseLobby('userA')));
  });

  it('denies spoofing creatorUid on lobby create (#6)', async () => {
    const dbA = authed('userA').firestore();
    await assertFails(setDoc(doc(dbA, 'lobbies', 'l1'), baseLobby('userB')));
  });

  it('denies invalid maxSize for BGMI (#7)', async () => {
    const dbA = authed('userA').firestore();
    await assertFails(setDoc(doc(dbA, 'lobbies', 'l1'), baseLobby('userA', 'BGMI', 5)));
  });

  it('denies joining a full lobby (#8)', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), 'lobbies', 'full1'), {
        game: 'BGMI',
        rank: 'Ace',
        status: 'full',
        creatorUid: 'u1',
        creatorNick: 'P1',
        members: [
          { uid: 'u1', nick: 'P1', role: 'IGL' },
          { uid: 'u2', nick: 'P2', role: 'Assaulter' },
          { uid: 'u3', nick: 'P3', role: 'Sniper' },
          { uid: 'u4', nick: 'P4', role: 'Support' },
        ],
        memberIds: ['u1', 'u2', 'u3', 'u4'],
        neededRoles: [],
        maxSize: 4,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    const dbU5 = authed('u5').firestore();
    await assertFails(
      updateDoc(doc(dbU5, 'lobbies', 'full1'), {
        members: [
          { uid: 'u1', nick: 'P1', role: 'IGL' },
          { uid: 'u2', nick: 'P2', role: 'Assaulter' },
          { uid: 'u3', nick: 'P3', role: 'Sniper' },
          { uid: 'u4', nick: 'P4', role: 'Support' },
          { uid: 'u5', nick: 'P5', role: 'Support' },
        ],
        memberIds: ['u1', 'u2', 'u3', 'u4', 'u5'],
        status: 'full',
        updatedAt: serverTimestamp(),
      })
    );
  });

  it('denies kicking another member (#9) and mutating immutable game (#10)', async () => {
    const dbA = authed('userA').firestore();
    const dbB = authed('userB').firestore();
    await assertSucceeds(setDoc(doc(dbA, 'lobbies', 'l1'), baseLobby('userA')));
    await assertSucceeds(
      updateDoc(doc(dbB, 'lobbies', 'l1'), {
        members: [
          { uid: 'userA', nick: 'Alpha', role: 'EXP' },
          { uid: 'userB', nick: 'Bravo', role: 'Jungle' },
        ],
        memberIds: ['userA', 'userB'],
        neededRoles: ['Mid'],
        status: 'open',
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(dbB, 'lobbies', 'l1'), {
        members: [{ uid: 'userB', nick: 'Bravo', role: 'Jungle' }],
        memberIds: ['userB'],
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(dbB, 'lobbies', 'l1'), {
        game: 'BGMI',
        updatedAt: serverTimestamp(),
      })
    );
  });

  it('denies report referencing missing lobby (#11) and denies reading reports (#12)', async () => {
    const dbA = authed('userA').firestore();
    await assertFails(
      setDoc(doc(dbA, 'reports', 'r1'), {
        reporterUid: 'userA',
        reportedUid: 'userB',
        reportedNick: 'Bravo',
        lobbyId: 'missing_lobby',
        reason: 'Spam or scam',
        sentAt: serverTimestamp(),
      })
    );
    await assertSucceeds(setDoc(doc(dbA, 'lobbies', 'l1'), baseLobby('userA')));
    await assertSucceeds(
      setDoc(doc(dbA, 'reports', 'r2'), {
        reporterUid: 'userA',
        reportedUid: 'userB',
        reportedNick: 'Bravo',
        lobbyId: 'l1',
        reason: 'Spam or scam',
        sentAt: serverTimestamp(),
      })
    );
    await assertFails(getDoc(doc(dbA, 'reports', 'r2')));
    await assertFails(getDocs(collection(dbA, 'reports')));
  });

  it('denies non-member reading full lobby (#13) and duplicate UIDs (#14)', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), 'lobbies', 'full_priv'), {
        game: 'BGMI',
        rank: 'Ace',
        status: 'full',
        creatorUid: 'u1',
        creatorNick: 'P1',
        members: [
          { uid: 'u1', nick: 'P1', role: 'IGL' },
          { uid: 'u2', nick: 'P2', role: 'Assaulter' },
          { uid: 'u3', nick: 'P3', role: 'Sniper' },
          { uid: 'u4', nick: 'P4', role: 'Support' },
        ],
        memberIds: ['u1', 'u2', 'u3', 'u4'],
        neededRoles: [],
        maxSize: 4,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    const dbOutsider = authed('outsider').firestore();
    const dbMember = authed('u1').firestore();
    await assertFails(getDoc(doc(dbOutsider, 'lobbies', 'full_priv')));
    await assertSucceeds(getDoc(doc(dbMember, 'lobbies', 'full_priv')));
    await assertFails(
      setDoc(doc(dbOutsider, 'users', 'outsider'), {
        ...baseProfile('outsider'),
        blockedUids: ['u1', 'u1'],
      })
    );
  });

  it('denies report when caller is not a member of the lobby (#11b)', async () => {
    const dbA = authed('userA').firestore();
    const dbC = authed('userC').firestore();
    await assertSucceeds(setDoc(doc(dbA, 'lobbies', 'l_mem'), baseLobby('userA')));
    await assertFails(
      setDoc(doc(dbC, 'reports', 'r_bad'), {
        reporterUid: 'userC',
        reportedUid: 'userA',
        reportedNick: 'Alpha',
        lobbyId: 'l_mem',
        reason: 'Spam or scam',
        sentAt: serverTimestamp(),
      })
    );
  });

  it('allows scoped open lobby list and sole-member delete', async () => {
    const dbA = authed('userA').firestore();
    await assertSucceeds(setDoc(doc(dbA, 'lobbies', 'l1'), baseLobby('userA')));
    await assertSucceeds(
      getDocs(
        query(
          collection(dbA, 'lobbies'),
          where('game', '==', 'MLBB'),
          where('rank', '==', 'Mythic'),
          where('status', '==', 'open')
        )
      )
    );
    await assertSucceeds(deleteDoc(doc(dbA, 'lobbies', 'l1')));
  });
});
