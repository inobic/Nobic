export type LangId = 'en' | 'hi' | 'id';

const LANG_KEY = 'nobic_lang';

export const LANGUAGES: { id: LangId; nativeName: string }[] = [
  { id: 'en', nativeName: 'English' },
  { id: 'hi', nativeName: 'हिन्दी' },
  { id: 'id', nativeName: 'Bahasa Indonesia' },
];

export interface Strings {
  navGames: string;
  navSaved: string;
  navSettings: string;
  pickYourGame: string;
  mlbbHeroGuides: (count: number) => string;
  phoneProfilesCount: (count: number) => string;
  resultCount: (count: number) => string;
  setUpMyDevice: string;
  squadFinder: string;
  searchHeroHint: string;
  searchPhoneHint: string;
  nothingMatches: string;
  resetSearchFilter: string;
  back: string;
  save: string;
  saved: string;
  copyAllSettings: string;
  copied: string;
  copiedToClipboard: string;
  controls: string;
  battleSpell: string;
  tip: string;
  suggestedBuild: string;
  buildItem: (index: number) => string;
  sensitivity: string;
  touchTip: string;
  valuesNote: string;
  cameraValuesNote: string;
  tabCamera: string;
  tabAds: string;
  tabGyro: string;
  myDevice: string;
  myDeviceIntro: (gameFull: string) => string;
  phoneBrand: string;
  frameRate: string;
  gyroscope: string;
  gyroUse: string;
  gyroDont: string;
  doThisInGame: string;
  settingOpen: string;
  settingGraphics: string;
  settingFrameRate: string;
  settingPhoneScreen: string;
  settingHzOrHigher: (fps: number) => string;
  settingAlwaysOn: string;
  settingOff: string;
  frameRateMissingNote: (optionName: string) => string;
  showMySensitivity: string;
  pickBrandHint: string;
  pickBrandHintShort: string;
  squadIntro: string;
  gameLabel: string;
  yourRank: string;
  chooseDisplayName: string;
  namePlaceholder: string;
  continueAsPlayer: string;
  nameShownHint: string;
  playingAs: string;
  switchName: string;
  yourRoleStep: string;
  neededRolesStep: string;
  neededRolesHint: string;
  needRolesLabel: string;
  anyRole: string;
  quickJoin: string;
  newLobby: string;
  openLobbies: (rank: string) => string;
  playersPerLobby: (size: number) => string;
  setNamePrompt: (gameLabel: string, rank: string) => string;
  noOpenLobbies: (gameLabel: string, rank: string) => string;
  lobbyBy: (creator: string) => string;
  youTag: string;
  report: string;
  block: string;
  leaveLobby: string;
  joinLobby: string;
  reportTitle: (nick: string) => string;
  cancel: string;
  msgEnterName: string;
  msgAlreadyInLobby: (gameLabel: string) => string;
  msgCreatedLobby: (gameLabel: string, rank: string) => string;
  msgJoinedLobby: string;
  msgLobbyFull: string;
  msgLeftLobby: string;
  msgBlocked: (nick: string) => string;
  msgReportSent: string;
  reportReasons: string[];
  nothingSavedTitle: string;
  nothingSavedHint: string;
  browseGames: string;
  itemCount: (count: number) => string;
  settingsTitle: string;
  themeTitle: string;
  themeDarkGrey: string;
  themeDarkRed: string;
  themeWhite: string;
  languageTitle: string;
  privacyPolicy: string;
  privacyText: string;
  close: string;
  contactTelegram: string;
  resetSavedData: (count: number) => string;
  clearConfirm: string;
  clearAll: string;
  savedDataCleared: string;
  createdBy: string;
  disclaimer: string;
  loadingGuides: string;
  retry: string;
  installApp: string;
  installGuideTitle: string;
  installGuideIOS: string;
  installGuideAndroid: string;
  signInWithGoogle: string;
  signingIn: string;
  signOut: string;
  accountTitle: string;
  signedInAs: (name: string) => string;
  signInHintSquad: string;
  signInHintSettings: string;
  syncedToCloud: string;
  liveLobbiesLoading: string;
  quotaExceededMsg: string;
  patchUpdates: string;
  patchUpdatesIntro: (version: string) => string;
  battlefieldHighlights: string;
  patchAll: string;
  patchBuff: string;
  patchNerf: string;
  patchAdjust: string;
  buildLaneHint: string;
  patchUpdateLabel: string;
  viewHeroBuild: string;
  styleSustain: string;
  styleDamage: string;
  allBrands: string;
  selectModel: string;
  brandCount: (count: number) => string;
  combosTitle: string;
  comboIndex: (index: number) => string;
  checkForUpdate: string;
  checkingUpdate: string;
  appVersionLabel: (version: string) => string;
  upToDateMsg: (version: string) => string;
  updateAvailableTitle: (version: string) => string;
  downloadApkUpdate: string;
  openReleasePage: string;
  webUpdateReady: string;
  reloadToUpdate: string;
  updateCheckFailed: string;
  fingerTab: (count: number) => string;
  copySensitivity: string;
  copyControlHud: string;
  copiedSensitivity: string;
  copiedControlHud: string;
  shareCodesTitle: string;
  sensitivityCodeLabel: string;
  controlCodeLabel: (fingers: number) => string;
  shareCodesNote: string;
  pasteInLabel: string;
  copyShort: string;
  loadMore: string;
  loadingMore: string;
  reportAndBlock: string;
}

const EN: Strings = {
  navGames: 'Games',
  navSaved: 'Saved',
  navSettings: 'Settings',
  pickYourGame: 'Pick your game',
  mlbbHeroGuides: (n) => `${n} hero guides with suggested controls, battle spells, and item builds.`,
  phoneProfilesCount: (n) => `${n} phone sensitivity profiles across all tiers and refresh rates.`,
  resultCount: (n) => `${n} ${n === 1 ? 'result' : 'results'}`,
  setUpMyDevice: 'Set up my device',
  squadFinder: 'Squad finder',
  searchHeroHint: 'Search a hero',
  searchPhoneHint: 'Search your phone',
  nothingMatches: 'Nothing matches. Try a shorter word.',
  resetSearchFilter: 'Reset search and filter',
  back: 'Back',
  save: 'Save',
  saved: 'Saved',
  copyAllSettings: 'Copy all settings',
  copied: 'Copied',
  copiedToClipboard: 'Copied to clipboard',
  controls: 'Controls',
  battleSpell: 'Battle spell',
  tip: 'Tip',
  suggestedBuild: 'Suggested build',
  buildItem: (i) => `Build ${i}`,
  sensitivity: 'Sensitivity',
  touchTip: 'Touch tip',
  valuesNote: 'Suggested starting values, not tested on every phone. Adjust them in the training ground.',
  cameraValuesNote: 'Values are percentages. Suggested starting values, not tested on every phone. Adjust them in the training ground.',
  tabCamera: 'CAMERA',
  tabAds: 'ADS',
  tabGyro: 'GYRO',
  myDevice: 'My device',
  myDeviceIntro: (g) => `For ${g}. Pick your phone brand, target frame rate, and gyroscope preference.`,
  phoneBrand: 'Phone brand',
  frameRate: 'Frame rate',
  gyroscope: 'Gyroscope',
  gyroUse: 'I use it',
  gyroDont: "I don't",
  doThisInGame: 'Do this in the game',
  settingOpen: 'Open',
  settingGraphics: 'Graphics',
  settingFrameRate: 'Frame rate',
  settingPhoneScreen: 'Phone screen setting',
  settingHzOrHigher: (fps) => `${fps} Hz or higher`,
  settingAlwaysOn: 'Always On',
  settingOff: 'Off',
  frameRateMissingNote: (opt) =>
    `If ${opt} is not there, the game does not offer it on your phone. Pick the highest one shown.`,
  showMySensitivity: 'Show my sensitivity',
  pickBrandHint: 'Pick your phone brand to see your sensitivity. If it is not listed, pick the closest one.',
  pickBrandHintShort: 'Pick your phone brand to see your sensitivity.',
  squadIntro:
    'Find teammates live by game and rank. Sign in with Google to create or join online lobbies synced in real time.',
  gameLabel: 'Game',
  yourRank: 'Your rank',
  chooseDisplayName: 'Choose a display name',
  namePlaceholder: 'First name or tag (max 12)',
  continueAsPlayer: 'Continue as player',
  nameShownHint: 'Only this short name is shown to your lobby.',
  playingAs: 'Playing as',
  switchName: 'Switch name',
  yourRoleStep: '1. Choose your role',
  neededRolesStep: '2. Roles needed in your lobby',
  neededRolesHint: 'Pick one or more roles you want teammates to fill.',
  needRolesLabel: 'Need',
  anyRole: 'Any role',
  quickJoin: 'Quick join',
  newLobby: 'New lobby',
  openLobbies: (rank) => `Open lobbies · ${rank}`,
  playersPerLobby: (size) => `${size} players per lobby`,
  setNamePrompt: (game, rank) => `Set a display name to create or join ${game} lobbies at ${rank}.`,
  noOpenLobbies: (game, rank) => `No open ${game} lobbies at ${rank}. Tap Quick join to start one.`,
  lobbyBy: (creator) => `Lobby by ${creator}`,
  youTag: '(you)',
  report: 'Report',
  block: 'Block',
  leaveLobby: 'Leave lobby',
  joinLobby: 'Join lobby',
  reportTitle: (nick) => `Report ${nick}?`,
  cancel: 'Cancel',
  msgEnterName: 'Enter a player name first.',
  msgAlreadyInLobby: (g) => `You are already in a ${g} lobby.`,
  msgCreatedLobby: (g, r) => `Created a ${g} lobby at ${r}.`,
  msgJoinedLobby: 'Joined lobby.',
  msgLobbyFull: 'That lobby just filled up.',
  msgLeftLobby: 'Left lobby.',
  msgBlocked: (nick) => `Blocked ${nick}. You won't see lobbies with them.`,
  msgReportSent: "Thanks. We'll review this report.",
  reportReasons: ['Abusive or rude', 'Cheating or hacking', 'Spam or scam', 'Something else'],
  nothingSavedTitle: 'Nothing saved yet',
  nothingSavedHint: 'Tap Save on a hero or phone sensitivity guide to keep it here for quick access.',
  browseGames: 'Browse games',
  itemCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
  settingsTitle: 'Settings',
  themeTitle: 'Theme',
  themeDarkGrey: 'Dark Grey',
  themeDarkRed: 'Dark Red',
  themeWhite: 'White',
  languageTitle: 'Language',
  privacyPolicy: 'Privacy policy',
  privacyText:
    'Nobic Play keeps your saved list, device setup, and squad preferences on this device in local browser storage. When online squads are connected to Firebase Auth and Firestore, only your chosen display name is shown to teammates in your lobby.',
  close: 'Close',
  contactTelegram: 'Contact on Telegram',
  resetSavedData: (n) => `Reset saved data (${n})`,
  clearConfirm: 'Clear all saved guides, device setup, and local squad lobbies on this device?',
  clearAll: 'Clear all',
  savedDataCleared: 'Saved data cleared.',
  createdBy: 'Created by Chandan Saroj',
  disclaimer:
    'Unofficial fan app. Not affiliated with or endorsed by Moonton, Krafton, Tencent or Garena. Game names belong to their owners.',
  loadingGuides: 'Loading guides…',
  retry: 'Retry',
  installApp: 'Install on phone',
  installGuideTitle: 'Install Nobic Play',
  installGuideIOS:
    '1. Open the published app link in Safari.\n2. Tap the Share button in the toolbar.\n3. Tap Add to Home Screen.',
  installGuideAndroid:
    '1. Open the published app link in Chrome on your phone.\n2. Tap the three-dot menu (⋮) in the top corner.\n3. Tap Install app or Add to Home screen.',
  signInWithGoogle: 'Sign in with Google',
  signingIn: 'Signing in…',
  signOut: 'Sign out',
  accountTitle: 'Account',
  signedInAs: (name) => `Signed in as ${name}`,
  signInHintSquad: 'Sign in with Google to see, create, and join live lobbies for your rank.',
  signInHintSettings: 'Sign in with Google to sync your saved guides, device setup, theme, and language across devices.',
  syncedToCloud: 'Synced to cloud',
  liveLobbiesLoading: 'Loading live lobbies…',
  quotaExceededMsg: 'Daily database limit reached. Please try again tomorrow.',
  patchUpdates: 'Patch updates',
  patchUpdatesIntro: (v) => `Recent hero buffs, nerfs, and adjustments (${v}). Tap any hero to open their build.`,
  battlefieldHighlights: 'Battlefield highlights',
  patchAll: 'All',
  patchBuff: 'Buff',
  patchNerf: 'Nerf',
  patchAdjust: 'Adjust',
  buildLaneHint: 'Choose lane build',
  patchUpdateLabel: 'Latest patch update',
  viewHeroBuild: 'Open build',
  styleSustain: 'Sustain Build',
  styleDamage: 'Damage Build',
  allBrands: 'All brands',
  selectModel: 'Select model',
  brandCount: (n) => `${n} ${n === 1 ? 'brand' : 'brands'}`,
  combosTitle: 'Skill combos',
  comboIndex: (i) => `Combo ${i}`,
  checkForUpdate: 'Check for update',
  checkingUpdate: 'Checking…',
  appVersionLabel: (v) => `Current version v${v}`,
  upToDateMsg: (v) => `You're on the latest version (v${v}).`,
  updateAvailableTitle: (v) => `New update available (${v})`,
  downloadApkUpdate: 'Download APK update',
  openReleasePage: 'View release',
  webUpdateReady: 'A newer version is ready to load.',
  reloadToUpdate: 'Reload to update',
  updateCheckFailed: 'Could not check for updates. Check your connection and try again.',
  fingerTab: (n) => `${n} Fingers`,
  copySensitivity: 'Copy sensitivity code',
  copyControlHud: 'Copy control code',
  copiedSensitivity: 'Sens code copied',
  copiedControlHud: 'Control code copied',
  shareCodesTitle: 'In-game share codes',
  sensitivityCodeLabel: 'Sensitivity code',
  controlCodeLabel: (n) => `${n}-Finger control code`,
  shareCodesNote:
    'Community cloud codes — if a code shows expired or invalid after a patch, try a backup code or enter the slider values above manually.',
  pasteInLabel: 'Paste in',
  copyShort: 'Copy',
  loadMore: 'Load more lobbies',
  loadingMore: 'Loading…',
  reportAndBlock: 'Also block this player',
};

const HI: Strings = {
  navGames: 'गेम्स',
  navSaved: 'सेव किए गए',
  navSettings: 'सेटिंग्स',
  pickYourGame: 'अपना गेम चुनें',
  mlbbHeroGuides: (n) => `${n} हीरो गाइड — कंट्रोल, बैटल स्पेल और आइटम बिल्ड के साथ।`,
  phoneProfilesCount: (n) => `${n} फ़ोन सेंसिटिविटी प्रोफ़ाइल — सभी टियर और रिफ़्रेश रेट के लिए।`,
  resultCount: (n) => `${n} परिणाम`,
  setUpMyDevice: 'मेरा डिवाइस सेट करें',
  squadFinder: 'स्क्वाड फ़ाइंडर',
  searchHeroHint: 'हीरो खोजें',
  searchPhoneHint: 'अपना फ़ोन खोजें',
  nothingMatches: 'कुछ नहीं मिला। छोटा शब्द लिखकर देखें।',
  resetSearchFilter: 'खोज और फ़िल्टर रीसेट करें',
  back: 'वापस',
  save: 'सेव करें',
  saved: 'सेव है',
  copyAllSettings: 'सभी सेटिंग्स कॉपी करें',
  copied: 'कॉपी हो गया',
  copiedToClipboard: 'क्लिपबोर्ड पर कॉपी हो गया',
  controls: 'कंट्रोल',
  battleSpell: 'बैटल स्पेल',
  tip: 'टिप',
  suggestedBuild: 'सुझाया गया बिल्ड',
  buildItem: (i) => `बिल्ड ${i}`,
  sensitivity: 'सेंसिटिविटी',
  touchTip: 'टच टिप',
  valuesNote: 'ये शुरुआती सुझाव हैं, हर फ़ोन पर जाँचे नहीं गए। ट्रेनिंग ग्राउंड में इन्हें एडजस्ट करें।',
  cameraValuesNote:
    'मान प्रतिशत में हैं। ये शुरुआती सुझाव हैं, हर फ़ोन पर जाँचे नहीं गए। ट्रेनिंग ग्राउंड में इन्हें एडजस्ट करें।',
  tabCamera: 'कैमरा',
  tabAds: 'ADS',
  tabGyro: 'जायरो',
  myDevice: 'मेरा डिवाइस',
  myDeviceIntro: (g) => `${g} के लिए। अपना फ़ोन ब्रांड, फ़्रेम रेट और जायरोस्कोप चुनें।`,
  phoneBrand: 'फ़ोन ब्रांड',
  frameRate: 'फ़्रेम रेट',
  gyroscope: 'जायरोस्कोप',
  gyroUse: 'मैं उपयोग करता हूँ',
  gyroDont: 'मैं नहीं करता',
  doThisInGame: 'गेम में यह करें',
  settingOpen: 'खोलें',
  settingGraphics: 'ग्राफ़िक्स',
  settingFrameRate: 'फ़्रेम रेट',
  settingPhoneScreen: 'फ़ोन स्क्रीन सेटिंग',
  settingHzOrHigher: (fps) => `${fps} Hz या उससे ज़्यादा`,
  settingAlwaysOn: 'Always On',
  settingOff: 'बंद',
  frameRateMissingNote: (opt) =>
    `अगर ${opt} नहीं दिखता है, तो गेम आपके फ़ोन पर यह विकल्प नहीं देता। जो सबसे ज़्यादा दिखे उसे चुनें।`,
  showMySensitivity: 'मेरी सेंसिटिविटी दिखाएँ',
  pickBrandHint: 'अपनी सेंसिटिविटी देखने के लिए फ़ोन ब्रांड चुनें। अगर सूची में नहीं है तो सबसे नज़दीकी चुनें।',
  pickBrandHintShort: 'अपनी सेंसिटिविटी देखने के लिए फ़ोन ब्रांड चुनें।',
  squadIntro:
    'गेम और रैंक के हिसाब से लाइव टीममेट खोजें। रीयल-टाइम ऑनलाइन लॉबी बनाने या जुड़ने के लिए Google से साइन इन करें।',
  gameLabel: 'गेम',
  yourRank: 'आपकी रैंक',
  chooseDisplayName: 'अपना नाम चुनें',
  namePlaceholder: 'पहला नाम या टैग (अधिकतम 12)',
  continueAsPlayer: 'प्लेयर के रूप में जारी रखें',
  nameShownHint: 'आपकी लॉबी में सिर्फ़ यही छोटा नाम दिखाई देगा।',
  playingAs: 'खेल रहे हैं',
  switchName: 'नाम बदलें',
  yourRoleStep: '1. अपना रोल चुनें',
  neededRolesStep: '2. लॉबी में कौन से रोल चाहिए',
  neededRolesHint: 'वे रोल चुनें जिनकी आपको टीम में ज़रूरत है।',
  needRolesLabel: 'चाहिए',
  anyRole: 'कोई भी रोल',
  quickJoin: 'क्विक जॉइन',
  newLobby: 'नई लॉबी',
  openLobbies: (rank) => `खुली लॉबी · ${rank}`,
  playersPerLobby: (size) => `प्रति लॉबी ${size} खिलाड़ी`,
  setNamePrompt: (game, rank) => `${rank} में ${game} लॉबी बनाने या जुड़ने के लिए नाम चुनें।`,
  noOpenLobbies: (game, rank) => `${rank} में कोई खुली ${game} लॉबी नहीं है। नई शुरू करने के लिए क्विक जॉइन दबाएँ।`,
  lobbyBy: (creator) => `${creator} की लॉबी`,
  youTag: '(आप)',
  report: 'रिपोर्ट',
  block: 'ब्लॉक',
  leaveLobby: 'लॉबी छोड़ें',
  joinLobby: 'लॉबी जॉइन करें',
  reportTitle: (nick) => `${nick} को रिपोर्ट करें?`,
  cancel: 'रद्द करें',
  msgEnterName: 'पहले अपना नाम लिखें।',
  msgAlreadyInLobby: (g) => `आप पहले से एक ${g} लॉबी में हैं।`,
  msgCreatedLobby: (g, r) => `${r} पर ${g} लॉबी बन गई।`,
  msgJoinedLobby: 'लॉबी में शामिल हो गए।',
  msgLobbyFull: 'यह लॉबी अभी भर गई।',
  msgLeftLobby: 'लॉबी छोड़ दी।',
  msgBlocked: (nick) => `${nick} को ब्लॉक कर दिया। अब उनकी लॉबी नहीं दिखेंगी।`,
  msgReportSent: 'धन्यवाद। हम इस रिपोर्ट की समीक्षा करेंगे।',
  reportReasons: ['गाली या बदतमीज़ी', 'चीटिंग या हैकिंग', 'स्पैम या धोखाधड़ी', 'कुछ और'],
  nothingSavedTitle: 'अभी कुछ सेव नहीं है',
  nothingSavedHint: 'किसी हीरो या फ़ोन सेंसिटिविटी को यहाँ रखने के लिए "सेव करें" पर टैप करें।',
  browseGames: 'गेम्स देखें',
  itemCount: (n) => `${n} आइटम`,
  settingsTitle: 'सेटिंग्स',
  themeTitle: 'थीम',
  themeDarkGrey: 'डार्क ग्रे',
  themeDarkRed: 'डार्क रेड',
  themeWhite: 'सफ़ेद',
  languageTitle: 'भाषा',
  privacyPolicy: 'प्राइवेसी पॉलिसी',
  privacyText:
    'Nobic Play आपकी सेव की गई सूची, डिवाइस सेटअप और स्क्वाड प्राथमिकताएँ इसी डिवाइस के ब्राउज़र स्टोरेज में रखता है। जब ऑनलाइन स्क्वाड Firebase Auth और Firestore से जुड़ते हैं, तब लॉबी में केवल आपका चुना हुआ नाम दिखता है।',
  close: 'बंद करें',
  contactTelegram: 'Telegram पर संपर्क करें',
  resetSavedData: (n) => `सेव डेटा रीसेट करें (${n})`,
  clearConfirm: 'इस डिवाइस पर सेव सभी गाइड, डिवाइस सेटअप और लोकल स्क्वाड लॉबी हटाएँ?',
  clearAll: 'सब हटाएँ',
  savedDataCleared: 'सेव डेटा साफ़ हो गया।',
  createdBy: 'चंदन सरोज द्वारा निर्मित',
  disclaimer:
    'अनौपचारिक फ़ैन ऐप। Moonton, Krafton, Tencent या Garena से संबद्ध या समर्थित नहीं है। गेम के नाम उनके मालिकों के हैं।',
  loadingGuides: 'गाइड लोड हो रही हैं…',
  retry: 'फिर से कोशिश करें',
  installApp: 'फ़ोन में इंस्टॉल करें',
  installGuideTitle: 'Nobic Play इंस्टॉल करें',
  installGuideIOS:
    '1. पब्लिश किया गया ऐप लिंक Safari में खोलें।\n2. टूलबार में Share बटन दबाएँ।\n3. Add to Home Screen चुनें।',
  installGuideAndroid:
    '1. पब्लिश किया गया ऐप लिंक फ़ोन में Chrome पर खोलें।\n2. ऊपर दाएँ कोने में ⋮ मेन्यू दबाएँ।\n3. Install app या Add to Home screen चुनें।',
  signInWithGoogle: 'Google से साइन इन करें',
  signingIn: 'साइन इन हो रहा है…',
  signOut: 'साइन आउट',
  accountTitle: 'अकाउंट',
  signedInAs: (name) => `${name} के रूप में साइन इन`,
  signInHintSquad: 'अपनी रैंक की लाइव लॉबी देखने, बनाने और जुड़ने के लिए Google से साइन इन करें।',
  signInHintSettings: 'अपने सेव किए गए गाइड, डिवाइस सेटअप, थीम और भाषा को दूसरे डिवाइस पर सिंक करने के लिए Google से साइन इन करें।',
  syncedToCloud: 'क्लाउड से सिंक है',
  liveLobbiesLoading: 'लाइव लॉबी लोड हो रही हैं…',
  quotaExceededMsg: 'आज की डेटाबेस सीमा पूरी हो गई है। कृपया कल फिर कोशिश करें।',
  patchUpdates: 'पैच अपडेट्स',
  patchUpdatesIntro: (v) => `हीरो के हालिया बफ़, नर्फ़ और एडजस्टमेंट (${v})। बिल्ड देखने के लिए किसी भी हीरो पर टैप करें।`,
  battlefieldHighlights: 'बैटलफ़ील्ड मुख्य बदलाव',
  patchAll: 'सभी',
  patchBuff: 'Buff',
  patchNerf: 'Nerf',
  patchAdjust: 'Adjust',
  buildLaneHint: 'लेन बिल्ड चुनें',
  patchUpdateLabel: 'नया पैच अपडेट',
  viewHeroBuild: 'बिल्ड खोलें',
  styleSustain: 'सस्टेन बिल्ड',
  styleDamage: 'डैमेज बिल्ड',
  allBrands: 'सभी ब्रांड',
  selectModel: 'मॉडल चुनें',
  brandCount: (n) => `${n} ब्रांड`,
  combosTitle: 'स्किल कॉम्बो',
  comboIndex: (i) => `कॉम्बो ${i}`,
  checkForUpdate: 'अपडेट चेक करें',
  checkingUpdate: 'चेक हो रहा है…',
  appVersionLabel: (v) => `मौजूदा वर्ज़न v${v}`,
  upToDateMsg: (v) => `आपका ऐप लेटेस्ट वर्ज़न (v${v}) पर है।`,
  updateAvailableTitle: (v) => `नया अपडेट उपलब्ध है (${v})`,
  downloadApkUpdate: 'APK अपडेट डाउनलोड करें',
  openReleasePage: 'रिलीज़ देखें',
  webUpdateReady: 'ऐप का नया वर्ज़न तैयार है।',
  reloadToUpdate: 'अपडेट के लिए रीलोड करें',
  updateCheckFailed: 'अपडेट चेक नहीं हो सका। इंटरनेट जांचें और फिर कोशिश करें।',
  fingerTab: (n) => `${n} फ़िंगर`,
  copySensitivity: 'सेंसिटिविटी कोड कॉपी करें',
  copyControlHud: 'कंट्रोल कोड कॉपी करें',
  copiedSensitivity: 'सेंसिटिविटी कोड कॉपी हुआ',
  copiedControlHud: 'कंट्रोल कोड कॉपी हुआ',
  shareCodesTitle: 'इन-गेम शेयर कोड',
  sensitivityCodeLabel: 'सेंसिटिविटी कोड',
  controlCodeLabel: (n) => `${n}-फ़िंगर कंट्रोल कोड`,
  shareCodesNote:
    'ये कम्युनिटी क्लाउड कोड हैं — पैच के बाद अगर कोई कोड एक्सपायर दिखे, तो बैकअप कोड आज़माएँ या ऊपर दिए स्लाइडर मान मैन्युअली डालें।',
  pasteInLabel: 'पेस्ट करें',
  copyShort: 'कॉपी',
  loadMore: 'और लॉबी देखें',
  loadingMore: 'लोड हो रहा है…',
  reportAndBlock: 'इस प्लेयर को ब्लॉक भी करें',
};

const ID: Strings = {
  navGames: 'Game',
  navSaved: 'Tersimpan',
  navSettings: 'Pengaturan',
  pickYourGame: 'Pilih game',
  mlbbHeroGuides: (n) => `${n} panduan hero dengan kontrol, battle spell, dan build item.`,
  phoneProfilesCount: (n) => `${n} profil sensitivitas ponsel untuk semua tier dan refresh rate.`,
  resultCount: (n) => `${n} hasil`,
  setUpMyDevice: 'Atur perangkat saya',
  squadFinder: 'Cari squad',
  searchHeroHint: 'Cari hero',
  searchPhoneHint: 'Cari ponsel kamu',
  nothingMatches: 'Tidak ada yang cocok. Coba kata lebih pendek.',
  resetSearchFilter: 'Reset pencarian dan filter',
  back: 'Kembali',
  save: 'Simpan',
  saved: 'Tersimpan',
  copyAllSettings: 'Salin semua pengaturan',
  copied: 'Tersalin',
  copiedToClipboard: 'Disalin ke clipboard',
  controls: 'Kontrol',
  battleSpell: 'Battle spell',
  tip: 'Tips',
  suggestedBuild: 'Build saran',
  buildItem: (i) => `Build ${i}`,
  sensitivity: 'Sensitivitas',
  touchTip: 'Tips sentuh',
  valuesNote: 'Nilai awal yang disarankan, belum diuji di semua ponsel. Sesuaikan di training ground.',
  cameraValuesNote:
    'Nilai dalam persen. Nilai awal yang disarankan, belum diuji di semua ponsel. Sesuaikan di training ground.',
  tabCamera: 'KAMERA',
  tabAds: 'ADS',
  tabGyro: 'GYRO',
  myDevice: 'Perangkat saya',
  myDeviceIntro: (g) => `Untuk ${g}. Pilih merek ponsel, target frame rate, dan preferensi gyroscope.`,
  phoneBrand: 'Merek ponsel',
  frameRate: 'Frame rate',
  gyroscope: 'Gyroscope',
  gyroUse: 'Saya pakai',
  gyroDont: 'Tidak pakai',
  doThisInGame: 'Lakukan ini di game',
  settingOpen: 'Buka',
  settingGraphics: 'Grafis',
  settingFrameRate: 'Frame rate',
  settingPhoneScreen: 'Pengaturan layar ponsel',
  settingHzOrHigher: (fps) => `${fps} Hz atau lebih`,
  settingAlwaysOn: 'Always On',
  settingOff: 'Mati',
  frameRateMissingNote: (opt) =>
    `Jika ${opt} tidak tersedia, game tidak mendukungnya di ponselmu. Pilih yang tertinggi.`,
  showMySensitivity: 'Tampilkan sensitivitasku',
  pickBrandHint: 'Pilih merek ponsel untuk melihat sensitivitasmu. Jika tidak ada, pilih yang paling dekat.',
  pickBrandHintShort: 'Pilih merek ponsel untuk melihat sensitivitasmu.',
  squadIntro:
    'Cari teman mabar secara langsung berdasarkan game dan rank. Masuk dengan Google untuk membuat atau gabung lobi online.',
  gameLabel: 'Game',
  yourRank: 'Rank kamu',
  chooseDisplayName: 'Pilih nama tampilan',
  namePlaceholder: 'Nama depan atau tag (maks 12)',
  continueAsPlayer: 'Lanjut sebagai pemain',
  nameShownHint: 'Hanya nama pendek ini yang terlihat di lobimu.',
  playingAs: 'Bermain sebagai',
  switchName: 'Ganti nama',
  yourRoleStep: '1. Pilih role kamu',
  neededRolesStep: '2. Role yang dibutuhkan di lobi',
  neededRolesHint: 'Pilih satu atau lebih role yang dicari untuk timmu.',
  needRolesLabel: 'Cari',
  anyRole: 'Role bebas',
  quickJoin: 'Gabung cepat',
  newLobby: 'Lobi baru',
  openLobbies: (rank) => `Lobi terbuka · ${rank}`,
  playersPerLobby: (size) => `${size} pemain per lobi`,
  setNamePrompt: (game, rank) => `Buat nama tampilan untuk membuat atau gabung lobi ${game} di ${rank}.`,
  noOpenLobbies: (game, rank) => `Belum ada lobi ${game} di ${rank}. Ketuk Gabung cepat untuk mulai.`,
  lobbyBy: (creator) => `Lobi dari ${creator}`,
  youTag: '(kamu)',
  report: 'Laporkan',
  block: 'Blokir',
  leaveLobby: 'Keluar lobi',
  joinLobby: 'Gabung lobi',
  reportTitle: (nick) => `Laporkan ${nick}?`,
  cancel: 'Batal',
  msgEnterName: 'Masukkan nama pemain dulu.',
  msgAlreadyInLobby: (g) => `Kamu sudah berada di lobi ${g}.`,
  msgCreatedLobby: (g, r) => `Membuat lobi ${g} di ${r}.`,
  msgJoinedLobby: 'Berhasil masuk lobi.',
  msgLobbyFull: 'Lobi itu baru saja penuh.',
  msgLeftLobby: 'Keluar dari lobi.',
  msgBlocked: (nick) => `${nick} diblokir. Lobi mereka disembunyikan.`,
  msgReportSent: 'Terima kasih. Laporan akan kami tinjau.',
  reportReasons: ['Kasar atau tidak sopan', 'Curang atau cheat', 'Spam atau penipuan', 'Lainnya'],
  nothingSavedTitle: 'Belum ada yang disimpan',
  nothingSavedHint: 'Ketuk Simpan pada hero atau panduan ponsel agar mudah diakses di sini.',
  browseGames: 'Lihat game',
  itemCount: (n) => `${n} item`,
  settingsTitle: 'Pengaturan',
  themeTitle: 'Tema',
  themeDarkGrey: 'Abu Gelap',
  themeDarkRed: 'Merah Gelap',
  themeWhite: 'Putih',
  languageTitle: 'Bahasa',
  privacyPolicy: 'Kebijakan privasi',
  privacyText:
    'Nobic Play menyimpan daftar favorit, pengaturan perangkat, dan preferensi squad secara lokal di penyimpanan browser perangkat ini. Saat squad online terhubung ke Firebase Auth dan Firestore, hanya nama tampilan yang kamu pilih yang terlihat oleh tim.',
  close: 'Tutup',
  contactTelegram: 'Hubungi di Telegram',
  resetSavedData: (n) => `Hapus data tersimpan (${n})`,
  clearConfirm: 'Hapus semua panduan tersimpan, pengaturan perangkat, dan lobi lokal di perangkat ini?',
  clearAll: 'Hapus semua',
  savedDataCleared: 'Data tersimpan dihapus.',
  createdBy: 'Dibuat oleh Chandan Saroj',
  disclaimer:
    'Aplikasi penggemar tidak resmi. Tidak berafiliasi atau didukung oleh Moonton, Krafton, Tencent, atau Garena. Nama game milik masing-masing pemiliknya.',
  loadingGuides: 'Memuat panduan…',
  retry: 'Coba lagi',
  installApp: 'Instal di ponsel',
  installGuideTitle: 'Instal Nobic Play',
  installGuideIOS:
    '1. Buka tautan aplikasi yang dipublikasikan di Safari.\n2. Ketuk tombol Share di toolbar.\n3. Ketuk Add to Home Screen.',
  installGuideAndroid:
    '1. Buka tautan aplikasi yang dipublikasikan di Chrome ponsel.\n2. Ketuk menu titik tiga (⋮) di sudut atas.\n3. Ketuk Instal aplikasi atau Tambahkan ke layar utama.',
  signInWithGoogle: 'Masuk dengan Google',
  signingIn: 'Sedang masuk…',
  signOut: 'Keluar',
  accountTitle: 'Akun',
  signedInAs: (name) => `Masuk sebagai ${name}`,
  signInHintSquad: 'Masuk dengan Google untuk melihat, membuat, dan gabung lobi langsung sesuai rank kamu.',
  signInHintSettings: 'Masuk dengan Google untuk menyinkronkan panduan tersimpan, perangkat, tema, dan bahasa di semua perangkat.',
  syncedToCloud: 'Tersinkron ke cloud',
  liveLobbiesLoading: 'Memuat lobi langsung…',
  quotaExceededMsg: 'Batas harian database tercapai. Silakan coba lagi besok.',
  patchUpdates: 'Update patch',
  patchUpdatesIntro: (v) => `Buff, nerf, dan penyesuaian hero terbaru (${v}). Ketuk hero untuk membuka build.`,
  battlefieldHighlights: 'Sorotan medan tempur',
  patchAll: 'Semua',
  patchBuff: 'Buff',
  patchNerf: 'Nerf',
  patchAdjust: 'Adjust',
  buildLaneHint: 'Pilih build lane',
  patchUpdateLabel: 'Update patch terbaru',
  viewHeroBuild: 'Buka build',
  styleSustain: 'Build sustain',
  styleDamage: 'Build damage',
  allBrands: 'Semua merek',
  selectModel: 'Pilih model',
  brandCount: (n) => `${n} merek`,
  combosTitle: 'Kombo skill',
  comboIndex: (i) => `Kombo ${i}`,
  checkForUpdate: 'Cek pembaruan',
  checkingUpdate: 'Memeriksa…',
  appVersionLabel: (v) => `Versi saat ini v${v}`,
  upToDateMsg: (v) => `Kamu memakai versi terbaru (v${v}).`,
  updateAvailableTitle: (v) => `Pembaruan tersedia (${v})`,
  downloadApkUpdate: 'Unduh APK terbaru',
  openReleasePage: 'Lihat rilis',
  webUpdateReady: 'Versi web terbaru siap dimuat.',
  reloadToUpdate: 'Muat ulang untuk perbarui',
  updateCheckFailed: 'Gagal memeriksa pembaruan. Cek koneksi lalu coba lagi.',
  fingerTab: (n) => `${n} Jari`,
  copySensitivity: 'Salin kode sensitivitas',
  copyControlHud: 'Salin kode kontrol',
  copiedSensitivity: 'Kode sensitivitas disalin',
  copiedControlHud: 'Kode kontrol disalin',
  shareCodesTitle: 'Kode share dalam game',
  sensitivityCodeLabel: 'Kode sensitivitas',
  controlCodeLabel: (n) => `Kode kontrol ${n}-jari`,
  shareCodesNote:
    'Kode cloud komunitas — jika kedaluwarsa atau tidak valid setelah patch, coba kode cadangan atau masukkan nilai slider di atas secara manual.',
  pasteInLabel: 'Tempel di',
  copyShort: 'Salin',
  loadMore: 'Muat lobi lainnya',
  loadingMore: 'Memuat…',
  reportAndBlock: 'Blokir juga pemain ini',
};

export const STRINGS: Record<LangId, Strings> = { en: EN, hi: HI, id: ID };

export function loadLanguage(): LangId {
  try {
    const raw = window.localStorage.getItem(LANG_KEY);
    if (raw === 'en' || raw === 'hi' || raw === 'id') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'en';
}

export function saveLanguage(lang: LangId): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
}
