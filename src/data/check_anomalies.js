import { INITIAL_QUESTIONS } from './questions.js';

console.log('Total questions:', INITIAL_QUESTIONS.length);

INITIAL_QUESTIONS.forEach((q, idx) => {
  if (q.options.length !== 4) {
    console.log(`[OPTION COUNT != 4] Q${q.id} (options: ${q.options.length}): ${q.question}`);
    console.log('   Options:', q.options);
  }
  if (/[A-D\u0391-\u03A9]\.\s+/i.test(q.question)) {
    console.log(`[OPTION IN TITLE] Q${q.id}: ${q.question}`);
  }
  q.options.forEach((opt, oIdx) => {
    if (opt.endsWith('không có')) {
      console.log(`[TRUNCATED OPTION] Q${q.id} opt ${oIdx}: "${opt}"`);
    }
  });
});
