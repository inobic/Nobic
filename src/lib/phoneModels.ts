const RANGE_EXPANSIONS: Record<string, string[]> = {
  'Y11–Y95': [
    'Vivo Y11', 'Vivo Y12', 'Vivo Y15', 'Vivo Y17', 'Vivo Y20', 'Vivo Y21',
    'Vivo Y22', 'Vivo Y27', 'Vivo Y28', 'Vivo Y30', 'Vivo Y35', 'Vivo Y36',
    'Vivo Y50', 'Vivo Y56', 'Vivo Y75', 'Vivo Y81', 'Vivo Y91', 'Vivo Y95',
  ],
  'C1–C35': [
    'Realme C1', 'Realme C2', 'Realme C3', 'Realme C11', 'Realme C12', 'Realme C15',
    'Realme C20', 'Realme C21', 'Realme C25', 'Realme C30', 'Realme C31', 'Realme C33',
    'Realme C35',
  ],
  'A3–A9 (2015–2018)': [
    'Galaxy A3', 'Galaxy A5', 'Galaxy A6', 'Galaxy A7', 'Galaxy A8', 'Galaxy A9',
  ],
  'A10–A16 5G': [
    'Galaxy A10', 'Galaxy A11', 'Galaxy A12', 'Galaxy A13', 'Galaxy A14',
    'Galaxy A15', 'Galaxy A16 5G',
  ],
  'A20–A26': [
    'Galaxy A20', 'Galaxy A21', 'Galaxy A22', 'Galaxy A23', 'Galaxy A24',
    'Galaxy A25', 'Galaxy A26',
  ],
  'A30–A35': [
    'Galaxy A30', 'Galaxy A31', 'Galaxy A32', 'Galaxy A33', 'Galaxy A34', 'Galaxy A35',
  ],
  'M10–M35': [
    'Galaxy M10', 'Galaxy M11', 'Galaxy M12', 'Galaxy M14', 'Galaxy M20',
    'Galaxy M21', 'Galaxy M30', 'Galaxy M31', 'Galaxy M32', 'Galaxy M33',
    'Galaxy M34', 'Galaxy M35',
  ],
  'F14–F55': [
    'Galaxy F14', 'Galaxy F15', 'Galaxy F22', 'Galaxy F23', 'Galaxy F34',
    'Galaxy F41', 'Galaxy F42', 'Galaxy F54', 'Galaxy F55',
  ],
  'Z Fold 2–7': [
    'Galaxy Z Fold 2', 'Galaxy Z Fold 3', 'Galaxy Z Fold 4',
    'Galaxy Z Fold 5', 'Galaxy Z Fold 6', 'Galaxy Z Fold 7',
  ],
  'Z Flip 5–7': [
    'Galaxy Z Flip 5', 'Galaxy Z Flip 6', 'Galaxy Z Flip 7',
  ],
  'Infinix Hot 1–Hot 10': [
    'Infinix Hot 1', 'Infinix Hot 2', 'Infinix Hot 3', 'Infinix Hot 4',
    'Infinix Hot 5', 'Infinix Hot 6', 'Infinix Hot 7', 'Infinix Hot 8',
    'Infinix Hot 9', 'Infinix Hot 10',
  ],
  'Smart 4–9': [
    'Infinix Smart 4', 'Infinix Smart 5', 'Infinix Smart 6',
    'Infinix Smart 7', 'Infinix Smart 8', 'Infinix Smart 9',
  ],
  'Note 4–Note 12': [
    'Infinix Note 4', 'Infinix Note 5', 'Infinix Note 6', 'Infinix Note 7',
    'Infinix Note 8', 'Infinix Note 10', 'Infinix Note 11', 'Infinix Note 12',
  ],
  'Zero 3–Zero 8': [
    'Infinix Zero 3', 'Infinix Zero 4', 'Infinix Zero 5',
    'Infinix Zero 6', 'Infinix Zero 8',
  ],
  'Tecno Spark 4–20': [
    'Tecno Spark 4', 'Tecno Spark 5', 'Tecno Spark 6', 'Tecno Spark 7',
    'Tecno Spark 8', 'Tecno Spark 9', 'Tecno Spark 10', 'Tecno Spark 20',
  ],
  'Camon 12–20': [
    'Tecno Camon 12', 'Tecno Camon 15', 'Tecno Camon 16', 'Tecno Camon 17',
    'Tecno Camon 18', 'Tecno Camon 19', 'Tecno Camon 20',
  ],
  'Lava Z1–Z6': [
    'Lava Z1', 'Lava Z2', 'Lava Z3', 'Lava Z4', 'Lava Z5', 'Lava Z6',
  ],
  'Blaze 1–Blaze 5G': [
    'Lava Blaze 1', 'Lava Blaze 2', 'Lava Blaze 3', 'Lava Blaze 5G',
  ],
  'Yuva 2–4': ['Lava Yuva 2', 'Lava Yuva 3', 'Lava Yuva 4'],
  'A1–A9': ['OPPO A1', 'OPPO A3', 'OPPO A5', 'OPPO A7', 'OPPO A9'],
  'A15–A18': ['OPPO A15', 'OPPO A16', 'OPPO A17', 'OPPO A18'],
  'A31–A38': ['OPPO A31', 'OPPO A32', 'OPPO A33', 'OPPO A35', 'OPPO A36', 'OPPO A37', 'OPPO A38'],
  'A52–A59': [
    'OPPO A52', 'OPPO A53', 'OPPO A54', 'OPPO A55', 'OPPO A57', 'OPPO A58', 'OPPO A59',
  ],
  'A74–A79': ['OPPO A74', 'OPPO A76', 'OPPO A77', 'OPPO A78', 'OPPO A79'],
  'Y5–Y9': ['Huawei Y5', 'Huawei Y6', 'Huawei Y7', 'Huawei Y8', 'Huawei Y9'],
  'C1–C32': [
    'Nokia C1', 'Nokia C2', 'Nokia C3', 'Nokia C10', 'Nokia C20',
    'Nokia C21', 'Nokia C22', 'Nokia C30', 'Nokia C31', 'Nokia C32',
  ],
  'G10–G42': ['Nokia G10', 'Nokia G11', 'Nokia G20', 'Nokia G21', 'Nokia G22', 'Nokia G42'],
  'K10–K61': [
    'LG K10', 'LG K20', 'LG K30', 'LG K40', 'LG K41S',
    'LG K42', 'LG K50', 'LG K51S', 'LG K52', 'LG K61',
  ],
  'Stylo 4–6': ['LG Stylo 4', 'LG Stylo 5', 'LG Stylo 6'],
  'ZTE Blade A/V series': ['ZTE Blade A', 'ZTE Blade V'],
  'Skyline (HMD Skyline)': ['HMD Skyline'],
  'Zenfone 10 (60 Cap)': ['Zenfone 10'],
  'HTC U24 Pro (120Hz)': ['HTC U24 Pro'],
  'LG Velvet 5G (SD 765G)': ['LG Velvet 5G'],
  'LG Wing (Custom)': ['LG Wing'],
  '16 Plus (Custom 90)': ['iPhone 16 Plus'],
};

const KNOWN_PREFIXES: string[] = [
  'Zenfone Max Pro',
  'Black Shark',
  'ROG Phone',
  'Nothing Phone',
  'CMF Phone',
  'Nokia Lumia',
  'HTC Desire',
  'HTC One',
  'Redmi Note',
  'ZTE Axon',
  'ZTE Blade',
  'Lenovo Legion',
  'Legion',
  'RedMagic',
  'Nubia',
  'Motorola',
  'Moto',
  'Galaxy',
  'iPhone',
  'iQOO',
  'OnePlus',
  'POCO',
  'Xiaomi',
  'Redmi',
  'Mi',
  'Realme',
  'Vivo',
  'OPPO',
  'Honor',
  'Huawei',
  'Ascend',
  'Nokia',
  'HMD',
  'Xperia',
  'Nexus',
  'Pixel',
  'Infinix',
  'Tecno',
  'Lava',
  'Zenfone',
  'LG',
  'HTC',
  'Lenovo',
  'ZUK',
  'Vibe',
  'ZTE',
];

const TOKEN_PREFIX_OVERRIDES: Record<string, [RegExp, string]> = {
  xiaomi: [/^Note\b/i, 'Redmi '],
  moto: [/^(Razr|One Vision|One Fusion|Edge)\b/i, 'Motorola '],
  tecnolava: [/^(Spark|Camon|Pova|Phantom)\b/i, 'Tecno '],
  redmagic: [/^(Neo\b|Z\d|M\d)/i, 'Nubia '],
  lenovo: [/^(Axon|Blade)\b/i, 'ZTE '],
  rog: [/^M\d$/i, 'Zenfone Max Pro '],
};

const SECONDARY_OVERRIDES: Record<string, [RegExp, string]> = {
  xiaomi: [/^(K\d|Turbo\b)/i, 'Redmi '],
  tecnolava: [/^(Blaze|Storm|Yuva|Agni|Z\d)/i, 'Lava '],
  nokia: [/^XR?\d|^G\d|^\d{1,2}(\.\d)?$/i, 'Nokia '],
  htc: [/^U\d|^U Ultra|^One\b/i, 'HTC '],
  lenovo: [/^Legion\b/i, 'Lenovo '],
};

const BRAND_DEFAULT_PREFIX: Record<string, string> = {
  apple: 'iPhone',
  iqoo: 'iQOO',
  vivo: 'Vivo',
  oneplus: 'OnePlus',
  poco: 'POCO',
  xiaomi: 'Xiaomi',
  realme: 'Realme',
  samsung: 'Galaxy',
  moto: 'Moto',
  nothing: 'Nothing Phone',
  infinix: 'Infinix',
  rog: 'ROG Phone',
  pixel: 'Pixel',
  tecnolava: 'Tecno',
  oppo: 'OPPO',
  honor: 'Honor',
  huawei: 'Huawei',
  nokia: 'Nokia',
  sony: 'Xperia',
  lg: 'LG',
  htc: 'HTC',
  redmagic: 'RedMagic',
  blackshark: 'Black Shark',
  lenovo: 'Lenovo',
};

function detectPrefix(token: string): string | null {
  for (const p of KNOWN_PREFIXES) {
    if (token === p || token.startsWith(`${p} `)) {
      if (p === 'Ascend') return 'Huawei Ascend';
      if (p === 'Legion') return 'Lenovo Legion';
      if (p === 'Vibe') return 'Lenovo Vibe';
      if (p === 'ZUK') return 'Lenovo ZUK';
      return p;
    }
  }
  return null;
}

export function brandSlugFromId(rowId: string): string {
  const withoutFf = rowId.startsWith('ff_') ? rowId.slice(3) : rowId;
  const idx = withoutFf.lastIndexOf('_');
  return idx >= 0 ? withoutFf.slice(0, idx) : withoutFf;
}

export function modelSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/\+/g, '-plus')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function expandPhoneModels(rowId: string, rawModels: string): string[] {
  const bKey = brandSlugFromId(rowId);
  const tokens = rawModels
    .split(' / ')
    .map((t) => t.trim())
    .filter(Boolean);

  let currentPrefix = BRAND_DEFAULT_PREFIX[bKey] ?? '';
  const out: string[] = [];
  const seen = new Set<string>();

  const pushUnique = (model: string) => {
    const clean = model.replace(/\s+/g, ' ').trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(clean);
  };

  for (const tok of tokens) {
    const expanded = RANGE_EXPANSIONS[tok];
    if (expanded) {
      for (const item of expanded) {
        const dp = detectPrefix(item);
        if (dp) currentPrefix = dp;
        pushUnique(item);
      }
      continue;
    }

    const explicitPrefix = detectPrefix(tok);
    if (explicitPrefix) {
      if (tok.startsWith('Ascend ')) {
        currentPrefix = 'Huawei Ascend';
        pushUnique(`Huawei ${tok}`);
      } else if (tok.startsWith('Legion ')) {
        currentPrefix = 'Lenovo Legion';
        pushUnique(`Lenovo ${tok}`);
      } else if (tok.startsWith('Vibe ')) {
        currentPrefix = 'Lenovo Vibe';
        pushUnique(`Lenovo ${tok}`);
      } else if (tok.startsWith('ZUK ')) {
        currentPrefix = 'Lenovo ZUK';
        pushUnique(`Lenovo ${tok}`);
      } else if (tok.startsWith('HTC One ')) {
        currentPrefix = 'HTC';
        pushUnique(tok);
      } else {
        currentPrefix = explicitPrefix;
        pushUnique(tok);
      }
      continue;
    }

    const primaryRule = TOKEN_PREFIX_OVERRIDES[bKey];
    const secondaryRule = SECONDARY_OVERRIDES[bKey];
    if (primaryRule && primaryRule[0].test(tok)) {
      const full = `${primaryRule[1]}${tok}`;
      const dp = detectPrefix(full);
      if (dp) currentPrefix = dp;
      pushUnique(full);
      continue;
    }
    if (secondaryRule && secondaryRule[0].test(tok)) {
      const full = `${secondaryRule[1]}${tok}`;
      const dp = detectPrefix(full);
      if (dp) currentPrefix = dp;
      pushUnique(full);
      continue;
    }

    if (currentPrefix) {
      pushUnique(`${currentPrefix} ${tok}`);
    } else {
      pushUnique(tok);
    }
  }

  return out;
}

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function modelTraitOffset(model: string): { cam: number; ads: number; gyro: number; ff: number; fireBtn: number } {
  const m = model.toLowerCase();
  let cam = 0;
  let ads = 0;
  let gyro = 0;
  let ff = 0;
  let fireBtn = 0;

  if (/\b(pro max|ultra|fold|plus|\+)\b/.test(m)) {
    cam -= 3;
    ads -= 2;
    gyro -= 5;
    ff -= 3;
    fireBtn += 3;
  } else if (/\b(mini|se|compact|flip)\b/.test(m)) {
    cam += 4;
    ads += 3;
    gyro += 6;
    ff += 4;
    fireBtn -= 3;
  } else if (/\b(pro|gt|gaming|rog|redmagic|black shark|legion|turbo)\b/.test(m)) {
    cam += 2;
    ads += 2;
    gyro += 5;
    ff += 3;
    fireBtn -= 1;
  } else if (/\b(lite|neo|fe|a\d|c\d|e\d|play|youth)\b/.test(m)) {
    cam += 1;
    ads += 1;
    gyro -= 2;
    ff += 2;
    fireBtn += 1;
  }

  const h = stableHash(model);
  const jitter = (shift: number, span: number) => ((h >> shift) % (span * 2 + 1)) - span;

  return {
    cam: cam + jitter(0, 3),
    ads: ads + jitter(3, 3),
    gyro: gyro + jitter(6, 6),
    ff: ff + jitter(9, 4),
    fireBtn: fireBtn + jitter(12, 2),
  };
}

export function tunePhoneSensitivity(
  baseCamera: number[],
  baseAds: number[],
  baseGyro: number[],
  model: string,
  game: 'BGMI' | 'PUBG'
): { camera: number[]; ads: number[]; gyro: number[] } {
  const offset = modelTraitOffset(model);
  const gameNudge = game === 'PUBG' ? 2 : 0;
  const h = stableHash(`${game}:${model}`);

  const scaleAt = (base: number, idx: number, delta: number, max: number) => {
    // Larger adjustments on close-range scopes, subtle on 6x/8x sniper scopes
    const weight = idx <= 1 ? 1 : idx <= 3 ? 0.7 : 0.35;
    const micro = (((h >> (idx * 2)) % 3) - 1) * (idx <= 2 ? 1 : 0);
    return clamp(base + (delta + gameNudge) * weight + micro, 1, max);
  };

  return {
    camera: baseCamera.map((v, i) => scaleAt(v, i, offset.cam, 300)),
    ads: baseAds.map((v, i) => scaleAt(v, i, offset.ads, 300)),
    gyro: baseGyro.map((v, i) => scaleAt(v, i, offset.gyro, 400)),
  };
}

export function tuneFreeFireSensitivity(
  baseSens: number[],
  baseControls: [string, string][],
  model: string
): { sens: number[]; controls: [string, string][] } {
  const offset = modelTraitOffset(model);
  const h = stableHash(`FF:${model}`);

  const sens = baseSens.map((v, i) => {
    const weight = i === 0 ? 1 : i === 1 ? 0.9 : i <= 3 ? 0.7 : 0.55;
    const micro = ((h >> (i * 2)) % 5) - 2;
    return clamp(v + offset.ff * weight + micro, 20, 200);
  });

  const controls: [string, string][] = baseControls.map(([k, v]) => {
    if (k.toLowerCase().includes('fire button size')) {
      const m = v.match(/(\d+)/);
      if (m) {
        const size = clamp(Number(m[1]) + offset.fireBtn, 38, 62);
        return [k, `${size}%`];
      }
    }
    return [k, v];
  });

  return { sens, controls };
}
