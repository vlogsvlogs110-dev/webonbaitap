/**
 * DANH MỤC TRÒ CHƠI BÀI & BOARD GAME
 * Gồm các game bài dân gian (Tiến Lên Miền Nam, Poker, UNO, Mèo Nổ...)
 * Và các Board Game kinh điển thế giới (Cờ Tỷ Phú, Catan, Đua Lạc Đà, Splendor...)
 */

export const BOARD_GAMES = [
  // ============================================
  // NHÓM 1: GAME BÀI & PARTY CARD GAMES
  // ============================================
  {
    id: 'tien-len',
    name: 'Tiến Lên Miền Nam',
    subName: 'Vietnamese Killer 13',
    category: 'cards',
    categoryLabel: 'Game Bài Dân Gian',
    badge: 'CỰC HOT',
    badgeColor: 'bg-rose-500 text-white',
    players: '2 - 4 người',
    playtime: '5 - 10 phút',
    bgGradient: 'from-amber-600 via-rose-600 to-red-700',
    iconEmoji: '🃏',
    iconType: 'tienlen',
    playable: true,
    featured: true,
    description: 'Game bài quốc dân Việt Nam! Chia 13 lá, chặt heo 2 cơ rô chuồn bích, tứ quý, 3 đôi thông, tới trắng, cấm cóng!',
    rules: [
      'Bộ bài 52 lá, độ lớn tăng dần: 3 < 4 < 5 < 6 < 7 < 8 < 9 < 10 < J < Q < K < A < 2 (Heo).',
      'Độ lớn chất: Bích (♠) < Chuồn (♣) < Rô (♦) < Cơ (♥). Lá 2 Cơ là mạnh nhất.',
      'Các bộ bài: Rác, Đôi, Sám (3 lá cùng số), Sảnh (3 lá trở lên liên tiếp, không phân biệt chất).',
      'Luật chặt heo: Heo đen < Heo đỏ. Tứ quý chặt được 1 heo hoặc đôi heo hoặc tứ quý nhỏ hơn. 3 đôi thông chặt được 1 heo và 3 đôi thông nhỏ hơn.',
      'Người hết bài đầu tiên là Nhất, người hết bài cuối cùng là Bét (hoặc Cóng nếu chưa ra được lá nào).'
    ],
    tags: ['Chiến thuật', 'Dân gian', 'Chặt heo', 'Trí tuệ']
  },
  {
    id: 'ma-soi',
    name: 'Ma Sói',
    subName: 'Werewolf - Làng Vũ Đại',
    category: 'cards',
    categoryLabel: 'Ẩn Vai & Suy Luận',
    badge: 'CỰC HOT',
    badgeColor: 'bg-purple-600 text-white',
    players: '7 người',
    playtime: '10 - 20 phút',
    bgGradient: 'from-indigo-700 via-purple-800 to-slate-950',
    iconEmoji: '🐺',
    iconType: 'werewolf',
    playable: true,
    featured: true,
    description: 'Siêu phẩm ẩn vai kinh điển! Ban đêm Ma Sói đi săn, Tiên Tri soi vai, Bảo Vệ cứu người; Ban ngày tranh luận và bỏ phiếu treo cổ!',
    rules: [
      '7 người chơi chia làm 2 phe: Phe Dân Làng (Tiên Tri, Bảo Vệ, Phù Thủy, Dân) và Phe Ma Sói (2 Sói).',
      'Ban Đêm: Ma Sói chọn cắn 1 người, Bảo Vệ che chắn, Tiên Tri soi xem ai là Sói.',
      'Ban Ngày: Công bố người chết đêm qua, dân làng thảo luận tố cáo và bỏ phiếu treo cổ kẻ tình nghi.',
      'Dân thắng khi tiêu diệt hết Ma Sói. Sói thắng khi số Sói bằng hoặc nhiều hơn số Dân.'
    ],
    tags: ['Ma Sói', 'Ẩn vai', 'Trinh thám', 'Hack não']
  },
  {
    id: 'xi-dach',
    name: 'Xì Dách 21',
    subName: 'Blackjack Vietnam',
    category: 'cards',
    categoryLabel: 'Game Bài Dân Gian',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 người (vs Nhà Cái)',
    playtime: '2 - 5 phút',
    bgGradient: 'from-emerald-600 via-teal-700 to-slate-900',
    iconEmoji: '🂡',
    iconType: 'blackjack',
    playable: true,
    featured: false,
    description: 'Rút bài tính điểm sao cho gần 21 nhất mà không bị Quắc! Đủ tuổi 16-21 đọ điểm trực tiếp với Nhà Cái!',
    rules: [
      'Mỗi bên được chia 2 lá bài ban đầu.',
      'Các lá 2-10 tính điểm tương ứng, J/Q/K tính 10 điểm, Át (A) tính 10 hoặc 11 hoặc 1.',
      'Rút đủ 5 lá mà tổng <= 21 điểm gọi là Ngũ Linh (thắng x2)! Vượt quá 21 điểm là Quắc (thua).'
    ],
    tags: ['Nhanh gọn', 'May rủi', '21 điểm', 'Tết']
  },
  {
    id: 'bai-cao',
    name: 'Bài Cào 3 Lá',
    subName: 'Three Cards Poker VN',
    category: 'cards',
    categoryLabel: 'Game Bài Dân Gian',
    badge: 'MỚI',
    badgeColor: 'bg-amber-500 text-slate-950',
    players: '4 người',
    playtime: '1 - 3 phút',
    bgGradient: 'from-rose-600 via-orange-600 to-amber-700',
    iconEmoji: '🃏',
    iconType: 'baicao',
    playable: true,
    featured: false,
    description: 'Nặn từng lá bài 3 cây hồi hộp từng giây! So điểm 0-9 nút, Ba Tây, Liêng, Sáp cùng 3 đối thủ!',
    rules: [
      'Mỗi người được chia 3 lá bài úp.',
      'Tổng điểm 3 lá lấy hàng đơn vị (0-9 nút). Lá J, Q, K tính 0 nút (nếu cả 3 lá là Tây gọi là Ba Tây!).',
      'Thứ tự lớn nhỏ: Sáp (3 lá giống nhau) > Liêng (3 lá liên tiếp) > Ba Tây > 9 nút -> 0 nút (Bù).'
    ],
    tags: ['Nặn bài', 'Dân gian', 'Nhanh gọn', 'May mắn']
  },
  {
    id: 'bau-cua',
    name: 'Bầu Cua Tôm Cá',
    subName: 'Vietnamese Dice Toss',
    category: 'board',
    categoryLabel: 'Xúc Xắc Dân Gian',
    badge: 'MỚI',
    badgeColor: 'bg-rose-500 text-white',
    players: '1 - Nhiều người',
    playtime: '2 - 5 phút',
    bgGradient: 'from-red-600 via-rose-600 to-amber-600',
    iconEmoji: '🦀',
    iconType: 'baucua',
    playable: true,
    featured: false,
    description: 'Trò chơi dân gian ngày Tết Việt Nam! Đặt cược 6 linh vật Nai, Bầu, Gà, Cá, Cua, Tôm rồi lắc bát mở thưởng!',
    rules: [
      'Đặt cược Xu ảo vào 1 hoặc nhiều linh vật (Nai, Bầu, Gà, Cá, Cua, Tôm).',
      'Bấm Xóc Bát để tung 3 viên xúc xắc 6 mặt.',
      'Trúng 1 mặt thưởng x2, trúng 2 mặt thưởng x3, trúng cả 3 mặt thưởng x4!'
    ],
    tags: ['Tết', 'Dân gian', 'Xúc xắc', 'Giải trí']
  },
  {
    id: 'meo-no',
    name: 'Mèo Nổ',
    subName: 'Exploding Kittens',
    category: 'cards',
    categoryLabel: 'Thẻ Bài Sinh Tồn',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 5 người',
    playtime: '10 - 15 phút',
    bgGradient: 'from-rose-500 via-red-500 to-amber-600',
    iconEmoji: '💣',
    iconType: 'meono',
    playable: true,
    featured: true,
    description: 'Game thẻ bài "cò quay Nga" phiên bản mèo con! Rút trúng Mèo Nổ là bay màu trừ khi có thẻ Gỡ Bom (Defuse)!',
    rules: [
      'Người chơi thay phiên nhau rút bài từ xấp bài chung.',
      'Nếu rút trúng lá Mèo Nổ (Exploding Kitten), bạn sẽ bị nổ tung và rời khỏi cuộc chơi!',
      'Cách sống sót: Dùng lá Gỡ Bom (Defuse) để vô hiệu hóa và nhét lén Mèo Nổ lại vào chồng bài.',
      'Dùng các lá chức năng: Tấn công (Attack), Bỏ lượt (Skip), Xem trước tương lai (See Future), Xáo bài (Shuffle) để hại đối thủ!'
    ],
    tags: ['Hài hước', 'Căng thẳng', 'May rủi', 'Bựa']
  },
  {
    id: 'uno',
    name: 'UNÔ',
    subName: 'UNO Classic',
    category: 'cards',
    categoryLabel: 'Thẻ Bài Đổi Màu',
    badge: 'HOT',
    badgeColor: 'bg-amber-500 text-slate-950',
    players: '2 - 4 người',
    playtime: '10 - 20 phút',
    bgGradient: 'from-blue-600 via-yellow-500 to-red-600',
    iconEmoji: '🎴',
    iconType: 'uno',
    playable: true,
    featured: true,
    description: 'Trò chơi gắn kết tình bạn (và chia rẽ tình bạn)! Đánh trùng màu hoặc trùng số, ăn lá +4 khóc thét!',
    rules: [
      'Chia mỗi người 7 lá bài. Đánh lá bài hợp lệ trùng MÀU hoặc trùng SỐ với lá trên cùng.',
      'Lá đặc biệt: Skip (Cấm lượt), Reverse (Đổi chiều), Draw Two (+2 lá cho người kế).',
      'Lá quyền năng: Wild (Đổi màu tự do), Wild Draw Four (+4 lá và đổi màu).',
      'Khi chỉ còn 1 lá trên tay, phải bấm hô "UNO!" trước khi người khác bắt bài!'
    ],
    tags: ['Gia đình', 'Nhóm bạn', 'Phản xạ', 'Vui nhộn']
  },
  {
    id: 'poker',
    name: 'Poker Texas Hold\'em',
    subName: 'Casino Club',
    category: 'cards',
    categoryLabel: 'Bài Quốc Tế',
    badge: 'VIP',
    badgeColor: 'bg-emerald-500 text-slate-950',
    players: '2 - 9 người',
    playtime: '15 - 30 phút',
    bgGradient: 'from-emerald-700 via-teal-800 to-slate-900',
    iconEmoji: '♠️',
    iconType: 'poker',
    playable: true,
    featured: true,
    description: 'Đấu trí đỉnh cao phương Tây. 2 lá bài tẩy trên tay kết hợp 5 lá chung bàn để tạo tay bài Thùng Phá Sảnh!',
    rules: [
      'Mỗi người chơi nhận 2 lá bài tẩy riêng biệt.',
      'Trải qua 4 vòng cược: Pre-Flop, Flop (3 lá chung), Turn (1 lá chung), River (1 lá chung).',
      'Các hành động: Check (Xem), Call (Theo), Raise (Tố), Fold (Bỏ bài), All-in (Tất tay).',
      'Thứ hạng bài: Thùng phá sảnh > Tứ quý > Cù lũ > Thùng > Sảnh > Sám cô > Hai đôi > Một đôi > Mậu thầu.'
    ],
    tags: ['Đấu trí', 'Tâm lý', 'Bluff', 'Chiến thuật']
  },
  {
    id: 'bang',
    name: 'CÀ ĐÙNG! (Bang!)',
    subName: 'Bang! Card Game',
    category: 'cards',
    categoryLabel: 'Ẩn Danh Cao Bồi',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '4 - 7 người',
    playtime: '20 - 40 phút',
    bgGradient: 'from-amber-700 via-orange-800 to-stone-900',
    iconEmoji: '🤠',
    iconType: 'bang',
    playable: false,
    description: 'Cuộc chiến giữa Cảnh Sát Trưởng, Kẻ Ngoài Vòng Pháp Luật và Kẻ Phản Bội tại miền viễn Tây hoang dã!',
    rules: [
      'Mỗi người chơi bí mật nhận 1 vai trò: Cảnh Sát Trưởng, Phó Cảnh Sát, Kẻ Cướp hoặc Kẻ Phản Bội.',
      'Cảnh Sát Trưởng tiêu diệt toàn bộ Cướp và Kẻ Phản Bội để thắng.',
      'Kẻ Cướp chỉ cần hạ gục Cảnh Sát Trưởng là giành chiến thắng.',
      'Kẻ Phản Bội phải là người sống sót duy nhất cuối cùng!'
    ],
    tags: ['Ẩn vai', 'Bắn súng', 'Suy luận', 'Miền Tây']
  },
  {
    id: 'tam-quoc-sat',
    name: 'Tam Quốc Sát',
    subName: 'Legends of the Three Kingdoms',
    category: 'cards',
    categoryLabel: 'Chiến Thuật Thẻ Bài',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 8 người',
    playtime: '30 - 60 phút',
    bgGradient: 'from-red-800 via-amber-900 to-slate-900',
    iconEmoji: '⚔️',
    iconType: 'tamquoc',
    playable: false,
    description: 'Hóa thân thành các dũng tướng Ngụy, Thục, Ngô thời Tam Quốc với kỹ năng biến hóa khôn lường!',
    rules: [
      'Phân chia phe phái: Chủ Công, Trung Thần, Phản Tặc, Nội Gián.',
      'Mỗi danh tướng có lượng máu (HP) và kỹ năng bị động / chủ động riêng biệt.',
      'Sử dụng các lá Đánh (Sát), Né (Thiểm), Rượu, Đào và Cẩm nang mưu lược để áp đảo đối thủ.'
    ],
    tags: ['Tam Quốc', 'Dũng tướng', 'Kỹ năng', 'Nhập vai']
  },
  {
    id: 'here-to-slay',
    name: 'Hội Săn Quái',
    subName: 'Here to Slay',
    category: 'cards',
    categoryLabel: 'Thú Cưng RPG',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 6 người',
    playtime: '30 - 60 phút',
    bgGradient: 'from-purple-600 via-indigo-600 to-slate-900',
    iconEmoji: '🦄',
    iconType: 'heretoslay',
    playable: false,
    description: 'Tập hợp một đội hình Anh Hùng gồm Pháp Sư, Chiến Binh, Đạo Tặc để tiêu diệt các quái vật khổng lồ!',
    rules: [
      'Xây dựng đội hình gồm 6 lớp nhân vật khác nhau hoặc hạ gục thành công 3 Quái Vật để thắng trận.',
      'Đổ 2 xúc xắc d6 để kích hoạt kỹ năng tướng hoặc đánh quái.',
      'Dùng thẻ Thách Đấu (Challenge) và Chỉnh Sửa Xúc Xắc để phá rối người chơi khác.'
    ],
    tags: ['Dễ thương', 'RPG', 'Xúc xắc', 'Tổ đội']
  },
  {
    id: 'love-letter',
    name: 'Thư Tình',
    subName: 'Love Letter',
    category: 'cards',
    categoryLabel: 'Suy Luận Tối Giản',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 4 người',
    playtime: '5 - 10 phút',
    bgGradient: 'from-pink-600 via-rose-600 to-purple-800',
    iconEmoji: '💌',
    iconType: 'loveletter',
    playable: false,
    description: 'Chỉ với 16 lá bài, tìm cách chuyển bức thư tình của bạn đến tay Công Chúa đang ở sâu trong hoàng cung!',
    rules: [
      'Trên tay mỗi người chỉ cầm đúng 1 lá bài.',
      'Đến lượt: Rút 1 lá rồi chọn đánh 1 trong 2 lá xuống bàn và kích hoạt hiệu ứng.',
      'Loại bỏ đối thủ hoặc giữ lá có số điểm cao nhất khi hết xấp bài để chiến thắng.'
    ],
    tags: ['Tối giản', 'Gọn nhẹ', 'Suy luận', 'Hoàng cung']
  },
  {
    id: 'skull-king',
    name: 'Vua Đấu Lâu',
    subName: 'Skull King',
    category: 'cards',
    categoryLabel: 'Cướp Biển Đấu Thầu',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 6 người',
    playtime: '30 phút',
    bgGradient: 'from-slate-800 via-indigo-950 to-black',
    iconEmoji: '🏴‍☠️',
    iconType: 'skullking',
    playable: false,
    description: 'Dự đoán chính xác số vòng bạn sẽ thắng trong từng hiệp đấu của các thuyền trưởng hải tặc!',
    rules: [
      'Trải qua 10 vòng chơi (vòng 1 chia 1 lá, vòng 2 chia 2 lá... vòng 10 chia 10 lá).',
      'Đầu mỗi hiệp, cùng đếm 1-2-3 rồi giơ ngón tay dự đoán số ván mình sẽ thắng (Yo-Ho-Ho!).',
      'Đoán đúng số ván ăn điểm thưởng lớn, đoán sai bị trừ điểm nặng nề!'
    ],
    tags: ['Cướp biển', 'Đoán vòng', 'Tính toán', 'Hấp dẫn']
  },

  // ============================================
  // NHÓM 2: BOARD GAME (XÂY DỰNG, CHIẾN THUẬT, XÚC XẮC)
  // (ĐÚNG 10 GAME TRONG ẢNH NGƯỜI DÙNG GỬI)
  // ============================================
  {
    id: 'monopoly',
    name: 'Cờ Tỷ Phú',
    subName: 'Monopoly Classic',
    category: 'board',
    categoryLabel: 'Kinh Doanh Bất Động Sản',
    badge: 'HOT',
    badgeColor: 'bg-emerald-500 text-slate-950',
    players: '2 - 4 người',
    playtime: '20 - 45 phút',
    bgGradient: 'from-emerald-500 via-teal-600 to-green-700',
    iconEmoji: '🏙️',
    iconType: 'monopoly',
    playable: true,
    featured: true,
    description: 'Trò chơi cờ tỷ phú số 1 hành tinh! Đổ xúc xắc, mua đất phố phường Việt Nam, xây biệt thự và thu tiền thuê!',
    rules: [
      'Người chơi gieo 2 viên xúc xắc và di chuyển quân cờ theo chiều kim đồng hồ.',
      'Dẫm vào ô đất trống: Có quyền mua đất để sở hữu.',
      'Dẫm vào đất của người khác: Phải trả tiền thuê nhà theo giá trị bất động sản.',
      'Xây nhà và khách sạn khi đã sở hữu trọn bộ cùng màu để tăng tiền thuê gấp nhiều lần.',
      'Người cuối cùng không bị phá sản là Tỷ Phú chiến thắng!'
    ],
    tags: ['Mua đất', 'Tỷ phú', 'Xúc xắc', 'Kinh doanh']
  },
  {
    id: 'catan',
    name: 'Đảo Khai Hoang',
    subName: 'Settlers of Catan',
    category: 'board',
    categoryLabel: 'Chiến Thuật Khai Phá',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '3 - 4 người',
    playtime: '45 - 90 phút',
    bgGradient: 'from-sky-500 via-blue-600 to-indigo-700',
    iconEmoji: '🏝️',
    iconType: 'catan',
    playable: false,
    description: 'Thu thập Gỗ, Gạch, Lúa mì, Quặng và Cừu để xây dựng những con đường, làng mạc trù phú trên hòn đảo hoang sơ!',
    rules: [
      'Bản đồ tạo bởi các ô lục giác tài nguyên được đánh số từ 2 đến 12.',
      'Mỗi lượt, đổ 2 xúc xắc: Ô nào trùng số sẽ sản xuất tài nguyên cho làng mạc kế bên.',
      'Giao thương tài nguyên với người chơi khác hoặc cảng biển.',
      'Đạt 10 điểm chiến thắng đầu tiên (từ Làng, Thành phố, Con đường dài nhất) để thắng!'
    ],
    tags: ['Giao thương', 'Xây dựng', 'Khai hoang', 'Kinh điển']
  },
  {
    id: 'san-thu-ngan-ha',
    name: 'Săn Thú Ngân Hà',
    subName: 'Siêu Thú Ngân Hà',
    category: 'board',
    categoryLabel: 'Khám Phá Vũ Trụ',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 4 người',
    playtime: '25 - 40 phút',
    bgGradient: 'from-purple-600 via-violet-700 to-indigo-900',
    iconEmoji: '👾',
    iconType: 'san-thu',
    playable: false,
    description: 'Du hành giữa các vì sao, thu thập thức ăn và thuần hóa các sinh vật ngoài hành tinh kỳ diệu!',
    rules: [
      'Lắp ráp phi thuyền và khám phá các hành tinh chứa quái thú hiếm.',
      'Tích lũy năng lượng tinh thể để bắt thú và nâng cấp chỉ số trang bị.',
      'Sử dụng kỹ năng siêu thú để áp đảo các thợ săn không gian đối thủ.'
    ],
    tags: ['Vũ trụ', 'Quái thú', 'Pixel Art', 'Thu thập']
  },
  {
    id: 'camel-up',
    name: 'Đua Lạc Đà',
    subName: 'Camel Up',
    category: 'board',
    categoryLabel: 'Đua Thú Đặt Cược',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 6 người',
    playtime: '15 - 30 phút',
    bgGradient: 'from-amber-500 via-orange-500 to-yellow-600',
    iconEmoji: '🐪',
    iconType: 'camel-up',
    playable: true,
    featured: true,
    description: 'Trò chơi đua lạc đà điên rồ nhất thế giới! Các chú lạc đà có thể nhảy cõng nhau trên lưng và chạy ngược chiều!',
    rules: [
      'Mỗi chặng đua, lắc kim tự tháp để thả viên xúc xắc chỉ định lạc đà di chuyển.',
      'Nếu lạc đà nhảy vào ô đã có lạc đà khác, nó sẽ nhảy cõng lên lưng con đó!',
      'Đặt cược thông minh chú lạc đà nào về Nhất chặng hoặc về Bét chặng để kiếm nhiều tiền nhất.'
    ],
    tags: ['Lạc đà', 'Đặt cược', 'Kim tự tháp', 'Cười bể bụng']
  },
  {
    id: 'dracula',
    name: 'Đêm Ma Cà Rồng',
    subName: 'Dracula vs Van Helsing',
    category: 'board',
    categoryLabel: 'Đối Kháng 1vs1',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 người',
    playtime: '20 - 30 phút',
    bgGradient: 'from-purple-950 via-slate-900 to-indigo-950',
    iconEmoji: '🦇',
    iconType: 'dracula',
    playable: false,
    description: 'Cuộc đấu trí sinh tử giữa Chúa tể Ma Cà Rồng Dracula và Thợ săn huyền thoại Van Helsing tại thị trấn Whitby!',
    rules: [
      'Trò chơi đối kháng chính xác 2 người diễn ra qua 5 hiệp đấu.',
      'Dracula cố gắng biến toàn bộ cư dân một khu vực thành Ma cà rồng.',
      'Van Helsing tìm cách bắn hạ 4 mạng sống của Bá tước Dracula trước khi quá muộn.'
    ],
    tags: ['Ma cà rồng', 'Solo 1v1', 'Trinh thám', 'Căng thẳng']
  },
  {
    id: 'ticket-to-ride',
    name: 'Tàu Xuyên Việt',
    subName: 'Ticket to Ride Vietnam',
    category: 'board',
    categoryLabel: 'Mạng Lưới Đường Sắt',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 5 người',
    playtime: '30 - 60 phút',
    bgGradient: 'from-emerald-500 via-green-600 to-teal-700',
    iconEmoji: '🚂',
    iconType: 'ticket',
    playable: false,
    description: 'Nối các tuyến đường sắt từ Hà Nội, Huế, Đà Nẵng đến Sài Gòn, Cần Thơ để hoàn thành vé hành trình!',
    rules: [
      'Thu thập các thẻ toa tàu cùng màu sắc để chiếm giữ các tuyến đường sắt trên bản đồ.',
      'Hoàn thành các Thẻ Vé Tuyến Điểm (Destination Tickets) nối giữa 2 thành phố.',
      'Người có mạng lưới đường ray dài nhất và hoàn thành nhiều vé nhất sẽ giành điểm cao nhất.'
    ],
    tags: ['Xe lửa', 'Bản đồ', 'Du lịch', 'Chiến lược']
  },
  {
    id: 'chinatown',
    name: 'Chợ Lớn',
    subName: 'Chinatown',
    category: 'board',
    categoryLabel: 'Thương Trường Đàm Phán',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '3 - 5 người',
    playtime: '45 - 60 phút',
    bgGradient: 'from-amber-600 via-yellow-600 to-orange-700',
    iconEmoji: '🏮',
    iconType: 'chinatown',
    playable: false,
    description: 'Đỉnh cao của nghệ thuật đàm phán thương trường! Mua bán, sang nhượng mặt bằng kinh doanh tiệm giặt, nhà hàng!',
    rules: [
      'Bốc ngẫu nhiên các khu đất và các loại hình kinh doanh (Nhà hàng, Quán trà, Tiệm vàng, Giặt là).',
      'Tự do trao đổi, mặc cả, trả giá MỌI THỨ với người chơi khác: Tiền, đất, cửa hàng, lời hứa hẹn.',
      'Ghép các cửa hàng cùng loại liền kề nhau để tạo thành chuỗi cửa hàng sinh lời khủng khiếp!'
    ],
    tags: ['Đàm phán', 'Kinh doanh', 'Thương trường', 'Mặc cả']
  },
  {
    id: 'splendor',
    name: 'Buôn Ngọc',
    subName: 'Splendor',
    category: 'board',
    categoryLabel: 'Phát Triển Động Cơ',
    badge: 'HOT',
    badgeColor: 'bg-emerald-500 text-slate-950',
    players: '2 người (vs AI)',
    playtime: '10 - 20 phút',
    bgGradient: 'from-emerald-600 via-teal-700 to-cyan-800',
    iconEmoji: '💎',
    iconType: 'splendor',
    playable: true,
    description: 'Hóa thân thành các thương nhân Phục Hưng giàu có, khai thác mỏ ngọc và tài trợ cho các quý tộc danh giá!',
    rules: [
      'Lấy các thẻ chip ngọc quý (Kim cương, Sapphire, Ngọc lục bảo, Ruby, Mã não).',
      'Dùng ngọc để mua các thẻ phát triển mỏ và xưởng chế tác để nhận chiết khấu vĩnh viễn.',
      'Thu hút các Quý Tộc ghé thăm để nhận thêm 3 điểm uy tín.',
      'Người đầu tiên chạm mốc 15 điểm uy tín sẽ kích hoạt vòng cuối cùng.'
    ],
    tags: ['Đá quý', 'Engine Building', 'Thanh lịch', 'Nhẹ nhàng']
  },
  {
    id: 'fliptoons',
    name: 'Gánh Xiếc Thú',
    subName: 'Fliptoons Circus',
    category: 'board',
    categoryLabel: 'Xếp Hình Vui Nhộn',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 4 người',
    playtime: '15 - 25 phút',
    bgGradient: 'from-rose-500 via-pink-600 to-red-600',
    iconEmoji: '🐘',
    iconType: 'fliptoons',
    playable: false,
    description: 'Biểu diễn các tiết mục xiếc thăng bằng ngoạn mục cùng chú voi, chú gấu và các loài thú ngộ nghĩnh!',
    rules: [
      'Xếp chồng các con thú xiếc lên nhau theo thứ tự yêu cầu của khán giả.',
      'Khéo léo điều chỉnh độ cân bằng và phối hợp màu sắc để ghi điểm thưởng biểu diễn.',
      'Tránh làm đổ tháp xiếc nếu không muốn bị khán giả trừ điểm!'
    ],
    tags: ['Xiếc thú', 'Khéo léo', 'Gia đình', 'Dễ thương']
  },
  {
    id: 'pandemic',
    name: 'Đội Cứu Hộ',
    subName: 'Pandemic Classic',
    category: 'board',
    categoryLabel: 'Hợp Tác Sinh Tử',
    badge: 'MỚI',
    badgeColor: 'bg-emerald-500 text-white',
    players: '2 - 4 người',
    playtime: '45 phút',
    bgGradient: 'from-blue-600 via-cyan-600 to-teal-700',
    iconEmoji: '🛟',
    iconType: 'pandemic',
    playable: false,
    description: 'Trò chơi đồng đội hợp tác chống lại đại dịch toàn cầu! Cùng nhau tìm ra 4 phương thuốc chữa lành trước khi thế giới sụp đổ!',
    rules: [
      'Người chơi KHÔNG đấu đá nhau, mà cùng chung 1 đội chống lại trò chơi!',
      'Mỗi người đóng vai 1 chuyên gia: Bác sĩ, Nhà khoa học, Điều phối viên, Nhà nghiên cứu.',
      'Di chuyển giữa các thành phố trên thế giới để dập tắt các ổ dịch bùng phát.',
      'Thu thập đủ 5 thẻ cùng màu để tìm ra thuốc giải trị dứt điểm mầm bệnh.'
    ],
    tags: ['Đồng đội', 'Hợp tác', 'Cứu thế giới', 'Chiến thuật']
  }
];

export const GAME_CATEGORIES = [
  { id: 'all', label: 'Tất Cả Game', icon: '🎮' },
  { id: 'cards', label: '🃏 Bài & Thẻ Bài', icon: '🃏', count: 12 },
  { id: 'board', label: '🎲 Board Game', icon: '🎲', count: 11 },
  { id: 'playable', label: '⚡ Chơi Ngay (Playable)', icon: '⚡', count: 11 }
];
