import { describe, expect, it } from "vitest";
import {
  computeScoreBuckets,
  pickBestResultTypeId,
  type AnswerMap,
  type ScoringQuestion,
  type ScoringResultType,
} from "@/lib/scoring";

const resultTypes: ScoringResultType[] = [
  { id: "A", priority: 1 },
  { id: "B", priority: 2 },
];

const questions: ScoringQuestion[] = [
  {
    id: "q1",
    question_choices: [
      {
        id: "q1c1",
        choice_scores: [
          { result_type_id: "A", score: 2 },
          { result_type_id: "B", score: 0 },
        ],
      },
    ],
  },
  {
    id: "q2",
    question_choices: [
      {
        id: "q2c1",
        choice_scores: [
          { result_type_id: "A", score: 1 },
          { result_type_id: "B", score: 3 },
        ],
      },
    ],
  },
  {
    id: "q3",
    question_choices: [
      {
        id: "q3c1",
        choice_scores: [
          { result_type_id: "A", score: 4 },
          { result_type_id: "B", score: 1 },
        ],
      },
    ],
  },
];

describe("computeScoreBuckets", () => {
  it("aggregates total and recent-window scores", () => {
    const answers: AnswerMap = {
      q1: "q1c1",
      q2: "q2c1",
      q3: "q3c1",
    };

    const { scores, recentScores } = computeScoreBuckets(questions, resultTypes, answers, 2);

    expect(scores).toEqual({ A: 7, B: 4 });
    expect(recentScores).toEqual({ A: 5, B: 4 });
  });
});

describe("pickBestResultTypeId", () => {
  it("selects higher total score first", () => {
    const picked = pickBestResultTypeId(
      resultTypes,
      { A: 3, B: 5 },
      { A: 2, B: 1 },
    );

    expect(picked).toBe("B");
  });

  it("breaks total-score ties by recent-window score", () => {
    const picked = pickBestResultTypeId(
      resultTypes,
      { A: 5, B: 5 },
      { A: 1, B: 2 },
    );

    expect(picked).toBe("B");
  });

  it("breaks full ties by priority (lower number wins)", () => {
    const picked = pickBestResultTypeId(
      resultTypes,
      { A: 5, B: 5 },
      { A: 2, B: 2 },
    );

    expect(picked).toBe("A");
  });
});
