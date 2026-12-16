import fs from 'fs';

const questions = JSON.parse(fs.readFileSync('scripts/parsed_questions_initial.json', 'utf8'));
const placements = JSON.parse(fs.readFileSync('scripts/image_placements.json', 'utf8'));

// Each placement has { page, imgName, x, y, w, h, visibleYTop, visibleYBottom }
// In PDF page coordinates: top of page is Y ~ 792, bottom is Y = 0.
// A question starts at startPage, startY and ends at endPage, endY (or next question start).

// Let's compute exact bounds for each question.
// For page P:
// Question Q starts at Q.startY (top).
// Question Q ends when next question starts on page P, or at bottom of page P if Q continues to next page.

for (let i = 0; i < questions.length; i++) {
  const q = questions[i];
  const nextQ = questions[i + 1];
  
  q.matchedImages = [];
}

// Let's check every image placement: which question does it belong to?
for (const pl of placements) {
  // Find questions that exist on pl.page
  const qsOnPage = questions.filter(q => {
    // A question exists on pl.page if:
    // startPage <= pl.page <= endPage
    return q.startPage <= pl.page && q.endPage >= pl.page;
  });

  if (qsOnPage.length === 1) {
    // Only 1 question touches this page!
    qsOnPage[0].matchedImages.push(pl);
  } else if (qsOnPage.length > 1) {
    // Multiple questions touch this page.
    // Let's find which question's vertical range contains the image.
    // In PDF: higher Y is higher on page.
    // Image visible top is pl.visibleYTop, bottom is pl.visibleYBottom.
    // If image is above all questions on this page, it might belong to a question starting from previous page!
    let assigned = null;

    // Check each question on this page
    for (const q of qsOnPage) {
      // Find q's top and bottom on this page
      let qTop = (q.startPage === pl.page) ? q.startY : 792;
      let qBottom;
      if (q.endPage === pl.page) {
        // q ends at its last option
        const lastOpt = q.options[q.options.length - 1];
        qBottom = lastOpt ? lastOpt.y : 0;
      } else {
        qBottom = 0;
      }

      // Check overlap or proximity
      if (pl.visibleYTop <= qTop + 30 && pl.visibleYBottom >= qBottom - 50) {
        assigned = q;
        break;
      }
    }

    if (!assigned) {
      // Fallback: find closest question start above pl.visibleYTop
      let candidates = qsOnPage.filter(q => (q.startPage === pl.page ? q.startY : 792) >= pl.visibleYBottom);
      if (candidates.length > 0) {
        // Pick the one closest to pl.visibleYTop
        candidates.sort((a, b) => {
          let aTop = (a.startPage === pl.page) ? a.startY : 792;
          let bTop = (b.startPage === pl.page) ? b.startY : 792;
          return aTop - bTop; // smallest distance above
        });
        assigned = candidates[0];
      } else {
        assigned = qsOnPage[0];
      }
    }

    assigned.matchedImages.push(pl);
  } else {
    console.log('No question found on page ' + pl.page + ' for placement:', pl);
  }
}

// Print summary of questions with images
let qWithImages = questions.filter(q => q.matchedImages.length > 0);
console.log('Total questions with images:', qWithImages.length);

for (const q of qWithImages) {
  const imgNames = q.matchedImages.map(m => m.imgName + ' (p' + m.page + ')').join(', ');
  const qPreview = q.textParts.join(' ').substring(0, 60);
  console.log(`Q${q.num} (p${q.startPage}-${q.endPage}): ${imgNames} | "${qPreview}"`);
}
