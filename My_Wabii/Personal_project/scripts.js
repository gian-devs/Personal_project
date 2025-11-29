(() => {
  // --- Password gate ---
  const SECRET = '041523';
  const gate = document.getElementById('gate');
  const app = document.getElementById('app');
  const gateForm = document.getElementById('gate-form');
  const gateInput = document.getElementById('gate-input');
  const gateError = document.getElementById('gate-error');

  function showApp() {
    gate.classList.add('hidden');
    app.classList.remove('hidden');
    window.scrollTo(0,0);
  }

  // persist session
  if (sessionStorage.getItem('unlocked') === '1') showApp();

  gateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = gateInput.value.trim();
    if (val === SECRET) {
      sessionStorage.setItem('unlocked', '1');
      showApp();
    } else {
      gateError.classList.remove('hidden');
      // shake animation
      const card = document.getElementById('gate-card');
      card.classList.add('animate-shake');
      setTimeout(() => card.classList.remove('animate-shake'), 400);
      setTimeout(() => gateError.classList.add('hidden'), 2000);
    }
  });

  // toggle show/hide password (swap eye icons)
  const toggleEye = document.getElementById('toggle-eye');
  const iconEye = document.getElementById('icon-eye');
  const iconEyeOff = document.getElementById('icon-eye-off');
  if (toggleEye && gateInput) {
    toggleEye.addEventListener('click', () => {
      if (gateInput.type === 'password') {
        gateInput.type = 'text';
        if (iconEye) iconEye.classList.add('hidden');
        if (iconEyeOff) iconEyeOff.classList.remove('hidden');
        toggleEye.setAttribute('aria-pressed', 'true');
      } else {
        gateInput.type = 'password';
        if (iconEye) iconEye.classList.remove('hidden');
        if (iconEyeOff) iconEyeOff.classList.add('hidden');
        toggleEye.setAttribute('aria-pressed', 'false');
      }
      gateInput.focus();
    });
  }

  // floating hearts background both on gate and hero
  function makeFloatingHearts(containerId, count = 12) {
    const con = document.getElementById(containerId);
    if (!con) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'floating-heart';
      el.style.left = Math.random() * 100 + '%';
      el.style.fontSize = (8 + Math.random() * 24) + 'px';
      el.style.animationDuration = (3 + Math.random() * 5) + 's';
      el.style.opacity = 0.12 + Math.random() * 0.3;
      el.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" style="color:rgba(239,68,68,0.9)"><path d="M12 21s-7-4.35-9.45-7.3C-0.08 10.2 3.05 6.5 6.55 5c3.5-1.5 5.47.3 5.9 1.1.43-.8 2.4-2.6 5.9-1.1 3.5 1.5 6.63 5.2 3.99 8.7C19 16.65 12 21 12 21z"/></svg>';
      con.appendChild(el);
    }
  }
  makeFloatingHearts('floating-hearts', 14);
  makeFloatingHearts('hero-hearts', 18);

  // --- Navigation + scroll highlight ---
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileItems = Array.from(document.querySelectorAll('.mobile-item'));
  const mainNav = document.getElementById('main-nav');
  function scrollToSection(name) {
    const el = document.getElementById(name);
    if (el) el.scrollIntoView({behavior:'smooth'});
  }
  navLinks.forEach(b => b.addEventListener('click', () => scrollToSection(b.dataset.target)));
  mobileItems.forEach(b => b.addEventListener('click', () => scrollToSection(b.dataset.target)));

  document.getElementById('nav-logo').addEventListener('click', ()=>scrollToSection('home'));
  document.getElementById('to-about').addEventListener('click', ()=>scrollToSection('about'));

  // header style and highlight active link based on scroll
  const sections = ['home','about','memories','music','letters'];
  const sectionEls = sections.map(id => document.getElementById(id));
  // Use IntersectionObserver to keep the nav color aligned with the hero
  // The nav should match the hero (#home) while #home is visible — only switch
  // to a lighter nav color when the #home section is no longer in view.
  const homeEl = document.getElementById('home');
  function ensureNavTop() {
    mainNav.classList.add('nav-strong');
    mainNav.classList.remove('nav-light','glass-card','shadow-soft','bg-transparent');
    mainNav.classList.add('py-5');
    mainNav.classList.remove('py-3');
  }

  function ensureNavScrolled() {
    mainNav.classList.remove('nav-strong');
    mainNav.classList.add('nav-light','glass-card','shadow-soft');
    mainNav.classList.add('py-3');
    mainNav.classList.remove('py-5');
  }

  // Setup observer — when home is visible (>=30%) nav stays strong
  if (homeEl) {
    const homeObserver = new IntersectionObserver((entries) => {
      const e = entries[0];
      if (e && e.isIntersecting && e.intersectionRatio >= 0.30) {
        ensureNavTop();
      } else {
        ensureNavScrolled();
      }
    }, { threshold: [0, 0.15, 0.30, 0.6] });
    homeObserver.observe(homeEl);
  } else {
    // If #home is missing, fallback to previous scroll-based behavior
    const setNavState = () => {
      const scrolled = window.scrollY > 60;
      if (scrolled) ensureNavScrolled(); else ensureNavTop();
    };
    setNavState();
    window.addEventListener('scroll', setNavState);
  }

  // update active section on scroll (unchanged)
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY + 200;
    for (let i=sectionEls.length-1;i>=0;i--) {
      const s = sectionEls[i];
      if (!s) continue;
      if (y >= s.offsetTop) {
        navLinks.forEach(n => n.classList.toggle('nav-item-active', n.dataset.target === sections[i]));
        mobileItems.forEach(n => n.classList.toggle('nav-item-active', n.dataset.target === sections[i]));
        break;
      }
    }
  });

  // --- Memories grid with lightbox ---
  const memGrid = document.getElementById('mem-grid');
  // use all 48 actual photo images from assets folder
  const photoAssets = [
    'assets/photo_6150131772327399382_y.jpg',
    'assets/photo_6150131772327399383_y.jpg',
    'assets/photo_6150131772327399384_y.jpg',
    'assets/photo_6150131772327399385_y.jpg',
    'assets/photo_6150131772327399386_y.jpg',
    'assets/photo_6150131772327399387_y.jpg',
    'assets/photo_6150131772327399388_y.jpg',
    'assets/photo_6150131772327399389_y.jpg',
    'assets/photo_6150131772327399390_y.jpg',
    'assets/photo_6150131772327399391_y.jpg',
    'assets/photo_6150131772327399392_y.jpg',
    'assets/photo_6150131772327399393_y.jpg',
    'assets/photo_6150131772327399394_y.jpg',
    'assets/photo_6150131772327399395_y.jpg',
    'assets/photo_6150131772327399396_y.jpg',
    'assets/photo_6150131772327399397_y.jpg',
    'assets/photo_6150131772327399398_y.jpg',
    'assets/photo_6150131772327399399_y.jpg',
    'assets/photo_6150131772327399400_y.jpg',
    'assets/photo_6150131772327399401_y.jpg',
    'assets/photo_6150131772327399402_y.jpg',
    'assets/photo_6150131772327399403_y.jpg',
    'assets/photo_6150131772327399404_y.jpg',
    'assets/photo_6150131772327399405_y.jpg',
    'assets/photo_6150131772327399406_y.jpg',
    'assets/photo_6150131772327399407_y.jpg',
    'assets/photo_6150131772327399408_y.jpg',
    'assets/photo_6150131772327399409_y.jpg',
    'assets/photo_6150131772327399410_y.jpg',
    'assets/photo_6150131772327399411_y.jpg',
    'assets/photo_6150131772327399413_y.jpg',
    'assets/photo_6150131772327399414_y.jpg',
    'assets/photo_6150131772327399416_y.jpg',
    'assets/photo_6150131772327399417_y.jpg',
    'assets/photo_6150131772327399418_y.jpg',
    'assets/photo_6150131772327399419_y.jpg',
    'assets/photo_6150131772327399420_y.jpg',
    'assets/photo_6150131772327399421_y.jpg',
    'assets/photo_6150131772327399422_y.jpg',
    'assets/photo_6150131772327399423_y.jpg',
    'assets/photo_6150131772327399424_y.jpg',
    'assets/photo_6150131772327399425_y.jpg',
    'assets/photo_6150131772327399426_y.jpg',
    'assets/photo_6150131772327399427_y.jpg',
    'assets/photo_6150131772327399428_y.jpg',
    'assets/photo_6150131772327399429_y.jpg',
    'assets/photo_6150131772327399438_y.jpg',
    'assets/photo_6150131772327399439_y.jpg',
  ];
  const memories = Array.from({length:48}, (_,i)=>({id:i+1,date:'Nov '+(2023+i%3),caption:'Memory '+(i+1),image:photoAssets[i % photoAssets.length]}));

  function openLightbox(index){
    const mem = memories[index];
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4';
    overlay.addEventListener('click', ()=>document.body.removeChild(overlay));
    const inner = document.createElement('div');
    inner.className = 'relative max-w-3xl w-full';
    inner.addEventListener('click', e=>e.stopPropagation());
    inner.innerHTML = `
      <img src="${mem.image}" class="w-full rounded-2xl"/>
      <div class='text-center mt-4'>
        <div class='font-script text-2xl text-white mt-1'>${mem.caption}</div>
      </div>
      <button id='close-lightbox' class='absolute -top-8 right-0 text-white text-3xl'>×</button>
    `;
    overlay.appendChild(inner);
    document.body.appendChild(overlay);
    document.getElementById('close-lightbox').addEventListener('click', ()=>document.body.removeChild(overlay));
  }

  memories.forEach((m,idx)=>{
    const el = document.createElement('div');
    el.className = 'group relative cursor-pointer';
    el.innerHTML = `
      <div class='rounded-2xl overflow-hidden shadow-card aspect-square relative image-hover'>
        <img src='${m.image}' alt='${m.caption}' class='w-full h-full object-cover'/>
        <div class='mem-overlay absolute inset-x-0 bottom-0 p-4 text-white'>
          <div class='mem-caption font-script text-sm'>${m.caption}</div>
        </div>
      </div>`;
    el.addEventListener('click', ()=>openLightbox(idx));
    memGrid.appendChild(el);
  });

  // --- Music player (simulated) ---
  // songs now reference local album images from albumbg folder and audio from Background_Music folder
  const songs = [
    {id:1,title:'Lemonade',artist:'Jeremy Passion', album:'assets/albumbg/lemonade.png', audio:'Background_Music/Lemonade (Ukulele Version).mp3', freq: 440},
    {id:2,title:'End Game',artist:'Taylor Swift', album:'assets/albumbg/endGame.png', audio:'Background_Music/Taylor Swift - End Game ft. Ed Sheeran, Future (Audio).mp3', freq: 392},
    {id:3,title:'Make It With You',artist:'Ben and Ben', album:'assets/albumbg/MakeItWithYou.png', audio:'Background_Music/Make It With You - Ben & Ben (Lyrics) 🎵.mp3', freq: 330},
    {id:4,title:'Palagi',artist:'TJ Monterde', album:'assets/albumbg/palagi.png', audio:'Background_Music/Palagi - TJ Monterde (Lyric Video) _ @YourMoodLyrics.mp3', freq: 294},
    {id:5,title:'Lover',artist:'Taylor Swift', album:'assets/albumbg/lover.png', audio:'Background_Music/Taylor Swift - Lover (Lyrics).mp3', freq: 262},
    {id:6,title:'Love',artist:'Wave to Earth', album:'assets/albumbg/love.png', audio:'Background_Music/wave to earth - love. (Official Lyric Video).mp3', freq: 220}
  ];
  let idx = 0, isPlaying=false, simulateInterval=null;
  // --- Audio player setup ---
  let audioPlayer = null;
  function initAudioPlayer() {
    if (!audioPlayer) {
      audioPlayer = new Audio();
      // Add time update listener for progress bar
      audioPlayer.addEventListener('timeupdate', updateProgress);
      audioPlayer.addEventListener('loadedmetadata', updateDuration);
    }
    return audioPlayer;
  }
  function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  function updateProgress() {
    const audio = audioPlayer;
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    if (audio.duration) {
      progressBar.value = (audio.currentTime / audio.duration) * 100;
      currentTimeEl.textContent = formatTime(audio.currentTime);
    }
  }
  function updateDuration() {
    const audio = audioPlayer;
    const durationEl = document.getElementById('duration');
    durationEl.textContent = formatTime(audio.duration);
  }
  const album = document.getElementById('album-art');
  const titleEl = document.getElementById('song-title');
  const artList = document.getElementById('song-list');
  function renderSong() {
    const cur = songs[idx];
    album.src = cur.album; titleEl.textContent = cur.title; document.getElementById('song-artist').textContent = cur.artist;
    Array.from(artList.children).forEach((c, i)=>c.classList.toggle('bg-primary/10', i===idx));
    // Reset progress bar for new song
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    if (progressBar) progressBar.value = 0;
    if (currentTimeEl) currentTimeEl.textContent = '0:00';
    if (durationEl) durationEl.textContent = '0:00';
  }
  function playSong() {
    const audio = initAudioPlayer();
    const cur = songs[idx];
    audio.src = cur.audio;
    audio.play().catch(e => console.log('Audio play error:', e));
  }
  function stopSong() {
    const audio = initAudioPlayer();
    audio.pause();
    audio.currentTime = 0;
  }
  // Progress bar seek
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    progressBar.addEventListener('change', ()=>{
      const audio = initAudioPlayer();
      if (audio.duration) {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
      }
    });
  }
  document.getElementById('prev-song').addEventListener('click', ()=>{ idx = (idx-1+songs.length)%songs.length; renderSong(); isPlaying=true; document.getElementById('play-toggle').textContent='❚❚'; document.getElementById('album-art').classList.add('animate-spin-slow'); playSong(); });
  document.getElementById('next-song').addEventListener('click', ()=>{ idx = (idx+1)%songs.length; renderSong(); isPlaying=true; document.getElementById('play-toggle').textContent='❚❚'; document.getElementById('album-art').classList.add('animate-spin-slow'); playSong(); });
  document.getElementById('play-toggle').addEventListener('click', ()=>{
    const btn = document.getElementById('play-toggle');
    isPlaying = !isPlaying; btn.textContent = isPlaying ? '❚❚' : '▶';
    if (isPlaying){
      document.getElementById('album-art').classList.add('animate-spin-slow');
      playSong();
    } else {
      document.getElementById('album-art').classList.remove('animate-spin-slow');
      stopSong();
    }
  });
  // render song list for selection
  songs.forEach((s,i)=>{
    const b = document.createElement('button');
    b.className = 'w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100';
    b.innerHTML = `<img src='${s.album}' class='w-12 h-12 rounded-md'/> <div class='text-left flex-1'><div class='font-medium'>${s.title}</div><div class='text-sm text-gray-600'>${s.artist}</div></div>`;
    b.addEventListener('click', ()=>{ idx = i; renderSong(); isPlaying=true; document.getElementById('play-toggle').textContent='❚❚'; document.getElementById('album-art').classList.add('animate-spin-slow'); playSong();} );
    artList.appendChild(b);
  });
  renderSong();
  initAudioPlayer(); // Initialize early to set up listeners

  // add small rotate animation class
  const style = document.createElement('style');
  style.textContent = '.animate-spin-slow{animation:spin 20s linear infinite} @keyframes spin {from{transform:rotate(0)} to{transform:rotate(360deg)}}';
  document.head.appendChild(style);

  // --- Letters section --
  const letters = [
    {
      id: 1,
      type: 'love',
      title: 'To My Forever',
      content: `My dearest Wabii....\n\nEvery day with you feels like a beautiful dream I never want to wake up from. Your smile lights up my world, and your laugh is my favorite melody.\n\nYou are the reason I believe in magic, in fate, and in forever. Thank you for being mine.\n\nForever yours,\nYour Love 💕`,
      date: 'November 2025'
    },
    {
      id: 2,
      type: 'reminder',
      title: "Don't Forget",
      content: `Hey beautiful....\n\nJust a gentle reminder that:\n\n• You are loved beyond measure\n• You are stronger than you know\n• You deserve all the happiness in the world\n• I'm always here for you\n\nNever forget how amazing you are! 🌟`,
      date: 'November 2025'
    },
    {
      id: 3,
      type: 'always remember',
      title: 'You Got This!',
      content: `My strong Wabii....\n\nI know things can get tough sometimes, but remember - you've overcome so much already. Every challenge you face makes you stronger.\n\nI believe in you with all my heart. Keep going, keep shining, keep being the incredible person you are.\n\nYou inspire me every day. 💪✨`,
      date: 'November 2025'
    },
    {
      id: 4,
      type: 'daily',
      title: 'Good Morning, Sunshine',
      content: `Rise and shine, my love...!\n\nI hope your day is as beautiful as your smile. Remember to:\n\n☀️ Take care of yourself\n☀️ Drink water\n☀️ Smile often\n☀️ Know that someone loves you endlessly\n\nHave the best day ever! 🌸`,
      date: 'Today'
    },
    {
      id: 5,
      type: 'love',
      title: 'Why I Love You',
      content: `A thousand reasons, one heart....\n\n• Your kindness that touches everyone around you\n• The way your eyes sparkle when you're happy\n• Your strength in difficult times\n• How you make ordinary moments extraordinary\n• Simply everything about you\n\nI could write forever and still not capture all the reasons why my heart chose you. 💗`,
      date: 'November 2025'
    },
    {
      id: 6,
      type: 'reminder',
      title: 'When You Feel Down',
      content: `My Wabii....\n\nOn days when clouds seem to cover your sky, remember:\n\n🌈 Bad days don't last forever\n🌈 It's okay to not be okay\n🌈 I'm just a message away\n🌈 You are never alone in this\n\nLean on me, always. I'm your safe place. 🤗`,
      date: 'November 2025'
    }
  ];

  const filters = ['all','love','reminder','always remember','daily'];
  const filtersEl = document.getElementById('filters');
  filters.forEach(f=>{
    const btn = document.createElement('button');
    btn.className = 'px-4 py-2 rounded-full bg-white/60 hover:bg-white';
    btn.textContent = f==='all'?'All Letters':f.charAt(0).toUpperCase()+f.slice(1);
    btn.addEventListener('click', ()=>renderLetters(f));
    filtersEl.appendChild(btn);
  });

  const lettersGrid = document.getElementById('letters-grid');
  function renderLetters(active='all'){
    lettersGrid.innerHTML='';
    const list = active==='all' ? letters : letters.filter(l=>l.type===active);
    list.forEach(l=>{
      const card = document.createElement('div');
      card.className='glass-card letter-card rounded-2xl p-6 cursor-pointer hover:shadow-glow';
      // create a short hint/snippet to show — prefer the first paragraph/header line (e.g. "My dearest Wabii,")
      // fallback to a short truncation if the first paragraph is long
      let snippet = '';
      try {
        // take the first paragraph (split on double line-breaks)
        snippet = l.content.split(/\n{2,}/)[0].trim();
        // sometimes long titles may still be long; limit to ~48 chars for the card
        if (snippet.length > 48) snippet = snippet.substr(0,48).trim() + '...';
      } catch (e) {
        snippet = l.content.replace(/\n+/g,' ').replace(/\s{2,}/g,' ').trim().substr(0,48) + '...';
      }
      // small inline SVG icon per type — more precise and matches visual reference
      const typeIcon = (()=>{
        if (l.type==='love') return `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="#ee587a" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7-4.35-9.45-7.3C-0.08 10.2 3.05 6.5 6.55 5c3.5-1.5 5.47.3 5.9 1.1.43-.8 2.4-2.6 5.9-1.1 3.5 1.5 6.63 5.2 3.99 8.7C19 16.65 12 21 12 21z"/></svg></span>`;
        if (l.type==='reminder') return `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#f6a6b6"><path d="M3 21h18v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2zM7 7a4 4 0 1 1 8 0v4H7V7z"/></svg></span>`;
        if (l.type==='motivation') return `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#ffd166"><path d="M12 2l2.39 4.85L19 9.24l-4.5 2.07L15.78 16 12 13.77 8.22 16l1.28-4.69L5 9.24l4.61-2.39L12 2z"/></svg></span>`;
        // daily / default
        return `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#e0b6c0"><path d="M7 2v2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zM7 10h10v6H7v-6z"/></svg></span>`;
      })();
      card.innerHTML = `
        <div class='letter-tag mb-2'>${typeIcon} ${l.type.charAt(0).toUpperCase() + l.type.slice(1)}</div>
        <h3 class='font-script letter-title'>${l.title}</h3>
        <p class='letter-snippet'>${snippet}${snippet.length >= 100 ? '...' : ''}</p>
        <div class='letter-meta'>
          <div class='letter-date'>${l.date}</div>
          <a href='#' class='read-link' data-id='${l.id}'>Read letter</a>
        </div>
      `;

      // open on card click
      card.addEventListener('click', ()=>openLetter(l));
      // ensure the read link stops propagation (so it also opens the modal but doesn't double-fire)
      setTimeout(()=>{
        const read = card.querySelector('.read-link');
        if (read) read.addEventListener('click', (ev)=>{ ev.preventDefault(); ev.stopPropagation(); openLetter(l); });
      },0);

      lettersGrid.appendChild(card);
    });
  }

  function openLetter(letter){
    const o = document.createElement('div');
    o.className = 'fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6';
    o.addEventListener('click', ()=>document.body.removeChild(o));
    const inner = document.createElement('div');
    inner.className='bg-white rounded-3xl p-6 max-w-xl w-full max-h-[80vh] overflow-y-auto';
    inner.addEventListener('click', e=>e.stopPropagation());
    inner.innerHTML = `<button id='close-letter' class='float-right text-xl'>×</button><div class='inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-pink-100 mb-3'>${letter.type}</div><h3 class='font-script text-3xl mb-2'>${letter.title}</h3><div class='text-sm text-gray-600 mb-4'>${letter.date}</div><div style='white-space:pre-line'>${letter.content}</div>`;
    o.appendChild(inner); document.body.appendChild(o);
    document.getElementById('close-letter').addEventListener('click', ()=>document.body.removeChild(o));
  }

  renderLetters('all');

})();

// --- Scroll reveal for many elements (runs after main closure) ---
(function() {
  try {
    const selector = [
      '#gate-card',
      '#home h1, #home p, #home .hero-stats',
      'section h2',
      '.glass-card',
      '.group',
      '.image-hover',
      '#mem-grid .group',
      '#letters-grid .glass-card',
      '.player-card'
    ].join(',');

    const elems = Array.from(document.querySelectorAll(selector)).filter(Boolean);
    elems.forEach((el, idx) => {
      // skip elements already visible inside the gate while it's hidden
      el.classList.add('reveal');
      el.setAttribute('data-delay', String((idx % 4) + 1));
    });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    elems.forEach(e => obs.observe(e));
  } catch (e) {
    // fail quietly in older browsers
    console.warn('reveal observer error', e);
  }
})();
