export interface ScoreCell {
  result_type_id: string;
  score: number;
}

export interface ScoringChoice {
  id: string;
  choice_scores: ScoreCell[];
}

export interface ScoringQuestion {
  id: string;
  question_choices: ScoringChoice[];
}

export interface ScoringResultType {
  id: string;
  priority: number;
}

export type AnswerMap = Record<string, string>;

export interface ScoreBuckets {
  scores: Record<string, number>;
  recentScores: Record<string, number>;
}

export function computeScoreBuckets(
  questions: ScoringQuestion[],
  resultTypes: ScoringResultType[],
  answers: AnswerMap,
  recentWindow = 10,
): ScoreBuckets {
  const scores: Record<string, number> = {};
  const recentScores: Record<string, number> = {};

  resultTypes.forEach((rt) => {
    scores[rt.id] = 0;
    recentScores[rt.id] = 0;
  });

  const recentStart = Math.max(0, questions.length - recentWindow);

  questions.forEach((question, index) => {
    const choiceId = answers[question.id];
    if (!choiceId) return;

    const choice = question.question_choices.find((item) => item.id === choiceId);
    if (!choice) return;

    choice.choice_scores.forEach((cell) => {
      scores[cell.result_type_id] = (scores[cell.result_type_id] ?? 0) + cell.score;
      if (index >= recentStart) {
        recentScores[cell.result_type_id] = (recentScores[cell.result_type_id] ?? 0) + cell.score;
      }
    });
  });

  return { scores, recentScores };
}

export function pickBestResultTypeId(
  resultTypes: ScoringResultType[],
  scores: Record<string, number>,
  recentScores: Record<string, number>,
): string | null {
  if (resultTypes.length === 0) return null;

  let bestId: string | null = null;
  let bestScore = Number.NEGATIVE_INFINITY;
  let bestRecentScore = Number.NEGATIVE_INFINITY;

  const sortedResultTypes = [...resultTypes].sort((a, b) => a.priority - b.priority);

  sortedResultTypes.forEach((resultType) => {
    const score = scores[resultType.id] ?? 0;
    const recentScore = recentScores[resultType.id] ?? 0;

    if (bestId === null) {
      bestId = resultType.id;
      bestScore = score;
      bestRecentScore = recentScore;
      return;
    }

    if (score > bestScore) {
      bestId = resultType.id;
      bestScore = score;
      bestRecentScore = recentScore;
      return;
    }

    if (score === bestScore && recentScore > bestRecentScore) {
      bestId = resultType.id;
      bestRecentScore = recentScore;
    }
  });

  return bestId;
}
