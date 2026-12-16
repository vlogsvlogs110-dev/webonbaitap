/**
 * TIẾN LÊN MIỀN NAM - GAME ENGINE & LOGIC
 * Bộ bài 52 lá tiêu chuẩn:
 * Giá trị: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A, 2 (Heo)
 * Chất: Bích (♠, 0), Chuồn (♣, 1), Rô (♦, 2), Cơ (♥, 3)
 */

export const SUITS = [
  { id: 0, name: 'Bích', symbol: '♠', color: 'text-slate-800 dark:text-slate-200' },
  { id: 1, name: 'Chuồn', symbol: '♣', color: 'text-emerald-700 dark:text-emerald-400' },
  { id: 2, name: 'Rô', symbol: '♦', color: 'text-rose-600 dark:text-rose-400' },
  { id: 3, name: 'Cơ', symbol: '♥', color: 'text-red-600 dark:text-red-500' }
];

export const VALUES = [
  { id: 3, label: '3', rank: 3 },
  { id: 4, label: '4', rank: 4 },
  { id: 5, label: '5', rank: 5 },
  { id: 6, label: '6', rank: 6 },
  { id: 7, label: '7', rank: 7 },
  { id: 8, label: '8', rank: 8 },
  { id: 9, label: '9', rank: 9 },
  { id: 10, label: '10', rank: 10 },
  { id: 11, label: 'J', rank: 11 },
  { id: 12, label: 'Q', rank: 12 },
  { id: 13, label: 'K', rank: 13 },
  { id: 14, label: 'A', rank: 14 },
  { id: 15, label: '2', rank: 15 } // Heo lớn nhất
];

// Tạo bộ bài 52 lá
export function createDeck() {
  const deck = [];
  let cardId = 0;
  for (const v of VALUES) {
    for (const s of SUITS) {
      deck.push({
        id: cardId++,
        value: v.id,
        label: v.label,
        rank: v.rank,
        suit: s.id,
        suitSymbol: s.symbol,
        suitName: s.name,
        suitColor: s.color,
        // Điểm số tuyệt đối để so sánh: rank * 4 + suit (ví dụ: 3 Bích = 3*4+0 = 12, 2 Cơ = 15*4+3 = 63)
        power: v.rank * 4 + s.id
      });
    }
  }
  return deck;
}

// Xáo bài ngẫu nhiên (Fisher-Yates)
export function shuffleDeck(deck) {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Chia bài cho 4 người chơi (mỗi người 13 lá)
export function dealCards() {
  const deck = shuffleDeck(createDeck());
  const hands = [[], [], [], []];
  for (let i = 0; i < 52; i++) {
    hands[i % 4].push(deck[i]);
  }
  // Sắp xếp bài tăng dần cho từng người
  return hands.map(hand => sortCards(hand, 'rank'));
}

// Sắp xếp bài: theo rank (3 -> 2) hoặc theo suit (chất)
export function sortCards(cards, sortBy = 'rank') {
  return [...cards].sort((a, b) => {
    if (sortBy === 'suit') {
      if (a.suit !== b.suit) return a.suit - b.suit;
      return a.rank - b.rank;
    }
    // Mặc định sắp theo rank
    if (a.rank !== b.rank) return a.rank - b.rank;
    return a.suit - b.suit;
  });
}

/**
 * NHẬN DIỆN LOẠI BỘ BÀI (COMBINATION TYPE)
 * Các loại:
 * - 'SINGLE': Rác (1 lá)
 * - 'PAIR': Đôi (2 lá cùng số)
 * - 'TRIPLE': Sám cô (3 lá cùng số)
 * - 'STRAIGHT': Sảnh (3 lá trở lên liên tiếp, không chứa heo 2)
 * - 'FOUR_OF_A_KIND': Tứ quý (4 lá cùng số)
 * - 'THREE_PAIRS_SEQUENCE': 3 đôi thông (3 đôi liên tiếp)
 * - 'FOUR_PAIRS_SEQUENCE': 4 đôi thông (4 đôi liên tiếp)
 * - null: Bộ bài không hợp lệ
 */
export function getCombination(cards) {
  if (!cards || cards.length === 0) return null;
  const sorted = sortCards(cards, 'rank');
  const len = sorted.length;

  // 1. Rác (1 lá)
  if (len === 1) {
    return {
      type: 'SINGLE',
      highestCard: sorted[0],
      isHeo: sorted[0].rank === 15,
      isHeoDo: sorted[0].rank === 15 && (sorted[0].suit === 2 || sorted[0].suit === 3),
      length: 1
    };
  }

  // 2. Đôi (2 lá)
  if (len === 2 && sorted[0].rank === sorted[1].rank) {
    return {
      type: 'PAIR',
      highestCard: sorted[1], // Chất lớn hơn nằm sau vì đã sort
      isHeo: sorted[0].rank === 15,
      length: 2
    };
  }

  // 3. Sám cô (3 lá cùng số)
  if (len === 3 && sorted[0].rank === sorted[1].rank && sorted[1].rank === sorted[2].rank) {
    return {
      type: 'TRIPLE',
      highestCard: sorted[2],
      length: 3
    };
  }

  // 4. Tứ quý (4 lá cùng số)
  if (len === 4 && sorted[0].rank === sorted[3].rank) {
    return {
      type: 'FOUR_OF_A_KIND',
      highestCard: sorted[3],
      rank: sorted[0].rank,
      length: 4
    };
  }

  // 5. Kiểm tra Đôi Thông: 3 đôi thông (6 lá) hoặc 4 đôi thông (8 lá)
  if (len === 6 || len === 8) {
    let isPairsSequence = true;
    for (let i = 0; i < len; i += 2) {
      if (sorted[i].rank !== sorted[i + 1].rank || sorted[i].rank === 15) {
        isPairsSequence = false;
        break;
      }
      if (i > 0 && sorted[i].rank !== sorted[i - 2].rank + 1) {
        isPairsSequence = false;
        break;
      }
    }
    if (isPairsSequence) {
      return {
        type: len === 6 ? 'THREE_PAIRS_SEQUENCE' : 'FOUR_PAIRS_SEQUENCE',
        highestCard: sorted[len - 1],
        length: len
      };
    }
  }

  // 6. Sảnh (3 lá trở lên liên tiếp, TUYỆT ĐỐI không chứa lá 2 - Heo)
  if (len >= 3) {
    let isStraight = true;
    for (let i = 0; i < len; i++) {
      if (sorted[i].rank === 15) { // Lá 2 không được nằm trong sảnh
        isStraight = false;
        break;
      }
      if (i > 0 && sorted[i].rank !== sorted[i - 1].rank + 1) {
        isStraight = false;
        break;
      }
    }
    if (isStraight) {
      return {
        type: 'STRAIGHT',
        highestCard: sorted[len - 1],
        length: len
      };
    }
  }

  return null; // Không hợp lệ
}

/**
 * KIỂM TRA BÀI ĐÁNH RA CÓ ĐÈ ĐƯỢC BÀI TRƯỚC ĐÓ HAY KHÔNG?
 * currentComb: Bộ bài hiện tại trên bàn (null nếu là lượt mở đầu vòng)
 * playedCards: Mảng lá bài người chơi muốn đánh
 */
export function canBeat(currentComb, playedCards) {
  const newComb = getCombination(playedCards);
  if (!newComb) return { valid: false, reason: 'Bộ bài không hợp lệ!' };

  // Nếu bàn trống, bất kỳ bộ bài hợp lệ nào cũng được đánh
  if (!currentComb) {
    return { valid: true, combination: newComb };
  }

  // CÙNG LOẠI BỘ BÀI:
  if (newComb.type === currentComb.type) {
    // Sảnh phải cùng độ dài
    if (newComb.type === 'STRAIGHT' && newComb.length !== currentComb.length) {
      return { valid: false, reason: `Cần sảnh có đúng ${currentComb.length} lá!` };
    }
    // So sánh lá bài cao nhất
    if (newComb.highestCard.power > currentComb.highestCard.power) {
      return { valid: true, combination: newComb };
    }
    return { valid: false, reason: 'Bài của bạn nhỏ hơn bài trên bàn!' };
  }

  // ============================================
  // LUẬT ĐẶC BIỆT: CHẶT HEO & CHẶT HÀNG
  // ============================================

  // 1. Chặt Heo đơn (Single 2)
  if (currentComb.type === 'SINGLE' && currentComb.isHeo) {
    // Tứ quý chặt được 1 heo
    if (newComb.type === 'FOUR_OF_A_KIND') {
      return { valid: true, combination: newComb, isChatHeo: true };
    }
    // 3 đôi thông chặt được 1 heo
    if (newComb.type === 'THREE_PAIRS_SEQUENCE') {
      return { valid: true, combination: newComb, isChatHeo: true };
    }
    // 4 đôi thông chặt được 1 heo
    if (newComb.type === 'FOUR_PAIRS_SEQUENCE') {
      return { valid: true, combination: newComb, isChatHeo: true };
    }
  }

  // 2. Chặt Đôi Heo (Pair 2)
  if (currentComb.type === 'PAIR' && currentComb.isHeo) {
    // Tứ quý chặt đôi heo
    if (newComb.type === 'FOUR_OF_A_KIND') {
      return { valid: true, combination: newComb, isChatHeo: true };
    }
    // 4 đôi thông chặt đôi heo
    if (newComb.type === 'FOUR_PAIRS_SEQUENCE') {
      return { valid: true, combination: newComb, isChatHeo: true };
    }
  }

  // 3. Chặt Tứ Quý: Tứ quý lớn hơn chặt tứ quý nhỏ, 4 đôi thông chặt tứ quý
  if (currentComb.type === 'FOUR_OF_A_KIND') {
    if (newComb.type === 'FOUR_PAIRS_SEQUENCE') {
      return { valid: true, combination: newComb, isChatHang: true };
    }
  }

  // 4. Chặt 3 đôi thông: 3 đôi thông lớn hơn hoặc Tứ quý hoặc 4 đôi thông
  if (currentComb.type === 'THREE_PAIRS_SEQUENCE') {
    if (newComb.type === 'FOUR_OF_A_KIND' || newComb.type === 'FOUR_PAIRS_SEQUENCE') {
      return { valid: true, combination: newComb, isChatHang: true };
    }
  }

  return { valid: false, reason: 'Không thể đè bộ bài này!' };
}

/**
 * THUẬT TOÁN BOT AI ĐÁNH TIẾN LÊN THÔNG MINH
 * Bot tìm nước đi tối ưu nhất để vừa đè bài vừa giữ lại các bộ mạnh
 */
export function botChooseMove(botHand, currentComb) {
  if (!botHand || botHand.length === 0) return null;
  const sorted = sortCards(botHand, 'rank');

  // TRƯỜNG HỢP 1: BÀN TRỐNG (Bot được tự do đi đầu)
  if (!currentComb) {
    // Tìm sảnh nhỏ nhất
    const straights = findAllStraights(sorted);
    if (straights.length > 0) return straights[0];

    // Tìm sám cô nhỏ nhất (trừ heo)
    const triples = findAllTriples(sorted).filter(t => t[0].rank < 15);
    if (triples.length > 0) return triples[0];

    // Tìm đôi nhỏ nhất (trừ đôi heo)
    const pairs = findAllPairs(sorted).filter(p => p[0].rank < 15);
    if (pairs.length > 0) return pairs[0];

    // Đánh lá rác nhỏ nhất
    return [sorted[0]];
  }

  // TRƯỜNG HỢP 2: BÀN CÓ BÀI CẦN ĐÈ
  // A. Đè Single (Lá rác)
  if (currentComb.type === 'SINGLE') {
    // Tìm lá rác đơn lẻ vừa đủ đè
    const single = sorted.find(c => c.power > currentComb.highestCard.power && c.rank < 15);
    if (single) return [single];

    // Nếu trên bàn là Heo -> Xem xét chặt heo
    if (currentComb.isHeo) {
      const tuQuy = findAllFourOfAKind(sorted);
      if (tuQuy.length > 0) return tuQuy[0];
      const threePairs = findAllThreePairsSequence(sorted);
      if (threePairs.length > 0) return threePairs[0];

      // Đánh heo to hơn nếu có
      const biggerHeo = sorted.find(c => c.rank === 15 && c.power > currentComb.highestCard.power);
      if (biggerHeo) return [biggerHeo];
    }

    // Nếu không còn lá nhỏ, đánh lá lẻ cuối cùng nếu đối thủ sắp hết bài
    if (sorted.length <= 3) {
      const anyBigger = sorted.find(c => c.power > currentComb.highestCard.power);
      if (anyBigger) return [anyBigger];
    }
    return null; // Bỏ lượt
  }

  // B. Đè Đôi (Pair)
  if (currentComb.type === 'PAIR') {
    const pairs = findAllPairs(sorted);
    const validPair = pairs.find(p => p[1].power > currentComb.highestCard.power);
    if (validPair) {
      // Nếu là đôi heo thì cân nhắc cẩn thận
      if (validPair[0].rank === 15 && sorted.length > 4) {
        return Math.random() < 0.6 ? validPair : null;
      }
      return validPair;
    }
    return null;
  }

  // C. Đè Sám cô (Triple)
  if (currentComb.type === 'TRIPLE') {
    const triples = findAllTriples(sorted);
    const validTriple = triples.find(t => t[2].power > currentComb.highestCard.power);
    if (validTriple) return validTriple;
    return null;
  }

  // D. Đè Sảnh (Straight)
  if (currentComb.type === 'STRAIGHT') {
    const straights = findAllStraights(sorted, currentComb.length);
    const validStraight = straights.find(s => s[s.length - 1].power > currentComb.highestCard.power);
    if (validStraight) return validStraight;
    return null;
  }

  // E. Đè Tứ quý
  if (currentComb.type === 'FOUR_OF_A_KIND') {
    const tuQuys = findAllFourOfAKind(sorted);
    const validTuQuy = tuQuys.find(t => t[3].power > currentComb.highestCard.power);
    if (validTuQuy) return validTuQuy;
    return null;
  }

  return null; // Bỏ lượt
}

// Helper: Tìm tất cả đôi
export function findAllPairs(cards) {
  const pairs = [];
  const sorted = sortCards(cards, 'rank');
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i].rank === sorted[i + 1].rank) {
      pairs.push([sorted[i], sorted[i + 1]]);
      i++; // Bỏ qua lá vừa ghép đôi
    }
  }
  return pairs;
}

// Helper: Tìm tất cả sám cô
export function findAllTriples(cards) {
  const triples = [];
  const sorted = sortCards(cards, 'rank');
  for (let i = 0; i < sorted.length - 2; i++) {
    if (sorted[i].rank === sorted[i + 1].rank && sorted[i + 1].rank === sorted[i + 2].rank) {
      triples.push([sorted[i], sorted[i + 1], sorted[i + 2]]);
      i += 2;
    }
  }
  return triples;
}

// Helper: Tìm tất cả tứ quý
export function findAllFourOfAKind(cards) {
  const fours = [];
  const sorted = sortCards(cards, 'rank');
  for (let i = 0; i < sorted.length - 3; i++) {
    if (sorted[i].rank === sorted[i + 3].rank) {
      fours.push([sorted[i], sorted[i + 1], sorted[i + 2], sorted[i + 3]]);
      i += 3;
    }
  }
  return fours;
}

// Helper: Tìm 3 đôi thông
export function findAllThreePairsSequence(cards) {
  const pairs = findAllPairs(cards).filter(p => p[0].rank < 15);
  const result = [];
  for (let i = 0; i <= pairs.length - 3; i++) {
    if (
      pairs[i + 1][0].rank === pairs[i][0].rank + 1 &&
      pairs[i + 2][0].rank === pairs[i + 1][0].rank + 1
    ) {
      result.push([...pairs[i], ...pairs[i + 1], ...pairs[i + 2]]);
    }
  }
  return result;
}

// Helper: Tìm tất cả sảnh có độ dài length (mặc định từ 3 lá trở lên)
export function findAllStraights(cards, length = null) {
  // Lọc bỏ lá 2 (Heo) và lấy các lá đơn theo rank
  const nonHeo = cards.filter(c => c.rank < 15);
  const byRank = new Map();
  nonHeo.forEach(c => {
    if (!byRank.has(c.rank)) byRank.set(c.rank, []);
    byRank.get(c.rank).push(c);
  });

  const uniqueRanks = Array.from(byRank.keys()).sort((a, b) => a - b);
  const straights = [];

  for (let i = 0; i < uniqueRanks.length; i++) {
    const currentSeq = [byRank.get(uniqueRanks[i])[0]];
    for (let j = i + 1; j < uniqueRanks.length; j++) {
      if (uniqueRanks[j] === uniqueRanks[j - 1] + 1) {
        currentSeq.push(byRank.get(uniqueRanks[j])[0]);
        if (length ? currentSeq.length === length : currentSeq.length >= 3) {
          straights.push([...currentSeq]);
        }
      } else {
        break;
      }
    }
  }

  return straights;
}
