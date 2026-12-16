import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawPath = path.join(__dirname, 'raw_questions.txt');
const rawText = fs.readFileSync(rawPath, 'utf8');

function cleanString(str) {
  return str.trim().replace(/\s+/g, ' ');
}

function normalizeForComparison(str) {
  return str
    .toLowerCase()
    .replace(/[.,:;?!\-_'"`\(\)\[\]]/g, '')
    .replace(/\s+/g, '')
    .trim();
}

function parseRaw(content) {
  const lines = content.split(/\r?\n/);
  const questions = [];

  let currentQ = null;
  let currentOptions = [];
  let currentCorrect = -1;
  let currentPart = 'PHẦN 1';

  function finalize() {
    if (currentQ && currentOptions.length >= 2 && currentCorrect !== -1) {
      questions.push({
        origPart: currentPart,
        origId: currentQ.id,
        question: cleanString(currentQ.text),
        options: currentOptions.map(cleanString),
        correctAnswer: currentCorrect,
      });
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith('### PHẦN') || line.startsWith('PHẦN')) {
      currentPart = line;
      continue;
    }

    const qMatch = line.match(/^Câu\s*(\d+)[\s*:\.\-]\s*(.*)$/i);
    if (qMatch) {
      finalize();
      currentQ = {
        id: parseInt(qMatch[1], 10),
        text: qMatch[2] || '',
      };
      currentOptions = [];
      currentCorrect = -1;
      continue;
    }

    const optMatch = line.match(/^(\*?)\s*([A-Da-d])\s*[\.\:\)]\s*(.*)$/);
    if (optMatch && currentQ) {
      const isStar = optMatch[1] === '*' || line.includes('*');
      let text = optMatch[3].trim();
      if (text.startsWith('*')) text = text.substring(1).trim();

      const idx = currentOptions.length;
      if (isStar) currentCorrect = idx;
      currentOptions.push(text);
      continue;
    }

    if (currentQ) {
      if (currentOptions.length === 0) {
        currentQ.text += (currentQ.text ? ' ' : '') + line;
      } else {
        const lastIdx = currentOptions.length - 1;
        currentOptions[lastIdx] += ' ' + line;
      }
    }
  }

  finalize();
  return questions;
}

const rawParsed = parseRaw(rawText);
console.log(`Tổng số câu phân tích được ban đầu: ${rawParsed.length}`);

// Deduplicate questions
const uniqueQuestions = [];
const seenTexts = new Map();

for (const q of rawParsed) {
  const norm = normalizeForComparison(q.question);
  if (!seenTexts.has(norm)) {
    seenTexts.set(norm, q);
    uniqueQuestions.push(q);
  } else {
    // If seen, check if current has better options or was part 1/2
    const existing = seenTexts.get(norm);
    // keep whichever is more detailed if needed
  }
}

console.log(`Số câu duy nhất sau khi gộp và loại bỏ trùng lặp: ${uniqueQuestions.length}`);

// Re-index sequentially from 1 to N
const finalQuestions = uniqueQuestions.map((q, idx) => {
  return {
    id: idx + 1,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer
  };
});

fs.writeFileSync(path.join(__dirname, 'parsed_unique_questions.json'), JSON.stringify(finalQuestions, null, 2), 'utf8');
console.log('Saved to parsed_unique_questions.json');
