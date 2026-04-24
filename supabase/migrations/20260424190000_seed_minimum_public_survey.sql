-- Bootstrap minimum public survey data when no public survey content is available.
-- This migration is intentionally idempotent and only seeds when required.

DO $$
DECLARE
  active_survey_version_id UUID;
  next_question_order INT;
  seeded_question_id UUID := '4b2e7a9c-7f65-4e02-9d5d-746609e4f421';
BEGIN
  SELECT id
  INTO active_survey_version_id
  FROM public.survey_versions
  WHERE is_active = true
  ORDER BY created_at DESC
  LIMIT 1;

  IF active_survey_version_id IS NULL THEN
    INSERT INTO public.survey_versions (id, version_name, is_active)
    VALUES ('4b2e7a9c-7f65-4e02-9d5d-746609e4f401', 'Default Public Survey', true)
    ON CONFLICT (id) DO UPDATE
    SET
      version_name = EXCLUDED.version_name,
      is_active = true;

    active_survey_version_id := '4b2e7a9c-7f65-4e02-9d5d-746609e4f401';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.result_types
    WHERE is_active = true
  ) THEN
    INSERT INTO public.result_types (id, code, priority, is_active, result_image_url)
    VALUES
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f411', 'mindful', 1, true, '/images/mindful_path.png'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f412', 'devotional', 2, true, NULL),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f413', 'explorer', 3, true, NULL),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f414', 'storyteller', 4, true, NULL)
    ON CONFLICT (id) DO UPDATE
    SET
      code = EXCLUDED.code,
      priority = EXCLUDED.priority,
      is_active = true;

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
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f411', 'ko', 'Mindful Path', 'You seek calm and reflection.', 'Take a quiet path through the temple and focus on breathing and observation.', 'I got the Mindful Path at Bongeunsa.', 'Daeungjeon, Seon Meditation Hall'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f411', 'en', 'Mindful Path', 'You seek calm and reflection.', 'Take a quiet path through the temple and focus on breathing and observation.', 'I got the Mindful Path at Bongeunsa.', 'Daeungjeon, Seon Meditation Hall'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f411', 'zh-CN', 'Mindful Path', 'You seek calm and reflection.', 'Take a quiet path through the temple and focus on breathing and observation.', 'I got the Mindful Path at Bongeunsa.', 'Daeungjeon, Seon Meditation Hall'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f411', 'ja', 'Mindful Path', 'You seek calm and reflection.', 'Take a quiet path through the temple and focus on breathing and observation.', 'I got the Mindful Path at Bongeunsa.', 'Daeungjeon, Seon Meditation Hall'),

      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f412', 'ko', 'Devotional Path', 'You are guided by prayer and intention.', 'Spend time making wishes and expressing gratitude in front of sacred spaces.', 'I got the Devotional Path at Bongeunsa.', 'Mireukdaebul, Main Prayer Hall'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f412', 'en', 'Devotional Path', 'You are guided by prayer and intention.', 'Spend time making wishes and expressing gratitude in front of sacred spaces.', 'I got the Devotional Path at Bongeunsa.', 'Mireukdaebul, Main Prayer Hall'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f412', 'zh-CN', 'Devotional Path', 'You are guided by prayer and intention.', 'Spend time making wishes and expressing gratitude in front of sacred spaces.', 'I got the Devotional Path at Bongeunsa.', 'Mireukdaebul, Main Prayer Hall'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f412', 'ja', 'Devotional Path', 'You are guided by prayer and intention.', 'Spend time making wishes and expressing gratitude in front of sacred spaces.', 'I got the Devotional Path at Bongeunsa.', 'Mireukdaebul, Main Prayer Hall'),

      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f413', 'ko', 'Explorer Path', 'You learn through places and stories.', 'Explore architecture, history, and symbolic details across temple halls.', 'I got the Explorer Path at Bongeunsa.', 'Jongru, Historic Hall Area'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f413', 'en', 'Explorer Path', 'You learn through places and stories.', 'Explore architecture, history, and symbolic details across temple halls.', 'I got the Explorer Path at Bongeunsa.', 'Jongru, Historic Hall Area'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f413', 'zh-CN', 'Explorer Path', 'You learn through places and stories.', 'Explore architecture, history, and symbolic details across temple halls.', 'I got the Explorer Path at Bongeunsa.', 'Jongru, Historic Hall Area'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f413', 'ja', 'Explorer Path', 'You learn through places and stories.', 'Explore architecture, history, and symbolic details across temple halls.', 'I got the Explorer Path at Bongeunsa.', 'Jongru, Historic Hall Area'),

      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f414', 'ko', 'Storyteller Path', 'You remember and share meaningful moments.', 'Record your temple journey and turn it into a story you can share with others.', 'I got the Storyteller Path at Bongeunsa.', 'Temple Courtyard, Bell Pavilion'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f414', 'en', 'Storyteller Path', 'You remember and share meaningful moments.', 'Record your temple journey and turn it into a story you can share with others.', 'I got the Storyteller Path at Bongeunsa.', 'Temple Courtyard, Bell Pavilion'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f414', 'zh-CN', 'Storyteller Path', 'You remember and share meaningful moments.', 'Record your temple journey and turn it into a story you can share with others.', 'I got the Storyteller Path at Bongeunsa.', 'Temple Courtyard, Bell Pavilion'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f414', 'ja', 'Storyteller Path', 'You remember and share meaningful moments.', 'Record your temple journey and turn it into a story you can share with others.', 'I got the Storyteller Path at Bongeunsa.', 'Temple Courtyard, Bell Pavilion')
    ON CONFLICT (result_type_id, locale) DO UPDATE
    SET
      name = EXCLUDED.name,
      short_summary = EXCLUDED.short_summary,
      detailed_description = EXCLUDED.detailed_description,
      share_text = EXCLUDED.share_text,
      recommended_halls = EXCLUDED.recommended_halls;
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.survey_questions
    WHERE survey_version_id = active_survey_version_id
      AND is_published = true
  ) THEN
    SELECT COALESCE(MAX(question_order), 0) + 1
    INTO next_question_order
    FROM public.survey_questions
    WHERE survey_version_id = active_survey_version_id;

    INSERT INTO public.survey_questions (
      id,
      survey_version_id,
      question_order,
      hall_image_url,
      map_image_url,
      is_published
    )
    VALUES (
      seeded_question_id,
      active_survey_version_id,
      next_question_order,
      '/images/bongeunsa_grounds.png',
      NULL,
      true
    )
    ON CONFLICT (id) DO UPDATE
    SET
      survey_version_id = EXCLUDED.survey_version_id,
      question_order = EXCLUDED.question_order,
      hall_image_url = EXCLUDED.hall_image_url,
      map_image_url = EXCLUDED.map_image_url,
      is_published = true;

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
      (seeded_question_id, 'ko', '봉은사 경내', '순례를 시작하기 좋은 고요한 장소입니다.', '사찰 경내 전경', '오늘 봉은사에서 가장 먼저 하고 싶은 것은 무엇인가요?', '질문으로 이동'),
      (seeded_question_id, 'en', 'Bongeunsa Grounds', 'A calm place to begin your route.', 'Temple courtyard view', 'What do you want to start with at Bongeunsa today?', 'Go to question'),
      (seeded_question_id, 'zh-CN', 'Bongeunsa Grounds', 'A calm place to begin your route.', 'Temple courtyard view', 'What do you want to start with at Bongeunsa today?', 'Go to question'),
      (seeded_question_id, 'ja', 'Bongeunsa Grounds', 'A calm place to begin your route.', 'Temple courtyard view', 'What do you want to start with at Bongeunsa today?', 'Go to question')
    ON CONFLICT (question_id, locale) DO UPDATE
    SET
      hall_name = EXCLUDED.hall_name,
      hall_description = EXCLUDED.hall_description,
      hall_image_alt = EXCLUDED.hall_image_alt,
      question_text = EXCLUDED.question_text,
      cta_text = EXCLUDED.cta_text;

    INSERT INTO public.question_choices (id, question_id, choice_order)
    VALUES
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', seeded_question_id, 1),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', seeded_question_id, 2),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', seeded_question_id, 3),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', seeded_question_id, 4)
    ON CONFLICT (id) DO UPDATE
    SET
      question_id = EXCLUDED.question_id,
      choice_order = EXCLUDED.choice_order;

    INSERT INTO public.choice_translations (choice_id, locale, choice_text)
    VALUES
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'ko', '조용히 명상으로 시작하기'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'en', 'Start with quiet meditation'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'zh-CN', 'Start with quiet meditation'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431', 'ja', 'Start with quiet meditation'),

      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'ko', '기도와 소원 빌기로 시작하기'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'en', 'Begin with prayer and wishes'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'zh-CN', 'Begin with prayer and wishes'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432', 'ja', 'Begin with prayer and wishes'),

      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'ko', '전각과 문화적 요소 살펴보기'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'en', 'Explore halls and cultural details'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'zh-CN', 'Explore halls and cultural details'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433', 'ja', 'Explore halls and cultural details'),

      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'ko', '오늘의 순간을 기록하고 공유하기'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'en', 'Capture and share today''s moments'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'zh-CN', 'Capture and share today''s moments'),
      ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434', 'ja', 'Capture and share today''s moments')
    ON CONFLICT (choice_id, locale) DO UPDATE
    SET choice_text = EXCLUDED.choice_text;

    WITH ranked_result_types AS (
      SELECT
        id,
        ROW_NUMBER() OVER (ORDER BY priority ASC, created_at ASC, id ASC) AS rank
      FROM public.result_types
      WHERE is_active = true
      ORDER BY priority ASC, created_at ASC, id ASC
      LIMIT 4
    ),
    seeded_scores AS (
      SELECT *
      FROM (VALUES
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431'::uuid, 1, 5),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431'::uuid, 2, 2),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431'::uuid, 3, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f431'::uuid, 4, 0),

        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432'::uuid, 1, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432'::uuid, 2, 5),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432'::uuid, 3, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f432'::uuid, 4, 1),

        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433'::uuid, 1, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433'::uuid, 2, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433'::uuid, 3, 5),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f433'::uuid, 4, 2),

        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434'::uuid, 1, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434'::uuid, 2, 1),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434'::uuid, 3, 2),
        ('4b2e7a9c-7f65-4e02-9d5d-746609e4f434'::uuid, 4, 5)
      ) AS score_map(choice_id, rank, score)
    )
    INSERT INTO public.choice_scores (choice_id, result_type_id, score)
    SELECT
      seeded_scores.choice_id,
      ranked_result_types.id AS result_type_id,
      seeded_scores.score
    FROM seeded_scores
    JOIN ranked_result_types
      ON ranked_result_types.rank = seeded_scores.rank
    ON CONFLICT (choice_id, result_type_id) DO UPDATE
    SET score = EXCLUDED.score;
  END IF;
END $$;
