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
      // إظهار الصورة الحالية
      photos[currentPhotoIndex].classList.add('shown');
      currentPhotoIndex++;
      launchConfetti(15);

      if (currentPhotoIndex < photos.length) {
        // تحديث نص الزرار ونقله لمكان الصورة الجاية
        btn.textContent = `Show Photo ${currentPhotoIndex + 1} of ${photos.length} 🎁`;
        stageContainer.insertBefore(btn, photos[currentPhotoIndex]);

        // بعد ثانيتين بالظبط يعمل سكرول ناعم للزرار عشان يكون في نص الشاشة
        setTimeout(() => {
          btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 2000);
      } else {
        // لما كل الصور تظهر: إخفاء الزرار وإظهار زرار Next Chapter
        btn.style.display = 'none';
        if (nextStageBtn) {
          nextStageBtn.classList.remove('hidden-btn');

          // بعد ثانيتين بالظبط يعمل سكرول ناعم لزرار Next Chapter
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
const slideDuration = 3500; // 3.5 seconds per slide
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

// ===== 4. New Year Wish Message Box (محمي بباسورد) =====
const senderName = document.getElementById('senderName');
const wishText = document.getElementById('wishText');
const sendWishBtn = document.getElementById('sendWishBtn');
const wishesList = document.getElementById('wishesList');
const unlockWishesBtn = document.getElementById('unlockWishesBtn');
const clearWishesBtn = document.getElementById('clearWishesBtn');

// غيّري الباسورد هنا لأي كلمة أو أرقام تحبيها
const SECRET_PASSWORD = '2026';

let wishesUnlocked = false;

function renderWishes() {
  const saved = JSON.parse(localStorage.getItem('sagedMasaWishes') || '[]');
  wishesList.innerHTML = '';
  if (saved.length === 0) {
    wishesList.innerHTML = '<p style="color:#888; margin-top:10px;">No guest wishes yet!</p>';
    return;
  }
  saved.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'saved-wish-item';
    div.innerHTML = `<strong>💌 ${item.name}</strong><p>${item.text}</p>`;
    wishesList.appendChild(div);
  });
}

// إرسال رسالة جديدة
sendWishBtn.addEventListener('click', () => {
  const name = senderName.value.trim() || 'A Loving Heart';
  const text = wishText.value.trim();
  if (!text) return;

  const saved = JSON.parse(localStorage.getItem('sagedMasaWishes') || '[]');
  saved.unshift({ name, text });
  localStorage.setItem('sagedMasaWishes', JSON.stringify(saved));

  senderName.value = '';
  wishText.value = '';
  renderWishes();
  launchHearts(15);
  launchConfetti(25);
  alert('Your wish has been saved privately! 💖');
});

// فتح أو قفل الرسائل بالباسورد
unlockWishesBtn.addEventListener('click', () => {
  if (!wishesUnlocked) {
    const entered = prompt('Enter the password to view the wishes:');
    if (entered === SECRET_PASSWORD) {
      wishesUnlocked = true;
      renderWishes();
      wishesList.classList.remove('hidden-wishes');
      clearWishesBtn.classList.remove('hidden-btn');
      unlockWishesBtn.textContent = '🔒 Hide Wishes';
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

// زرار مسح الرسائل اللي جربتيها
clearWishesBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to delete all saved guest wishes?')) {
    localStorage.removeItem('sagedMasaWishes');
    renderWishes();
  }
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
