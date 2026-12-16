/**
 * Bộ công cụ tính điểm và xếp loại học lực chuẩn thi đại học / cao đẳng
 */

export function calculateGrade(correct, total) {
  if (!total || total <= 0) {
    return {
      score10: '0.0',
      score100: 0,
      letterGrade: 'F',
      rank: 'Chưa có điểm',
      isPassed: false,
      color: 'rose',
      evaluation: 'Chưa có câu hỏi nào được chấm.'
    };
  }

  const raw10 = (correct / total) * 10;
  const score10Number = Math.round(raw10 * 10) / 10; // làm tròn 1 chữ số thập phân
  const score10 = score10Number.toFixed(1);
  const score100 = Math.round((correct / total) * 100);

  let letterGrade = 'F';
  let rank = 'Chưa đạt (F)';
  let isPassed = false;
  let color = 'rose';
  let evaluation = 'Bạn cần dành thêm thời gian ôn luyện lại toàn bộ các câu hỏi!';

  if (score10Number >= 8.5) {
    letterGrade = 'A';
    rank = 'Xuất sắc (A)';
    isPassed = true;
    color = 'emerald';
    evaluation = '🎉 Xuất sắc! Bạn nắm rất vững kiến thức và tự tin đạt điểm cao trong kỳ thi!';
  } else if (score10Number >= 7.0) {
    letterGrade = 'B';
    rank = 'Khá giỏi (B)';
    isPassed = true;
    color = 'indigo';
    evaluation = '👍 Rất tốt! Bạn đã đạt mức Khá Giỏi, chỉ cần rèn thêm vài câu mẹo là đạt A!';
  } else if (score10Number >= 5.5) {
    letterGrade = 'C';
    rank = 'Trung bình khá (C)';
    isPassed = true;
    color = 'amber';
    evaluation = '⚠️ Đạt yêu cầu cơ bản, nhưng cần ôn lại các phần bị sai để nâng cao điểm số.';
  } else if (score10Number >= 4.0) {
    letterGrade = 'D';
    rank = 'Trung bình (D - Qua môn)';
    isPassed = true;
    color = 'amber';
    evaluation = '⚡ Vừa chạm ngưỡng qua môn. Hãy luyện thêm để tránh bị điểm rơi khi đi thi thật!';
  } else {
    letterGrade = 'F';
    rank = 'Chưa đạt (F - Trượt môn)';
    isPassed = false;
    color = 'rose';
    evaluation = '❌ Chưa đạt chuẩn qua môn (< 4.0/10). Hãy nhấn nút "Luyện lại câu sai" để củng cố ngay!';
  }

  return {
    score10,
    score10Number,
    score100,
    letterGrade,
    rank,
    isPassed,
    color,
    evaluation
  };
}

/**
 * Phân tích thống kê kết quả thi theo từng phần kiến thức (Chương/Phần)
 */
export function calculatePartBreakdown(questions = [], answers = {}) {
  const partMap = {};

  questions.forEach((q) => {
    const partName = q.part || 'Chung';
    if (!partMap[partName]) {
      partMap[partName] = {
        name: partName,
        total: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0
      };
    }

    partMap[partName].total++;
    const rawAnswer = answers[q.id];

    if (rawAnswer === undefined || rawAnswer === null) {
      partMap[partName].unanswered++;
    } else {
      let isCorrect = false;
      let userChoice = null;

      if (typeof rawAnswer === 'object') {
        userChoice = rawAnswer.selected;
        isCorrect = rawAnswer.isCorrect !== undefined ? Boolean(rawAnswer.isCorrect) : userChoice === q.correctAnswer;
      } else {
        userChoice = rawAnswer;
        isCorrect = userChoice === q.correctAnswer;
      }

      if (userChoice === undefined || userChoice === null) {
        partMap[partName].unanswered++;
      } else if (isCorrect) {
        partMap[partName].correct++;
      } else {
        partMap[partName].wrong++;
      }
    }
  });

  return Object.values(partMap).map((p) => {
    const percent = p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
    const score10 = p.total > 0 ? ((p.correct / p.total) * 10).toFixed(1) : '0.0';

    let rating = 'Yếu';
    let badgeColor = 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300';
    let progressColor = 'bg-rose-500';

    if (percent >= 80) {
      rating = 'Vững vàng';
      badgeColor = 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300';
      progressColor = 'bg-emerald-500';
    } else if (percent >= 60) {
      rating = 'Khá';
      badgeColor = 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300';
      progressColor = 'bg-indigo-500';
    } else if (percent >= 40) {
      rating = 'Trung bình';
      badgeColor = 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300';
      progressColor = 'bg-amber-500';
    }

    return {
      ...p,
      percent,
      score10,
      rating,
      badgeColor,
      progressColor
    };
  });
}
