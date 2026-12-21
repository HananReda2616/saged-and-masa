// دايماً ابدأ الصفحة من فوق أول ما تتعمل Reload
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

const welcomeOverlay = document.getElementById('welcomeOverlay');
const startPartyBtn = document.getElementById('startPartyBtn');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const confettiContainer = document.getElementById('confettiContainer');

let isPlaying = false;
const colors = ['#ff4d6d', '#4cc9f0', '#ffd166', '#06d6a0', '#b5179e', '#fb8500'];

// Start Party Button
startPartyBtn.addEventListener('click', () => {
  welcomeOverlay.classList.add('hidden');
  bgMusic.play().then(() => {
    isPlaying = true;
    musicToggle.textContent = '🔊';
  }).catch(() => {
    isPlaying = false;
    musicToggle.textContent = '🔇';
  });
  launchConfetti(60);
});

// Music Toggle Button
musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicToggle.textContent = '🔇';
  } else {
    bgMusic.play();
    isPlaying = true;
    musicToggle.textContent = '🔊';
  }
});

// ===== Step-by-Step Photo Reveal (الزرار يتحرك + سكرول تلقائي بعد ثانيتين) =====
const stepButtons = document.querySelectorAll('.step-btn');

stepButtons.forEach((btn) => {
  let currentPhotoIndex = 0;
  const stageId = btn.getAttribute('data-stage');
  const stageContainer = document.getElementById(stageId);
  const photos = stageContainer.querySelectorAll('.photo-step');
  const card = btn.closest('.story-card');
  const nextStageBtn = card.querySelector('.next-stage-btn');

  btn.addEventListener('click', () => {
    if (currentPhotoIndex < photos.length) {
      photos[currentPhotoIndex].classList.add('shown');
      currentPhotoIndex++;
      launchConfetti(15);

      if (currentPhotoIndex < photos.length) {
        btn.textContent = `Show Photo ${currentPhotoIndex + 1} of ${photos.length} 🎁`;
        stageContainer.insertBefore(btn, photos[currentPhotoIndex]);

        setTimeout(() => {
          btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 2000);
      } else {
        btn.style.display = 'none';
        if (nextStageBtn) {
          nextStageBtn.classList.remove('hidden-btn');

          setTimeout(() => {
            nextStageBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 2000);
        }
        launchConfetti(35);
      }
    }
  });
});

// Smooth Scroll to Next Stage
const nextStageButtons = document.querySelectorAll('.next-stage-btn');
nextStageButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-next');
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== 1. Interactive Birthday Cake =====
const blowCandlesBtn = document.getElementById('blowCandlesBtn');
const flames = [
  document.getElementById('flame1'),
  document.getElementById('flame2'),
  document.getElementById('flame3')
];
const candleElements = document.querySelectorAll('.candle');
const wishMessage = document.getElementById('wishMessage');

let blownCount = 0;

function blowNextCandle() {
  if (blownCount < flames.length) {
    flames[blownCount].classList.add('off');
    const currentCandle = candleElements[blownCount];
    currentCandle.classList.remove('fly-bounce');
    void currentCandle.offsetWidth;
    currentCandle.classList.add('fly-bounce');
    blownCount++;
    launchConfetti(20);

    if (blownCount < flames.length) {
      blowCandlesBtn.textContent = `Blow Out Candle #${blownCount + 1}! 💨`;
    } else {
      wishMessage.classList.remove('hidden-text');
      blowCandlesBtn.textContent = 'Light Candles Again! 🔥';
      launchConfetti(80);
      launchHearts(20);
    }
  } else {
    flames.forEach((f) => f.classList.remove('off'));
    candleElements.forEach((c) => c.classList.remove('fly-bounce'));
    wishMessage.classList.add('hidden-text');
    blowCandlesBtn.textContent = 'Blow Out the Candles! 💨';
    blownCount = 0;
  }
}

blowCandlesBtn.addEventListener('click', blowNextCandle);

candleElements.forEach((candle, index) => {
  candle.addEventListener('click', () => {
    if (!flames[index].classList.contains('off')) {
      flames[index].classList.add('off');
      candle.classList.remove('fly-bounce');
      void candle.offsetWidth;
      candle.classList.add('fly-bounce');
      blownCount = flames.filter((f) => f.classList.contains('off')).length;
      launchConfetti(20);

      if (blownCount === flames.length) {
        wishMessage.classList.remove('hidden-text');
        blowCandlesBtn.textContent = 'Light Candles Again! 🔥';
        launchConfetti(80);
        launchHearts(20);
      } else {
        blowCandlesBtn.textContent = 'Blow Out Next Candle! 💨';
      }
    }
  });
});

// ===== 2. Upgraded Cinema Slideshow with Progress Bar & Controls =====
const slideItems = document.querySelectorAll('.slide-item');
const prevSlideBtn = document.getElementById('prevSlideBtn');
const nextSlideBtn = document.getElementById('nextSlideBtn');
const pauseSlideBtn = document.getElementById('pauseSlideBtn');
const slideProgress = document.getElementById('slideProgress');

let currentSlideIndex = 0;
let isSlidePaused = false;
let progress = 0;
const slideDuration = 3500;
const tick = 100;

function showSlide(index) {
  slideItems[currentSlideIndex].classList.remove('active-slide');
  currentSlideIndex = (index + slideItems.length) % slideItems.length;
  slideItems[currentSlideIndex].classList.add('active-slide');
  progress = 0;
  slideProgress.style.width = '0%';
}

if (slideItems.length > 0) {
  setInterval(() => {
    if (!isSlidePaused) {
      progress += (tick / slideDuration) * 100;
      slideProgress.style.width = Math.min(progress, 100) + '%';
      if (progress >= 100) {
        showSlide(currentSlideIndex + 1);
      }
    }
  }, tick);
}

nextSlideBtn.addEventListener('click', () => showSlide(currentSlideIndex + 1));
prevSlideBtn.addEventListener('click', () => showSlide(currentSlideIndex - 1));
pauseSlideBtn.addEventListener('click', () => {
  isSlidePaused = !isSlidePaused;
  pauseSlideBtn.textContent = isSlidePaused ? '▶️ Play' : '⏸️ Pause';
});

// ===== 3. Add a Little Love Button =====
const hugBtn = document.getElementById('hugBtn');
hugBtn.addEventListener('click', () => {
  launchHearts(25);
  launchConfetti(30);
});

// ===== 4. New Year Wish Message Box (مربوط بـ Google Sheets + محمي بباسورد) =====
const senderName = document.getElementById('senderName');
const wishText = document.getElementById('wishText');
const sendWishBtn = document.getElementById('sendWishBtn');
const wishesList = document.getElementById('wishesList');
const unlockWishesBtn = document.getElementById('unlockWishesBtn');
const clearWishesBtn = document.getElementById('clearWishesBtn');

// 🔴 حطي لينك Google Apps Script Web App هنا بين علامتي التنصيص
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby0EoEz_w45ptEC7DSxHqh_vYX-UCtt79sv5NCr4J11SCAeqathR2TiayI-IXLh75p6vA/exec';

// غيّري الباسورد هنا لأي كلمة أو أرقام تحبيها
const SECRET_PASSWORD = '2026';

let wishesUnlocked = false;

async function renderWishes() {
  wishesList.innerHTML = '<p style="color:#888; margin-top:10px;">Loading wishes... ⏳</p>';
  try {
    const res = await fetch(SCRIPT_URL);
    const saved = await res.json();
    wishesList.innerHTML = '';

    if (!saved || saved.length === 0) {
      wishesList.innerHTML = '<p style="color:#888; margin-top:10px;">No guest wishes yet!</p>';
      return;
    }

    saved.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'saved-wish-item';
      div.innerHTML = `<strong>💌 ${item.name || 'A Loving Heart'}</strong><p>${item.message}</p>`;
      wishesList.appendChild(div);
    });
  } catch (err) {
    console.error('Error loading wishes:', err);
    wishesList.innerHTML = '<p style="color:#e63946; margin-top:10px;">Could not load wishes. Check the script URL! ❌</p>';
  }
}

// إرسال رسالة جديدة وحفظها في Google Sheet
sendWishBtn.addEventListener('click', async () => {
  const name = senderName.value.trim() || 'A Loving Heart';
  const text = wishText.value.trim();
  if (!text) return;

  sendWishBtn.disabled = true;
  const originalText = sendWishBtn.textContent;
  sendWishBtn.textContent = 'Sending... ⏳';

  try {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message: text })
    });

    senderName.value = '';
    wishText.value = '';
    launchHearts(15);
    launchConfetti(25);
    alert('Your wish has been saved! 💖');

    if (wishesUnlocked) {
      renderWishes();
    }
  } catch (err) {
    console.error('Error sending wish:', err);
    alert('Something went wrong, please try again! ❌');
  } finally {
    sendWishBtn.disabled = false;
    sendWishBtn.textContent = originalText;
  }
});

// فتح أو قفل الرسائل بالباسورد
unlockWishesBtn.addEventListener('click', () => {
  if (!wishesUnlocked) {
    const entered = prompt('Enter the password to view the wishes:');
    if (entered === SECRET_PASSWORD) {
      wishesUnlocked = true;
      wishesList.classList.remove('hidden-wishes');
      clearWishesBtn.classList.remove('hidden-btn');
      unlockWishesBtn.textContent = '🔒 Hide Wishes';
      renderWishes();
    } else if (entered !== null) {
      alert('Wrong password! ❌');
    }
  } else {
    wishesUnlocked = false;
    wishesList.classList.add('hidden-wishes');
    clearWishesBtn.classList.add('hidden-btn');
    unlockWishesBtn.textContent = "🔒 View Guests' Wishes (Password)";
  }
});

// زرار مسح الرسائل (بيمسح من Google Sheet مباشرةً لو حابة تمسحي صفوف)
clearWishesBtn.addEventListener('click', () => {
  alert('To delete wishes, open your Google Sheet and delete the rows you want! 📋');
});

// Helper Functions: Hearts & Confetti
function launchHearts(amount = 20) {
  const emojis = ['❤️', '💖', '💙', '🤗', '✨', '⭐'];
  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      heart.style.left = Math.random() * 95 + 'vw';
      heart.style.animationDuration = (2 + Math.random() * 2) + 's';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }, i * 100);
  }
}

function launchConfetti(amount = 30) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    const duration = 2 + Math.random() * 2.5;
    piece.style.animationDuration = duration + 's';
    confettiContainer.appendChild(piece);
    setTimeout(() => piece.remove(), duration * 1000);
  }
}
