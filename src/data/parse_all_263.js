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

const lines = rawText.split(/\r?\n/);
const allQuestions = [];

let currentQ = null;
let currentOptions = [];
let currentCorrect = -1;
let currentSection = 1;
let p3Count = 0;

function finalize() {
  if (currentQ && currentOptions.length >= 2) {
    if (currentCorrect === -1) {
      console.warn(`Warning: Question ${currentQ.id} in Section ${currentSection} has no correct answer marked!`);
      currentCorrect = 0;
    }
    allQuestions.push({
      section: currentSection,
      origId: currentQ.id,
      question: cleanString(currentQ.text),
      options: currentOptions.map(cleanString),
      correctAnswer: currentCorrect
    });
  }
  currentQ = null;
  currentOptions = [];
  currentCorrect = -1;
}

for (let i = 0; i < lines.length; i++) {
  let line = lines[i].trim();
  if (!line) continue;

  if (line.includes('PHẦN 1')) {
    finalize();
    currentSection = 1;
    continue;
  }
  if (line.includes('PHẦN 2')) {
    finalize();
    currentSection = 2;
    continue;
  }
  if (line.includes('PHẦN 3')) {
    finalize();
    currentSection = 3;
    continue;
  }

  // Normalize Greek Alpha (U+0391) or other lookalike characters
  line = line.replace(/^(\*?)\s*[\u0391A]\./, '$1A.')
             .replace(/^(\*?)\s*[\u0392B]\./, '$1B.')
             .replace(/^(\*?)\s*[\u0393C]\./, '$1C.')
             .replace(/^(\*?)\s*[\u0394D]\./, '$1D.');

  // Fix truncated option in Phần 3 Câu 6:
  if (line === 'D. Di chuyển nhanh chóng các máy ảo sang một hệ thống khác mà không có') {
    line = 'D. Di chuyển nhanh chóng các máy ảo sang một hệ thống khác mà không có downtime';
  }

  // Handle the concatenated glitch at line:
  if (line.includes('Software-as-a-Service.nội bộ')) {
    line = '*D. Software-as-a-Service.';
  }

  // Check if we hit the duplicated block in Phần 3 (lines repeating Câu 31-36 after Câu 36):
  const qMatch = line.match(/^Câu\s*(\d+)[\s*:\.\-]\s*(.*)$/i);
  if (qMatch) {
    const qNum = parseInt(qMatch[1], 10);
    if (currentSection === 3 && qNum <= 36 && p3Count >= 36) {
      console.log(`Skipping duplicate trailing snippet starting at line ${i}: ${line}`);
      break;
    }
    finalize();
    if (currentSection === 3) {
      p3Count++;
    }
    currentQ = {
      id: qNum,
      text: qMatch[2] || ''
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

console.log(`Tổng số câu phân tích được: ${allQuestions.length}`);

const p1 = allQuestions.filter(q => q.section === 1);
const p2 = allQuestions.filter(q => q.section === 2);
const p3 = allQuestions.filter(q => q.section === 3);

console.log(`Phần 1: ${p1.length} câu (Câu 1 đến Câu 150)`);
console.log(`Phần 2: ${p2.length} câu (Câu 151 đến Câu 227)`);
console.log(`Phần 3: ${p3.length} câu (Câu 1 đến Câu 36 -> sẽ thành Câu 228 đến Câu 263)`);
console.log(`Tổng cộng chuẩn: ${p1.length + p2.length + p3.length} CÂU!`);

fs.writeFileSync(path.join(__dirname, 'all_263_raw.json'), JSON.stringify(allQuestions, null, 2), 'utf8');
