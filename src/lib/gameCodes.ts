import type { PhoneEntry } from './types';

export type FingerCount = 2 | 3 | 4 | 5;

export interface ShareCodeOption {
  label: string;
  code: string;
}

export interface GameShareCodes {
  sensitivity: ShareCodeOption[];
  controls: Record<FingerCount, ShareCodeOption[]>;
  sensitivityPath: string;
  controlsPath: string;
}

const SHARE_CODES: Record<'BGMI' | 'PUBG', GameShareCodes> = {
  BGMI: {
    sensitivity: [
      { label: 'Balanced Gyro', code: '1-7708-9822-1613-9735-651' },
      { label: 'Close-Range Gyro', code: '1-7709-0139-6936-9825-950' },
      { label: 'Non-Gyro', code: '6983-8762-7023-5848-120' },
    ],
    controls: {
      2: [{ label: '2 Fingers', code: '6937-0903-0518-5811-333' }],
      3: [
        { label: '3 Fingers', code: '7264-8128-5734-8329-788' },
        { label: '3 Fingers Alt', code: '7264-8135-8515-0251-271' },
      ],
      4: [
        { label: '4 Fingers', code: '7275-1794-4178-8556-303' },
        { label: '4 Fingers Pro', code: '1-7662-6253-5434-5873-790' },
      ],
      5: [
        { label: '5 Fingers', code: '1-7641-4584-9358-9816-471' },
        { label: '5 Fingers Alt', code: '7264-7862-4789-5224-325' },
      ],
    },
    sensitivityPath: 'Settings > Sensitivity > Layout Management > Search',
    controlsPath: 'Settings > Controls > Customize > Layout Management > Search',
  },
  PUBG: {
    sensitivity: [
      { label: 'Full Gyro', code: '6982-4142-4901-6952-815' },
      { label: 'No-Recoil Alt', code: '1-7435-8846-3421-0303-0728' },
      { label: '3-Finger Sens', code: '7275-1760-0976-9423-691' },
    ],
    controls: {
      2: [
        { label: '2 Fingers', code: '7007-2506-9547-9375-328' },
        { label: '2 Fingers Alt', code: '6937-0865-1724-6960-408' },
      ],
      3: [
        { label: '3 Fingers', code: '7275-1760-0976-9423-690' },
        { label: '3 Fingers Alt', code: '7275-1790-0751-3989-775' },
      ],
      4: [
        { label: '4 Fingers', code: '6960-5108-1956-6633-068' },
        { label: '4 Fingers Alt', code: '7275-1794-4178-8556-303' },
      ],
      5: [
        { label: '5 Fingers', code: '7275-2058-0453-0602-607' },
        { label: '5 Fingers Alt', code: '1-7641-4584-9358-9816-471' },
      ],
    },
    sensitivityPath: 'Settings > Sensitivity > Layout Management > Search',
    controlsPath: 'Settings > Controls > Customize > Layout Management > Search',
  },
};

export function getShareCodes(game: 'BGMI' | 'PUBG'): GameShareCodes {
  return SHARE_CODES[game];
}

export function getPrimarySensitivityCode(entry: PhoneEntry): ShareCodeOption {
  const list = SHARE_CODES[entry.game].sensitivity;
  if (entry.game === 'BGMI' && entry.gyro.length === 0) {
    return list[2];
  }
  return list[0];
}

export function getPrimaryControlCode(
  game: 'BGMI' | 'PUBG',
  fingers: FingerCount
): ShareCodeOption {
  return SHARE_CODES[game].controls[fingers][0];
}
