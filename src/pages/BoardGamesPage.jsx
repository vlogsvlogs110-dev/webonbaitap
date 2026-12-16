import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Users,
  Clock,
  Play,
  ArrowLeft,
  Info,
  X,
  Heart,
  Search,
  Send,
  CheckCircle2,
  Flame,
  Zap,
  Swords
} from 'lucide-react';
import { BOARD_GAMES, GAME_CATEGORIES } from '../data/boardGamesData';
import { sound } from '../utils/sound';
import { socialManager } from '../utils/social';
import TienLenGame from '../components/boardgames/TienLenGame';
import MonopolyGame from '../components/boardgames/MonopolyGame';
import UnoGame from '../components/boardgames/UnoGame';
import ExplodingKittensGame from '../components/boardgames/ExplodingKittensGame';
import CamelUpGame from '../components/boardgames/CamelUpGame';
import WerewolfGame from '../components/boardgames/WerewolfGame';
import BlackjackGame from '../components/boardgames/BlackjackGame';
import SplendorGame from '../components/boardgames/SplendorGame';
import BauCuaGame from '../components/boardgames/BauCuaGame';
import BaiCaoGame from '../components/boardgames/BaiCaoGame';
import MatchmakingModal from '../components/boardgames/MatchmakingModal';
import PokerClubPage from './PokerClubPage';

export default function BoardGamesPage({
  currentUser,
  onOpenAuthModal,
  onGoHome,
  onNavigatePractice
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGameId, setActiveGameId] = useState(null);
  const [detailModalGame, setDetailModalGame] = useState(null);
  const [matchmakingGame, setMatchmakingGame] = useState(null);
  const [matchPlayers, setMatchPlayers] = useState(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Phát Live Screen trạng thái đang chơi game nào
  useEffect(() => {
    const game = BOARD_GAMES.find(g => g.id === activeGameId);
    socialManager?.setLiveScreen?.({
      mode: activeGameId ? 'boardgame' : 'home',
      gameName: game ? game.name : 'Sảnh Board Game & Bài'
    });
  }, [activeGameId]);

  // Render các màn chơi trực tiếp
  if (activeGameId === 'tien-len') return <TienLenGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'ma-soi') return <WerewolfGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'xi-dach') return <BlackjackGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'bai-cao') return <BaiCaoGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'bau-cua') return <BauCuaGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'splendor') return <SplendorGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'monopoly') {
    const mGame = BOARD_GAMES.find(g => g.id === 'monopoly');
    return (
      <>
        <MonopolyGame
          currentUser={currentUser}
          onBack={() => { setActiveGameId(null); setMatchPlayers(null); }}
          matchPlayers={matchPlayers}
          onOpenMatchmaking={() => setMatchmakingGame(mGame)}
        />
        <MatchmakingModal
          isOpen={!!matchmakingGame}
          game={matchmakingGame}
          currentUser={currentUser}
          onClose={() => setMatchmakingGame(null)}
          onStartMatch={(playersList) => {
            const targetId = matchmakingGame.id;
            setMatchPlayers(playersList);
            setMatchmakingGame(null);
            setActiveGameId(targetId);
          }}
        />
      </>
    );
  }
  if (activeGameId === 'uno') return <UnoGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'meo-no') return <ExplodingKittensGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'camel-up') return <CamelUpGame currentUser={currentUser} onBack={() => setActiveGameId(null)} />;
  if (activeGameId === 'poker') {
    return (
      <PokerClubPage
        currentUser={currentUser}
        onOpenAuthModal={onOpenAuthModal}
        onGoHome={() => setActiveGameId(null)}
        onNavigatePractice={onNavigatePractice}
      />
    );
  }

  // Lọc game theo danh mục & tìm kiếm
  const filterGames = (list) => {
    return list.filter(g => {
      if (selectedCategory === 'cards' && g.category !== 'cards') return false;
      if (selectedCategory === 'board' && g.category !== 'board') return false;
      if (selectedCategory === 'playable' && !g.playable) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          g.name.toLowerCase().includes(q) ||
          g.subName.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  };

  const cardGames = filterGames(BOARD_GAMES.filter(g => g.category === 'cards'));
  const boardGames = filterGames(BOARD_GAMES.filter(g => g.category === 'board'));
  const spotlightGames = BOARD_GAMES.filter(g => ['tien-len', 'ma-soi', 'monopoly', 'uno'].includes(g.id));

  const handleOpenGame = (game) => {
    sound.playClick();
    setDetailModalGame(game);
  };

  const handleStartPlay = (game) => {
    sound.playStreak();
    setDetailModalGame(null);
    setActiveGameId(game.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendFeedback = (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    sound.playStreak();
    setFeedbackSent(true);
    setTimeout(() => {
      setFeedbackSent(false);
      setFeedbackText('');
      setShowFeedbackModal(false);
    }, 1800);
  };

  // Render 1 ô Game Icon phong cách Squircle cao cấp giống ảnh mẫu
  const renderGameCard = (game) => (
    <button
      key={game.id}
      type="button"
      onClick={() => handleOpenGame(game)}
      className="group flex flex-col items-center text-center focus:outline-none w-full"
    >
      {/* Squircle Icon Box */}
      <div className="relative mb-2.5">
        <div className={`absolute inset-1 rounded-[24px] bg-gradient-to-br ${game.bgGradient} blur-md opacity-30 group-hover:opacity-75 transition-opacity duration-300`} />

        <div
          className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-[26px] bg-gradient-to-br ${game.bgGradient} shadow-xl group-hover:shadow-2xl group-hover:-translate-y-2 group-active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white/40 overflow-hidden`}
        >
          {/* Bóng kính phản quang 3D */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 via-white/10 to-transparent pointer-events-none" />
          <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-white/10 blur-md pointer-events-none" />

          <span className="text-4xl sm:text-5xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)] group-hover:scale-110 transition-transform duration-300">
            {game.iconEmoji}
          </span>
        </div>

        {/* Badge MỚI / HOT ở góc trên trái */}
        {game.badge && (
          <span
            className={`absolute -top-2 -left-2 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-lg border border-white/60 ${game.badgeColor}`}
          >
            {game.badge}
          </span>
        )}

        {/* Badge CHƠI NGAY ở góc dưới phải */}
        {game.playable && (
          <span
            className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full bg-slate-950/95 text-emerald-400 border border-emerald-400/80 text-[9px] font-black shadow-lg flex items-center gap-0.5 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors"
            title="Chơi trực tiếp ngay trên web"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>CHƠI</span>
          </span>
        )}
      </div>

      {/* Tên Game & Phụ đề */}
      <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
        {game.name}
      </div>
      <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 leading-tight line-clamp-1 mt-0.5">
        ({game.subName})
      </div>
    </button>
  );

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-8 animate-fade-in">
      
      {/* ==============================================
          HERO BANNER ĐẲNG CẤP GAMING LOUNGE
          ============================================== */}
      <div className="rounded-[32px] bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-white p-6 sm:p-9 shadow-2xl border border-white/10 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-black uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>EDUQUIZ ARCADE • 23+ TRÒ CHƠI GIẢI TRÍ</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-indigo-300 bg-clip-text text-transparent">
                Bài Tiến Lên, Ma Sói
              </span>{' '}
              &amp; Board Game Club
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Xả stress cực đã sau giờ ôn thi! Đánh <strong>Tiến Lên Miền Nam</strong> chặt heo, đấu trí <strong>Ma Sói Làng Vũ Đại</strong>, lắc xúc xắc <strong>Cờ Tỷ Phú</strong>, <strong>UNÔ</strong>, <strong>Mèo Nổ</strong> &amp; <strong>Xì Dách</strong> trực tiếp không cần cài đặt!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setActiveGameId('tien-len')}
              className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/25 flex items-center gap-2 transition active:scale-95"
            >
              <span>🃏 Chơi Tiến Lên</span>
            </button>
            <button
              onClick={() => setActiveGameId('ma-soi')}
              className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:brightness-110 text-white font-black text-xs sm:text-sm shadow-xl shadow-purple-500/30 flex items-center gap-2 transition active:scale-95"
            >
              <span>🐺 Chơi Ma Sói</span>
            </button>
            <button
              onClick={onGoHome}
              className="px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Trang chủ</span>
            </button>
          </div>
        </div>
      </div>

      {/* ==============================================
          SPOTLIGHT: 4 GAME CHƠI NGAY HOT NHẤT
          ============================================== */}
      {selectedCategory === 'all' && !searchQuery.trim() && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500 animate-pulse" />
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">
                Siêu Phẩm Đang Hot (Chơi Ngay)
              </h2>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> 11 Game Playable
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {spotlightGames.map((g) => (
              <div
                key={g.id}
                onClick={() => handleStartPlay(g)}
                className={`group cursor-pointer rounded-3xl bg-gradient-to-br ${g.bgGradient} p-4 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-white/25 relative overflow-hidden flex flex-col justify-between min-h-[145px]`}
              >
                <div className="absolute -right-4 -bottom-4 text-7xl opacity-20 group-hover:scale-125 group-hover:rotate-12 transition-transform pointer-events-none">
                  {g.iconEmoji}
                </div>

                <div className="flex items-start justify-between gap-2 relative z-10">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl drop-shadow-md">{g.iconEmoji}</span>
                    <div>
                      <div className="font-black text-sm leading-tight">{g.name}</div>
                      <div className="text-[10px] text-white/80 font-medium">{g.players} • {g.playtime}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-black/35 text-[9px] font-black uppercase">
                    {g.badge}
                  </span>
                </div>

                <p className="text-[11px] text-white/90 line-clamp-2 my-2 relative z-10">
                  {g.description}
                </p>

                <div className="flex items-center justify-between pt-1 relative z-10">
                  <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded-lg">
                    {g.categoryLabel}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-white text-slate-950 font-black text-[11px] shadow-md group-hover:bg-amber-300 transition-colors flex items-center gap-1">
                    <Play className="w-3 h-3 fill-slate-950" /> Chơi ngay
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==============================================
          THANH LỌC & TÌM KIẾM
          ============================================== */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/70 dark:bg-slate-900/70 p-2.5 rounded-3xl border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {GAME_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{cat.label}</span>
              {cat.count && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {cat.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm Tiến Lên, Ma Sói, Catan..."
            className="w-full pl-9 pr-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 text-xs text-slate-900 dark:text-white focus:outline-none transition"
          />
        </div>
      </div>

      {/* ==============================================
          NHÓM 1: GAME BÀI & THẺ BÀI
          ============================================== */}
      {cardGames.length > 0 && (
        <section className="p-5 sm:p-6 rounded-[32px] bg-gradient-to-br from-rose-50/80 via-white to-amber-50/70 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-purple-950/30 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🃏</span>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                Game bài &amp; Thẻ bài Party
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {cardGames.length} game • dân gian, ẩn vai Ma Sói, đấu trí
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-4 sm:gap-6">
            {cardGames.map(renderGameCard)}
          </div>
        </section>
      )}

      {/* ==============================================
          NHÓM 2: BOARD GAME (10 GAME Y HỆT ẢNH)
          ============================================== */}
      {boardGames.length > 0 && (
        <section className="p-5 sm:p-6 rounded-[32px] bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/70 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-emerald-950/20 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🎲</span>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                Board game
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {boardGames.length} game • xây dựng, chiến thuật, xúc xắc
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-4 sm:gap-6">
            {boardGames.map(renderGameCard)}

            {/* Ô "Sắp có thêm... Góp ý game mới" */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setShowFeedbackModal(true);
              }}
              className="group flex flex-col items-center text-center focus:outline-none w-full"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[26px] border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/40 group-hover:border-rose-400 group-hover:bg-rose-50 dark:group-hover:bg-rose-950/30 transition-all duration-300 flex items-center justify-center mb-2.5 shadow-sm group-hover:-translate-y-1.5">
                <div className="w-11 h-11 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                </div>
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-700 dark:text-slate-300 leading-tight">
                Sắp có thêm...
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 leading-tight mt-0.5">
                Góp ý game mới
              </div>
            </button>
          </div>
        </section>
      )}

      {/* ==============================================
          MODAL CHI TIẾT GAME & LUẬT CHƠI
          ============================================== */}
      {detailModalGame && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setDetailModalGame(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`p-6 bg-gradient-to-br ${detailModalGame.bgGradient} text-white flex items-start justify-between relative overflow-hidden`}>
              <div className="absolute -right-6 -bottom-6 text-8xl opacity-15 pointer-events-none">
                {detailModalGame.iconEmoji}
              </div>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-4xl shadow-lg">
                  {detailModalGame.iconEmoji}
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider bg-black/30 px-2.5 py-0.5 rounded-full inline-block mb-1">
                    {detailModalGame.categoryLabel}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black leading-tight">{detailModalGame.name}</h3>
                  <p className="text-xs text-white/85 font-medium">({detailModalGame.subName})</p>
                </div>
              </div>
              <button
                onClick={() => setDetailModalGame(null)}
                className="p-1.5 rounded-xl bg-black/25 hover:bg-black/40 text-white transition relative z-10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <Users className="w-3.5 h-3.5 text-indigo-500" />
                  {detailModalGame.players}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <Clock className="w-3.5 h-3.5 text-emerald-500" />
                  {detailModalGame.playtime}
                </span>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {detailModalGame.description}
              </p>

              <div className="space-y-2 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80">
                <div className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <Info className="w-4 h-4" />
                  <span>Luật chơi tóm tắt:</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {detailModalGame.rules.map((r, idx) => (
                    <li key={idx} className="leading-relaxed">{r}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {detailModalGame.tags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setDetailModalGame(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              >
                Đóng
              </button>

              {detailModalGame.playable ? (
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => {
                      const g = detailModalGame;
                      setDetailModalGame(null);
                      setMatchmakingGame(g);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 text-white font-black text-xs sm:text-sm shadow-lg flex items-center gap-1.5 transition active:scale-95"
                  >
                    <Swords className="w-4 h-4" />
                    <span>Ghép Trận Online</span>
                  </button>
                  <button
                    onClick={() => handleStartPlay(detailModalGame)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-1.5 transition active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    <span>CHƠI NGAY!</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setDetailModalGame(null);
                    setShowFeedbackModal(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Sắp ra mắt • Bình chọn ưu tiên</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL GÓP Ý GAME MỚI */}
      {showFeedbackModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowFeedbackModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 shadow-2xl space-y-4 animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <span>Góp ý thêm Game Mới</span>
              </h3>
              <button onClick={() => setShowFeedbackModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {feedbackSent ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <div className="font-black text-slate-900 dark:text-white">Đã ghi nhận góp ý của bạn!</div>
                <p className="text-xs text-slate-500">Admin sẽ ưu tiên cập nhật game bạn yêu cầu sớm nhất.</p>
              </div>
            ) : (
              <form onSubmit={handleSendFeedback} className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Bạn muốn chơi thêm game nào (vd: Phỏm, Sâm Lốc, Catan, Splendor, Tam Quốc Sát...)?
                </p>
                <textarea
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Nhập tên trò chơi bạn muốn đề xuất..."
                  className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-rose-600 hover:brightness-110 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi đề xuất cho Admin</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL GHÉP TRẬN ONLINE & TẠO PHÒNG MỜI BẠN */}
      <MatchmakingModal
        isOpen={!!matchmakingGame}
        game={matchmakingGame}
        currentUser={currentUser}
        onClose={() => setMatchmakingGame(null)}
        onStartMatch={(playersList) => {
          const targetId = matchmakingGame.id;
          setMatchPlayers(playersList);
          setMatchmakingGame(null);
          setActiveGameId(targetId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
