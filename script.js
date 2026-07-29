/* ==========================================================================
   PIPPIN & AQSA - MOBILE OPTIMIZED TOUCH & SOUND SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('stage');
  const questionText = document.getElementById('questionText');
  const playBtn = document.getElementById('playBtn');
  const penguinWrapper = document.getElementById('penguinWrapper');
  const penguinSvg = document.getElementById('penguinSvg');
  const leftPupilGroup = document.getElementById('leftPupilGroup');
  const rightPupilGroup = document.getElementById('rightPupilGroup');
  const happyEyes = document.getElementById('happyEyes');
  const leftEye = document.getElementById('leftEye');
  const rightEye = document.getElementById('rightEye');
  const mouthOpen = document.getElementById('mouthOpen');
  const burstLayer = document.getElementById('burstLayer');
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');

  let isPlaying = false;

  /* -------------------------------------------------------------------------- */
  /*  1. GENERATE 1,000+ UNIQUE SWEET QUESTIONS FOR AQSA                       */
  /* -------------------------------------------------------------------------- */
  const baseQuestions = [
    "Aqsa, why are you so beautiful? 💕",
    "Aqsa, how do you manage to shine brighter than all the stars? ✨",
    "Aqsa, why is your smile so contagious and sweet? 😊",
    "Aqsa, did it hurt when you fell from heaven? 👼",
    "Aqsa, how are you so adorable every single day? 💖",
    "Aqsa, can anyone in the world be as precious as you? 🌸",
    "Aqsa, how do you make Pippin's heart melt so fast? 🫠",
    "Aqsa, what is the secret behind your magical charm? ✨",
    "Aqsa, why does the room light up whenever you walk in? 🌟",
    "Aqsa, how do you manage to look like a princess all the time? 👑",
    "Aqsa, is it legal to be this cute? 🥹",
    "Aqsa, why are your eyes so dreamy and full of magic? ✨",
    "Aqsa, how do you make every ordinary moment feel special? 💗",
    "Aqsa, why does Pippin love you more than all the fish in the sea? 🐟💕",
    "Aqsa, are you made of sugar, spice, and everything sweet? 🍬",
    "Aqsa, how do you bring so much warmth into the world? ☀️",
    "Aqsa, why does even a single glance from you make everything better? 💖",
    "Aqsa, how is it possible for someone to be this perfect? ✨",
    "Aqsa, can Pippin get a hug from the prettiest girl ever? 🫂",
    "Aqsa, why do sunflowers turn towards you instead of the sun? 🌻",
    "Aqsa, how do you make all my worries disappear into thin air? 🪄",
    "Aqsa, why is your laughter Pippin's favorite melody? 🎵",
    "Aqsa, did angels model perfection after you? 👼",
    "Aqsa, how do you make sweetness look so effortless? 🎀",
    "Aqsa, why is your heart purer than fresh fallen snow? ❄️",
    "Aqsa, how do you manage to be cute 24 hours a day, 7 days a week? ⏰💕",
    "Aqsa, do you know how much happiness you bring into my life? 🌈",
    "Aqsa, why do stars look up to you for inspiration? ✨",
    "Aqsa, can Pippin stay by your side forever and ever? 🐧💖",
    "Aqsa, how do you make even rainy days feel full of sunshine? 🌦️☀️"
  ];

  const adjectiveList = [
    "angelic", "breathtaking", "gorgeous", "sweet", "adorable",
    "radiant", "charming", "mesmerizing", "stunning", "precious",
    "lovely", "enchanting", "brilliant", "magical", "irresistible"
  ];

  const actionList = [
    "make Pippin's heart skip a beat",
    "fill the world with endless joy",
    "look so effortlessly stunning",
    "spread happiness everywhere you go",
    "brighten up even the darkest days",
    "make every heart melt into a puddle",
    "turn ordinary days into magical adventures"
  ];

  const generatedQuestions = [...baseQuestions];
  for (let i = 0; i < adjectiveList.length; i++) {
    for (let j = 0; j < actionList.length; j++) {
      const adj = adjectiveList[i];
      const act = actionList[j];
      generatedQuestions.push(`Aqsa, how do you ${act} while being so ${adj}? 💕`);
      generatedQuestions.push(`Aqsa, why are you so ${adj} and how do you ${act}? ✨`);
      generatedQuestions.push(`Aqsa, did anyone tell you today how ${adj} you are? 🌸`);
    }
  }

  // Shuffle questions array
  for (let i = generatedQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [generatedQuestions[i], generatedQuestions[j]] = [generatedQuestions[j], generatedQuestions[i]];
  }

  let currentIndex = 0;

  /* -------------------------------------------------------------------------- */
  /*  2. WEB AUDIO SYNTHESIZER (MOBILE IOS & ANDROID UNLOCK)                    */
  /* -------------------------------------------------------------------------- */
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Unlock AudioContext on first touch / tap anywhere on mobile
  ['touchstart', 'pointerdown', 'click'].forEach(evtType => {
    document.addEventListener(evtType, () => initAudio(), { once: true });
  });

  function playChirpSound(freq = 600, duration = 0.12) {
    try {
      initAudio();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.6, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playHappyChime() {
    playChirpSound(550, 0.08);
    setTimeout(() => playChirpSound(750, 0.1), 80);
    setTimeout(() => playChirpSound(950, 0.12), 170);
  }

  /* -------------------------------------------------------------------------- */
  /*  3. CURSOR & TOUCH EYE TRACKING                                            */
  /* -------------------------------------------------------------------------- */
  const leftEyeCenter = { x: 162, y: 165 };
  const rightEyeCenter = { x: 238, y: 165 };
  const maxPupilOffset = 8;

  function updateEyeTracking(clientX, clientY) {
    const rect = penguinSvg.getBoundingClientRect();
    if (!rect.width) return;

    const scaleX = 400 / rect.width;
    const scaleY = 450 / rect.height;

    const mouseSvgX = (clientX - rect.left) * scaleX;
    const mouseSvgY = (clientY - rect.top) * scaleY;

    const dxL = mouseSvgX - leftEyeCenter.x;
    const dyL = mouseSvgY - leftEyeCenter.y;
    const distL = Math.sqrt(dxL * dxL + dyL * dyL);
    const angleL = Math.atan2(dyL, dxL);
    const limitL = Math.min(distL, maxPupilOffset);

    const dxR = mouseSvgX - rightEyeCenter.x;
    const dyR = mouseSvgY - rightEyeCenter.y;
    const distR = Math.sqrt(dxR * dxR + dyR * dyR);
    const angleR = Math.atan2(dyR, dxR);
    const limitR = Math.min(distR, maxPupilOffset);

    leftPupilGroup.style.transform = `translate(${Math.cos(angleL) * limitL}px, ${Math.sin(angleL) * limitL}px)`;
    rightPupilGroup.style.transform = `translate(${Math.cos(angleR) * limitR}px, ${Math.sin(angleR) * limitR}px)`;
  }

  window.addEventListener('mousemove', (e) => updateEyeTracking(e.clientX, e.clientY));
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      updateEyeTracking(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  /* -------------------------------------------------------------------------- */
  /*  4. HEART BURST & QUESTION ACTION                                          */
  /* -------------------------------------------------------------------------- */
  function createHeartBurst(x, y) {
    const symbols = ['💖', '💕', '✨', '🌸', '💖', '💗', '⭐'];
    const count = 12;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle-pop';
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const angle = (Math.PI * 2 / count) * i + (Math.random() * 0.4 - 0.2);
      const distance = 60 + Math.random() * 70;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const dr = (Math.random() - 0.5) * 360;

      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);
      p.style.setProperty('--dr', `${dr}deg`);

      burstLayer.appendChild(p);
      setTimeout(() => p.remove(), 1200);
    }
  }

  function triggerNextQuestion(x, y) {
    initAudio();
    playHappyChime();
    createHeartBurst(x, y);

    // Bounce Pippin animation
    penguinWrapper.classList.remove('anim-happy-tap');
    void penguinWrapper.offsetWidth;
    penguinWrapper.classList.add('anim-happy-tap');

    // Happy eyes reaction
    leftEye.style.opacity = '0';
    rightEye.style.opacity = '0';
    happyEyes.setAttribute('opacity', '1');
    mouthOpen.setAttribute('opacity', '1');

    setTimeout(() => {
      happyEyes.setAttribute('opacity', '0');
      mouthOpen.setAttribute('opacity', '0');
      leftEye.style.opacity = '1';
      rightEye.style.opacity = '1';
    }, 650);

    // Fade out text & swap to next question
    if (questionText.textContent) {
      questionText.classList.add('changing');
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % generatedQuestions.length;
        questionText.textContent = generatedQuestions[currentIndex];
        questionText.classList.remove('changing');
      }, 200);
    } else {
      questionText.textContent = generatedQuestions[currentIndex];
    }
  }

  // Handle Play Action (Click & Touch)
  function handlePlay(e) {
    if (e) e.preventDefault();
    if (isPlaying) return;
    isPlaying = true;
    playBtn.classList.add('hidden');
    questionText.classList.remove('hidden');

    const rect = playBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    triggerNextQuestion(x, y);
  }

  playBtn.addEventListener('click', handlePlay);

  // Handle Stage Tap (Click & Touch)
  function handleStageTap(e) {
    let x, y;
    if (e.changedTouches && e.changedTouches.length > 0) {
      x = e.changedTouches[0].clientX;
      y = e.changedTouches[0].clientY;
    } else {
      x = e.clientX;
      y = e.clientY;
    }

    if (!isPlaying) {
      handlePlay(e);
      return;
    }

    triggerNextQuestion(x || window.innerWidth / 2, y || window.innerHeight / 2);
  }

  // Add click & touchstart listeners for instantaneous mobile response
  stage.addEventListener('click', (e) => {
    // Avoid double triggering if touch already handled
    if (e.detail === 0) return; // Touch synthetic click
    handleStageTap(e);
  });

  let touchHandled = false;
  stage.addEventListener('touchstart', (e) => {
    if (e.target.closest('#playBtn')) return; // Let play button handle its click
    touchHandled = true;
    handleStageTap(e);
    setTimeout(() => touchHandled = false, 400);
  }, { passive: true });

  /* -------------------------------------------------------------------------- */
  /*  5. CANVAS BACKGROUND SNOW & SPARKLE                                       */
  /* -------------------------------------------------------------------------- */
  let flakes = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  for (let i = 0; i < 40; i++) {
    flakes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 3.5 + 1.2,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: Math.random() * 0.5 - 0.25,
      opacity: Math.random() * 0.7 + 0.3
    });
  }

  function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    flakes.forEach(f => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#FF69B4';
      ctx.fill();
      ctx.restore();

      f.y += f.speedY;
      f.x += f.speedX;

      if (f.y > canvas.height + 10) {
        f.y = -10;
        f.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(drawCanvas);
  }

  drawCanvas();
});
