import type { Locale } from "./dict";

// ISO alpha-2 common subset for visitor nationalities.
export interface Nationality {
  code: string;
  ko: string;
  en: string;
  "zh-CN": string;
  ja: string;
}

export const NATIONALITIES: Nationality[] = [
  { code: "KR", ko: "대한민국", en: "South Korea", "zh-CN": "韩国", ja: "韓国" },
  { code: "US", ko: "미국", en: "United States", "zh-CN": "美国", ja: "アメリカ" },
  { code: "JP", ko: "일본", en: "Japan", "zh-CN": "日本", ja: "日本" },
  { code: "CN", ko: "중국", en: "China", "zh-CN": "中国", ja: "中国" },
  { code: "TW", ko: "대만", en: "Taiwan", "zh-CN": "中国台湾", ja: "台湾" },
  { code: "HK", ko: "홍콩", en: "Hong Kong", "zh-CN": "中国香港", ja: "香港" },
  { code: "SG", ko: "싱가포르", en: "Singapore", "zh-CN": "新加坡", ja: "シンガポール" },
  { code: "MY", ko: "말레이시아", en: "Malaysia", "zh-CN": "马来西亚", ja: "マレーシア" },
  { code: "TH", ko: "태국", en: "Thailand", "zh-CN": "泰国", ja: "タイ" },
  { code: "VN", ko: "베트남", en: "Vietnam", "zh-CN": "越南", ja: "ベトナム" },
  { code: "PH", ko: "필리핀", en: "Philippines", "zh-CN": "菲律宾", ja: "フィリピン" },
  { code: "ID", ko: "인도네시아", en: "Indonesia", "zh-CN": "印度尼西亚", ja: "インドネシア" },
  { code: "IN", ko: "인도", en: "India", "zh-CN": "印度", ja: "インド" },
  { code: "GB", ko: "영국", en: "United Kingdom", "zh-CN": "英国", ja: "イギリス" },
  { code: "FR", ko: "프랑스", en: "France", "zh-CN": "法国", ja: "フランス" },
  { code: "DE", ko: "독일", en: "Germany", "zh-CN": "德国", ja: "ドイツ" },
  { code: "IT", ko: "이탈리아", en: "Italy", "zh-CN": "意大利", ja: "イタリア" },
  { code: "ES", ko: "스페인", en: "Spain", "zh-CN": "西班牙", ja: "スペイン" },
  { code: "RU", ko: "러시아", en: "Russia", "zh-CN": "俄罗斯", ja: "ロシア" },
  { code: "CA", ko: "캐나다", en: "Canada", "zh-CN": "加拿大", ja: "カナダ" },
  { code: "AU", ko: "호주", en: "Australia", "zh-CN": "澳大利亚", ja: "オーストラリア" },
  { code: "NZ", ko: "뉴질랜드", en: "New Zealand", "zh-CN": "新西兰", ja: "ニュージーランド" },
  { code: "BR", ko: "브라질", en: "Brazil", "zh-CN": "巴西", ja: "ブラジル" },
  { code: "MX", ko: "멕시코", en: "Mexico", "zh-CN": "墨西哥", ja: "メキシコ" },
  { code: "OTHER", ko: "기타", en: "Other", "zh-CN": "其他", ja: "その他" },
];

export const AGE_BANDS = ["under_20", "20s", "30s", "40s", "50s", "60_plus"] as const;
export type AgeBand = (typeof AGE_BANDS)[number];

export const AGE_BAND_LABELS: Record<Locale, Record<AgeBand, string>> = {
  ko: {
    under_20: "20세 미만",
    "20s": "20대",
    "30s": "30대",
    "40s": "40대",
    "50s": "50대",
    "60_plus": "60세 이상",
  },
  en: {
    under_20: "Under 20",
    "20s": "20s",
    "30s": "30s",
    "40s": "40s",
    "50s": "50s",
    "60_plus": "60+",
  },
  "zh-CN": {
    under_20: "20岁以下",
    "20s": "20多岁",
    "30s": "30多岁",
    "40s": "40多岁",
    "50s": "50多岁",
    "60_plus": "60岁以上",
  },
  ja: {
    under_20: "20歳未満",
    "20s": "20代",
    "30s": "30代",
    "40s": "40代",
    "50s": "50代",
    "60_plus": "60歳以上",
  },
};
