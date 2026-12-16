import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

function updateFile(relPath, fn) {
  const fullPath = path.join(POKER_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    return;
  }
  const original = fs.readFileSync(fullPath, 'utf8');
  const updated = fn(original);
  if (original !== updated) {
    fs.writeFileSync(fullPath, updated, 'utf8');
    console.log(`[UPDATED] ${relPath}`);
  } else {
    console.log(`[NO CHANGE] ${relPath}`);
  }
}

// 1. worker/domain/config.ts
updateFile('worker/domain/config.ts', (content) => {
  return content
    .replace('export const MAX_STACK = 1000;', 'export const MAX_STACK = 100_000_000;')
    .replace(
      '`Starting stacks must be between ${MIN_STACK} and ${MAX_STACK} virtual chips.`',
      '`Số chip khởi đầu phải từ ${MIN_STACK} đến ${MAX_STACK.toLocaleString("vi-VN")} xu ảo.`'
    );
});

// 2. worker/domain/engine.ts
updateFile('worker/domain/engine.ts', (content) => {
  return content
    .replace('amount > 1000', 'amount > 100_000_000')
    .replace(
      '`Rebuy must be between ${state.config.startingStack} and 1000 virtual chips.`',
      '`Số chip nạp lại (rebuy) phải từ ${state.config.startingStack.toLocaleString("vi-VN")} đến 100.000.000 xu ảo.`'
    );
});

// 3. worker/routes/rooms.ts
updateFile('worker/routes/rooms.ts', (content) => {
  return content
    .replaceAll('.min(10).max(1000)', '.min(10).max(100_000_000)');
});

// 4. worker/domain/handRank.ts
updateFile('worker/domain/handRank.ts', (content) => {
  const targetCategory = `const CATEGORY_DISPLAY: Record<HandCategory, string> = {
  high_card: "High card",
  one_pair: "One pair",
  two_pair: "Two pair",
  three_of_a_kind: "Three of a kind",
  straight: "Straight",
  flush: "Flush",
  full_house: "Full house",
  four_of_a_kind: "Four of a kind",
  straight_flush: "Straight flush",
};`;

  const newCategory = `const CATEGORY_DISPLAY: Record<HandCategory, string> = {
  high_card: "Mậu thầu (High card)",
  one_pair: "Một đôi (One pair)",
  two_pair: "Hai đôi (Two pair)",
  three_of_a_kind: "Sám cô (Three of a kind)",
  straight: "Sảnh (Straight)",
  flush: "Thùng (Flush)",
  full_house: "Cù lũ (Full house)",
  four_of_a_kind: "Tứ quý (Four of a kind)",
  straight_flush: "Thùng phá sảnh (Straight flush)",
};`;

  let res = content.replace(targetCategory, newCategory);
  res = res.replace(
    'if (isRoyalFlush(hand)) return "Royal flush";',
    'if (isRoyalFlush(hand)) return "Thùng phá sảnh Hoàng gia (Royal flush)";'
  );
  return res;
});

// 5. worker/lib/configKv.ts
updateFile('worker/lib/configKv.ts', (content) => {
  return content
    .replace('tagline: "Your table. Your people."', 'tagline: "Bàn Poker của bạn. Bạn bè của bạn."')
    .replace('support: "Private poker nights, wherever everyone is."', 'support: "Tổ chức đêm Poker riêng tư cùng bạn bè mọi lúc mọi nơi."')
    .replace('chips: "Virtual chips only. No purchases or cash-out."', 'chips: "100% Xu ảo giải trí. Không nạp rút tiền thật."');
});

// 6. worker/index.ts
updateFile('worker/index.ts', (content) => {
  return content.replace('tagline: "Your table. Your people."', 'tagline: "Bàn Poker của bạn. Bạn bè của bạn."');
});

// 7. index.html
updateFile('index.html', (content) => {
  return content
    .replace('<html lang="en">', '<html lang="vi">')
    .replace(/<title>.*?<\/title>/, `<title>Poker Faces – Sảnh Poker Texas Hold'em (100% Xu Ảo)</title>`)
    .replace(
      'Poker Faces — private poker nights, wherever everyone is. Virtual chips only.',
      'Sảnh Poker Texas Hold\'em riêng tư cùng bạn bè. 100% Xu ảo giải trí miễn phí.'
    );
});

// 8. src/styles/global.css - make poker wide and spacious!
updateFile('src/styles/global.css', (content) => {
  return content.replace(
    '.app-shell {\n  width: min(1120px, calc(100% - 2rem));',
    '.app-shell {\n  width: min(1500px, calc(100% - 1.5rem));'
  );
});

// 9. src/App.tsx
updateFile('src/App.tsx', (content) => {
  let c = content;
  c = c.replace('tagline: "Your table. Your people."', 'tagline: "Bàn Poker của bạn. Bạn bè của bạn."');
  c = c.replace('support: "Private poker nights, wherever everyone is."', 'support: "Tổ chức đêm Poker riêng tư cùng bạn bè."');
  c = c.replace('chips: "Virtual chips only. No purchases or cash-out."', 'chips: "100% Xu ảo giải trí. Không nạp rút tiền thật."');
  c = c.replace('<p className="muted">Loading…</p>', '<p className="muted">Đang tải bàn Poker…</p>');
  c = c.replace('<p className="muted">Loading your table…</p>', '<p className="muted">Đang kết nối bàn Poker…</p>');
  c = c.replace('<option value="felt">Felt</option>', '<option value="felt">Nỉ Xanh Lá (Cổ điển)</option>');
  c = c.replace('<option value="midnight">Midnight</option>', '<option value="midnight">Đêm Huyền Bí</option>');
  c = c.replace('<option value="sunset">Sunset</option>', '<option value="sunset">Hoàng Hôn</option>');
  c = c.replace('{user.isGuest ? " · guest" : ""}', '{user.isGuest ? " · (Khách)" : ""}');
  c = c.replace('Sign out\n              </button>', 'Đăng xuất\n              </button>');
  c = c.replace('>Sign in<', '>Đăng nhập<');
  c = c.replace('>Continue as guest<', '>Chơi dạng Khách<');
  c = c.replace('>Sign up<', '>Đăng ký<');
  c = c.replace(
    'Poker Faces is open source (MIT). Virtual chips only.',
    'Poker Faces – Bàn Poker riêng tư cho bạn bè. ⚠️ 100% Xu ảo giải trí, không có giá trị tiền thật.'
  );
  return c;
});

// 10. src/features/lobby/HomePage.tsx
updateFile('src/features/lobby/HomePage.tsx', (content) => {
  let c = content;
  // Default values
  c = c.replace('const [name, setName] = useState("Friends table");', 'const [name, setName] = useState("Bàn Poker Bạn Bè");');
  c = c.replace('const [smallBlind, setSmallBlind] = useState(1);', 'const [smallBlind, setSmallBlind] = useState(250);');
  c = c.replace('const [startingStack, setStartingStack] = useState(100);', 'const [startingStack, setStartingStack] = useState(50000);');

  // Support reading displayName or name from query params for EduQuiz user
  const oldUrlEffect = `  useEffect(() => {
    const fromUrl = searchParams.get("invite");
    if (fromUrl) setInvite(fromUrl.trim().toUpperCase());
  }, [searchParams]);`;

  const newUrlEffect = `  useEffect(() => {
    const fromUrl = searchParams.get("invite");
    if (fromUrl) setInvite(fromUrl.trim().toUpperCase());
    const nameParam = searchParams.get("name") || searchParams.get("displayName");
    if (nameParam) setGuestName(nameParam.trim());
  }, [searchParams]);`;

  c = c.replace(oldUrlEffect, newUrlEffect);

  // Error messages in guest join
  c = c.replace('Enter a valid invite code (at least 4 characters).', 'Vui lòng nhập mã phòng hợp lệ (tối thiểu 4 ký tự).');
  c = c.replace('Enter a display name (at least 2 characters).', 'Vui lòng nhập tên hiển thị (tối thiểu 2 ký tự).');
  c = c.replace('"Could not create table."', '"Không thể tạo bàn chơi."');
  c = c.replace('"Could not ask to join."', '"Không thể gửi yêu cầu vào bàn."');
  c = c.replace('"Could not join as guest."', '"Không thể tham gia dạng khách."');

  // Hero section
  c = c.replace('>Sign up</Link>', '>Đăng ký</Link>');
  c = c.replace('>Sign in</Link>', '>Đăng nhập</Link>');
  c = c.replace('>Continue as guest</a>', '>Vào chơi dạng Khách</a>');
  c = c.replace('>Create your table</a>', '>Tạo bàn Poker mới</a>');
  c = c.replace('>Ask to join</a>', '>Yêu cầu vào bàn</a>');

  // Guest join panel
  c = c.replace('<h2>Join with an invite</h2>', '<h2>Tham gia bằng mã phòng</h2>');
  c = c.replace(
    'Friends can sit down with a display name only. Guest names are not accounts.',
    'Bạn bè có thể tham gia ngay chỉ với tên hiển thị. Tên khách không cần tạo tài khoản.'
  );
  c = c.replace('<h3 className="home-panel-title">Continue as guest</h3>', '<h3 className="home-panel-title">Tiếp tục với tư cách Khách</h3>');
  c = c.replace('<label htmlFor="guestInvite">Invite code</label>', '<label htmlFor="guestInvite">Mã phòng (Invite Code)</label>');
  c = c.replace('<label htmlFor="guestName">Display name</label>', '<label htmlFor="guestName">Tên hiển thị (Tài khoản EduQuiz)</label>');
  c = c.replace('placeholder="What friends call you"', 'placeholder="Tên bạn muốn hiển thị"');
  c = c.replace('{guestBusy ? "Joining…" : "Continue as guest"}', '{guestBusy ? "Đang vào…" : "Vào phòng chơi"}');
  c = c.replace(
    'Enter an invite code and display name to continue.',
    'Nhập mã phòng và tên hiển thị để tham gia.'
  );
  c = c.replace('Prefer a lasting handle? ', 'Muốn lưu tài khoản lâu dài? ');
  c = c.replace('>Sign up</Link>', '>Đăng ký</Link>');
  c = c.replace('>Sign in</Link>', '>Đăng nhập</Link>');

  // Create room panel
  c = c.replace('<h2>Take a seat</h2>', '<h2>Vào bàn Poker</h2>');
  c = c.replace(
    'Ask to join with your guest name. Register to host a table.',
    'Yêu cầu vào bàn bằng tên khách. Đăng ký tài khoản để làm chủ xị mở phòng riêng.'
  );
  c = c.replace(
    'Host a private table or join one with an invite code.',
    'Mở bàn Poker riêng hoặc tham gia bằng mã phòng.'
  );
  c = c.replace('<h3 className="home-panel-title">Create your table</h3>', '<h3 className="home-panel-title">Tạo bàn Poker mới</h3>');
  c = c.replace('<label htmlFor="roomName">Table name</label>', '<label htmlFor="roomName">Tên bàn chơi</label>');
  c = c.replace('<label htmlFor="sb">Small blind</label>', '<label htmlFor="sb">Mức cược Small Blind</label>');
  c = c.replace('Big blind is always {smallBlind * 2} (read-only).', 'Big blind luôn gấp đôi Small blind ({smallBlind * 2}).');
  c = c.replace('Starting stack (10–1000)', 'Số chip khởi đầu (Ví dụ: 50.000 xu ảo)');
  c = c.replace('max={1000}\n                    value={startingStack}', 'max={100000000}\n                    value={startingStack}');
  c = c.replace('>Create a room<', '>Tạo phòng chơi<');

  // Guest session & ask to join
  c = c.replace('<h3 className="home-panel-title">Guest session</h3>', '<h3 className="home-panel-title">Phiên chơi dạng Khách</h3>');
  c = c.replace('Signed in as <strong>{user.displayName}</strong> (guest). Guest names are not accounts.', 'Đang vào với tên <strong>{user.displayName}</strong> (Khách). Tên khách chưa lưu tài khoản.');
  c = c.replace('<Link to="/auth?mode=register">Create an account</Link> to host tables.', '<Link to="/auth?mode=register">Tạo tài khoản</Link> để làm chủ phòng mở bàn riêng.');
  c = c.replace('<h3 className="home-panel-title">Ask to join</h3>', '<h3 className="home-panel-title">Tham gia bàn chơi</h3>');
  c = c.replace('<label htmlFor="invite">Invite code</label>', '<label htmlFor="invite">Mã phòng</label>');
  c = c.replace('>Ask to join</button>', '>Yêu cầu vào bàn</button>');

  // My tables
  c = c.replace('<h2 id="my-tables">My tables</h2>', '<h2 id="my-tables">Bàn chơi của tôi</h2>');
  c = c.replace('Rooms you host or have a seat at.', 'Các phòng bạn làm chủ hoặc đang có chỗ ngồi.');
  c = c.replace('{r.isHost ? "Host" : "Player"}', '{r.isHost ? "Chủ phòng" : "Người chơi"}');

  // Next steps section
  c = c.replace('<h2 id="what-next">What to do next</h2>', '<h2 id="what-next">Hướng dẫn tiếp theo</h2>');
  c = c.replace(
    'A private digital table for friends — sign up, then create or join a room. Play-money Texas Hold\'em with virtual chips only.',
    'Bàn Poker kỹ thuật số riêng tư cho bạn bè — tạo phòng hoặc tham gia bằng mã. 100% Xu ảo Texas Hold\'em giải trí miễn phí.'
  );
  c = c.replace('<h3>Sign up</h3>', '<h3>1. Tạo tài khoản</h3>');
  c = c.replace('Create an account so you can host or take a seat at a table.', 'Tạo tài khoản để mở phòng riêng hoặc lưu thông tin chỗ ngồi.');
  c = c.replace('<h3>Create or join</h3>', '<h3>2. Mở phòng hoặc Tham gia</h3>');
  c = c.replace(
    'Hosts open a room and share an invite code. Guests ask to join and wait for approval.',
    'Chủ xị tạo phòng và gửi mã mời. Bạn bè nhập mã để xin vào bàn chơi.'
  );
  c = c.replace('<h3>Deal the next hand</h3>', '<h3>3. Bắt đầu chia bài</h3>');
  c = c.replace(
    'Once you have a seat, play continuous hands with your people — voice optional, chips always virtual.',
    'Khi mọi người đã ngồi vào bàn, chủ phòng bấm Chia bài. Trải nghiệm mượt mà, voice chat tiện lợi, 100% chip ảo giải trí!'
  );

  // How to play section
  c = c.replace('<h2 id="how-to-play">How to play</h2>', '<h2 id="how-to-play">Luật chơi Poker cơ bản</h2>');
  c = c.replace('Friendly Texas Hold\'em flow — enough to sit down and deal.', 'Các bước cơ bản trong một ván Texas Hold\'em tiêu chuẩn.');
  c = c.replace('<strong>Blinds</strong>', '<strong>Tiền mù (Blinds)</strong>');
  c = c.replace('Small and big blinds post. Big blind is always twice the small blind the host set.', 'Hai người bên trái Dealer đặt cược mù Small Blind và Big Blind bắt buộc.');
  c = c.replace('<strong>Hole cards</strong>', '<strong>Chia bài tẩy (Hole cards)</strong>');
  c = c.replace('Each player gets two private cards. No dealer hand.', 'Mỗi người nhận 2 lá bài tẩy bí mật.');
  c = c.replace('<strong>Betting rounds</strong>', '<strong>Các vòng cược (Preflop, Flop, Turn, River)</strong>');
  c = c.replace('Bet through preflop, flop (3), turn (1), and river (1) as the board builds.', 'Cược qua các vòng: Preflop, lật 3 lá Flop, 1 lá Turn và 1 lá River ở giữa bàn.');
  c = c.replace('<strong>Showdown</strong>', '<strong>Lật bài (Showdown)</strong>');
  c = c.replace(
    'Best five-card hand with hole cards and the board wins the pot. Next hand starts when you\'re ready.',
    'Bộ 5 lá mạnh nhất kết hợp từ bài tẩy và bài chung sẽ thắng toàn bộ Pot tiền thưởng.'
  );

  // Disclaimer banner in Home
  const disclaimerHtml = `
      <div style={{ textAlign: "center", padding: "1rem", margin: "1rem auto", maxWidth: 640, background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", borderRadius: "1rem", color: "#6ee7b7", fontSize: "0.85rem" }}>
        🪙 <strong>LƯU Ý GIẢI TRÍ:</strong> Toàn bộ Chip/Xu trên hệ thống hoàn toàn là <strong>XU ẢO GIẢI TRÍ 100%</strong>, không nạp rút, không có giá trị quy đổi tiền thật dưới mọi hình thức!
      </div>
  `;
  if (!c.includes('LƯU Ý GIẢI TRÍ')) {
    c = c.replace('</section>\n\n      {!user ? (', `</section>\n${disclaimerHtml}\n      {!user ? (`);
  }

  return c;
});

// 11. src/features/table/ActionDock.tsx
updateFile('src/features/table/ActionDock.tsx', (content) => {
  let c = content;
  c = c.replace('{ label: "½ Pot", amount: raiseBy(0.5) }', '{ label: "1/2 Pot", amount: raiseBy(0.5) }');
  c = c.replace('{ label: "Pot", amount: raiseBy(1) }', '{ label: "Cả Pot", amount: raiseBy(1) }');
  c = c.replace('{ label: "2× Pot", amount: raiseBy(2) }', '{ label: "2x Pot", amount: raiseBy(2) }');
  c = c.replace('{ label: "All-in", amount: maxTo }', '{ label: "Tất tay", amount: maxTo }');
  c = c.replace('`ALL-IN ${legal.callAmount}`', '`TẤT TAY ${legal.callAmount}`');
  c = c.replace('`CALL ${legal.callAmount}`', '`THEO ${legal.callAmount}`');
  c = c.replace(
    'To call {legal.canCall ? legal.callAmount : 0} · Pot {pot}',
    'Cần theo: {legal.canCall ? legal.callAmount : 0} · Tổng Pot: {pot}'
  );
  c = c.replace('>FOLD<', '>ÚP BÀI<');
  c = c.replace('>CHECK<', '>XEM<');
  c = c.replace(
    '{legal.canBet ? "BET" : "RAISE TO"} {raiseTo}',
    '{legal.canBet ? "CƯỢC" : "TỐ ĐẾN"} {raiseTo}'
  );
  c = c.replace('>ALL IN<', '>TẤT TAY<');
  return c;
});

// 12. src/features/table/TablePage.tsx
updateFile('src/features/table/TablePage.tsx', (content) => {
  let c = content;
  // Street labels
  c = c.replace('waiting: "Waiting to deal",', 'waiting: "Chờ chia bài",');
  c = c.replace('preflop: "Preflop",', 'preflop: "Vòng Preflop",');
  c = c.replace('flop: "Flop",', 'flop: "Vòng Flop",');
  c = c.replace('turn: "Turn",', 'turn: "Vòng Turn",');
  c = c.replace('river: "River",', 'river: "Vòng River",');
  c = c.replace('showdown: "Showdown",', 'showdown: "Lật bài (Showdown)",');

  // Status chip
  c = c.replace('<span className="table-status-chip">Virtual chips only</span>', '<span className="table-status-chip">100% Xu ảo giải trí</span>');
  c = c.replace('<span className="table-status-chip">Spectating</span>', '<span className="table-status-chip">Đang xem</span>');
  c = c.replace('>Paused</span>', '>Tạm dừng</span>');

  // Toolbar buttons
  c = c.replace('>Deal next hand<', '>Chia bài ván mới<');
  c = c.replace('{askedToStart ? "Asked host" : "Ask host to start"}', '{askedToStart ? "Đã giục chủ phòng" : "Giục chủ phòng chia bài"}');
  c = c.replace('{view?.paused ? "Resume" : "Pause"}', '{view?.paused ? "Tiếp tục" : "Tạm dừng"}');
  c = c.replace('>Rabbit hunt<', '>Xem bài nọc (Rabbit)<');
  c = c.replace('{isHost ? "Lobby" : "Leave"}', '{isHost ? "Về sảnh" : "Rời bàn"}');
  c = c.replace('>Back to lobby<', '>Về sảnh chính<');

  // Host buttons & approvals
  c = c.replace('>Add bot<', '>Thêm Bot AI<');
  c = c.replace('>Fill with bots<', '>Thêm đầy Bot AI<');
  c = c.replace('>Remove bot<', '>Xóa Bot<');
  c = c.replace('>Seat<', '>Cho ngồi<');
  c = c.replace('>Spectate<', '>Cho xem<');
  c = c.replace('>Decline<', '>Từ chối<');
  c = c.replace('>Rebuy stack<', '>Nạp lại chip (50.000)<');
  c = c.replace('>Make host<', '>Chuyển chủ phòng<');
  c = c.replace('>Kick<', '>Đuổi khỏi bàn<');
  c = c.replace('>Rebuy<', '>Nạp chip<');

  // Between hands text
  c = c.replace('Hand #${view.handNumber} complete', 'Ván #${view.handNumber} hoàn tất');
  c = c.replace('"Waiting to deal"', '"Chờ chủ phòng chia bài"');
  c = c.replace(
    'Need at least two seated players with chips before the host can deal.',
    'Cần ít nhất 2 người chơi có chip ngồi vào bàn để bắt đầu.'
  );
  c = c.replace(
    'Everyone is ready when you are — deal the next hand.',
    'Mọi người đã sẵn sàng — bấm Chia bài để bắt đầu.'
  );
  c = c.replace(
    'Host has been asked to deal. Hang tight.',
    'Đã giục chủ phòng chia bài. Vui lòng chờ một chút.'
  );
  c = c.replace(
    'Waiting for the host to deal the next hand.',
    'Đang chờ chủ phòng bắt đầu chia bài...'
  );

  // Desktop action buttons
  c = c.replace('>Fold</button>', '>Úp bài</button>');
  c = c.replace('>Check</button>', '>Xem</button>');
  c = c.replace('`All-in ${legal.callAmount}`', '`Tất tay ${legal.callAmount}`');
  c = c.replace('`Call ${legal.callAmount}`', '`Theo ${legal.callAmount}`');
  c = c.replace('{legal.canBet ? "Bet" : "Raise to"} {raiseTo}', '{legal.canBet ? "Cược" : "Tố đến"} {raiseTo}');
  c = c.replace('>All-in</button>', '>Tất tay</button>');

  // Chat
  c = c.replace('<strong>Table chat</strong>', '<strong>Trò chuyện bàn chơi</strong>');
  c = c.replace('placeholder="Say something"', 'placeholder="Nhập tin nhắn..."');
  c = c.replace('>Send</button>', '>Gửi</button>');

  // Side actions
  c = c.replace('{mySeat?.status === "sitting_out" ? "I am back" : "Sit out / away"}', '{mySeat?.status === "sitting_out" ? "Tôi đã trở lại" : "Tạm vắng mặt"}');
  c = c.replace('{showHistory ? "Hide hand history" : "Hand history"}', '{showHistory ? "Ẩn lịch sử ván" : "Xem lịch sử ván bài"}');
  c = c.replace('{showLedger ? "Hide ledger" : "Session ledger"}', '{showLedger ? "Ẩn bảng tổng kết" : "Bảng tổng kết phiên"}');
  c = c.replace('<strong>Table rules</strong>', '<strong>Cài đặt bàn chơi</strong>');
  c = c.replace('<label htmlFor="editSb">Small blind</label>', '<label htmlFor="editSb">Mức cược Small Blind</label>');
  c = c.replace('<label htmlFor="editStack">Starting stack</label>', '<label htmlFor="editStack">Số chip khởi đầu</label>');
  c = c.replace('max={1000}\n                  value={editStack}', 'max={100000000}\n                  value={editStack}');
  c = c.replace('<label htmlFor="editCap">Pot-cap multiplier</label>', '<label htmlFor="editCap">Giới hạn Pot (hệ số)</label>');
  c = c.replace('>Save rules</button>', '>Lưu cài đặt</button>');

  return c;
});

// 13. src/features/table/HandHistoryPanel.tsx
updateFile('src/features/table/HandHistoryPanel.tsx', (content) => {
  let c = content;
  c = c.replace('<strong>Hand history</strong>', '<strong>Lịch sử ván bài</strong>');
  c = c.replace('Archived showdowns from this table (play-money chips only).', 'Các ván bài đã kết thúc (100% xu ảo giải trí).');
  c = c.replace('No archived hands yet. Finish a hand to see it here.', 'Chưa có ván bài nào. Kết thúc một ván để xem lại tại đây.');
  c = c.replace('Loading replay…', 'Đang tải xem lại…');
  c = c.replace('Replay · Hand #{selected}', 'Xem lại · Ván #{selected}');
  c = c.replace('Winner pot {w.potIndex + 1}:', 'Thắng pot {w.potIndex + 1}:');
  c = c.replace('chips\n                {w.hand?.label', 'chip\n                {w.hand?.label');
  return c;
});

// 14. src/features/table/WinCelebration.tsx
updateFile('src/features/table/WinCelebration.tsx', (content) => {
  let c = content;
  c = c.replace('? "Split pots"\n      : (primary?.label ?? "Winner")', '? "Chia đều pots"\n      : (primary?.label ?? "Chiến thắng")');
  c = c.replace(': (primary?.label ?? "Winner");', ': (primary?.label ?? "Chiến thắng");');
  c = c.replace('const potName = p.potIndex === 0 ? "Main pot" : `Side pot ${p.potIndex}`;', 'const potName = p.potIndex === 0 ? "Pot chính" : `Pot phụ ${p.potIndex}`;');
  c = c.replace('const rank = p.label ?? "takes it";', 'const rank = p.label ?? "thắng pot";');
  return c;
});

// 15. src/features/voice/VoicePanel.tsx
updateFile('src/features/voice/VoicePanel.tsx', (content) => {
  let c = content;
  c = c.replace('<strong>Voice</strong>', '<strong>Trò chuyện âm thanh (Voice)</strong>');
  c = c.replace('{busy ? "Connecting…" : "Enable voice"}', '{busy ? "Đang kết nối…" : "Bật micro đàm thoại"}');
  c = c.replace('{muted ? "Unmute" : "Mute"}', '{muted ? "Bật mic" : "Tắt mic"}');
  c = c.replace('>Leave voice<', '>Rời kênh thoại<');
  return c;
});

console.log('--- ALL UPDATES COMPLETED SUCCESSFULLY ---');
