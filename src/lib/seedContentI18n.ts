import type { Locale } from "@/i18n/dict";

const SEEDED_QUESTION_ID = "4b2e7a9c-7f65-4e02-9d5d-746609e4f421";

type QuestionCopy = {
  hall_name: string;
  hall_description: string;
  hall_image_alt: string;
  question_text: string;
  cta_text: string;
};

const SEEDED_QUESTION_COPY: Record<Locale, QuestionCopy> = {
  ko: {
    hall_name: "봉은사 경내",
    hall_description: "오늘 여정을 시작하기 좋은 고요한 공간입니다.",
    hall_image_alt: "봉은사 경내 전경",
    question_text: "오늘 봉은사에서 무엇부터 시작하고 싶나요?",
    cta_text: "질문으로 이동",
  },
  en: {
    hall_name: "Bongeunsa Grounds",
    hall_description: "A calm place to begin your route.",
    hall_image_alt: "Temple courtyard view",
    question_text: "What do you want to start with at Bongeunsa today?",
    cta_text: "Go to question",
  },
  "zh-CN": {
    hall_name: "奉恩寺院内",
    hall_description: "适合开始今日行程的宁静空间。",
    hall_image_alt: "奉恩寺庭院景观",
    question_text: "今天在奉恩寺，你想先从什么开始？",
    cta_text: "前往问题",
  },
  ja: {
    hall_name: "奉恩寺境内",
    hall_description: "今日のルートを始めるのに最適な静かな場所です。",
    hall_image_alt: "奉恩寺の境内風景",
    question_text: "今日の奉恩寺では、何から始めたいですか？",
    cta_text: "質問へ進む",
  },
};

const SEEDED_CHOICE_COPY: Record<Locale, Record<string, string>> = {
  ko: {
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f431": "고요한 명상으로 시작하기",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f432": "기도와 발원으로 시작하기",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f433": "전각과 문화 요소 살펴보기",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f434": "오늘의 순간 기록하고 공유하기",
  },
  en: {
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f431": "Start with quiet meditation",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f432": "Begin with prayer and wishes",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f433": "Explore halls and cultural details",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f434": "Capture and share today's moments",
  },
  "zh-CN": {
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f431": "从安静冥想开始",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f432": "从祈愿和发愿开始",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f433": "探索殿阁与文化细节",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f434": "记录并分享今天的时刻",
  },
  ja: {
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f431": "静かな瞑想から始める",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f432": "祈りと願いから始める",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f433": "堂宇と文化の見どころを巡る",
    "4b2e7a9c-7f65-4e02-9d5d-746609e4f434": "今日の瞬間を記録して共有する",
  },
};

type ResultCopy = {
  name: string;
  short_summary: string;
  detailed_description: string;
  share_text: string;
  recommended_halls: string;
};

const SEEDED_RESULT_COPY: Record<Locale, Record<string, ResultCopy>> = {
  ko: {
    mindful: {
      name: "고요 수행형",
      short_summary: "고요와 성찰을 중시하는 길입니다.",
      detailed_description: "호흡과 관찰에 집중하며 사찰의 정적인 흐름을 따라가면 마음이 한결 맑아집니다.",
      share_text: "봉은사에서 나는 고요 수행형이 나왔어요.",
      recommended_halls: "대웅전, 선불장",
    },
    devotional: {
      name: "발원 기도형",
      short_summary: "기도와 서원으로 마음을 다지는 길입니다.",
      detailed_description: "성스러운 공간 앞에서 감사와 소망을 담아 천천히 기도하는 시간이 잘 맞습니다.",
      share_text: "봉은사에서 나는 발원 기도형이 나왔어요.",
      recommended_halls: "미륵대불, 대웅전",
    },
    explorer: {
      name: "문화 탐구형",
      short_summary: "공간과 이야기에서 배움을 찾는 길입니다.",
      detailed_description: "전각 구조와 상징, 역사적 맥락을 살피며 사찰을 깊이 있게 탐방하는 유형입니다.",
      share_text: "봉은사에서 나는 문화 탐구형이 나왔어요.",
      recommended_halls: "종루, 전통 전각 구역",
    },
    storyteller: {
      name: "기록 공유형",
      short_summary: "의미 있는 순간을 기록하고 나누는 길입니다.",
      detailed_description: "오늘의 경험을 글이나 사진으로 남기고 주변과 공유할 때 만족감이 커집니다.",
      share_text: "봉은사에서 나는 기록 공유형이 나왔어요.",
      recommended_halls: "중정, 범종각",
    },
  },
  en: {
    mindful: {
      name: "Mindful Path",
      short_summary: "You seek calm and reflection.",
      detailed_description: "Take a quiet path through the temple and focus on breathing and observation.",
      share_text: "I got the Mindful Path at Bongeunsa.",
      recommended_halls: "Daeungjeon, Seon Meditation Hall",
    },
    devotional: {
      name: "Devotional Path",
      short_summary: "You are guided by prayer and intention.",
      detailed_description: "Spend time making wishes and expressing gratitude in front of sacred spaces.",
      share_text: "I got the Devotional Path at Bongeunsa.",
      recommended_halls: "Mireukdaebul, Main Prayer Hall",
    },
    explorer: {
      name: "Explorer Path",
      short_summary: "You learn through places and stories.",
      detailed_description: "Explore architecture, history, and symbolic details across temple halls.",
      share_text: "I got the Explorer Path at Bongeunsa.",
      recommended_halls: "Jongru, Historic Hall Area",
    },
    storyteller: {
      name: "Storyteller Path",
      short_summary: "You remember and share meaningful moments.",
      detailed_description: "Record your temple journey and turn it into a story you can share with others.",
      share_text: "I got the Storyteller Path at Bongeunsa.",
      recommended_halls: "Temple Courtyard, Bell Pavilion",
    },
  },
  "zh-CN": {
    mindful: {
      name: "静心修行型",
      short_summary: "你重视宁静与自我观照。",
      detailed_description: "沿着寺院安静的动线，专注呼吸与观察，能让内心更平稳。",
      share_text: "我在奉恩寺测出的是静心修行型。",
      recommended_halls: "大雄殿、禅修堂",
    },
    devotional: {
      name: "祈愿礼佛型",
      short_summary: "你以祈愿与诚心前行。",
      detailed_description: "在庄严空间前许愿、感恩并静心祈祷，会让你获得最大的安定感。",
      share_text: "我在奉恩寺测出的是祈愿礼佛型。",
      recommended_halls: "弥勒大佛、大雄殿",
    },
    explorer: {
      name: "文化探索型",
      short_summary: "你通过空间与故事学习。",
      detailed_description: "你会从建筑细节、历史背景与象征意义中获得深度体验。",
      share_text: "我在奉恩寺测出的是文化探索型。",
      recommended_halls: "钟楼、传统殿阁区域",
    },
    storyteller: {
      name: "记录分享型",
      short_summary: "你擅长记录并分享有意义的瞬间。",
      detailed_description: "把今天的体验整理成图文并分享，会让旅程更完整。",
      share_text: "我在奉恩寺测出的是记录分享型。",
      recommended_halls: "寺院中庭、钟阁",
    },
  },
  ja: {
    mindful: {
      name: "静心修行タイプ",
      short_summary: "落ち着きと内省を大切にするタイプです。",
      detailed_description: "呼吸と観察に集中しながら静かな導線を歩くと、心が整いやすくなります。",
      share_text: "奉恩寺で静心修行タイプでした。",
      recommended_halls: "大雄殿、禅瞑想堂",
    },
    devotional: {
      name: "祈願礼拝タイプ",
      short_summary: "祈りと願いを軸に進むタイプです。",
      detailed_description: "聖なる空間の前で感謝と願いを込める時間が、もっとも相性の良い過ごし方です。",
      share_text: "奉恩寺で祈願礼拝タイプでした。",
      recommended_halls: "弥勒大仏、大雄殿",
    },
    explorer: {
      name: "文化探訪タイプ",
      short_summary: "空間と物語から学ぶタイプです。",
      detailed_description: "建築・歴史・象徴の細部を見ながら、寺院を深く味わう体験が向いています。",
      share_text: "奉恩寺で文化探訪タイプでした。",
      recommended_halls: "鐘楼、伝統伽藍エリア",
    },
    storyteller: {
      name: "記録共有タイプ",
      short_summary: "意味ある瞬間を記録し分かち合うタイプです。",
      detailed_description: "今日の体験を写真や文章で残し、周囲と共有すると満足度が高まります。",
      share_text: "奉恩寺で記録共有タイプでした。",
      recommended_halls: "中庭、梵鐘閣",
    },
  },
};

export function localizeSeedQuestionTranslation<T extends {
  hall_name: string;
  hall_description: string | null;
  hall_image_alt: string | null;
  question_text: string;
  cta_text: string | null;
}>(locale: Locale, questionId: string, tx: T): T {
  if (locale === "en" || questionId !== SEEDED_QUESTION_ID) return tx;

  const fallbackEn = SEEDED_QUESTION_COPY.en;
  const target = SEEDED_QUESTION_COPY[locale];
  const shouldOverride =
    tx.hall_name === fallbackEn.hall_name ||
    tx.question_text === fallbackEn.question_text ||
    tx.cta_text === fallbackEn.cta_text;

  if (!shouldOverride) return tx;

  return {
    ...tx,
    hall_name: target.hall_name,
    hall_description: target.hall_description,
    hall_image_alt: target.hall_image_alt,
    question_text: target.question_text,
    cta_text: target.cta_text,
  };
}

export function localizeSeedChoiceText(locale: Locale, choiceId: string, choiceText: string): string {
  if (locale === "en") return choiceText;
  const localized = SEEDED_CHOICE_COPY[locale]?.[choiceId];
  const fallbackEn = SEEDED_CHOICE_COPY.en[choiceId];
  if (!localized) return choiceText;
  if (!choiceText || choiceText === fallbackEn) return localized;
  return choiceText;
}

export function localizeSeedResultTranslation<T extends {
  name: string;
  short_summary: string | null;
  share_text: string | null;
  detailed_description?: string | null;
  recommended_halls?: string | null;
}>(locale: Locale, code: string, tx: T): T {
  if (locale === "en") return tx;

  const localized = SEEDED_RESULT_COPY[locale]?.[code];
  const fallbackEn = SEEDED_RESULT_COPY.en[code];
  if (!localized || !fallbackEn) return tx;

  const shouldOverride =
    tx.name === fallbackEn.name ||
    tx.short_summary === fallbackEn.short_summary ||
    tx.share_text === fallbackEn.share_text;

  if (!shouldOverride) return tx;

  const next = { ...tx } as T;
  next.name = localized.name;
  next.short_summary = localized.short_summary;
  next.share_text = localized.share_text;

  if ("detailed_description" in next) {
    next.detailed_description = localized.detailed_description;
  }
  if ("recommended_halls" in next) {
    next.recommended_halls = localized.recommended_halls;
  }

  return next;
}
