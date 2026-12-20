import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../data/index.ts';
import {
  buildReportKeySummary,
  calculateTestResult,
  filterAttempts,
  formatDuration,
  getBestScoreForChapter,
  getGradeInfo,
  hasFormErrors,
  validateStudentInfo,
} from './quizLogic.ts';

describe('validateStudentInfo', () => {
  it('rejects empty fields with inline errors', () => {
    const errors = validateStudentInfo({ name: '', schoolName: '', rollNo: '' });
    assert.equal(hasFormErrors(errors), true);
    assert.ok(errors.name);
    assert.ok(errors.schoolName);
    assert.ok(errors.rollNo);
  });

  it('rejects too-short name and schoolName', () => {
    const errors = validateStudentInfo({ name: 'A', schoolName: 'Hi', rollNo: '12' });
    assert.ok(errors.name);
    assert.ok(errors.schoolName);
    assert.equal(errors.rollNo, undefined);
  });

  it('accepts valid Odia and English student details', () => {
    const errors = validateStudentInfo({
      name: 'ଆଶୁତୋଷ ମହାନ୍ତି',
      schoolName: 'Govt High School Cuttack',
      rollNo: '10A-07',
    });
    assert.equal(hasFormErrors(errors), false);
  });
});

describe('calculateTestResult & grading', () => {
  const sampleChapter = CHAPTERS[0];

  it('scores all correct, partial, and unanswered cases accurately', () => {
    const answers: Record<number, number> = {};
    sampleChapter.mcqs.forEach((q, idx) => {
      if (idx < 30) {
        answers[q.id] = q.correctIndex;
      } else if (idx < 40) {
        answers[q.id] = (q.correctIndex + 1) % 4;
      }
      // leave idx >= 40 unanswered
    });

    const result = calculateTestResult(
      sampleChapter,
      answers,
      { name: '  Riya   Das ', schoolName: 'Ravenshaw HS', rollNo: ' 05 ' },
      185,
      '2026-12-19T12:00:00.000Z'
    );

    assert.equal(result.totalQuestions, sampleChapter.mcqs.length);
    assert.equal(result.correctCount, 30);
    assert.equal(result.wrongCount, 10);
    assert.equal(result.unansweredCount, sampleChapter.mcqs.length - 40);
    assert.equal(result.percentage, Math.round((30 / sampleChapter.mcqs.length) * 100));
    assert.equal(result.student.name, 'Riya Das');
    assert.equal(result.student.rollNo, '05');
    assert.equal(result.grade, 'B2');

    const summary = buildReportKeySummary(sampleChapter, result.answers);
    assert.equal(summary.correct, 30);
    assert.equal(summary.wrong, 10);
    assert.equal(summary.unanswered, sampleChapter.mcqs.length - 40);
  });

  it('maps grade thresholds correctly', () => {
    assert.equal(getGradeInfo(96).grade, 'A1');
    assert.equal(getGradeInfo(84).grade, 'A2');
    assert.equal(getGradeInfo(72).grade, 'B1');
    assert.equal(getGradeInfo(60).grade, 'B2');
    assert.equal(getGradeInfo(52).grade, 'C');
    assert.equal(getGradeInfo(35).grade, 'D');
    assert.equal(getGradeInfo(20).grade, 'E');
  });

  it('formats durations cleanly', () => {
    assert.equal(formatDuration(0), '00:00');
    assert.equal(formatDuration(65), '01:05');
    assert.equal(formatDuration(3661), '61:01');
  });

  it('filters attempts and picks best score with faster tie-break', () => {
    const a1 = calculateTestResult(
      CHAPTERS[0],
      { [CHAPTERS[0].mcqs[0].id]: CHAPTERS[0].mcqs[0].correctIndex },
      { name: 'Bikash', schoolName: 'Saraswati Vidya Mandir', rollNo: '11' },
      300
    );
    const a2 = calculateTestResult(
      CHAPTERS[0],
      { [CHAPTERS[0].mcqs[0].id]: CHAPTERS[0].mcqs[0].correctIndex },
      { name: 'Bikash', schoolName: 'Saraswati Vidya Mandir', rollNo: '11' },
      180
    );
    const a3 = calculateTestResult(
      CHAPTERS[1],
      {},
      { name: 'Sneha', schoolName: 'Balasore Zilla School', rollNo: '22' },
      120
    );

    const best = getBestScoreForChapter([a1, a2, a3], CHAPTERS[0].id);
    assert.equal(best?.id, a2.id);

    assert.equal(filterAttempts([a1, a2, a3], 'sneha', 'all').length, 1);
    assert.equal(filterAttempts([a1, a2, a3], '', CHAPTERS[0].id).length, 2);
  });
});

describe('Odia chapter bank integrity', () => {
  it('contains all 12 chapters with unique ids and >= 50 valid MCQs each', () => {
    assert.equal(CHAPTERS.length, 12);
    const seenChapterIds = new Set<string>();

    for (const ch of CHAPTERS) {
      assert.ok(!seenChapterIds.has(ch.id), `Duplicate chapter id: ${ch.id}`);
      seenChapterIds.add(ch.id);

      assert.ok(ch.titleOdia.trim().length > 0, `Missing titleOdia in ${ch.id}`);
      assert.ok(
        ch.mcqs.length >= 50,
        `${ch.id} has only ${ch.mcqs.length} MCQs (minimum 50 required)`
      );

      const seenQuestionIds = new Set<number>();
      for (const q of ch.mcqs) {
        assert.ok(
          !seenQuestionIds.has(q.id),
          `Duplicate question id ${q.id} in ${ch.id}`
        );
        seenQuestionIds.add(q.id);
        assert.ok(q.question.trim().length > 0, `Empty question ${q.id} in ${ch.id}`);
        assert.equal(q.options.length, 4, `Question ${q.id} in ${ch.id} must have 4 options`);
        q.options.forEach((opt, optIdx) => {
          assert.ok(
            opt.trim().length > 0,
            `Empty option ${optIdx} in ${ch.id} Q${q.id}`
          );
        });
        assert.ok(
          q.correctIndex >= 0 && q.correctIndex <= 3,
          `Invalid correctIndex ${q.correctIndex} in ${ch.id} Q${q.id}`
        );
      }

      assert.ok(
        ch.shortQuestions.length >= 4,
        `${ch.id} needs >= 4 two-mark questions`
      );
      for (const sq of ch.shortQuestions) {
        assert.ok(sq.question.trim().length > 0);
        assert.ok(sq.answer.length >= 1 && sq.answer.every((a) => a.trim().length > 0));
      }

      assert.ok(
        ch.longQuestions.length >= 4,
        `${ch.id} needs >= 4 four-mark questions`
      );
      const seenLongIds = new Set<number>();
      for (const lq of ch.longQuestions) {
        assert.ok(!seenLongIds.has(lq.id), `Duplicate longQuestion id ${lq.id} in ${ch.id}`);
        seenLongIds.add(lq.id);
        assert.ok(lq.question.trim().length > 0, `Empty longQuestion ${lq.id} in ${ch.id}`);
        assert.ok(
          lq.answer.length >= 3 && lq.answer.every((a) => a.trim().length > 0),
          `LongQuestion ${lq.id} in ${ch.id} needs >= 3 non-empty points`
        );
      }

      assert.ok(
        ch.differences.length >= 3,
        `${ch.id} needs >= 3 difference items`
      );
      for (const diff of ch.differences) {
        assert.ok(diff.title.trim().length > 0);
        assert.ok(diff.leftHeading.trim().length > 0);
        assert.ok(diff.rightHeading.trim().length > 0);
        assert.ok(diff.rows.length >= 2);
      }
    }
  });
});
