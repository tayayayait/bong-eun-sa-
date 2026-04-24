-- Normalize multilingual seed translations for the minimum public survey content.
-- Existing projects may have locale rows populated with English-only values.

INSERT INTO public.question_translations (
  question_id,
  locale,
  hall_name,
  hall_description,
  hall_image_alt,
  question_text,
  cta_text
)
VALUES
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f421',
    'ko',
    '봉은사 경내',
    '오늘 여정을 시작하기 좋은 고요한 공간입니다.',
    '봉은사 경내 전경',
    '오늘 봉은사에서 무엇부터 시작하고 싶나요?',
    '질문으로 이동'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f421',
    'en',
    'Bongeunsa Grounds',
    'A calm place to begin your route.',
    'Temple courtyard view',
    'What do you want to start with at Bongeunsa today?',
    'Go to question'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f421',
    'zh-CN',
    '奉恩寺院内',
    '适合开始今日行程的宁静空间。',
    '奉恩寺庭院景观',
    '今天在奉恩寺，你想先从什么开始？',
    '前往问题'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f421',
    'ja',
    '奉恩寺境内',
    '今日のルートを始めるのに最適な静かな場所です。',
    '奉恩寺の境内風景',
    '今日の奉恩寺では、何から始めたいですか？',
    '質問へ進む'
  )
ON CONFLICT (question_id, locale) DO UPDATE
SET
  hall_name = EXCLUDED.hall_name,
  hall_description = EXCLUDED.hall_description,
  hall_image_alt = EXCLUDED.hall_image_alt,
  question_text = EXCLUDED.question_text,
  cta_text = EXCLUDED.cta_text;

INSERT INTO public.choice_translations (choice_id, locale, choice_text)
VALUES
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'ko', '고요한 명상으로 시작하기'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'en', 'Start with quiet meditation'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'zh-CN', '从安静冥想开始'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'ja', '静かな瞑想から始める'),

  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'ko', '기도와 발원으로 시작하기'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'en', 'Begin with prayer and wishes'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'zh-CN', '从祈愿和发愿开始'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'ja', '祈りと願いから始める'),

  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'ko', '전각과 문화 요소 살펴보기'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'en', 'Explore halls and cultural details'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'zh-CN', '探索殿阁与文化细节'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'ja', '堂宇と文化の見どころを巡る'),

  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'ko', '오늘의 순간 기록하고 공유하기'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'en', 'Capture and share today''s moments'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'zh-CN', '记录并分享今天的时刻'),
  ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'ja', '今日の瞬間を記録して共有する')
ON CONFLICT (choice_id, locale) DO UPDATE
SET choice_text = EXCLUDED.choice_text;

INSERT INTO public.result_type_translations (
  result_type_id,
  locale,
  name,
  short_summary,
  detailed_description,
  share_text,
  recommended_halls
)
VALUES
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f411',
    'ko',
    '고요 수행형',
    '고요와 성찰을 중시하는 길입니다.',
    '호흡과 관찰에 집중하며 사찰의 정적인 흐름을 따라가면 마음이 한결 맑아집니다.',
    '봉은사에서 나는 고요 수행형이 나왔어요.',
    '대웅전, 선불장'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f411',
    'en',
    'Mindful Path',
    'You seek calm and reflection.',
    'Take a quiet path through the temple and focus on breathing and observation.',
    'I got the Mindful Path at Bongeunsa.',
    'Daeungjeon, Seon Meditation Hall'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f411',
    'zh-CN',
    '静心修行型',
    '你重视宁静与自我观照。',
    '沿着寺院安静的动线，专注呼吸与观察，能让内心更平稳。',
    '我在奉恩寺测出的是静心修行型。',
    '大雄殿、禅修堂'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f411',
    'ja',
    '静心修行タイプ',
    '落ち着きと内省を大切にするタイプです。',
    '呼吸と観察に集中しながら静かな導線を歩くと、心が整いやすくなります。',
    '奉恩寺で静心修行タイプでした。',
    '大雄殿、禅瞑想堂'
  ),

  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f412',
    'ko',
    '발원 기도형',
    '기도와 서원으로 마음을 다지는 길입니다.',
    '성스러운 공간 앞에서 감사와 소망을 담아 천천히 기도하는 시간이 잘 맞습니다.',
    '봉은사에서 나는 발원 기도형이 나왔어요.',
    '미륵대불, 대웅전'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f412',
    'en',
    'Devotional Path',
    'You are guided by prayer and intention.',
    'Spend time making wishes and expressing gratitude in front of sacred spaces.',
    'I got the Devotional Path at Bongeunsa.',
    'Mireukdaebul, Main Prayer Hall'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f412',
    'zh-CN',
    '祈愿礼佛型',
    '你以祈愿与诚心前行。',
    '在庄严空间前许愿、感恩并静心祈祷，会让你获得最大的安定感。',
    '我在奉恩寺测出的是祈愿礼佛型。',
    '弥勒大佛、大雄殿'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f412',
    'ja',
    '祈願礼拝タイプ',
    '祈りと願いを軸に進むタイプです。',
    '聖なる空間の前で感謝と願いを込める時間が、もっとも相性の良い過ごし方です。',
    '奉恩寺で祈願礼拝タイプでした。',
    '弥勒大仏、大雄殿'
  ),

  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f413',
    'ko',
    '문화 탐구형',
    '공간과 이야기에서 배움을 찾는 길입니다.',
    '전각 구조와 상징, 역사적 맥락을 살피며 사찰을 깊이 있게 탐방하는 유형입니다.',
    '봉은사에서 나는 문화 탐구형이 나왔어요.',
    '종루, 전통 전각 구역'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f413',
    'en',
    'Explorer Path',
    'You learn through places and stories.',
    'Explore architecture, history, and symbolic details across temple halls.',
    'I got the Explorer Path at Bongeunsa.',
    'Jongru, Historic Hall Area'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f413',
    'zh-CN',
    '文化探索型',
    '你通过空间与故事学习。',
    '你会从建筑细节、历史背景与象征意义中获得深度体验。',
    '我在奉恩寺测出的是文化探索型。',
    '钟楼、传统殿阁区域'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f413',
    'ja',
    '文化探訪タイプ',
    '空間と物語から学ぶタイプです。',
    '建築・歴史・象徴の細部を見ながら、寺院を深く味わう体験が向いています。',
    '奉恩寺で文化探訪タイプでした。',
    '鐘楼、伝統伽藍エリア'
  ),

  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f414',
    'ko',
    '기록 공유형',
    '의미 있는 순간을 기록하고 나누는 길입니다.',
    '오늘의 경험을 글이나 사진으로 남기고 주변과 공유할 때 만족감이 커집니다.',
    '봉은사에서 나는 기록 공유형이 나왔어요.',
    '중정, 범종각'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f414',
    'en',
    'Storyteller Path',
    'You remember and share meaningful moments.',
    'Record your temple journey and turn it into a story you can share with others.',
    'I got the Storyteller Path at Bongeunsa.',
    'Temple Courtyard, Bell Pavilion'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f414',
    'zh-CN',
    '记录分享型',
    '你擅长记录并分享有意义的瞬间。',
    '把今天的体验整理成图文并分享，会让旅程更完整。',
    '我在奉恩寺测出的是记录分享型。',
    '寺院中庭、钟阁'
  ),
  (
    '4b2e7a9c-7f65-4e02-9d5d-746609e4f414',
    'ja',
    '記録共有タイプ',
    '意味ある瞬間を記録し分かち合うタイプです。',
    '今日の体験を写真や文章で残し、周囲と共有すると満足度が高まります。',
    '奉恩寺で記録共有タイプでした。',
    '中庭、梵鐘閣'
  )
ON CONFLICT (result_type_id, locale) DO UPDATE
SET
  name = EXCLUDED.name,
  short_summary = EXCLUDED.short_summary,
  detailed_description = EXCLUDED.detailed_description,
  share_text = EXCLUDED.share_text,
  recommended_halls = EXCLUDED.recommended_halls;
