/* =====================================================================
 * CẤU HÌNH CÁ NHÂN HÓA (BRO CÓ THỂ SỬA DỄ DÀNG Ở ĐÂY)
 * ===================================================================== */
const CONFIG = {
  // Mật khẩu 4 số để mở khóa (sinh nhật em: 01/05)
  passcode: "0105",
  pinHint: "Là ngày mà đôi ta chào đời 🎂✨",

  // Dòng chữ hiển thị ở trung tâm trái tim (sinh nhật) & dấu sáp phong bì (ngày đầu làm quen)
  centerLabel: "01 · 05",
  sealLabel: "05·10",

  // (Tùy chọn) Ngày bắt đầu yêu nhau dạng "YYYY-MM-DD" để đếm số ngày bên nhau
  // Ví dụ: "2024-05-01". Để "" sẽ tự đếm ngược tới Giáng sinh / Năm mới.
  loveStartDate: "",

  // Tiêu đề màn khóa
  lockTitle: "Nhập pass nha",

  // 3 câu mở màn điện ảnh (Chương 2)
  introLines: [
    "Từ ngày đầu tiên mình làm quen — 05/10...",
    "Đến mùa đông lạnh giá năm nay, có một điều ấm áp anh muốn gửi em...",
    "Nơi tình yêu bắt đầu — 05 · 10 ❤️",
  ],

  // 3 hộp quà bí mật dưới gốc cây thông (Chương 3)
  secretGifts: [
    {
      icon: "🎁",
      label: "Quà #1",
      title: "Nụ cười của em",
      message:
        "Mỗi lần mệt mỏi, chỉ cần thấy em cười hay nghe giọng em thôi là mọi áp lực trong anh tan biến hết.",
    },
    {
      icon: "✨",
      label: "Quà #2",
      title: "Ấm áp mùa đông",
      message:
        "Trời Noel có lạnh đến mấy cũng chẳng sao, vì có em bên cạnh đã là chiếc áo ấm nhất của anh rồi.",
    },
    {
      icon: "💝",
      label: "Quà #3",
      title: "Từ ngày 05/10 ấy",
      message:
        "Cảm ơn ngày 05/10 đã cho anh cơ hội làm quen với em. Không chỉ Noel năm nay, mà còn rất nhiều mùa Giáng sinh sau nữa, anh vẫn muốn được nắm tay đi cùng em.",
    },
  ],

  // Thiệp 3 trang sau khi mở dấu sáp phong bì (Chương 4)
  letterPages: [
    {
      title: "Gửi Em Yêu Của Anh",
      type: "typewriter",
      body:
        "Noel này chẳng ước gì cao sang, chỉ mong những mùa đông sau này, khi gió lạnh ùa về, người nắm chặt tay anh vẫn luôn là em. Chúc em một đêm Giáng sinh ngọt ngào như chính nụ cười của em vậy. Yêu em!",
    },
    {
      title: "5 Điều Anh Thích Ở Em",
      type: "list",
      items: [
        "1. Nụ cười làm sáng cả ngày dài của anh ✨",
        "2. Cách em quan tâm bằng những điều nhỏ xíu 💕",
        "3. Giọng nói dịu dàng mỗi lúc anh thấy mệt 🎧",
        "4. Sự ấm áp khiến mùa đông không còn lạnh ❄️",
        "5. Vì em luôn là chính em — đặc biệt nhất ❤️",
      ],
    },
    {
      title: "Lời Hứa Mùa Đông",
      type: "closing",
      body:
        "Dù ngoài kia có bận rộn hay đổi thay thế nào, anh vẫn mong mỗi khi em cần một nơi bình yên để tựa vào, nơi đó sẽ luôn có anh. Cảm ơn em vì đã xuất hiện và làm cuộc sống của anh dịu dàng hơn rất nhiều.",
      signature: "— Người luôn thương em 🤍",
    },
  ],

  // 3 gợi ý điều ước nhanh cho màn thả đèn trời (Chương 5)
  wishPresets: [
    "Mãi bên nhau thật hạnh phúc 💕",
    "Một năm mới thật bình an ✨",
    "Mùa đông nào cũng có anh ❄️",
  ],

  // Dòng chữ nhỏ dưới trái tim (Chương 6)
  heartCaption: "Merry Christmas ✨",

  // 20 lời nhắn ngọt ngào hiện ra khi chạm vào từng ô trái tim (Chương 6)
  sweetNotes: [
    "Mùa đông có em là ấm nhất ❄️",
    "Cảm ơn em đã đến bên anh ✨",
    "Em luôn là điều tuyệt nhất 💕",
    "Nhớ em mỗi khi tuyết rơi 🤍",
    "Nụ cười của em làm anh tan chảy 😊",
    "Hẹn nhau thêm thật nhiều mùa Noel nữa nhé 🎄",
    "Bên em là nơi anh thấy bình yên nhất 🌙",
    "Chúc em luôn vui vẻ và được yêu thương ❤️",
    "01/05 — ngày đôi ta cùng chào đời 🎂✨",
    "Anh thích cách em luôn ở cạnh anh 💫",
    "Em ơi, hôm nay em dễ thương lắm đó 🥰",
    "Ước gì lúc này được nắm tay em 🤍",
    "Thế giới rộng lớn, nhưng anh chỉ cần em 💖",
    "Mọi bài hát buồn đều dịu đi khi có em 🎵",
    "Cứ mỉm cười thật nhiều nha công chúa ✨",
    "Có em rồi, mùa đông nào cũng ngọt ngào 🍫",
    "Gửi em một nghìn cái ôm ấm áp 🫂",
    "Thương em nhiều hơn hôm qua một chút 💕",
    "05/10 — ngày đầu làm quen, nơi tình yêu bắt đầu ❤️",
    "Giáng sinh an lành nhé, người anh yêu 🎅",
  ],

  // Thông tin nhạc nền: Nơi Tình Yêu Bắt Đầu – Bùi Anh Tuấn
  songTitle: "Nơi Tình Yêu Bắt Đầu",
  musicSrc: "./audio/noi-tinh-yeu-bat-dau.mp3",

  // Lyric đồng bộ theo file MP3 hiện có (chorus: true sẽ tăng tuyết & ánh sáng cực quang)
  syncedLyrics: [
    { time: 0, text: "", chorus: false },
    { time: 14.8, text: "Ta quen nhau đã bao lâu rồi, hỡi đêm, đêm có hay...", chorus: false },
    { time: 23.2, text: "Mà giọt buồn hoài vương trên môi mặn đắng...", chorus: false },
    { time: 31.8, text: "Ta quen nhau đã bao lâu rồi, hỡi đêm sao vẫn mãi đêm dài...", chorus: false },
    { time: 40.0, text: "Để mình ta với con tim khô cằn giá băng...", chorus: false },
    { time: 46.0, text: "Này mùa đông ơi xin hãy làm tuyết rơi, để trắng lối em anh về ❄️", chorus: true },
    { time: 54.0, text: "Này mùa đông ơi xin hãy làm tuyết rơi, để anh biết em cần anh 💕", chorus: true },
    { time: 62.0, text: "Và thời gian ơi xin hãy ngừng chốn đây, để những dấu yêu đong đầy...", chorus: true },
    { time: 70.0, text: "Một vòng tay em khao khát một giấc mơ... Anh đã yêu em người ơi ❤️", chorus: true },
    { time: 80.0, text: "♪ Nơi Tình Yêu Bắt Đầu ♪", chorus: false },
    { time: 88.0, text: "Này mùa đông ơi xin hãy làm tuyết rơi, để trắng lối em anh về ❄️✨", chorus: true },
    { time: 96.0, text: "Này mùa đông ơi xin hãy làm tuyết rơi, để anh biết em cần anh 💕", chorus: true },
    { time: 103.5, text: "Và thời gian ơi xin hãy ngừng chốn đây, để những dấu yêu đong đầy...", chorus: true },
    { time: 111.0, text: "Một vòng tay anh khao khát một giấc mơ... Anh đã yêu em người ơi ❤️", chorus: true },
    { time: 125.0, text: "Merry Christmas — Nơi tình yêu bắt đầu ✨", chorus: false },
  ],

  // Nội dung bí mật dưới Thẻ Cào Nhũ Vàng (Chương 6 - nút 🎫)
  scratchPrize: {
    badge: "05/10 — 01/05",
    title: "1 buổi hẹn hò Noel siêu ấm + 1 điều ước bất kỳ em chọn",
    sub: "Hiệu lực: Mãi mãi ♾️ · Dành riêng cho em",
  },

  // Ảnh ở giữa trái tim (tùy chọn): để "" sẽ hiện trái tim pha lê phát sáng
  centerPhoto: "",

  // Danh sách ảnh phụ ghép thành hình trái tim (tùy chọn): để [] sẽ hiện trái tim lấp lánh
  galleryPhotos: [],
};

/* =====================================================================
 * KHỞI TẠO PHẦN TỬ & TRẠNG THÁI
 * ===================================================================== */
(function () {
  "use strict";

  const appEl = document.getElementById("app");
  const scenes = {
    lock: document.getElementById("scene-lock"),
    intro: document.getElementById("scene-intro"),
    tree: document.getElementById("scene-tree"),
    letter: document.getElementById("scene-letter"),
    lantern: document.getElementById("scene-lantern"),
    heart: document.getElementById("scene-heart"),
  };

  // Lyric bar
  const lyricBar = document.getElementById("lyric-bar");
  const lyricTextEl = document.getElementById("lyric-text");
  const lyricToggle = document.getElementById("lyric-toggle");
  const lyricRestore = document.getElementById("lyric-restore");

  // Lock screen
  const lockCard = document.getElementById("lock-card");
  const lockTitle = document.getElementById("lock-title");
  const pinDots = Array.from(document.querySelectorAll(".pin-dot"));
  const pinStatus = document.getElementById("pin-status");
  const keypad = document.querySelector(".keypad");
  const pinHintBtn = document.getElementById("pin-hint-btn");
  const pinHintText = document.getElementById("pin-hint-text");

  // Intro
  const introLineEl = document.getElementById("intro-line");
  const introDots = Array.from(document.querySelectorAll(".intro-dot"));
  const btnSkipIntro = document.getElementById("btn-skip-intro");

  // Tree & Gifts
  const sceneTree = document.getElementById("scene-tree");
  const btnLightTree = document.getElementById("btn-light-tree");
  const treeHitarea = document.getElementById("tree-hitarea");
  const treePromptBtn = document.getElementById("tree-prompt-btn");
  const giftButtons = Array.from(document.querySelectorAll(".gift-btn"));
  const giftPopup = document.getElementById("gift-popup");
  const giftPopupBackdrop = document.getElementById("gift-popup-backdrop");
  const giftPopupIcon = document.getElementById("gift-popup-icon");
  const giftPopupTitle = document.getElementById("gift-popup-title");
  const giftPopupBody = document.getElementById("gift-popup-body");
  const giftPopupClose = document.getElementById("gift-popup-close");

  // Envelope & 3-Page Letter
  const letterBackdrop = document.getElementById("letter-backdrop");
  const envelopeStage = document.getElementById("envelope-stage");
  const envelopeWrap = document.getElementById("envelope-wrap");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const letterCard = document.getElementById("letter-card");
  const letterPageBadge = document.getElementById("letter-page-badge");
  const letterTitleEl = document.getElementById("letter-title");
  const letterContentEl = document.getElementById("letter-content");
  const letterBodyEl = document.getElementById("letter-body");
  const letterListEl = document.getElementById("letter-list");
  const letterSignatureEl = document.getElementById("letter-signature");
  const letterTapHint = document.getElementById("letter-tap-hint");
  const letterDots = Array.from(document.querySelectorAll(".letter-dot"));
  const btnPrevPage = document.getElementById("btn-prev-page");
  const btnNextPage = document.getElementById("btn-next-page");

  // Wish Lantern
  const wishLanternVisual = document.getElementById("wish-lantern-visual");
  const lanternWishPreview = document.getElementById("lantern-wish-preview");
  const lanternCard = document.getElementById("lantern-card");
  const wishInput = document.getElementById("wish-input");
  const wishChipsWrap = document.getElementById("wish-chips");
  const btnReleaseLantern = document.getElementById("btn-release-lantern");
  const btnSkipLantern = document.getElementById("btn-skip-lantern");
  const lanternReleaseMsg = document.getElementById("lantern-release-msg");

  // Heart Mosaic & Grand Finale
  const tileToast = document.getElementById("tile-toast");
  const heartStage = document.getElementById("heart-stage");
  const heartGrid = document.getElementById("heart-grid");
  const heartCaption = document.getElementById("heart-caption");
  const countdownBadge = document.getElementById("countdown-badge");
  const hugShockwave = document.getElementById("hug-shockwave");
  const hugBanner = document.getElementById("hug-banner");

  // Mini Dock
  const sceneActions = document.getElementById("scene-actions");
  const btnScratchCard = document.getElementById("btn-scratch-card");
  const btnOpenScratchFromHug = document.getElementById("btn-open-scratch-from-hug");
  const btnFirework = document.getElementById("btn-firework");
  const btnReopenLantern = document.getElementById("btn-reopen-lantern");
  const btnReopenLetter = document.getElementById("btn-reopen-letter");
  const btnRevisitTree = document.getElementById("btn-revisit-tree");

  // Golden Scratch Card Modal
  const scratchModal = document.getElementById("scratch-modal");
  const scratchBackdrop = document.getElementById("scratch-backdrop");
  const btnCloseScratch = document.getElementById("btn-close-scratch");
  const scratchBox = document.getElementById("scratch-box");
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
  const prizeBadgeEl = document.getElementById("prize-badge");
  const prizeTitleEl = document.getElementById("prize-title");
  const prizeSubEl = document.getElementById("prize-sub");
  const scratchStatusEl = document.getElementById("scratch-status");
  const btnClaimPrize = document.getElementById("btn-claim-prize");

  // Music
  const musicBtn = document.getElementById("music-btn");
  const musicLabel = document.getElementById("music-label");
  const bgAudio = document.getElementById("bg-audio");

  // Lightbox
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  // Canvases
  const skyCanvas = document.getElementById("sky-canvas");
  const skyCtx = skyCanvas.getContext("2d");
  const sceneCanvas = document.getElementById("scene-canvas");
  const sceneCtx = sceneCanvas.getContext("2d");

  // Apply configured defaults
  lockTitle.textContent = CONFIG.lockTitle;
  pinHintText.textContent = CONFIG.pinHint;
  heartCaption.textContent = CONFIG.heartCaption;
  prizeBadgeEl.textContent = CONFIG.scratchPrize.badge;
  prizeTitleEl.textContent = CONFIG.scratchPrize.title;
  prizeSubEl.textContent = CONFIG.scratchPrize.sub;
  const sealDateEl = document.querySelector(".seal-date");
  if (sealDateEl) sealDateEl.textContent = CONFIG.sealLabel;
  bgAudio.crossOrigin = "anonymous";
  bgAudio.src = CONFIG.musicSrc;

  let currentScene = "lock";
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let lastSavedWish = "";
  let lyricHiddenByUser = false;
  let activeLyricIdx = -1;
  let isChorus = false;
  let snowBoost = 1;
  let audioEnergy = 0;
  let treeLit = false;
  let treeLightSweep = 0;
  let treeLightStartMs = 0;
  let treeLightDone = false;

  /* =====================================================================
   * QUẢN LÝ CHUYỂN CẢNH
   * ===================================================================== */
  function setScene(name) {
    stopIntro();
    stopTypewriter();
    cancelLanternReleaseTimer();

    currentScene = name;
    Object.keys(scenes).forEach((key) => {
      scenes[key].classList.toggle("active", key === name);
    });

    const showDock = name === "heart";
    appEl.classList.toggle("has-dock", showDock);
    sceneActions.classList.toggle("visible", showDock);
    sceneActions.setAttribute("aria-hidden", String(!showDock));

    if (name === "intro") {
      startIntroSequence();
    } else if (name === "tree") {
      treeProgress = 0.25;
      treeBursting = false;
      treeSpinVel = treeLit ? 0.02 : 0;
      sceneTree.classList.toggle("tree-unlit", !treeLit);
      if (treeLit) sceneTree.classList.remove("tree-lighting");
    } else if (name === "letter") {
      resetEnvelopeAndLetter();
    } else if (name === "lantern") {
      resetLanternScene();
      spawnAmbientLanterns(10);
    } else if (name === "heart") {
      updateCountdownBadge();
      assembleHeart();
      // Welcome mini heart firework burst
      window.setTimeout(() => {
        if (currentScene === "heart") {
          launchHeartFirework(width * 0.24, height * 0.22);
          launchHeartFirework(width * 0.76, height * 0.25);
        }
      }, 900);
    }
  }

  /* =====================================================================
   * ÂM NHẠC + MICRO CHIME SFX (TỰ CHUYỂN PIANO NẾU THIẾU FILE MP3)
   * ===================================================================== */
  const music = {
    isPlaying: false,
    userMuted: false,
    mode: "mp3",
    mp3Broken: false,
    audioCtx: null,
    sfxCtx: null,
    analyser: null,
    freqData: null,
    sourceAttached: false,
    synthTimer: null,
    step: 0,
  };

  function setupAudioAnalyser() {
    if (music.sourceAttached) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!music.audioCtx) music.audioCtx = new AC();
      if (music.audioCtx.state === "suspended") music.audioCtx.resume().catch(() => {});
      const src = music.audioCtx.createMediaElementSource(bgAudio);
      const analyser = music.audioCtx.createAnalyser();
      analyser.fftSize = 128;
      src.connect(analyser);
      analyser.connect(music.audioCtx.destination);
      music.analyser = analyser;
      music.freqData = new Uint8Array(analyser.frequencyBinCount);
      music.sourceAttached = true;
    } catch (_) {
      // Safe fallback when opened via file:// or browser blocks MediaElementSource
    }
  }

  function sampleAudioEnergy() {
    let target = 0;
    if (music.isPlaying && music.analyser && music.freqData) {
      try {
        music.analyser.getByteFrequencyData(music.freqData);
        let sum = 0;
        const bins = Math.min(20, music.freqData.length);
        for (let i = 0; i < bins; i++) sum += music.freqData[i];
        target = Math.min(1, sum / (bins * 165));
      } catch (_) {}
    } else if (music.isPlaying) {
      target = (isChorus ? 0.55 : 0.25) + 0.18 * Math.sin(frame * 0.09);
    }
    audioEnergy += (target - audioEnergy) * 0.16;
    appEl.style.setProperty("--audio-pulse", audioEnergy.toFixed(3));
  }

  function playChime(freq, duration, volume) {
    if (music.userMuted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!music.sfxCtx) music.sfxCtx = new AC();
      if (music.sfxCtx.state === "suspended") music.sfxCtx.resume().catch(() => {});
      const ctx = music.sfxCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume || 0.032, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.42));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (duration || 0.42) + 0.04);
    } catch (_) {}
  }

  const SYNTH_MELODY = [
    [220.0, 329.63, 440.0],
    [329.63, 523.25],
    [493.88],
    [440.0],
    [174.61, 261.63, 349.23],
    [261.63, 440.0],
    [392.0],
    [349.23],
    [130.81, 261.63, 329.63],
    [329.63, 523.25],
    [587.33],
    [523.25],
    [196.0, 293.66, 392.0],
    [293.66, 493.88],
    [440.0],
    [392.0],
  ];

  function playSynthNote(freq, startTime, duration, volume) {
    if (!music.audioCtx) return;
    const ctx = music.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  function startSynth() {
    stopSynth();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!music.audioCtx) music.audioCtx = new AC();
    if (music.audioCtx.state === "suspended") music.audioCtx.resume().catch(() => {});
    music.mode = "synth";
    music.isPlaying = true;
    updateMusicUI();

    const tick = () => {
      if (!music.isPlaying || music.mode !== "synth") return;
      const chord = SYNTH_MELODY[music.step % SYNTH_MELODY.length];
      const now = music.audioCtx.currentTime;
      chord.forEach((f, idx) => playSynthNote(f, now + idx * 0.03, 1.9, 0.04));
      music.step += 1;
    };
    tick();
    music.synthTimer = window.setInterval(tick, 560);
  }

  function stopSynth() {
    if (music.synthTimer) {
      window.clearInterval(music.synthTimer);
      music.synthTimer = null;
    }
  }

  function updateMusicUI() {
    musicBtn.classList.toggle("playing", music.isPlaying);
    musicBtn.setAttribute("aria-pressed", String(music.isPlaying));
    musicLabel.textContent = music.isPlaying ? CONFIG.songTitle : "Play Music";
  }

  bgAudio.addEventListener("error", () => {
    music.mp3Broken = true;
    if (music.isPlaying && music.mode === "mp3") startSynth();
  });

  function playMusic() {
    if (music.mp3Broken) {
      startSynth();
      return;
    }
    music.mode = "mp3";
    bgAudio.volume = 0.78;
    const p = bgAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        stopSynth();
        music.isPlaying = true;
        setupAudioAnalyser();
        updateMusicUI();
      }).catch(() => {
        music.mp3Broken = true;
        startSynth();
      });
    } else {
      music.isPlaying = true;
      updateMusicUI();
    }
  }

  function pauseMusic() {
    music.isPlaying = false;
    stopSynth();
    try {
      bgAudio.pause();
    } catch (_) {}
    updateMusicUI();
    appEl.classList.remove("chorus-glow");
    isChorus = false;
    lyricBar.classList.remove("visible");
  }

  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (music.isPlaying) {
      music.userMuted = true;
      pauseMusic();
    } else {
      music.userMuted = false;
      playMusic();
    }
  });

  /* Live Lyric Sync & Chorus Detection */
  function updateLiveLyric() {
    if (!music.isPlaying || music.mode !== "mp3") {
      lyricBar.classList.remove("visible");
      appEl.classList.remove("chorus-glow");
      isChorus = false;
      return;
    }
    const t = bgAudio.currentTime || 0;
    let idx = 0;
    for (let i = CONFIG.syncedLyrics.length - 1; i >= 0; i--) {
      if (t >= CONFIG.syncedLyrics[i].time) {
        idx = i;
        break;
      }
    }

    const cue = CONFIG.syncedLyrics[idx];
    isChorus = Boolean(cue.chorus);
    appEl.classList.toggle("chorus-glow", isChorus);

    const shouldShow = !lyricHiddenByUser && Boolean(cue.text) && currentScene !== "intro";
    lyricBar.classList.toggle("visible", shouldShow);
    lyricRestore.classList.toggle("show", lyricHiddenByUser && Boolean(cue.text) && currentScene !== "intro");

    if (idx !== activeLyricIdx) {
      activeLyricIdx = idx;
      if (cue.text) {
        lyricTextEl.classList.add("swapping");
        window.setTimeout(() => {
          lyricTextEl.textContent = cue.text;
          lyricTextEl.classList.remove("swapping");
        }, 180);
      } else {
        lyricTextEl.textContent = "";
      }
    }
  }

  lyricToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    lyricHiddenByUser = true;
    lyricBar.classList.remove("visible");
    lyricRestore.classList.add("show");
  });

  lyricRestore.addEventListener("click", (e) => {
    e.stopPropagation();
    lyricHiddenByUser = false;
    lyricRestore.classList.remove("show");
    activeLyricIdx = -1;
    updateLiveLyric();
  });

  /* =====================================================================
   * CHƯƠNG 1: KHÓA PIN 4 SỐ (0105) + GỢI Ý NHỎ
   * ===================================================================== */
  let enteredPin = "";
  let pinLocked = false;

  pinHintBtn.addEventListener("click", () => {
    const isHidden = pinHintText.hasAttribute("hidden");
    if (isHidden) {
      pinHintText.removeAttribute("hidden");
      pinHintBtn.setAttribute("aria-expanded", "true");
    } else {
      pinHintText.setAttribute("hidden", "");
      pinHintBtn.setAttribute("aria-expanded", "false");
    }
  });

  function updatePinDots(state) {
    pinDots.forEach((dot, idx) => {
      dot.classList.remove("filled", "error", "success");
      if (state === "error") dot.classList.add("error");
      else if (state === "success") dot.classList.add("success");
      else if (idx < enteredPin.length) dot.classList.add("filled");
    });
  }

  function handlePinKey(key, originEl) {
    if (currentScene !== "lock" || pinLocked) return;

    if (originEl) {
      const rect = originEl.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 7, ["#f5d78e", "#fffbeb"]);
    }

    if (key === "delete") {
      playChime(420, 0.14, 0.02);
      enteredPin = enteredPin.slice(0, -1);
      pinStatus.textContent = "";
      pinStatus.classList.remove("show");
      updatePinDots();
      return;
    }

    if (enteredPin.length >= 4) return;
    playChime(580 + enteredPin.length * 90, 0.18, 0.025);
    enteredPin += key;
    pinStatus.textContent = "";
    pinStatus.classList.remove("show");
    updatePinDots();

    if (enteredPin.length === 4) {
      pinLocked = true;
      if (enteredPin === CONFIG.passcode) {
        updatePinDots("success");
        playChime(880, 0.65, 0.04);
        window.setTimeout(() => playChime(1174.66, 0.75, 0.036), 120);
        const rect = lockCard.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42, [
          "#f5d78e",
          "#6ee7b7",
          "#fffbeb",
          "#fda4af",
        ]);
        if (!music.userMuted && !music.isPlaying) {
          playMusic();
        }
        window.setTimeout(() => {
          setScene("intro");
          enteredPin = "";
          pinLocked = false;
          updatePinDots();
        }, 560);
      } else {
        playChime(240, 0.35, 0.03);
        updatePinDots("error");
        pinStatus.textContent = "Sai pass rồi, thử lại nha 💕";
        pinStatus.classList.add("show");
        lockCard.classList.remove("shake");
        void lockCard.offsetWidth;
        lockCard.classList.add("shake");
        window.setTimeout(() => {
          enteredPin = "";
          pinLocked = false;
          updatePinDots();
        }, 580);
      }
    }
  }

  keypad.addEventListener("click", (e) => {
    const btn = e.target.closest(".key-btn");
    if (!btn) return;
    handlePinKey(btn.dataset.key, btn);
  });

  window.addEventListener("keydown", (e) => {
    if (currentScene === "lock") {
      if (/^[0-9]$/.test(e.key)) handlePinKey(e.key);
      else if (e.key === "Backspace" || e.key === "Delete") handlePinKey("delete");
    } else if (e.key === "Escape") {
      if (lightbox.classList.contains("open")) closeLightbox();
      else if (scratchModal.classList.contains("open")) closeScratchModal();
      else if (giftPopup.classList.contains("open")) closeGiftPopup();
    }
  });

  /* =====================================================================
   * CHƯƠNG 2: MỞ MÀN ĐIỆN ẢNH (CINEMATIC INTRO)
   * ===================================================================== */
  let introTimer = null;

  function stopIntro() {
    if (introTimer) {
      window.clearTimeout(introTimer);
      introTimer = null;
    }
  }

  function startIntroSequence() {
    stopIntro();
    let step = 0;

    function showLine() {
      if (currentScene !== "intro") return;
      if (step >= CONFIG.introLines.length) {
        setScene("tree");
        return;
      }
      introDots.forEach((d, i) => d.classList.toggle("active", i === step));
      introLineEl.classList.remove("show");

      window.setTimeout(() => {
        if (currentScene !== "intro") return;
        introLineEl.textContent = CONFIG.introLines[step];
        introLineEl.classList.add("show");
        spawnBurst(width / 2, height * 0.24, 14, ["#fde68a", "#ffffff", "#fda4af"]);
        step += 1;
        introTimer = window.setTimeout(showLine, 2200);
      }, step === 0 ? 420 : 300);
    }

    showLine();
  }

  btnSkipIntro.addEventListener("click", () => {
    playChime(780, 0.25, 0.025);
    setScene("tree");
  });

  /* =====================================================================
   * CHƯƠNG 3: CÂY THÔNG 3D VUỐT XOAY + 3 HỘP QUÀ BÍ MẬT
   * ===================================================================== */
  let treeDragOffset = 0;
  let treeSpinVel = 0;
  let treeDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragLastX = 0;
  let dragMoved = 0;

  treeHitarea.addEventListener("pointerdown", (e) => {
    if (currentScene !== "tree") return;
    treeDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragLastX = e.clientX;
    dragMoved = 0;
    try {
      treeHitarea.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  treeHitarea.addEventListener("pointermove", (e) => {
    if (!treeDragging || currentScene !== "tree") return;
    const dx = e.clientX - dragLastX;
    dragLastX = e.clientX;
    dragMoved += Math.abs(dx) + Math.abs(e.clientY - dragStartY) * 0.1;
    treeDragOffset += dx * 0.012;
    treeSpinVel = dx * 0.008;
  });

  function endTreeDrag(e) {
    if (!treeDragging) return;
    treeDragging = false;
    if (dragMoved < 12 && currentScene === "tree") {
      if (!treeLit) {
        triggerLightUpTree();
      } else {
        openEnvelopeFromTree(e.clientX, e.clientY);
      }
    }
  }

  function triggerLightUpTree() {
    if (treeLit) return;
    treeLit = true;
    treeLightSweep = 0.01;
    treeLightStartMs = performance.now();
    treeLightDone = false;
    treeSpinVel = 0.065;
    sceneTree.classList.add("tree-lighting");
    playChime(523.25, 0.5, 0.032);
    window.setTimeout(() => playChime(659.25, 0.55, 0.032), 260);
    window.setTimeout(() => playChime(783.99, 0.65, 0.034), 520);
    window.setTimeout(() => playChime(1046.5, 0.85, 0.038), 860);
  }

  btnLightTree.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerLightUpTree();
  });

  treeHitarea.addEventListener("pointerup", endTreeDrag);
  treeHitarea.addEventListener("pointercancel", () => {
    treeDragging = false;
  });

  function openEnvelopeFromTree(clientX, clientY) {
    if (currentScene !== "tree" || treeBursting) return;
    treeBursting = true;
    playChime(740, 0.5, 0.032);
    spawnBurst(clientX || width / 2, clientY || height * 0.44, 42, [
      "#f5d78e",
      "#6ee7b7",
      "#a7f3d0",
      "#fda4af",
      "#ffffff",
    ]);
    window.setTimeout(() => setScene("letter"), 340);
  }

  treePromptBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelopeFromTree(width / 2, height * 0.45);
  });

  // 3 Secret Gifts
  function openGiftPopup(idx, btn) {
    const gift = CONFIG.secretGifts[idx];
    if (!gift) return;
    btn.classList.add("opened");
    playChime(660 + idx * 110, 0.45, 0.032);
    const rect = btn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top, 22, ["#fde68a", "#fda4af", "#6ee7b7"]);

    giftPopupIcon.textContent = gift.icon;
    giftPopupTitle.textContent = gift.title;
    giftPopupBody.textContent = gift.message;
    giftPopup.classList.add("open");
    giftPopup.setAttribute("aria-hidden", "false");
  }

  function closeGiftPopup() {
    giftPopup.classList.remove("open");
    giftPopup.setAttribute("aria-hidden", "true");
  }

  giftButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openGiftPopup(Number(btn.dataset.gift), btn);
    });
  });

  giftPopupClose.addEventListener("click", closeGiftPopup);
  giftPopupBackdrop.addEventListener("click", closeGiftPopup);

  /* =====================================================================
   * CHƯƠNG 4: PHONG BÌ 3D MỞ DẤU SÁP & THIỆP 3 TRANG
   * ===================================================================== */
  let letterPage = 0;
  let typeTimer = null;
  let typeDone = false;
  let envelopeOpened = false;

  function resetEnvelopeAndLetter() {
    stopTypewriter();
    envelopeOpened = false;
    letterPage = 0;
    envelopeWrap.classList.remove("open");
    envelopeStage.classList.remove("hidden");
    letterCard.classList.remove("visible");
    letterCard.setAttribute("aria-hidden", "true");
  }

  waxSealBtn.addEventListener("click", () => {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelopeWrap.classList.add("open");
    playChime(587.33, 0.4, 0.03);
    window.setTimeout(() => playChime(880, 0.6, 0.034), 140);

    const rect = waxSealBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34, [
      "#fde68a",
      "#fb7185",
      "#fff1f2",
      "#6ee7b7",
    ]);

    window.setTimeout(() => {
      envelopeStage.classList.add("hidden");
      letterCard.classList.add("visible");
      letterCard.setAttribute("aria-hidden", "false");
      renderLetterPage(0);
    }, 900);
  });

  function stopTypewriter() {
    if (typeTimer) {
      window.clearInterval(typeTimer);
      typeTimer = null;
    }
  }

  function finishTypewriter() {
    stopTypewriter();
    const page = CONFIG.letterPages[0];
    letterBodyEl.textContent = page.body;
    typeDone = true;
    letterTapHint.classList.add("hidden");
  }

  function renderLetterPage(index) {
    stopTypewriter();
    letterPage = index;
    const total = CONFIG.letterPages.length;
    const page = CONFIG.letterPages[index];

    letterPageBadge.textContent = `${index + 1} / ${total}`;
    letterDots.forEach((d, i) => d.classList.toggle("active", i === index));
    btnPrevPage.hidden = index === 0;
    btnNextPage.textContent = index === total - 1 ? "Thả đèn ước nguyện 🏮" : "Tiếp theo →";

    letterContentEl.classList.add("fade");
    window.setTimeout(() => {
      letterTitleEl.textContent = page.title;
      letterBodyEl.hidden = true;
      letterListEl.hidden = true;
      letterSignatureEl.hidden = true;
      letterTapHint.classList.add("hidden");

      if (page.type === "typewriter") {
        letterBodyEl.hidden = false;
        letterBodyEl.textContent = "";
        letterTapHint.classList.remove("hidden");
        typeDone = false;
        let i = 0;
        typeTimer = window.setInterval(() => {
          i += 1;
          letterBodyEl.textContent = page.body.slice(0, i);
          if (i >= page.body.length) finishTypewriter();
        }, 28);
      } else if (page.type === "list") {
        letterListEl.hidden = false;
        letterListEl.innerHTML = "";
        page.items.forEach((txt, idx) => {
          const li = document.createElement("li");
          li.textContent = txt;
          letterListEl.appendChild(li);
          window.setTimeout(() => li.classList.add("in"), 120 + idx * 140);
        });
      } else if (page.type === "closing") {
        letterBodyEl.hidden = false;
        letterBodyEl.textContent = page.body;
        letterSignatureEl.hidden = false;
        letterSignatureEl.textContent = page.signature || "";
      }

      letterContentEl.classList.remove("fade");
    }, 180);
  }

  letterCard.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    if (letterPage === 0 && !typeDone) {
      finishTypewriter();
    }
  });

  btnPrevPage.addEventListener("click", (e) => {
    e.stopPropagation();
    if (letterPage > 0) {
      playChime(520, 0.16, 0.02);
      renderLetterPage(letterPage - 1);
    }
  });

  btnNextPage.addEventListener("click", (e) => {
    e.stopPropagation();
    playChime(690, 0.24, 0.026);
    if (letterPage < CONFIG.letterPages.length - 1) {
      renderLetterPage(letterPage + 1);
    } else {
      setScene("lantern");
    }
  });

  letterBackdrop.addEventListener("click", () => {
    if (letterCard.classList.contains("visible") && letterPage === 0 && !typeDone) {
      finishTypewriter();
    }
  });

  /* =====================================================================
   * CHƯƠNG 5: THẢ ĐÈN TRỜI ƯỚC NGUYỆN (WISH LANTERN)
   * ===================================================================== */
  let lanternTimer = null;
  let lanternReleased = false;

  function buildWishChips() {
    wishChipsWrap.innerHTML = "";
    CONFIG.wishPresets.forEach((txt, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "wish-chip" + (idx === 0 ? " active" : "");
      chip.textContent = txt;
      chip.addEventListener("click", () => {
        playChime(640, 0.15, 0.02);
        wishInput.value = txt;
        lanternWishPreview.textContent = txt;
        wishChipsWrap.querySelectorAll(".wish-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
      });
      wishChipsWrap.appendChild(chip);
    });
  }

  wishInput.addEventListener("input", () => {
    const val = wishInput.value.trim();
    lanternWishPreview.textContent = val || CONFIG.wishPresets[0];
    wishChipsWrap.querySelectorAll(".wish-chip").forEach((c) => c.classList.remove("active"));
  });

  function cancelLanternReleaseTimer() {
    if (lanternTimer) {
      window.clearTimeout(lanternTimer);
      lanternTimer = null;
    }
  }

  function resetLanternScene() {
    lanternReleased = false;
    wishLanternVisual.classList.remove("releasing");
    lanternCard.classList.remove("faded");
    lanternReleaseMsg.textContent = "";
    lanternReleaseMsg.classList.remove("show");
    if (!wishInput.value.trim()) {
      lanternWishPreview.textContent = CONFIG.wishPresets[0];
    }
  }

  btnReleaseLantern.addEventListener("click", () => {
    if (lanternReleased) return;
    lanternReleased = true;
    const wish = wishInput.value.trim() || CONFIG.wishPresets[0];
    lastSavedWish = wish;
    lanternWishPreview.textContent = wish;

    playChime(523.25, 0.7, 0.032);
    window.setTimeout(() => playChime(659.25, 0.8, 0.03), 160);
    window.setTimeout(() => playChime(783.99, 0.9, 0.03), 320);

    lanternCard.classList.add("faded");
    wishLanternVisual.classList.add("releasing");
    lanternReleaseMsg.textContent = "Điều ước đang bay lên bầu trời đêm... ✨";
    lanternReleaseMsg.classList.add("show");

    spawnBurst(width / 2, height * 0.42, 30, ["#fde68a", "#fb923c", "#fffbeb"]);
    spawnAmbientLanterns(16);

    lanternTimer = window.setTimeout(() => {
      setScene("heart");
    }, 2350);
  });

  btnSkipLantern.addEventListener("click", () => {
    setScene("heart");
  });

  /* =====================================================================
   * CHƯƠNG 6: TRÁI TIM 9×8 + LỜI NGỌT + NHẤN GIỮ GỬI ÔM + PHÁO HOA TRÁI TIM
   * ===================================================================== */
  const HEART_MASK = [
    [0, 1, 1, 1, 0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 2, 2, 2, 1, 1, 1],
    [1, 1, 1, 2, 2, 2, 1, 1, 1],
    [0, 1, 1, 2, 2, 2, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
  ];

  const MINI_HEART_SVG =
    '<svg class="tile-svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#fff1f2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 ' +
    '2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 ' +
    '19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

  const CENTER_HEART_SVG =
    '<svg class="center-heart-svg" viewBox="0 0 64 64" aria-hidden="true">' +
    "<defs>" +
    '<linearGradient id="crystalHeartGrad" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#ffffff"/>' +
    '<stop offset="32%" stop-color="#ffe4e6"/>' +
    '<stop offset="72%" stop-color="#fda4af"/>' +
    '<stop offset="100%" stop-color="#fb7185"/>' +
    "</linearGradient>" +
    "</defs>" +
    '<path fill="url(#crystalHeartGrad)" d="M32 56.5C30.4 55 10 38.2 10 22.8 ' +
    "10 14.6 16.3 8.5 24 8.5c4.3 0 6.7 2.1 8 4.4 1.3-2.3 3.7-4.4 8-4.4 " +
    '7.7 0 14 6.1 14 14.3 0 15.4-20.4 32.2-22 33.7z"/>' +
    '<path fill="rgba(255,255,255,0.65)" d="M22.5 14.5c-3.8 0-6.8 2.8-7.4 6.4-.2 1.1 1.2 1.7 1.8.8 1.2-1.8 3.2-3.1 5.6-3.3 1.2-.1 1.3-3.9 0-3.9z"/>' +
    "</svg>";

  let heartTiles = [];
  let heartBuilt = false;
  let sweetNoteIdx = 0;
  let toastTimer = null;
  let hugTimer = null;
  let hugBannerTimer = null;
  let hugTriggered = false;

  function showTileToast(text) {
    tileToast.textContent = text;
    tileToast.classList.add("show");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      tileToast.classList.remove("show");
    }, 3200);
  }

  function updateCountdownBadge() {
    if (CONFIG.loveStartDate) {
      const start = new Date(CONFIG.loveStartDate + "T00:00:00");
      if (!Number.isNaN(start.getTime())) {
        const diffDays = Math.max(1, Math.floor((Date.now() - start.getTime()) / 86400000));
        countdownBadge.textContent = `Từ 05/10 · Đã bên nhau ${diffDays} ngày ❤️`;
        return;
      }
    }
    const now = new Date();
    const xmas = new Date(now.getFullYear(), 11, 25);
    const diffMs = xmas.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / 86400000);
    if (diffDays > 0) {
      countdownBadge.textContent = `Từ ngày làm quen 05/10 · Còn ${diffDays} ngày tới Noel 🎄`;
    } else {
      countdownBadge.textContent = "Từ ngày làm quen 05/10 · Giáng Sinh an lành ✨";
    }
  }

  function triggerHugCelebration(centerEl) {
    hugTriggered = true;
    centerEl.classList.remove("holding");
    playChime(523.25, 0.85, 0.036);
    window.setTimeout(() => playChime(659.25, 0.9, 0.034), 120);
    window.setTimeout(() => playChime(783.99, 1.1, 0.034), 240);

    hugShockwave.classList.remove("fire");
    void hugShockwave.offsetWidth;
    hugShockwave.classList.add("fire");

    launchHeartFirework(width * 0.25, height * 0.24);
    launchHeartFirework(width * 0.5, height * 0.19);
    launchHeartFirework(width * 0.75, height * 0.25);

    for (let i = 0; i < 16; i++) {
      window.setTimeout(() => {
        spawnFloatingHeart(width * 0.5 + rand(-90, 90), height * 0.52, rand(11, 20));
      }, i * 55);
    }

    hugBanner.classList.add("show");
    if (hugBannerTimer) window.clearTimeout(hugBannerTimer);
    hugBannerTimer = window.setTimeout(() => {
      hugBanner.classList.remove("show");
    }, 3900);
  }

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function buildHeartMosaic() {
    if (heartBuilt) return;
    heartBuilt = true;
    heartGrid.innerHTML = "";
    heartTiles = [];

    const hasGallery = Array.isArray(CONFIG.galleryPhotos) && CONFIG.galleryPhotos.length > 0;
    let photoIdx = 0;
    let centerAdded = false;

    for (let r = 0; r < HEART_MASK.length; r++) {
      for (let c = 0; c < HEART_MASK[r].length; c++) {
        const cell = HEART_MASK[r][c];
        if (cell === 0) continue;

        if (cell === 2) {
          if (centerAdded) continue;
          centerAdded = true;

          const centerEl = document.createElement("div");
          centerEl.className = "heart-tile heart-center";
          centerEl.style.setProperty("--start-x", "0px");
          centerEl.style.setProperty("--start-y", "26px");
          centerEl.style.setProperty("--start-rot", "0deg");
          centerEl.style.setProperty("--delay", "220ms");

          if (CONFIG.centerPhoto) {
            const img = document.createElement("img");
            img.src = CONFIG.centerPhoto;
            img.alt = "Ảnh chính của em";
            centerEl.appendChild(img);
            centerEl.addEventListener("click", () => openLightbox(CONFIG.centerPhoto));
          } else {
            centerEl.innerHTML =
              '<div class="heart-center-inner">' +
              '<div class="center-orbit" aria-hidden="true"></div>' +
              '<svg class="hug-ring-svg" viewBox="0 0 100 100" aria-hidden="true">' +
              '<circle class="hug-ring-circle" cx="50" cy="50" r="46" />' +
              "</svg>" +
              CENTER_HEART_SVG +
              `<span class="center-date">${CONFIG.centerLabel}</span>` +
              "</div>";

            centerEl.addEventListener("pointerdown", (e) => {
              e.stopPropagation();
              hugTriggered = false;
              centerEl.classList.add("holding");
              if (hugTimer) window.clearTimeout(hugTimer);
              hugTimer = window.setTimeout(() => {
                triggerHugCelebration(centerEl);
              }, 1200);
            });

            const cancelHold = () => {
              if (hugTimer) {
                window.clearTimeout(hugTimer);
                hugTimer = null;
              }
              centerEl.classList.remove("holding");
            };

            centerEl.addEventListener("pointerup", () => {
              if (!hugTriggered) {
                cancelHold();
                const rect = centerEl.getBoundingClientRect();
                spawnBurst(
                  rect.left + rect.width / 2,
                  rect.top + rect.height / 2,
                  26,
                  ["#fff1f2", "#fda4af", "#fb7185", "#fde68a"]
                );
                spawnFloatingHeart(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
                triggerTilePop(centerEl);
                playChime(784, 0.35, 0.028);
              }
            });
            centerEl.addEventListener("pointerleave", cancelHold);
            centerEl.addEventListener("pointercancel", cancelHold);
          }

          heartGrid.appendChild(centerEl);
          heartTiles.push(centerEl);
          continue;
        }

        const tile = document.createElement("div");
        const tone = ((r + c) % 5) + 1;
        tile.className = `heart-tile tone-${tone}`;
        tile.style.gridColumn = String(c + 1);
        tile.style.gridRow = String(r + 1);

        const dx = (c - 4) * 34 + (Math.random() - 0.5) * 44;
        const dy = (r - 3.5) * 32 + (Math.random() - 0.5) * 46;
        const rot = (Math.random() - 0.5) * 52;
        const distFromCenter = Math.hypot(c - 4, r - 3.2);
        const delayMs = Math.round(80 + distFromCenter * 105 + Math.random() * 90);
        const waveDelay = ((r * 0.24 + c * 0.16) % 3.4).toFixed(2);

        tile.style.setProperty("--start-x", `${dx.toFixed(1)}px`);
        tile.style.setProperty("--start-y", `${dy.toFixed(1)}px`);
        tile.style.setProperty("--start-rot", `${rot.toFixed(1)}deg`);
        tile.style.setProperty("--delay", `${delayMs}ms`);
        tile.style.setProperty("--wave-delay", `${waveDelay}s`);

        if (hasGallery) {
          const src = CONFIG.galleryPhotos[photoIdx % CONFIG.galleryPhotos.length];
          photoIdx += 1;
          const img = document.createElement("img");
          img.src = src;
          img.alt = `Kỷ niệm ${photoIdx}`;
          tile.appendChild(img);
          tile.addEventListener("click", () => openLightbox(src));
        } else {
          tile.innerHTML = MINI_HEART_SVG;
          tile.addEventListener("click", () => {
            const rect = tile.getBoundingClientRect();
            spawnBurst(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
              12,
              ["#fff1f2", "#fda4af", "#fde68a"]
            );
            spawnFloatingHeart(rect.left + rect.width / 2, rect.top + rect.height / 2, 13);
            triggerTilePop(tile);
            playChime(620 + (sweetNoteIdx % 5) * 70, 0.24, 0.022);

            const note =
              lastSavedWish && sweetNoteIdx % 8 === 3
                ? `Điều ước: "${lastSavedWish}" 🏮`
                : CONFIG.sweetNotes[sweetNoteIdx % CONFIG.sweetNotes.length];
            sweetNoteIdx += 1;
            showTileToast(note);
          });
        }

        heartGrid.appendChild(tile);
        heartTiles.push(tile);
      }
    }
  }

  function triggerTilePop(el) {
    el.classList.remove("tapped");
    void el.offsetWidth;
    el.classList.add("tapped");
    window.setTimeout(() => el.classList.remove("tapped"), 460);
  }

  function assembleHeart() {
    buildHeartMosaic();
    heartStage.classList.remove("assembled");
    heartTiles.forEach((tile) => tile.classList.remove("in"));
    void heartGrid.offsetWidth;
    window.requestAnimationFrame(() => {
      heartTiles.forEach((tile) => tile.classList.add("in"));
      window.setTimeout(() => {
        if (currentScene === "heart") heartStage.classList.add("assembled");
      }, 950);
    });
  }

  // Mini Dock Navigation
  btnScratchCard.addEventListener("click", () => openScratchModal());
  btnOpenScratchFromHug.addEventListener("click", (e) => {
    e.stopPropagation();
    hugBanner.classList.remove("show");
    openScratchModal();
  });
  btnFirework.addEventListener("click", () => {
    playChime(880, 0.35, 0.026);
    launchHeartFirework(rand(width * 0.18, width * 0.82), rand(height * 0.16, height * 0.34));
    launchHeartFirework(rand(width * 0.18, width * 0.82), rand(height * 0.16, height * 0.34));
  });
  btnReopenLantern.addEventListener("click", () => setScene("lantern"));
  btnReopenLetter.addEventListener("click", () => setScene("letter"));
  btnRevisitTree.addEventListener("click", () => setScene("tree"));

  /* =====================================================================
   * THẺ CÀO NHŨ VÀNG "VÉ ĐẶC QUYỀN NOEL" (SCRATCH CARD)
   * ===================================================================== */
  let scratchInitDone = false;
  let scratchDrawing = false;
  let scratchRevealed = false;
  let scratchStrokes = 0;

  function paintScratchFoil() {
    const w = scratchCanvas.width;
    const h = scratchCanvas.height;
    scratchCtx.globalCompositeOperation = "source-over";
    const grad = scratchCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#d4af37");
    grad.addColorStop(0.28, "#f9e79f");
    grad.addColorStop(0.5, "#b7950b");
    grad.addColorStop(0.75, "#f7dc6f");
    grad.addColorStop(1, "#d4ac0d");
    scratchCtx.fillStyle = grad;
    scratchCtx.fillRect(0, 0, w, h);

    // Subtle shimmer foil bands
    scratchCtx.save();
    scratchCtx.globalAlpha = 0.22;
    scratchCtx.fillStyle = "#ffffff";
    for (let x = -h; x < w + h; x += 34) {
      scratchCtx.beginPath();
      scratchCtx.moveTo(x, 0);
      scratchCtx.lineTo(x + 12, 0);
      scratchCtx.lineTo(x + 12 + h * 0.55, h);
      scratchCtx.lineTo(x + h * 0.55, h);
      scratchCtx.closePath();
      scratchCtx.fill();
    }
    scratchCtx.restore();

    // Foil label
    scratchCtx.save();
    scratchCtx.fillStyle = "rgba(69, 26, 3, 0.85)";
    scratchCtx.font = "700 15px 'Be Vietnam Pro', system-ui, sans-serif";
    scratchCtx.textAlign = "center";
    scratchCtx.textBaseline = "middle";
    scratchCtx.fillText("✨ Cào nhẹ lớp nhũ vàng ✨", w / 2, h / 2 - 8);
    scratchCtx.font = "600 11.5px 'Be Vietnam Pro', system-ui, sans-serif";
    scratchCtx.fillText("Mở quà đặc quyền Noel", w / 2, h / 2 + 16);
    scratchCtx.restore();
  }

  function openScratchModal() {
    if (!scratchInitDone) {
      scratchInitDone = true;
      paintScratchFoil();
    }
    scratchModal.classList.add("open");
    scratchModal.setAttribute("aria-hidden", "false");
    playChime(740, 0.35, 0.028);
  }

  function closeScratchModal() {
    scratchModal.classList.remove("open");
    scratchModal.setAttribute("aria-hidden", "true");
  }

  function getScratchCoords(e) {
    const rect = scratchCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * scratchCanvas.width,
      y: ((e.clientY - rect.top) / rect.height) * scratchCanvas.height,
    };
  }

  function revealScratchPrize() {
    if (scratchRevealed) return;
    scratchRevealed = true;
    scratchBox.classList.add("revealed");
    scratchStatusEl.textContent = "🎉 Đã mở khóa đặc quyền Noel dành riêng cho em!";
    btnClaimPrize.hidden = false;
    playChime(523.25, 0.6, 0.036);
    window.setTimeout(() => playChime(659.25, 0.65, 0.034), 120);
    window.setTimeout(() => playChime(783.99, 0.75, 0.034), 240);
    window.setTimeout(() => playChime(1046.5, 0.9, 0.038), 360);
    launchHeartFirework(width * 0.25, height * 0.2);
    launchHeartFirework(width * 0.5, height * 0.16);
    launchHeartFirework(width * 0.75, height * 0.22);
  }

  function checkScratchPercent() {
    if (scratchRevealed) return;
    try {
      const data = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      let cleared = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 32) {
        total += 1;
        if (data[i] < 128) cleared += 1;
      }
      if (total > 0 && cleared / total >= 0.48) {
        revealScratchPrize();
      }
    } catch (_) {}
  }

  function doScratchAt(e) {
    if (!scratchDrawing || scratchRevealed) return;
    const pt = getScratchCoords(e);
    scratchCtx.globalCompositeOperation = "destination-out";
    scratchCtx.beginPath();
    scratchCtx.arc(pt.x, pt.y, 24, 0, Math.PI * 2);
    scratchCtx.fill();

    if (Math.random() > 0.35) {
      spawnBurst(e.clientX, e.clientY, 2, ["#fde68a", "#f59e0b", "#fffbeb"]);
    }
    scratchStrokes += 1;
    if (scratchStrokes % 6 === 0) checkScratchPercent();
  }

  scratchCanvas.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    scratchDrawing = true;
    try { scratchCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    doScratchAt(e);
  });
  scratchCanvas.addEventListener("pointermove", doScratchAt);
  scratchCanvas.addEventListener("pointerup", () => {
    scratchDrawing = false;
    checkScratchPercent();
  });
  scratchCanvas.addEventListener("pointercancel", () => {
    scratchDrawing = false;
  });

  btnCloseScratch.addEventListener("click", closeScratchModal);
  scratchBackdrop.addEventListener("click", closeScratchModal);
  btnClaimPrize.addEventListener("click", () => {
    playChime(987.77, 0.7, 0.036);
    launchHeartFirework(width * 0.22, height * 0.22);
    launchHeartFirework(width * 0.5, height * 0.17);
    launchHeartFirework(width * 0.78, height * 0.24);
    for (let i = 0; i < 12; i++) {
      window.setTimeout(() => spawnFloatingHeart(rand(width * 0.15, width * 0.85), height * 0.82, rand(11, 19)), i * 50);
    }
    closeScratchModal();
    showTileToast("Đã lưu đặc quyền Noel của em 🎫❤️");
  });

  /* =====================================================================
   * CANVAS: SAO, TUYẾT, CÂY THÔNG 3D, BƯỚM, ĐÈN TRỜI & PHÁO HOA TRÁI TIM
   * ===================================================================== */
  let stars = [];
  let snowflakes = [];
  let bokehOrbs = [];
  let fingerTrail = [];
  let sparkles = [];
  let lastTrailTime = 0;
  let floatingHearts = [];
  let lanterns = [];
  let fireworkParticles = [];
  let shootingStar = null;
  let nextShootTime = 0;

  let treeParticles = [];
  let treeGifts = [];
  let treeProgress = 0;
  let treeBursting = false;
  let butterflies = [];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function initSky() {
    stars = [];
    const starCount = width < 500 ? 72 : 112;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.82,
        r: rand(0.6, 2.0),
        baseAlpha: rand(0.28, 0.9),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.015, 0.045),
      });
    }

    snowflakes = [];
    const snowCount = width < 500 ? 96 : 138;
    for (let i = 0; i < snowCount; i++) {
      const layer = Math.random();
      snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer < 0.45 ? rand(0.9, 1.8) : layer < 0.8 ? rand(1.9, 2.9) : rand(2.9, 4.1),
        speedY: layer < 0.45 ? rand(0.38, 0.72) : layer < 0.8 ? rand(0.75, 1.3) : rand(1.3, 2.1),
        driftAmp: rand(0.25, 0.95),
        driftFreq: rand(0.008, 0.022),
        phase: Math.random() * Math.PI * 2,
        alpha: layer < 0.45 ? rand(0.28, 0.5) : rand(0.55, 0.92),
      });
    }

    bokehOrbs = [];
    for (let i = 0; i < 12; i++) {
      bokehOrbs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(10, 22),
        speedY: rand(0.22, 0.52),
        drift: rand(0.18, 0.48),
        phase: Math.random() * Math.PI * 2,
        alpha: rand(0.06, 0.14),
      });
    }
  }

  function initTree() {
    treeParticles = [];
    const palette = [
      { color: "#34d399", weight: 0.28 },
      { color: "#6ee7b7", weight: 0.22 },
      { color: "#a7f3d0", weight: 0.14 },
      { color: "#f5d78e", weight: 0.16 },
      { color: "#fb7185", weight: 0.09 },
      { color: "#fde68a", weight: 0.06 },
      { color: "#ffffff", weight: 0.05 },
    ];
    function pickColor() {
      let r = Math.random();
      for (const item of palette) {
        r -= item.weight;
        if (r <= 0) return item.color;
      }
      return "#6ee7b7";
    }

    for (let i = 0; i < 430; i++) {
      const h = Math.pow(Math.random(), 0.72);
      const tierWave = 1 + 0.12 * Math.sin(h * Math.PI * 7);
      const maxR = h * tierWave;
      treeParticles.push({
        h,
        radius: maxR * Math.sqrt(0.18 + Math.random() * 0.82),
        angle: Math.random() * Math.PI * 2,
        size: rand(1.1, 2.7),
        color: pickColor(),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.025, 0.06),
        isGarland: false,
      });
    }

    for (let i = 0; i < 95; i++) {
      const t = i / 95;
      treeParticles.push({
        h: 0.04 + t * 0.92,
        radius: (0.04 + t * 0.92) * 1.03,
        angle: t * Math.PI * 10,
        size: i % 3 === 0 ? rand(2.3, 3.6) : rand(1.7, 2.8),
        color: i % 3 === 0 ? "#fde68a" : i % 3 === 1 ? "#fbcfe8" : "#7dd3fc",
        phase: t * 12,
        speed: 0.055,
        isGarland: true,
      });
    }

    treeGifts = [
      { ox: -0.31, oy: 0.02, w: 0.095, h: 0.075, box: "#be123c", ribbon: "#fde68a" },
      { ox: -0.17, oy: 0.05, w: 0.11, h: 0.085, box: "#0f766e", ribbon: "#fbcfe8" },
      { ox: 0.02, oy: 0.06, w: 0.115, h: 0.08, box: "#d97706", ribbon: "#fffbeb" },
      { ox: 0.19, oy: 0.04, w: 0.1, h: 0.09, box: "#7c3aed", ribbon: "#fde68a" },
      { ox: 0.32, oy: 0.02, w: 0.085, h: 0.07, box: "#e11d48", ribbon: "#e0f2fe" },
    ];
  }

  function initButterflies() {
    butterflies = [
      { color: "#7dd3fc", glow: "rgba(125,211,252,0.7)", rx: 0.34, ry: 0.12, cx: 0.5, cy: 0.28, speed: 0.009, phase: 0.2, flapSpeed: 0.17, scale: 0.95, trail: [] },
      { color: "#d8b4fe", glow: "rgba(216,180,254,0.68)", rx: 0.29, ry: 0.15, cx: 0.48, cy: 0.41, speed: -0.0075, phase: 1.9, flapSpeed: 0.19, scale: 0.78, trail: [] },
      { color: "#fde68a", glow: "rgba(253,230,138,0.72)", rx: 0.32, ry: 0.13, cx: 0.52, cy: 0.49, speed: 0.0085, phase: 3.4, flapSpeed: 0.16, scale: 0.92, trail: [] },
      { color: "#f9a8d4", glow: "rgba(249,168,212,0.7)", rx: 0.38, ry: 0.1, cx: 0.5, cy: 0.55, speed: -0.0068, phase: 4.9, flapSpeed: 0.2, scale: 0.72, trail: [] },
      { color: "#6ee7b7", glow: "rgba(110,231,183,0.7)", rx: 0.36, ry: 0.14, cx: 0.5, cy: 0.34, speed: 0.006, phase: 5.7, flapSpeed: 0.18, scale: 0.84, trail: [] },
    ];
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    skyCanvas.width = Math.floor(width * dpr);
    skyCanvas.height = Math.floor(height * dpr);
    skyCanvas.style.width = `${width}px`;
    skyCanvas.style.height = `${height}px`;
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    sceneCanvas.width = Math.floor(width * dpr);
    sceneCanvas.height = Math.floor(height * dpr);
    sceneCanvas.style.width = `${width}px`;
    sceneCanvas.style.height = `${height}px`;
    sceneCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initSky();
  }

  window.addEventListener("resize", resize);

  /* Sparkle burst, Floating hearts, Sky Lanterns & Heart Fireworks */
  function spawnBurst(x, y, count, colors) {
    if (sparkles.length > 260) sparkles.splice(0, 60);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = rand(1.1, 4.8);
      sparkles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - rand(0.3, 1.4),
        life: 1,
        decay: rand(0.015, 0.032),
        size: rand(1.5, 3.8),
        color: colors[i % colors.length],
      });
    }
  }

  function spawnFloatingHeart(x, y, size) {
    if (floatingHearts.length > 36) floatingHearts.shift();
    floatingHearts.push({
      x: x + rand(-10, 10),
      y,
      vx: rand(-0.45, 0.45),
      vy: rand(-1.35, -0.75),
      size: size || rand(9, 16),
      life: 1,
      decay: rand(0.0055, 0.01),
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.4 ? "#fda4af" : "#fb7185",
    });
  }

  function spawnAmbientLanterns(count) {
    for (let i = 0; i < count; i++) {
      if (lanterns.length > 28) lanterns.shift();
      lanterns.push({
        x: rand(width * 0.06, width * 0.94),
        y: height + rand(15, 190),
        size: rand(9, 18),
        vy: rand(0.55, 1.35),
        swayAmp: rand(0.25, 0.7),
        phase: Math.random() * Math.PI * 2,
        alpha: rand(0.55, 0.95),
      });
    }
  }

  function launchHeartFirework(cx, cy) {
    const colors = ["#fda4af", "#fb7185", "#fde68a", "#fff1f2", "#f9a8d4"];
    const mainColor = colors[Math.floor(Math.random() * colors.length)];
    const count = 42;
    const scale = rand(3.2, 4.6);

    if (fireworkParticles.length > 280) fireworkParticles.splice(0, 80);

    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      fireworkParticles.push({
        x: cx,
        y: cy,
        vx: (hx / 16) * scale + rand(-0.2, 0.2),
        vy: (hy / 16) * scale + rand(-0.2, 0.2),
        life: 1,
        decay: rand(0.011, 0.018),
        size: rand(1.9, 3.2),
        color: i % 4 === 0 ? "#fde68a" : mainColor,
      });
    }
  }

  // Magic Finger Trail across all scenes
  document.addEventListener(
    "pointermove",
    (e) => {
      const now = performance.now();
      if (now - lastTrailTime < 22) return;
      lastTrailTime = now;
      if (fingerTrail.length > 85) fingerTrail.shift();
      fingerTrail.push({
        x: e.clientX,
        y: e.clientY,
        vx: rand(-0.45, 0.45),
        vy: rand(-0.85, 0.25),
        life: 1,
        size: rand(1.8, 3.6),
        color: Math.random() > 0.45 ? "#fde68a" : "#fda4af",
      });
    },
    { passive: true }
  );

  // Gentle stardust on tap anywhere (+ heart fireworks on tapping open sky in Scene 6)
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.target.closest("button") || e.target.closest("input") || e.target.closest(".heart-tile")) return;
      spawnBurst(e.clientX, e.clientY, 10, ["#f5d78e", "#fffbeb", "#fda4af", "#a7f3d0"]);
      if (currentScene === "heart" && e.clientY < height * 0.72) {
        launchHeartFirework(e.clientX, e.clientY);
      }
    },
    { passive: true }
  );

  function drawMiniHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(0, s * 0.65);
    ctx.bezierCurveTo(-s * 1.35, -s * 0.15, -s * 1.25, -s * 1.25, 0, -s * 0.48);
    ctx.bezierCurveTo(s * 1.25, -s * 1.25, s * 1.35, -s * 0.15, 0, s * 0.65);
    ctx.fill();
    ctx.restore();
  }

  function drawLanternParticle(ctx, l, t) {
    const x = l.x + Math.sin(t * 0.02 + l.phase) * l.swayAmp * 16;
    const y = l.y;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = l.alpha;

    const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, l.size * 1.9);
    glow.addColorStop(0, "rgba(253, 224, 71, 0.78)");
    glow.addColorStop(0.45, "rgba(251, 146, 60, 0.25)");
    glow.addColorStop(1, "rgba(251, 146, 60, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, l.size * 1.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fdba74";
    ctx.beginPath();
    ctx.roundRect(-l.size * 0.44, -l.size * 0.56, l.size * 0.88, l.size * 1.05, l.size * 0.28);
    ctx.fill();

    ctx.fillStyle = "#fef9c3";
    ctx.beginPath();
    ctx.arc(0, l.size * 0.12, l.size * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGlowingButterfly(ctx, b, t, countScale, orbitBoost) {
    const boost = orbitBoost || 1;
    const angle = t * b.speed + b.phase;
    const bx = width * b.cx + Math.cos(angle) * Math.min(width * b.rx * boost, 195 * boost);
    const by = height * b.cy + Math.sin(angle * 2) * Math.min(height * b.ry * boost, 88 * boost);
    const tilt = Math.sin(angle) * 0.36;
    const flap = Math.abs(Math.cos(t * b.flapSpeed + b.phase));
    const wingScaleX = 0.28 + flap * 0.72;
    const s = 17 * b.scale * countScale;

    b.trail.push({ x: bx, y: by, life: 1 });
    if (b.trail.length > 14) b.trail.shift();

    ctx.save();
    for (let i = 0; i < b.trail.length; i++) {
      const tr = b.trail[i];
      tr.life -= 0.055;
      if (tr.life <= 0) continue;
      ctx.globalAlpha = tr.life * 0.45;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(tr.x + Math.sin(i * 1.7 + t * 0.08) * 3, tr.y + i * 0.4, 1.3 * tr.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(tilt);
    ctx.strokeStyle = b.color;
    ctx.fillStyle = b.color;
    ctx.shadowColor = b.glow;
    ctx.shadowBlur = 14;
    ctx.lineWidth = 1.4;

    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.scale(dir * wingScaleX, 1);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(s * 0.45, -s * 0.95, s * 1.25, -s * 0.75, s * 0.98, -s * 0.05);
      ctx.bezierCurveTo(s * 0.75, s * 0.28, s * 0.25, s * 0.16, 0, 0);
      ctx.globalAlpha = 0.16;
      ctx.fill();
      ctx.globalAlpha = 0.92;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(s * 0.55, s * 0.1, s * 0.85, s * 0.65, s * 0.38, s * 0.78);
      ctx.bezierCurveTo(s * 0.12, s * 0.82, s * 0.04, s * 0.34, 0, 0);
      ctx.globalAlpha = 0.14;
      ctx.fill();
      ctx.globalAlpha = 0.88;
      ctx.stroke();

      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(s * 0.65, -s * 0.34, 1.35, 0, Math.PI * 2);
      ctx.arc(s * 0.38, -s * 0.18, 1.0, 0, Math.PI * 2);
      ctx.arc(s * 0.35, s * 0.44, 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });

    ctx.globalAlpha = 0.95;
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.6, s * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawStar(ctx, cx, cy, outerR, innerR, rot, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderTreeScene(ctx, t) {
    treeProgress = Math.min(1, treeProgress + 0.028);
    if (!treeDragging) {
      treeDragOffset += treeSpinVel;
      treeSpinVel *= 0.94;
    }

    if (treeLit && treeLightSweep < 1) {
      const elapsed = performance.now() - treeLightStartMs;
      treeLightSweep = Math.min(1, Math.max(0.01, elapsed / 1350));
      if (treeLightSweep >= 1 && !treeLightDone) {
        treeLightDone = true;
        sceneTree.classList.remove("tree-unlit", "tree-lighting");
        const topY = height * 0.16;
        spawnBurst(width / 2, topY, 44, ["#fef08a", "#ffffff", "#6ee7b7", "#fda4af"]);
        launchHeartFirework(width * 0.24, height * 0.2);
        launchHeartFirework(width * 0.76, height * 0.22);
      }
    }

    const ease = 1 - Math.pow(1 - treeProgress, 3);
    const litRatio = treeLit ? treeLightSweep : 0;
    const treeTopY = height * 0.16;
    const treeHeight = Math.min(height * 0.44, 345);
    const treeMaxRadius = Math.min(width * 0.36, 142);
    const centerX = width / 2;
    const baseY = treeTopY + treeHeight;
    const rotAngle = t * (treeLit ? 0.01 : 0.004) + treeDragOffset;

    const glowRadius = treeMaxRadius * (1.28 + audioEnergy * 0.34);
    const glow = ctx.createRadialGradient(
      centerX,
      treeTopY + treeHeight * 0.56,
      10,
      centerX,
      treeTopY + treeHeight * 0.56,
      glowRadius
    );
    const glowAlpha = (0.06 + 0.24 * litRatio) * (1 + audioEnergy * 0.45);
    glow.addColorStop(0, `rgba(52, 211, 153, ${glowAlpha.toFixed(3)})`);
    glow.addColorStop(0.55, `rgba(16, 185, 129, ${(glowAlpha * 0.38).toFixed(3)})`);
    glow.addColorStop(1, "rgba(16, 185, 129, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(centerX, treeTopY + treeHeight * 0.56, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    const projected = [];
    for (let i = 0; i < treeParticles.length; i++) {
      const p = treeParticles[i];
      const a = p.angle + rotAngle;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      const spread = ease * treeMaxRadius;
      const x = centerX + cosA * p.radius * spread;
      const y = treeTopY + p.h * treeHeight * (0.35 + 0.65 * ease) + sinA * p.radius * spread * 0.14;
      projected.push({ p, x, y, depth: (sinA + 1) * 0.5 });
    }
    projected.sort((a, b) => a.depth - b.depth);

    const sweepThreshold = 1 - litRatio; // bottom (h=1) lights up first -> top (h=0)
    for (let i = 0; i < projected.length; i++) {
      const { p, x, y, depth } = projected[i];
      const isLit = treeLit && p.h >= sweepThreshold;
      const twinkle = 0.58 + 0.42 * Math.sin(t * p.speed + p.phase);
      const alpha = isLit
        ? (0.34 + depth * 0.66) * twinkle * ease
        : (0.14 + depth * 0.16) * ease;
      const r = isLit ? p.size * (0.72 + depth * 0.52 + audioEnergy * 0.16) : p.size * 0.66;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = isLit ? p.color : "#475569";
      if (isLit && (p.isGarland || depth > 0.72)) {
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.isGarland ? 13 : 7;
      }
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Soft rising golden light aura + spiral sparks during light-up ritual (no hard clipped edge)
    if (treeLit && treeLightSweep < 1) {
      const waveY = treeTopY + sweepThreshold * treeHeight;
      const waveR = Math.max(22, sweepThreshold * treeMaxRadius * 0.95);
      ctx.save();
      const wg = ctx.createRadialGradient(centerX, waveY, 2, centerX, waveY, waveR);
      wg.addColorStop(0, "rgba(254, 240, 138, 0.52)");
      wg.addColorStop(0.45, "rgba(253, 224, 71, 0.18)");
      wg.addColorStop(1, "rgba(254, 240, 138, 0)");
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.arc(centerX, waveY, waveR, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 6; i++) {
        const sa = t * 0.12 + (i * Math.PI) / 3;
        const sx = centerX + Math.cos(sa) * waveR * 0.7;
        const sy = waveY + Math.sin(sa) * 10;
        ctx.fillStyle = i % 2 === 0 ? "#fef08a" : "#ffffff";
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Upgraded 3D Gift Boxes with lid, ribbon, dual bow & soft shadow
    const boxBaseScale = Math.min(width * 0.72, 286);
    ctx.save();
    ctx.globalAlpha = (treeLit ? 0.35 + 0.65 * litRatio : 0.25) * ease;
    for (const g of treeGifts) {
      const gw = g.w * boxBaseScale;
      const gh = g.h * boxBaseScale;
      const gx = centerX + g.ox * boxBaseScale - gw / 2;
      const gy = baseY + g.oy * boxBaseScale - gh + 8;

      // Ground shadow
      ctx.fillStyle = "rgba(2, 6, 23, 0.42)";
      ctx.beginPath();
      ctx.ellipse(gx + gw / 2, gy + gh + 2, gw * 0.56, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Box body
      const bGrad = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh);
      bGrad.addColorStop(0, g.box);
      bGrad.addColorStop(1, "rgba(15, 23, 42, 0.85)");
      ctx.fillStyle = g.box;
      ctx.beginPath();
      ctx.roundRect(gx, gy + 3, gw, gh - 3, 4);
      ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.beginPath();
      ctx.roundRect(gx + gw * 0.58, gy + 3, gw * 0.42, gh - 3, [0, 4, 4, 0]);
      ctx.fill();

      // 3D overhanging lid
      ctx.fillStyle = g.box;
      ctx.beginPath();
      ctx.roundRect(gx - 2, gy - 1, gw + 4, Math.max(6, gh * 0.27), 3);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.24)";
      ctx.fillRect(gx - 1, gy, gw + 2, 2.5);

      // Glossy ribbons
      ctx.fillStyle = g.ribbon;
      ctx.fillRect(gx + gw * 0.43, gy - 1, gw * 0.14, gh + 1);
      ctx.fillRect(gx - 2, gy + gh * 0.46, gw + 4, gh * 0.15);

      // Dual bow loops
      ctx.strokeStyle = g.ribbon;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(gx + gw * 0.39, gy - 3.5, 4.5, 2.8, -0.45, 0, Math.PI * 2);
      ctx.ellipse(gx + gw * 0.61, gy - 3.5, 4.5, 2.8, 0.45, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    const starY = treeTopY - 8 + (1 - ease) * 36;
    const starActive = treeLit && treeLightSweep >= 0.92;
    const pulse = (starActive ? 1.05 : 0.72) + 0.12 * Math.sin(t * 0.06) + audioEnergy * 0.22;
    ctx.save();
    const starHalo = ctx.createRadialGradient(centerX, starY, 2, centerX, starY, 40 * pulse);
    starHalo.addColorStop(0, starActive ? "rgba(255, 251, 235, 0.96)" : "rgba(226, 232, 240, 0.42)");
    starHalo.addColorStop(0.35, starActive ? "rgba(253, 224, 71, 0.58)" : "rgba(148, 163, 184, 0.16)");
    starHalo.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.fillStyle = starHalo;
    ctx.beginPath();
    ctx.arc(centerX, starY, 40 * pulse, 0, Math.PI * 2);
    ctx.fill();

    if (starActive) {
      ctx.strokeStyle = "rgba(254, 249, 195, 0.46)";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const a = t * 0.012 + (i * Math.PI) / 4;
        const rayLen = (i % 2 === 0 ? 28 : 20) * pulse;
        ctx.beginPath();
        ctx.moveTo(centerX - Math.cos(a) * rayLen, starY - Math.sin(a) * rayLen);
        ctx.lineTo(centerX + Math.cos(a) * rayLen, starY + Math.sin(a) * rayLen);
        ctx.stroke();
      }
    }

    drawStar(ctx, centerX, starY, 14.5 * pulse, 6.2 * pulse, Math.sin(t * 0.025) * 0.08, starActive ? "#fef08a" : "#cbd5e1");
    drawStar(ctx, centerX, starY, 7.6 * pulse, 3.4 * pulse, Math.sin(t * 0.025) * 0.08, starActive ? "#ffffff" : "#e2e8f0");
    ctx.restore();

    if (starActive) {
      for (let i = 0; i < butterflies.length; i++) {
        drawGlowingButterfly(ctx, butterflies[i], t, 0.96, 1.0);
      }
    }
  }

  let frame = 0;
  function animate(now) {
    frame += 1;
    if (frame % 10 === 0) updateLiveLyric();
    sampleAudioEnergy();

    const targetSnowBoost = isChorus ? 1.85 : 1.0;
    snowBoost += (targetSnowBoost - snowBoost) * 0.03;

    // ----- LAYER 1: SKY CANVAS -----
    skyCtx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(frame * s.speed + s.phase));
      skyCtx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    if (!shootingStar && now > nextShootTime) {
      shootingStar = {
        x: rand(width * 0.1, width * 0.8),
        y: rand(height * 0.04, height * 0.28),
        vx: rand(5.2, 7.6),
        vy: rand(2.2, 3.8),
        life: 1,
      };
      nextShootTime = now + rand(7000, 13000);
    }
    if (shootingStar) {
      shootingStar.x += shootingStar.vx;
      shootingStar.y += shootingStar.vy;
      shootingStar.life -= 0.02;
      if (shootingStar.life <= 0) {
        shootingStar = null;
      } else {
        const tailLen = 68;
        const grad = skyCtx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.vx * tailLen * 0.16,
          shootingStar.y - shootingStar.vy * tailLen * 0.16
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.life.toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        skyCtx.strokeStyle = grad;
        skyCtx.lineWidth = 1.8;
        skyCtx.beginPath();
        skyCtx.moveTo(shootingStar.x, shootingStar.y);
        skyCtx.lineTo(
          shootingStar.x - shootingStar.vx * tailLen * 0.16,
          shootingStar.y - shootingStar.vy * tailLen * 0.16
        );
        skyCtx.stroke();
      }
    }

    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      f.y += f.speedY * snowBoost;
      f.x += Math.sin(frame * f.driftFreq + f.phase) * f.driftAmp * snowBoost;
      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      const alpha = Math.min(1, f.alpha * (0.85 + 0.15 * snowBoost));
      skyCtx.fillStyle = `rgba(248, 250, 252, ${alpha.toFixed(3)})`;
      skyCtx.beginPath();
      skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    // Soft foreground bokeh depth-of-field snow orbs
    for (let i = 0; i < bokehOrbs.length; i++) {
      const o = bokehOrbs[i];
      o.y += o.speedY * (0.85 + 0.15 * snowBoost);
      o.x += Math.sin(frame * 0.008 + o.phase) * o.drift;
      if (o.y > height + 30) {
        o.y = -30;
        o.x = Math.random() * width;
      }
      const bg = skyCtx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      bg.addColorStop(0, `rgba(248, 250, 252, ${(o.alpha * (1 + audioEnergy * 0.35)).toFixed(3)})`);
      bg.addColorStop(1, "rgba(248, 250, 252, 0)");
      skyCtx.fillStyle = bg;
      skyCtx.beginPath();
      skyCtx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    // ----- LAYER 2: SCENE CANVAS -----
    sceneCtx.clearRect(0, 0, width, height);

    if (currentScene === "tree") {
      renderTreeScene(sceneCtx, frame);
      if (isChorus && frame % 160 === 0) {
        launchHeartFirework(rand(width * 0.18, width * 0.82), rand(height * 0.14, height * 0.28));
      }
    } else if (currentScene === "lantern") {
      if (frame % 48 === 0 && lanterns.length < 18) spawnAmbientLanterns(1);
    } else if (currentScene === "heart") {
      if (frame % 44 === 0 && floatingHearts.length < 14) {
        spawnFloatingHeart(rand(width * 0.12, width * 0.88), height * 0.86, rand(8, 15));
      }
      if (frame % 170 === 0 && lanterns.length < 6) {
        spawnAmbientLanterns(1);
      }
      if (isChorus && frame % 120 === 0) {
        launchHeartFirework(rand(width * 0.16, width * 0.84), rand(height * 0.14, height * 0.3));
      }
      for (let i = 0; i < 3; i++) {
        drawGlowingButterfly(sceneCtx, butterflies[i], frame, 0.9, 1.24);
      }
    }

    // Sky lanterns
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.y -= l.vy;
      if (l.y < -40) {
        lanterns.splice(i, 1);
        continue;
      }
      drawLanternParticle(sceneCtx, l, frame);
    }

    // Floating hearts
    for (let i = floatingHearts.length - 1; i >= 0; i--) {
      const h = floatingHearts[i];
      h.y += h.vy;
      h.x += h.vx + Math.sin(frame * 0.04 + h.phase) * 0.35;
      h.life -= h.decay;
      if (h.life <= 0) {
        floatingHearts.splice(i, 1);
        continue;
      }
      drawMiniHeart(sceneCtx, h.x, h.y, h.size, h.color, h.life * 0.72);
    }

    // Heart firework particles
    for (let i = fireworkParticles.length - 1; i >= 0; i--) {
      const fw = fireworkParticles[i];
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += 0.025;
      fw.vx *= 0.985;
      fw.vy *= 0.985;
      fw.life -= fw.decay;
      if (fw.life <= 0) {
        fireworkParticles.splice(i, 1);
        continue;
      }
      sceneCtx.save();
      sceneCtx.globalAlpha = fw.life;
      sceneCtx.fillStyle = fw.color;
      sceneCtx.shadowColor = fw.color;
      sceneCtx.shadowBlur = 10;
      sceneCtx.beginPath();
      sceneCtx.arc(fw.x, fw.y, fw.size * (0.4 + fw.life * 0.6), 0, Math.PI * 2);
      sceneCtx.fill();
      sceneCtx.restore();
    }

    // Magic finger stardust trail
    for (let i = fingerTrail.length - 1; i >= 0; i--) {
      const pt = fingerTrail[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.life -= 0.028;
      if (pt.life <= 0) {
        fingerTrail.splice(i, 1);
        continue;
      }
      sceneCtx.save();
      sceneCtx.globalAlpha = pt.life * 0.85;
      sceneCtx.fillStyle = pt.color;
      sceneCtx.shadowColor = pt.color;
      sceneCtx.shadowBlur = 9;
      sceneCtx.beginPath();
      sceneCtx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
      sceneCtx.fill();
      sceneCtx.restore();
    }

    // Touch / celebration sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.045;
      sp.vx *= 0.98;
      sp.life -= sp.decay;
      if (sp.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      sceneCtx.save();
      sceneCtx.globalAlpha = sp.life;
      sceneCtx.fillStyle = sp.color;
      sceneCtx.shadowColor = sp.color;
      sceneCtx.shadowBlur = 8;
      sceneCtx.beginPath();
      sceneCtx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
      sceneCtx.fill();
      sceneCtx.restore();
    }

    window.requestAnimationFrame(animate);
  }

  // Boot
  buildWishChips();
  resize();
  initTree();
  initButterflies();
  nextShootTime = performance.now() + 2600;
  window.requestAnimationFrame(animate);
})();
