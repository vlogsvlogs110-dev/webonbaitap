import fs from 'fs';

const questions = JSON.parse(fs.readFileSync('scripts/parsed_ma_nguon_mo.json', 'utf8'));

for (const q of questions) {
  if (q.question.includes('EduQuiz')) {
    console.log(`Q${q.id} question has EduQuiz:`, q.question);
  }
  q.options.forEach((opt, idx) => {
    if (opt.includes('EduQuiz')) {
      console.log(`Q${q.id} option ${idx} has EduQuiz:`, opt);
    }
  });
}
