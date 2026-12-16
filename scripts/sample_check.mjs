import fs from 'fs';

const questions = JSON.parse(fs.readFileSync('scripts/parsed_ma_nguon_mo.json', 'utf8'));

console.log('Total questions:', questions.length);

// Questions with images
const withImg = questions.filter(q => q.image);
console.log('Questions with images:', withImg.length);
console.log('Sample image questions:');
withImg.slice(0, 3).forEach(q => {
  console.log(`[ID ${q.id}] ${q.question} | Image: ${q.image}`);
  console.log('  Options:', q.options);
  console.log('  Correct answer:', q.correctAnswer, '->', q.options[q.correctAnswer]);
});

// Check a few regular questions
console.log('\nSample regular questions:');
[0, 50, 100, 150, 200, 250, 271].forEach(idx => {
  const q = questions[idx];
  console.log(`[ID ${q.id} - ${q.part}] ${q.question}`);
  console.log('  Options:', q.options);
  console.log('  Correct answer:', q.correctAnswer, '->', q.options[q.correctAnswer]);
});
