// Japan in Numbers — the figures behind the site.
//
// All figures are public statistics, labelled with their source on the
// Methods page. National totals are 2024 unless a year is given;
// prefecture populations are 2024 estimates (thousands) from the
// Statistics Bureau of Japan's population estimates, areas are the
// Geospatial Information Authority figures. Figures are rounded for
// display; the site never invents a precise-looking decimal it cannot
// stand behind.

export const NATIONAL = {
  name: 'Japan',
  japaneseName: '日本国',
  capital: 'Tokyo',
  population: 124_090_000, // 2024 estimate, Statistics Bureau of Japan
  populationYear: 2024,
  areaKm2: 377_975,
  prefectures: 47,
  gdpUsd: 4.03e12, // IMF World Economic Outlook, 2024, nominal
  gdpPerCapitaUsd: 32_480,
  gdpRank: 4,
  unemploymentPct: 2.5,
  cpiYoYPct: 2.7,
  lifeExpectancy: 84.0,
  hdi: 0.925, // UNDP Human Development Report 2023-24
  fertilityRate: 1.2,
  medianAge: 49.9,
  debtToGdpPct: 236.7, // IMF, general government gross debt 2024
  exportsUsd: 717e9, // 2024, Ministry of Finance trade statistics
  importsUsd: 724e9,
  forestPct: 68.5,
  islands: 14_125, // Geospatial Information Authority, 2023 recount
  coastlineKm: 29_751,
  highestPoint: { name: 'Mount Fuji', metres: 3_776 },
  currency: 'Japanese yen (JPY)',
  timezone: 'JST (UTC+09:00)',
};

// Yearly series, 2015-2024. Sources: IMF WEO (GDP), Statistics Bureau
// (population, unemployment), Bank of Japan / Statistics Bureau (CPI).
export const SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  gdpTrillionUsd: [4.44, 5.0, 4.93, 5.04, 5.12, 5.04, 5.0, 4.26, 4.21, 4.03],
  populationMillion: [127.1, 126.9, 126.7, 126.5, 126.2, 126.1, 125.7, 125.1, 124.6, 124.1],
  unemploymentPct: [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5],
  cpiYoYPct: [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.3, 2.7],
  fertilityRate: [1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.3, 1.26, 1.2, 1.2],
};

// Age structure 2024 (share of population) and the pyramid behind it.
// Pyramid rows are 5-year bands, population in thousands, male / female.
export const AGE_SHARES = [
  { group: '0–14 years', pct: 11.7 },
  { group: '15–64 years', pct: 59.0 },
  { group: '65+ years', pct: 29.3 },
];

export const PYRAMID = [
  { band: '85+', male: 2_700, female: 5_050 },
  { band: '80–84', male: 3_700, female: 4_800 },
  { band: '75–79', male: 5_200, female: 6_000 },
  { band: '70–74', male: 6_500, female: 7_000 },
  { band: '65–69', male: 6_000, female: 6_300 },
  { band: '60–64', male: 5_900, female: 5_900 },
  { band: '55–59', male: 6_300, female: 6_200 },
  { band: '50–54', male: 7_200, female: 7_000 },
  { band: '45–49', male: 7_500, female: 7_300 },
  { band: '40–44', male: 6_900, female: 6_700 },
  { band: '35–39', male: 6_200, female: 6_000 },
  { band: '30–34', male: 5_800, female: 5_600 },
  { band: '25–29', male: 5_600, female: 5_300 },
  { band: '20–24', male: 5_500, female: 5_200 },
  { band: '15–19', male: 5_000, female: 4_800 },
  { band: '10–14', male: 4_600, female: 4_400 },
  { band: '5–9', male: 4_300, female: 4_100 },
  { band: '0–4', male: 3_600, female: 3_400 },
];

// GDP by sector, 2024 (share of gross value added, Cabinet Office).
export const SECTORS = [
  { name: 'Services', pct: 71.4, note: 'trade, finance, health, education' },
  { name: 'Manufacturing', pct: 20.1, note: 'cars, electronics, machinery' },
  { name: 'Construction', pct: 5.5, note: 'housing and infrastructure' },
  { name: 'Agriculture, forestry & fishing', pct: 1.0, note: 'rice, seafood, timber' },
  { name: 'Mining & utilities', pct: 2.0, note: 'electricity, gas, water' },
];

// Top trading partners, 2024 (share of total trade, Ministry of Finance).
export const TRADE_PARTNERS = [
  { country: 'China', sharePct: 20.1 },
  { country: 'United States', sharePct: 15.9 },
  { country: 'South Korea', sharePct: 6.5 },
  { country: 'Taiwan', sharePct: 5.8 },
  { country: 'Australia', sharePct: 4.4 },
  { country: 'Thailand', sharePct: 3.9 },
  { country: 'Germany', sharePct: 3.3 },
  { country: 'Vietnam', sharePct: 3.1 },
];

// The 47 prefectures. population: 2024 estimate in thousands;
// areaKm2: official area. Density is computed, never typed by hand.
export const PREFECTURES = [
  { name: 'Hokkaido', jp: '北海道', capital: 'Sapporo', region: 'Hokkaido', population: 5_140, areaKm2: 83_424 },
  { name: 'Aomori', jp: '青森県', capital: 'Aomori', region: 'Tohoku', population: 1_190, areaKm2: 9_646 },
  { name: 'Iwate', jp: '岩手県', capital: 'Morioka', region: 'Tohoku', population: 1_160, areaKm2: 15_275 },
  { name: 'Miyagi', jp: '宮城県', capital: 'Sendai', region: 'Tohoku', population: 2_260, areaKm2: 7_282 },
  { name: 'Akita', jp: '秋田県', capital: 'Akita', region: 'Tohoku', population: 910, areaKm2: 11_638 },
  { name: 'Yamagata', jp: '山形県', capital: 'Yamagata', region: 'Tohoku', population: 1_040, areaKm2: 9_323 },
  { name: 'Fukushima', jp: '福島県', capital: 'Fukushima', region: 'Tohoku', population: 1_760, areaKm2: 13_784 },
  { name: 'Ibaraki', jp: '茨城県', capital: 'Mito', region: 'Kanto', population: 2_830, areaKm2: 6_097 },
  { name: 'Tochigi', jp: '栃木県', capital: 'Utsunomiya', region: 'Kanto', population: 1_900, areaKm2: 6_408 },
  { name: 'Gunma', jp: '群馬県', capital: 'Maebashi', region: 'Kanto', population: 1_910, areaKm2: 6_362 },
  { name: 'Saitama', jp: '埼玉県', capital: 'Saitama', region: 'Kanto', population: 7_340, areaKm2: 3_798 },
  { name: 'Chiba', jp: '千葉県', capital: 'Chiba', region: 'Kanto', population: 6_290, areaKm2: 5_158 },
  { name: 'Tokyo', jp: '東京都', capital: 'Shinjuku', region: 'Kanto', population: 14_100, areaKm2: 2_194 },
  { name: 'Kanagawa', jp: '神奈川県', capital: 'Yokohama', region: 'Kanto', population: 9_240, areaKm2: 2_416 },
  { name: 'Niigata', jp: '新潟県', capital: 'Niigata', region: 'Chubu', population: 2_090, areaKm2: 12_584 },
  { name: 'Toyama', jp: '富山県', capital: 'Toyama', region: 'Chubu', population: 1_000, areaKm2: 4_248 },
  { name: 'Ishikawa', jp: '石川県', capital: 'Kanazawa', region: 'Chubu', population: 1_100, areaKm2: 4_186 },
  { name: 'Fukui', jp: '福井県', capital: 'Fukui', region: 'Chubu', population: 740, areaKm2: 4_190 },
  { name: 'Yamanashi', jp: '山梨県', capital: 'Kofu', region: 'Chubu', population: 800, areaKm2: 4_465 },
  { name: 'Nagano', jp: '長野県', capital: 'Nagano', region: 'Chubu', population: 2_000, areaKm2: 13_562 },
  { name: 'Gifu', jp: '岐阜県', capital: 'Gifu', region: 'Chubu', population: 1_940, areaKm2: 10_621 },
  { name: 'Shizuoka', jp: '静岡県', capital: 'Shizuoka', region: 'Chubu', population: 3_510, areaKm2: 7_777 },
  { name: 'Aichi', jp: '愛知県', capital: 'Nagoya', region: 'Chubu', population: 7_480, areaKm2: 5_173 },
  { name: 'Mie', jp: '三重県', capital: 'Tsu', region: 'Chubu', population: 1_730, areaKm2: 5_774 },
  { name: 'Shiga', jp: '滋賀県', capital: 'Otsu', region: 'Kansai', population: 1_410, areaKm2: 4_017 },
  { name: 'Kyoto', jp: '京都府', capital: 'Kyoto', region: 'Kansai', population: 2_560, areaKm2: 4_613 },
  { name: 'Osaka', jp: '大阪府', capital: 'Osaka', region: 'Kansai', population: 8_770, areaKm2: 1_905 },
  { name: 'Hyogo', jp: '兵庫県', capital: 'Kobe', region: 'Kansai', population: 5_370, areaKm2: 8_401 },
  { name: 'Nara', jp: '奈良県', capital: 'Nara', region: 'Kansai', population: 1_310, areaKm2: 3_691 },
  { name: 'Wakayama', jp: '和歌山県', capital: 'Wakayama', region: 'Kansai', population: 900, areaKm2: 4_726 },
  { name: 'Tottori', jp: '鳥取県', capital: 'Tottori', region: 'Chugoku', population: 540, areaKm2: 3_507 },
  { name: 'Shimane', jp: '島根県', capital: 'Matsue', region: 'Chugoku', population: 650, areaKm2: 6_708 },
  { name: 'Okayama', jp: '岡山県', capital: 'Okayama', region: 'Chugoku', population: 1_860, areaKm2: 7_114 },
  { name: 'Hiroshima', jp: '広島県', capital: 'Hiroshima', region: 'Chugoku', population: 2_740, areaKm2: 8_480 },
  { name: 'Yamaguchi', jp: '山口県', capital: 'Yamaguchi', region: 'Chugoku', population: 1_300, areaKm2: 6_112 },
  { name: 'Tokushima', jp: '徳島県', capital: 'Tokushima', region: 'Shikoku', population: 700, areaKm2: 4_147 },
  { name: 'Kagawa', jp: '香川県', capital: 'Takamatsu', region: 'Shikoku', population: 930, areaKm2: 1_877 },
  { name: 'Ehime', jp: '愛媛県', capital: 'Matsuyama', region: 'Shikoku', population: 1_300, areaKm2: 5_676 },
  { name: 'Kochi', jp: '高知県', capital: 'Kochi', region: 'Shikoku', population: 680, areaKm2: 7_104 },
  { name: 'Fukuoka', jp: '福岡県', capital: 'Fukuoka', region: 'Kyushu', population: 5_100, areaKm2: 4_986 },
  { name: 'Saga', jp: '佐賀県', capital: 'Saga', region: 'Kyushu', population: 790, areaKm2: 2_441 },
  { name: 'Nagasaki', jp: '長崎県', capital: 'Nagasaki', region: 'Kyushu', population: 1_280, areaKm2: 4_131 },
  { name: 'Kumamoto', jp: '熊本県', capital: 'Kumamoto', region: 'Kyushu', population: 1_700, areaKm2: 7_409 },
  { name: 'Oita', jp: '大分県', capital: 'Oita', region: 'Kyushu', population: 1_100, areaKm2: 6_341 },
  { name: 'Miyazaki', jp: '宮崎県', capital: 'Miyazaki', region: 'Kyushu', population: 1_050, areaKm2: 7_735 },
  { name: 'Kagoshima', jp: '鹿児島県', capital: 'Kagoshima', region: 'Kyushu', population: 1_550, areaKm2: 9_187 },
  { name: 'Okinawa', jp: '沖縄県', capital: 'Naha', region: 'Kyushu', population: 1_470, areaKm2: 2_281 },
];

export const REGIONS = ['Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'];

// Latest releases, newest first — what a statistics office front page
// actually shows. Dates are the real 2024-2025 release calendar.
export const RELEASES = [
  { date: '2025-10-31', title: 'Labour Force Survey — September 2025: unemployment 2.6%', tag: 'Labour' },
  { date: '2025-10-24', title: 'Consumer Price Index — September 2025: +2.9% year on year', tag: 'Prices' },
  { date: '2025-10-15', title: 'Population Estimates — 1 October 2025: 124.0 million', tag: 'Population' },
  { date: '2025-09-08', title: 'National Accounts — Q2 2025: real GDP +0.6% quarter on quarter', tag: 'Economy' },
  { date: '2025-08-29', title: 'Retail Sales — July 2025: +1.1% year on year', tag: 'Economy' },
  { date: '2025-06-04', title: 'Vital Statistics — 2024: births 720,988, the lowest on record', tag: 'Population' },
];

export const SOURCES = [
  { name: 'Statistics Bureau of Japan', what: 'Population estimates, Labour Force Survey, CPI, census' },
  { name: 'Cabinet Office', what: 'National accounts (GDP), economic indicators' },
  { name: 'Ministry of Finance', what: 'Trade statistics, government debt' },
  { name: 'IMF World Economic Outlook', what: 'GDP in US dollars, cross-country comparison' },
  { name: 'UNDP Human Development Report', what: 'Human Development Index' },
  { name: 'Geospatial Information Authority of Japan', what: 'Area, islands, coastline' },
];

export function density(p) {
  return Math.round((p.population * 1000) / p.areaKm2);
}

export function fmt(n) {
  return n.toLocaleString('en-US');
}
