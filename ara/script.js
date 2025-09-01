// Modern Love Story Website JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Website loading...');
    
    // Initialize all components
initializeLoadingScreen();
initializeTypewriter();
initializeMusicPlayer();
initializeAnimations();
initializeEventListeners();
initializePWAFeatures();
    
    console.log('✅ Website loaded successfully!');
});

// Loading Screen
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 2000);
}

// Typewriter Effect
function initializeTypewriter() {
    const typedElement = document.getElementById('typed-text');
    
    if (typedElement && typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: [
                'I Love You 💕',
                'Forever & Always 💖',
                'You Are My Everything 💝',
                'My Heart Belongs to You 💗'
            ],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Music Player Variables
let audio = null;
let playBtn = null;
let heroPlayBtn = null;
let vinylRecord = null;
let progressBar = null;
let currentTimeDisplay = null;
let totalTimeDisplay = null;
let songTitle = null;
let artist = null;
let isPlaying = false;
let isMuted = false;
let currentTrackIndex = 0;

// Playlist
const playlist = [
    {
        title: "Unnai Kanda Neram Ara",
        artist: "Your Special Love Song ❤️",
        src: "assets/Unnai kanda neram ara.mp3"
    },
    {
        title: "Ara 1",
        artist: "Beautiful Melody 💕",
        src: "assets/ara 1.mp3"
    },
    {
        title: "Araaa",
        artist: "Romantic Vibes 💖",
        src: "assets/araaa.mp3"
    }
];

// Initialize Music Player
function initializeMusicPlayer() {
    console.log('🎵 Initializing music player...');
    
    // Get DOM elements
    audio = document.getElementById('audio-player');
    playBtn = document.getElementById('play-btn');
    heroPlayBtn = document.querySelector('.hero-play-btn');
    vinylRecord = document.getElementById('vinyl-record');
    progressBar = document.getElementById('progress-bar');
    currentTimeDisplay = document.getElementById('current-time');
    totalTimeDisplay = document.getElementById('total-time');
    songTitle = document.getElementById('song-title');
    artist = document.getElementById('artist');
    
    // Debug logging
    console.log('Audio element:', audio);
    console.log('Play button:', playBtn);
    console.log('Hero play button:', heroPlayBtn);
    console.log('Vinyl record:', vinylRecord);
    
    // Ensure buttons are visible and clickable
    if (playBtn) {
        playBtn.style.display = 'flex';
        playBtn.style.alignItems = 'center';
        playBtn.style.justifyContent = 'center';
        playBtn.style.cursor = 'pointer';
        console.log('✅ Play button initialized');
    }
    
    if (heroPlayBtn) {
        heroPlayBtn.style.display = 'flex';
        heroPlayBtn.style.alignItems = 'center';
        heroPlayBtn.style.justifyContent = 'center';
        heroPlayBtn.style.cursor = 'pointer';
        console.log('✅ Hero play button initialized');
    }
    
    // Initialize first track
    loadTrack(currentTrackIndex);
    
    // Add event listeners
    if (audio) {
        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', updateTotalTime);
        audio.addEventListener('ended', onTrackEnd);
        audio.addEventListener('error', onAudioError);
    }
    
    console.log('🎵 Music player initialized successfully!');
}

// Load Track
function loadTrack(index) {
    if (!audio || !playlist[index]) return;
    
    const track = playlist[index];
    audio.src = track.src;
    
    if (songTitle) songTitle.textContent = track.title;
    if (artist) artist.textContent = track.artist;
    
    // Reset player state
    isPlaying = false;
    updatePlayButton();
    if (vinylRecord) vinylRecord.classList.remove('playing');
    if (progressBar) progressBar.style.width = '0%';
    if (currentTimeDisplay) currentTimeDisplay.textContent = '0:00';
    if (totalTimeDisplay) totalTimeDisplay.textContent = '0:00';
    
    console.log(`🎵 Loaded track: ${track.title}`);
}

// Toggle Play/Pause
function togglePlay() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

// Play Music
function playMusic() {
    if (!audio) return;
    
    audio.play().then(() => {
        isPlaying = true;
        updatePlayButton();
        if (vinylRecord) vinylRecord.classList.add('playing');
        createHeartBurst();
        
        // Trigger fireworks when music starts
        setTimeout(() => {
            createMusicFireworks();
        }, 500);
        
        console.log('🎵 Music started playing');
    }).catch(error => {
        console.error('❌ Error playing audio:', error);
        alert('Please click the play button to start the music!');
    });
}

// Pause Music
function pauseMusic() {
    if (!audio) return;
    
    audio.pause();
    isPlaying = false;
    updatePlayButton();
    if (vinylRecord) vinylRecord.classList.remove('playing');
    console.log('⏸️ Music paused');
}

// Update Play Button
function updatePlayButton() {
    const playIcon = '<i class="fas fa-play"></i>';
    const pauseIcon = '<i class="fas fa-pause"></i>';
    
    if (playBtn) {
        playBtn.innerHTML = isPlaying ? pauseIcon : playIcon;
    }
    
    if (heroPlayBtn) {
        const text = isPlaying ? 'Pause Our Song' : 'Play Our Song';
        const icon = isPlaying ? pauseIcon : playIcon;
        heroPlayBtn.innerHTML = `${icon} ${text}`;
    }
}

// Toggle Mute
function toggleMute() {
    if (!audio) return;
    
    isMuted = !isMuted;
    audio.muted = isMuted;
    
    const muteBtn = document.querySelector('.btn-control:last-child');
    if (muteBtn) {
        muteBtn.innerHTML = isMuted ? 
            '<i class="fas fa-volume-mute"></i>' : 
            '<i class="fas fa-volume-up"></i>';
    }
    
    console.log(isMuted ? '🔇 Muted' : '🔊 Unmuted');
}

// Previous Track
function previousTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        setTimeout(() => playMusic(), 100);
    }
    console.log('⏮️ Previous track');
}

// Next Track
function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        setTimeout(() => playMusic(), 100);
    }
    console.log('⏭️ Next track');
}

// Update Progress
function updateProgress() {
    if (!audio || !audio.duration || !progressBar || !currentTimeDisplay) return;
    
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = progress + '%';
    currentTimeDisplay.textContent = formatTime(audio.currentTime);
}

// Update Total Time
function updateTotalTime() {
    if (!audio || !audio.duration || !totalTimeDisplay) return;
    totalTimeDisplay.textContent = formatTime(audio.duration);
}

// Format Time
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Track End Handler
function onTrackEnd() {
    pauseMusic();
    if (vinylRecord) vinylRecord.classList.remove('playing');
    setTimeout(() => nextTrack(), 1000);
    console.log('🎵 Track ended, playing next');
}

// Audio Error Handler
function onAudioError(e) {
    console.error('❌ Audio error:', e);
    alert('There was an error loading the audio file. Please check the file path.');
}

// Heart Burst Animation
function createHeartBurst() {
    const heart = document.createElement('div');
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #ff69b4;
        font-size: 2rem;
        pointer-events: none;
        z-index: 10000;
        animation: burst 1s ease-out forwards;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (document.body.contains(heart)) {
            document.body.removeChild(heart);
        }
    }, 1000);
}

// Add burst animation CSS
const burstStyle = document.createElement('style');
burstStyle.textContent = `
    @keyframes burst {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0.8;
        }
        100% {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(burstStyle);

// Initialize Animations
function initializeAnimations() {
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
    
    // Add floating hearts
    addRandomHearts();
    
    // Initialize rainbow trail
    initializeRainbowTrail();
    
    // Initialize weather effects
    initializeWeatherEffects();
    
    // Initialize animated illustrations
    initializeAnimatedIllustrations();
    
    // Initialize time-based features
    initializeTimeBasedFeatures();
    
    // Initialize holiday effects
    initializeHolidayEffects();
    
    // Heartbeat effect
    setInterval(() => {
        const pulseHeart = document.querySelector('.pulse-heart');
        if (pulseHeart) {
            pulseHeart.style.transform = 'scale(1.1)';
            setTimeout(() => {
                pulseHeart.style.transform = 'scale(1)';
            }, 200);
        }
    }, 2000);
}

// Enhanced Particle Effects
function addRandomHearts() {
    const floatingHearts = document.querySelector('.floating-hearts');
    
    if (floatingHearts) {
        // Add more hearts
        for (let i = 0; i < 8; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 6 + 's';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
            floatingHearts.appendChild(heart);
        }
        
        // Add sparkles
        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 4 + 's';
            sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
            floatingHearts.appendChild(sparkle);
        }
        
        // Add stars
        for (let i = 0; i < 10; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 5 + 's';
            star.style.animationDuration = (Math.random() * 2 + 4) + 's';
            floatingHearts.appendChild(star);
        }
        
        // Add morphing shapes
        addMorphingShapes();
    }
}

// Morphing Shapes Effect
function addMorphingShapes() {
    const floatingHearts = document.querySelector('.floating-hearts');
    
    if (floatingHearts) {
        for (let i = 0; i < 5; i++) {
            const morphingShape = document.createElement('div');
            morphingShape.className = 'morphing-shape heart';
            morphingShape.style.left = Math.random() * 100 + '%';
            morphingShape.style.animationDelay = Math.random() * 8 + 's';
            morphingShape.style.animationDuration = (Math.random() * 2 + 6) + 's';
            
            // Toggle between heart and star
            setInterval(() => {
                if (morphingShape.classList.contains('heart')) {
                    morphingShape.classList.remove('heart');
                    morphingShape.classList.add('star');
                } else {
                    morphingShape.classList.remove('star');
                    morphingShape.classList.add('heart');
                }
            }, 4000 + Math.random() * 2000);
            
            floatingHearts.appendChild(morphingShape);
        }
    }
}

// Rainbow Cursor Trail Effect
function initializeRainbowTrail() {
    let trailCount = 0;
    const maxTrails = 20;
    const trailElements = [];
    
    document.addEventListener('mousemove', (e) => {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        
        // Rainbow colors
        const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
        const color = colors[trailCount % colors.length];
        
        trail.style.background = color;
        trail.style.left = e.clientX - 4 + 'px';
        trail.style.top = e.clientY - 4 + 'px';
        
        document.body.appendChild(trail);
        trailElements.push(trail);
        
        // Remove old trails
        if (trailElements.length > maxTrails) {
            const oldTrail = trailElements.shift();
            if (oldTrail && document.body.contains(oldTrail)) {
                document.body.removeChild(oldTrail);
            }
        }
        
        trailCount++;
        
        // Remove trail after animation
        setTimeout(() => {
            if (trail && document.body.contains(trail)) {
                document.body.removeChild(trail);
                const index = trailElements.indexOf(trail);
                if (index > -1) {
                    trailElements.splice(index, 1);
                }
            }
        }, 1000);
    });
}

// Fireworks Effect
function createFireworks(x, y) {
    const fireworksContainer = document.querySelector('.fireworks-container') || createFireworksContainer();
    const colors = ['#ff0000', '#ff69b4', '#ff1493', '#ff6b9d', '#ff8da1', '#ffd700', '#ff69b4'];
    
    // Create multiple firework bursts
    for (let burst = 0; burst < 3; burst++) {
        setTimeout(() => {
            const burstX = x + (Math.random() - 0.5) * 200;
            const burstY = y + (Math.random() - 0.5) * 200;
            
            // Create particles for this burst
            for (let i = 0; i < 30; i++) {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.background = colors[Math.floor(Math.random() * colors.length)];
                firework.style.left = burstX + 'px';
                firework.style.top = burstY + 'px';
                
                // Random explosion direction
                const angle = (Math.PI * 2 * i) / 30;
                const distance = 50 + Math.random() * 100;
                const explodeX = Math.cos(angle) * distance;
                const explodeY = Math.sin(angle) * distance;
                
                firework.style.setProperty('--explode-x', explodeX + 'px');
                firework.style.setProperty('--explode-y', explodeY + 'px');
                
                fireworksContainer.appendChild(firework);
                
                // Remove firework after animation
                setTimeout(() => {
                    if (firework && fireworksContainer.contains(firework)) {
                        fireworksContainer.removeChild(firework);
                    }
                }, 2000);
            }
        }, burst * 200);
    }
}

function createFireworksContainer() {
    const container = document.createElement('div');
    container.className = 'fireworks-container';
    document.body.appendChild(container);
    return container;
}

// Enhanced Fireworks for Music
function createMusicFireworks() {
    const colors = ['#ff0000', '#ff69b4', '#ff1493', '#ff6b9d', '#ff8da1', '#ffd700', '#ff69b4'];
    
    // Create fireworks at multiple positions
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.7; // Keep in upper 70% of screen
            createFireworks(x, y);
        }, i * 300);
    }
}

// Create additional particle effects
function createParticleBurst(x, y) {
    const colors = ['#ff69b4', '#ff1493', '#ff6b9d', '#ff8da1'];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            animation: particleBurst 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 1000);
    }
}

// Add particle burst animation
const particleBurstStyle = document.createElement('style');
particleBurstStyle.textContent = `
    @keyframes particleBurst {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleBurstStyle);

// Initialize Event Listeners
function initializeEventListeners() {
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            }
        }
    });
    
    // Interactive gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 200);
            
            // Create special heart burst effect for gallery clicks
            const rect = this.getBoundingClientRect();
            createGalleryHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        });
    });
    
    // Love notes interaction
    document.querySelectorAll('.note').forEach(note => {
        note.addEventListener('click', function() {
            this.style.transform = 'translateY(-15px) rotate(5deg) scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) rotate(2deg)';
            }, 300);
            createNoteHearts(this);
        });
    });
    
    // Timeline interaction
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                if (audio && audio.duration) {
                    audio.currentTime = Math.max(0, audio.currentTime - 10);
                }
                break;
            case 'ArrowRight':
                e.preventDefault();
                if (audio && audio.duration) {
                    audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
                }
                break;
            case 'KeyM':
                e.preventDefault();
                toggleMute();
                break;
        }
    });
    
    // Touch gestures for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextTrack();
            } else {
                previousTrack();
            }
        }
    }
}

// Create Note Hearts
function createNoteHearts(noteElement) {
    const rect = noteElement.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            color: #ff69b4;
            font-size: 1rem;
            pointer-events: none;
            z-index: 10000;
            animation: floatHeart 2s ease-out forwards;
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (document.body.contains(heart)) {
                document.body.removeChild(heart);
            }
        }, 2000);
    }
}

// Create Gallery Heart Burst
function createGalleryHeartBurst(x, y) {
    const colors = ['#ff69b4', '#ff1493', '#ff6b9d', '#ff8da1', '#ffd700'];
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            color: ${colors[Math.floor(Math.random() * colors.length)]};
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 10000;
            animation: galleryHeartBurst 1.5s ease-out forwards;
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (document.body.contains(heart)) {
                document.body.removeChild(heart);
            }
        }, 1500);
    }
}

// Add floatHeart animation
const floatHeartStyle = document.createElement('style');
floatHeartStyle.textContent = `
    @keyframes floatHeart {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, -100px) scale(1);
            opacity: 0;
        }
    }
    
    @keyframes galleryHeartBurst {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
            opacity: 0.8;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatHeartStyle);

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Confetti Effect
function createConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#ff69b4', '#ff1493', '#ff69b4'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}%;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            pointer-events: none;
            z-index: 10000;
            animation: confettiFall 3s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (document.body.contains(confetti)) {
                document.body.removeChild(confetti);
            }
        }, 3000);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Trigger confetti on first play
let firstPlay = true;
const originalPlayMusic = playMusic;
playMusic = function() {
    originalPlayMusic();
    if (firstPlay) {
        setTimeout(createConfetti, 1000);
        firstPlay = false;
    }
};

// Add click event for particle bursts and fireworks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') ||
        e.target.closest('.btn')) {
        createParticleBurst(e.clientX, e.clientY);
        
        // Add fireworks on button clicks
        setTimeout(() => {
            createFireworks(e.clientX, e.clientY);
        }, 200);
    }
    
    // Poem card interactions
    if (e.target.closest('.poem-card')) {
        const poemCard = e.target.closest('.poem-card');
        createPoemHeartBurst(poemCard);
    }
});

// Create Poem Heart Burst
function createPoemHeartBurst(poemCard) {
    const rect = poemCard.getBoundingClientRect();
    const colors = ['#ff69b4', '#ff1493', '#ff6b9d', '#ff8da1', '#ffd700', '#ff69b4'];
    
    for (let i = 0; i < 6; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            color: ${colors[Math.floor(Math.random() * colors.length)]};
            font-size: 1.2rem;
            pointer-events: none;
            z-index: 10000;
            animation: poemHeartBurst 2s ease-out forwards;
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (document.body.contains(heart)) {
                document.body.removeChild(heart);
            }
        }, 2000);
    }
}

// Add New Poem Function
function addNewPoem() {
    const newPoems = [
        {
            title: "உன் கண்கள்",
            tamil: "உன் கண்கள் நிலவின் ஒளி<br>உன் பார்வை மலர்களின் மணம்<br>உன் சிரிப்பு குயிலின் இசை<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Your eyes are the moonlight's glow<br>Your gaze is the flowers' fragrance<br>Your smile is the cuckoo's melody<br>You are the light of my life",
            icon: "fas fa-eye",
            date: "Your Eyes"
        },
        {
            title: "காதல் வார்த்தைகள்",
            tamil: "நான் சொல்லும் வார்த்தைகள்<br>உன் காதில் இசைக்கின்றன<br>நீ சொல்லும் வார்த்தைகள்<br>என் இதயத்தில் பதிகின்றன",
            english: "The words I speak<br>Ring in your ears<br>The words you speak<br>Are etched in my heart",
            icon: "fas fa-comments",
            date: "Love Words"
        },
        {
            title: "உன் காதல்",
            tamil: "உன் காதல் மலர்களின் மணம்<br>உன் அன்பு தேன் போல<br>உன் நட்பு தங்கம் போல<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Your love is like flowers' fragrance<br>Your affection is like honey<br>Your friendship is like gold<br>You are the light of my life",
            icon: "fas fa-heart",
            date: "Your Love"
        },
        {
            title: "உன் நினைவு",
            tamil: "உன் நினைவு நிலவு போல<br>உன் பெயர் சொல்லும் போது<br>இதயம் துடிக்கின்றது<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Thoughts of you like moonlight<br>When I say your name<br>My heart beats faster<br>You are the light of my life",
            icon: "fas fa-moon",
            date: "Thoughts of You"
        },
        {
            title: "உன் அழகு",
            tamil: "உன் அழகு வண்ணத்துப்பூச்சி போல<br>உன் நடை மயிலின் நடை போல<br>உன் பார்வை மானின் பார்வை போல<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Your beauty is like a butterfly<br>Your walk is like a peacock's dance<br>Your gaze is like a deer's eyes<br>You are the light of my life",
            icon: "fas fa-butterfly",
            date: "Your Beauty"
        },
        {
            title: "உன் புன்னகை",
            tamil: "உன் புன்னகை கதிரவனின் ஒளி<br>உன் சிரிப்பு மலர்களின் மணம்<br>உன் பார்வை நிலவின் குளிர்ச்சி<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Your smile is like the sun's light<br>Your laughter is like flowers' fragrance<br>Your gaze is like the moon's coolness<br>You are the light of my life",
            icon: "fas fa-sun",
            date: "Your Smile"
        },
        {
            title: "உன் மதிப்பு",
            tamil: "உன் மதிப்பு மாணிக்கம் போல<br>உன் அன்பு தேன் போல<br>உன் நட்பு தங்கம் போல<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Your worth is like a diamond<br>Your love is like honey<br>Your friendship is like gold<br>You are the light of my life",
            icon: "fas fa-gem",
            date: "Your Worth"
        },
        {
            title: "உன் மணம்",
            tamil: "உன் மணம் மலர்களின் மணம்<br>உன் தோற்றம் நிலவின் ஒளி<br>உன் குரல் குயிலின் இசை<br>நீ என் வாழ்க்கையின் வெளிச்சம்",
            english: "Your fragrance is like flowers<br>Your beauty is like moonlight<br>Your voice is like a cuckoo's song<br>You are the light of my life",
            icon: "fas fa-rose",
            date: "Your Fragrance"
        }
    ];
    
    const randomPoem = newPoems[Math.floor(Math.random() * newPoems.length)];
    const poemContainer = document.querySelector('#kavithai .row');
    
    const poemHTML = `
        <div class="col-lg-6 mb-4">
            <div class="poem-card" data-aos="fade-up" data-aos-delay="500">
                <div class="poem-header">
                    <div class="poem-icon">
                        <i class="${randomPoem.icon}"></i>
                    </div>
                    <h4>${randomPoem.title}</h4>
                </div>
                <div class="poem-content">
                    <p class="tamil-text">${randomPoem.tamil}</p>
                    <p class="english-text">${randomPoem.english}</p>
                </div>
                <div class="poem-footer">
                    <span class="poem-date">${randomPoem.date}</span>
                </div>
            </div>
        </div>
    `;
    
    // Insert before the "Add New Poem" button
    const addButtonRow = poemContainer.lastElementChild;
    poemContainer.insertBefore(document.createRange().createContextualFragment(poemHTML), addButtonRow);
    
    // Trigger AOS animation
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
    
    // Create celebration effect
    createPoemCelebration();
}

// Create Poem Celebration Effect
function createPoemCelebration() {
    // Create confetti effect
    const colors = ['#ff69b4', '#ff1493', '#ff6b9d', '#ff8da1', '#ffd700'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}%;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            pointer-events: none;
            z-index: 10000;
            animation: poemConfetti 3s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (document.body.contains(confetti)) {
                document.body.removeChild(confetti);
            }
        }, 3000);
    }
}

// Add poem animations to existing styles
const poemAnimations = document.createElement('style');
poemAnimations.textContent = `
    @keyframes poemHeartBurst {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
            opacity: 0.8;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1);
            opacity: 0;
        }
    }
    
    @keyframes poemConfetti {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(poemAnimations);

// Weather Integration Functions
function initializeWeatherEffects() {
    // Get user's location and weather
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                getWeatherData(latitude, longitude);
            },
            error => {
                console.log('Weather location not available, using default effects');
                // Use time-based weather effects as fallback
                setTimeBasedWeather();
            }
        );
    } else {
        setTimeBasedWeather();
    }
}

async function getWeatherData(lat, lon) {
    try {
        // Using a free weather API (you can replace with any weather API)
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=demo&units=metric`);
        const data = await response.json();
        
        if (data.weather && data.weather[0]) {
            const weatherType = data.weather[0].main.toLowerCase();
            const temp = data.main.temp;
            
            // Set weather effects based on actual weather
            setWeatherEffect(weatherType, temp);
            
            // Update the new weather display
            updateWeatherDisplay(data);
        } else {
            setTimeBasedWeather();
        }
    } catch (error) {
        console.log('Weather API not available, using time-based effects');
        setTimeBasedWeather();
        
        // Set fallback weather display
        setFallbackWeatherDisplay();
    }
}

function setTimeBasedWeather() {
    const hour = new Date().getHours();
    const month = new Date().getMonth();
    
    if (hour >= 6 && hour <= 18) {
        // Daytime
        if (month >= 11 || month <= 2) {
            // Winter months
            setWeatherEffect('snow', 5);
            updateTimeBasedWeatherDisplay('snow', 5);
        } else if (month >= 3 && month <= 5) {
            // Spring months
            setWeatherEffect('sunny', 15);
            updateTimeBasedWeatherDisplay('sunny', 15);
        } else {
            // Summer/Fall months
            setWeatherEffect('sunny', 25);
            updateTimeBasedWeatherDisplay('sunny', 25);
        }
    } else {
        // Nighttime
        setWeatherEffect('clear', 10);
        updateTimeBasedWeatherDisplay('clear', 10);
    }
}

function updateTimeBasedWeatherDisplay(weatherType, temperature) {
    const weatherIcon = document.getElementById('weather-icon');
    const weatherTemp = document.getElementById('weather-temp');
    const weatherDesc = document.getElementById('weather-desc');
    const weatherLocation = document.getElementById('weather-location');
    
    if (weatherIcon && weatherTemp && weatherDesc && weatherLocation) {
        const icon = getWeatherIcon(weatherType.charAt(0).toUpperCase() + weatherType.slice(1));
        weatherIcon.innerHTML = icon;
        weatherTemp.textContent = `${temperature}°C`;
        weatherDesc.textContent = getRomanticWeatherDescription(weatherType.charAt(0).toUpperCase() + weatherType.slice(1), temperature);
        weatherLocation.textContent = '📍 Your Location';
    }
}

function setWeatherEffect(weatherType, temperature) {
    // Clear all weather effects first
    clearWeatherEffects();
    
    let effect = 'sunny'; // default
    
    if (weatherType.includes('rain') || weatherType.includes('drizzle')) {
        effect = 'rain';
    } else if (weatherType.includes('snow')) {
        effect = 'snow';
    } else if (weatherType.includes('cloud')) {
        effect = 'cloudy';
    } else if (weatherType.includes('clear') || weatherType.includes('sun')) {
        effect = 'sunny';
    }
    
    // Apply the weather effect
    applyWeatherEffect(effect);
    
    console.log(`🌤️ Weather effect applied: ${effect} (${temperature}°C)`);
}

function clearWeatherEffects() {
    const containers = ['rain-container', 'snow-container', 'sunshine-container', 'clouds-container'];
    containers.forEach(containerId => {
        const container = document.querySelector(`.${containerId}`);
        if (container) {
            container.style.opacity = '0';
            container.innerHTML = '';
        }
    });
}

function applyWeatherEffect(effect) {
    const container = document.querySelector(`.${effect}-container`);
    if (!container) return;
    
    container.style.opacity = '1';
    
    switch (effect) {
        case 'rain':
            createRainEffect(container);
            break;
        case 'snow':
            createSnowEffect(container);
            break;
        case 'sunny':
            createSunshineEffect(container);
            break;
        case 'cloudy':
            createCloudEffect(container);
            break;
    }
}

function createRainEffect(container) {
    for (let i = 0; i < 100; i++) {
        const raindrop = document.createElement('div');
        raindrop.className = 'rain-drop';
        raindrop.style.left = Math.random() * 100 + '%';
        raindrop.style.animationDelay = Math.random() * 2 + 's';
        raindrop.style.animationDuration = (Math.random() * 1 + 0.5) + 's';
        container.appendChild(raindrop);
    }
}

function createSnowEffect(container) {
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDelay = Math.random() * 3 + 's';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(snowflake);
    }
}

function createSunshineEffect(container) {
    for (let i = 0; i < 8; i++) {
        const ray = document.createElement('div');
        ray.className = 'sunshine-ray';
        ray.style.left = '50%';
        ray.style.top = '50%';
        ray.style.transformOrigin = 'center';
        ray.style.transform = `rotate(${i * 45}deg)`;
        container.appendChild(ray);
    }
}

function createCloudEffect(container) {
    for (let i = 0; i < 5; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        cloud.style.top = (Math.random() * 60 + 10) + '%';
        cloud.style.animationDelay = Math.random() * 10 + 's';
        cloud.style.animationDuration = (Math.random() * 20 + 30) + 's';
        container.appendChild(cloud);
    }
}

// Animated Illustrations Functions
function initializeAnimatedIllustrations() {
    // Show illustrations based on scroll position
    window.addEventListener('scroll', () => {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        showIllustrationsBasedOnScroll(scrollPercent);
    });
    
    // Show initial illustrations
    setTimeout(() => {
        showIllustrationsBasedOnScroll(0);
    }, 2000);
}

function showIllustrationsBasedOnScroll(scrollPercent) {
    const illustrations = document.querySelectorAll('.floating-illustration');
    
    illustrations.forEach((illustration, index) => {
        let shouldShow = false;
        
        if (scrollPercent < 25) {
            shouldShow = index === 0; // Show first illustration
        } else if (scrollPercent < 50) {
            shouldShow = index <= 1; // Show first two illustrations
        } else if (scrollPercent < 75) {
            shouldShow = index <= 2; // Show all illustrations
        } else {
            shouldShow = true; // Show all illustrations
        }
        
        if (shouldShow) {
            illustration.style.opacity = '1';
            // Add entrance animation
            illustration.style.transform = 'translateY(0) scale(1)';
        } else {
            illustration.style.opacity = '0';
            illustration.style.transform = 'translateY(20px) scale(0.8)';
        }
    });
}

// Console welcome message
console.log('💕 Love Story Website Loaded Successfully! 💕');
console.log('🎵 Press SPACE to play/pause music');
console.log('🔊 Press M to mute/unmute');
console.log('⬅️ ➡️ Use arrow keys to seek');
console.log('📱 Swipe left/right on mobile for track control');
console.log('🎵 Available tracks:', playlist.length);
console.log('📝 Click on poems to see heart effects!');
console.log('🌤️ Weather effects and animated illustrations loaded!');
console.log('📖 Interactive Story Mode loaded!');

// Interactive Story Mode
let currentStoryState = 0;
let storyHistory = [];
let storyChoices = [];

// Story data structure
const storyData = [
    {
        id: 0,
        text: "Welcome to our love story! You're about to embark on a magical journey through the moments that made our love special. Each choice you make will lead to a different path in our story.",
        choices: [
            { text: "Start Our Journey", nextState: 1, icon: "fas fa-heart" },
            { text: "Tell me about us", nextState: 2, icon: "fas fa-star" }
        ]
    },
    {
        id: 1,
        text: "It all began on a beautiful day when our eyes first met. The world seemed to pause, and in that moment, I knew my heart had found its home. What would you like to do?",
        choices: [
            { text: "Continue the story", nextState: 3, icon: "fas fa-arrow-right" },
            { text: "Go back to beginning", nextState: 0, icon: "fas fa-home" }
        ]
    },
    {
        id: 2,
        text: "We are two souls who found each other in this vast universe. Our love is like a beautiful melody that plays in perfect harmony. Every moment together is a gift.",
        choices: [
            { text: "Continue the story", nextState: 1, icon: "fas fa-arrow-right" },
            { text: "Go back to beginning", nextState: 0, icon: "fas fa-home" }
        ]
    },
    {
        id: 3,
        text: "As days turned into weeks and weeks into months, our love grew deeper and stronger. Every smile, every laugh, every touch made our bond unbreakable.",
        choices: [
            { text: "What happened next?", nextState: 4, icon: "fas fa-heart" },
            { text: "Tell me more about us", nextState: 5, icon: "fas fa-star" }
        ]
    },
    {
        id: 4,
        text: "We discovered that love isn't just about the big moments, but about the little things too. The way you smile in the morning, the sound of your voice, the warmth of your hand in mine.",
        choices: [
            { text: "Continue to the present", nextState: 6, icon: "fas fa-arrow-right" },
            { text: "Go back", nextState: 3, icon: "fas fa-arrow-left" }
        ]
    },
    {
        id: 5,
        text: "We are perfect together because we complement each other. Your strengths are my weaknesses, and my strengths are your weaknesses. Together, we are complete.",
        choices: [
            { text: "Continue to the present", nextState: 6, icon: "fas fa-arrow-right" },
            { text: "Go back", nextState: 3, icon: "fas fa-arrow-left" }
        ]
    },
    {
        id: 6,
        text: "And here we are today, still in love, still growing together, still discovering new reasons to fall in love with each other every single day. Our story is far from over...",
        choices: [
            { text: "Restart the story", nextState: 0, icon: "fas fa-redo" },
            { text: "Go back", nextState: 4, icon: "fas fa-arrow-left" }
        ]
    }
];

// Initialize Story Mode
function initializeStoryMode() {
    updateStoryDisplay();
    updateProgressBar();
}

// Update story display
function updateStoryDisplay() {
    const storyText = document.getElementById('story-text');
    const storyChoices = document.getElementById('story-choices');
    const currentStory = storyData.find(story => story.id === currentStoryState);
    
    if (storyText && storyChoices && currentStory) {
        // Fade out current content
        storyText.style.opacity = '0';
        storyChoices.style.opacity = '0';
        
        setTimeout(() => {
            // Update text
            storyText.textContent = currentStory.text;
            storyText.style.opacity = '1';
            
            // Update choices
            storyChoices.innerHTML = '';
            currentStory.choices.forEach((choice, index) => {
                const choiceBtn = document.createElement('button');
                choiceBtn.className = 'choice-btn';
                choiceBtn.innerHTML = `<i class="${choice.icon} me-2"></i>${choice.text}`;
                choiceBtn.onclick = () => makeChoice(choice.nextState);
                storyChoices.appendChild(choiceBtn);
            });
            
            storyChoices.style.opacity = '1';
            
            // Update controls
            updateStoryControls();
        }, 300);
    }
}

// Make a choice in the story
function makeChoice(nextState) {
    // Add to history
    storyHistory.push(currentStoryState);
    storyChoices.push(nextState);
    
    // Update current state
    currentStoryState = nextState;
    
    // Create heart burst effect
    createStoryHeartBurst();
    
    // Update display
    updateStoryDisplay();
    updateProgressBar();
}

// Go back in story
function goBack() {
    if (storyHistory.length > 0) {
        currentStoryState = storyHistory.pop();
        storyChoices.pop();
        updateStoryDisplay();
        updateProgressBar();
    }
}

// Restart story
function restartStory() {
    currentStoryState = 0;
    storyHistory = [];
    storyChoices = [];
    updateStoryDisplay();
    updateProgressBar();
}

// Update progress bar
function updateProgressBar() {
    const progressFill = document.getElementById('story-progress');
    const currentChapter = document.getElementById('current-chapter');
    const totalChapters = document.getElementById('total-chapters');
    
    if (progressFill && currentChapter && totalChapters) {
        const progress = (currentStoryState / (storyData.length - 1)) * 100;
        progressFill.style.width = progress + '%';
        currentChapter.textContent = currentStoryState + 1;
        totalChapters.textContent = storyData.length;
    }
}

// Update story controls visibility
function updateStoryControls() {
    const restartBtn = document.getElementById('restart-btn');
    const backBtn = document.getElementById('back-btn');
    
    if (restartBtn && backBtn) {
        restartBtn.style.display = currentStoryState > 0 ? 'block' : 'none';
        backBtn.style.display = storyHistory.length > 0 ? 'block' : 'none';
    }
}

// Create heart burst effect for story choices
function createStoryHeartBurst() {
    const storyContainer = document.querySelector('.story-container');
    if (storyContainer) {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.style.position = 'absolute';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = Math.random() * 100 + '%';
                heart.style.animation = 'heartBurst 1s ease-out forwards';
                heart.style.zIndex = '1000';
                
                storyContainer.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 1000);
            }, i * 100);
        }
    }
}

// Initialize story mode when page loads
document.addEventListener('DOMContentLoaded', () => {
    // ... existing initialization code ...
    
    // Initialize story mode
    setTimeout(() => {
        initializeStoryMode();
    }, 1000);
});

// ========================================
// TIME-BASED FEATURES
// ========================================

// Time-based Greeting System
function initializeTimeBasedFeatures() {
    console.log('⏰ Initializing time-based features...');
    
    // Update greeting immediately
    updateTimeBasedGreeting();
    
    // Update every minute
    setInterval(updateTimeBasedGreeting, 60000);
    
    // Update time display every second
    setInterval(updateTimeDisplay, 1000);
}

function updateTimeBasedGreeting() {
    const greetingText = document.getElementById('greeting-text');
    const greetingTime = document.getElementById('greeting-time');
    
    if (greetingText && greetingTime) {
        const now = new Date();
        const hour = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        const timeString = `${displayHour}:${minutes.toString().padStart(2, '0')} ${ampm}`;
        
        // Set greeting based on time
        let greeting = '';
        let emoji = '';
        
        if (hour >= 5 && hour < 12) {
            greeting = 'Good Morning, My Love! 🌅';
            emoji = '🌅';
        } else if (hour >= 12 && hour < 17) {
            greeting = 'Good Afternoon, Beautiful! ☀️';
            emoji = '☀️';
        } else if (hour >= 17 && hour < 21) {
            greeting = 'Good Evening, Sweetheart! 🌆';
            emoji = '🌆';
        } else {
            greeting = 'Good Night, My Darling! 🌙';
            emoji = '🌙';
        }
        
        greetingText.textContent = greeting;
        greetingTime.textContent = timeString;
        
        // Add romantic weather-based messages
        addRomanticWeatherMessage();
    }
}

function updateTimeDisplay() {
    const greetingTime = document.getElementById('greeting-time');
    if (greetingTime) {
        const now = new Date();
        const hour = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        const timeString = `${displayHour}:${minutes.toString().padStart(2, '0')} ${ampm}`;
        greetingTime.textContent = timeString;
    }
}

function addRomanticWeatherMessage() {
    const weatherDesc = document.getElementById('weather-desc');
    if (weatherDesc) {
        const now = new Date();
        const hour = now.getHours();
        
        let romanticMessage = '';
        
        if (hour >= 5 && hour < 12) {
            romanticMessage = 'Perfect morning to start our day together! 💕';
        } else if (hour >= 12 && hour < 17) {
            romanticMessage = 'Beautiful afternoon to share our love! ☀️';
        } else if (hour >= 17 && hour < 21) {
            romanticMessage = 'Romantic evening to cherish our moments! 🌆';
        } else {
            romanticMessage = 'Peaceful night to dream about us! 🌙';
        }
        
        weatherDesc.textContent = romanticMessage;
    }
}

// ========================================
// HOLIDAY SPECIAL EFFECTS
// ========================================

// Holiday detection and effects
function initializeHolidayEffects() {
    console.log('🎉 Initializing holiday effects...');
    
    const holiday = detectHoliday();
    if (holiday) {
        showHolidayMessage(holiday);
        createHolidayEffects(holiday);
    }
}

function detectHoliday() {
    const today = new Date();
    const month = today.getMonth() + 1; // 0-indexed
    const date = today.getDate();
    
    // Valentine's Day
    if (month === 2 && date === 14) {
        return {
            name: "Valentine's Day",
            icon: "💝",
            message: "Happy Valentine's Day, My Love! 💝",
            color: "#ff69b4"
        };
    }
    
    // Christmas
    if (month === 12 && date === 25) {
        return {
            name: "Christmas",
            icon: "🎄",
            message: "Merry Christmas, My Darling! 🎄",
            color: "#ff6b6b"
        };
    }
    
    // New Year
    if (month === 1 && date === 1) {
        return {
            name: "New Year",
            icon: "🎆",
            message: "Happy New Year, My Love! 🎆",
            color: "#ffd700"
        };
    }
    
    // Birthday (you can customize this date)
    if (month === 6 && date === 15) { // Example: June 15th
        return {
            name: "Birthday",
            icon: "🎂",
            message: "Happy Birthday, My Beautiful! 🎂",
            color: "#ff69b4"
        };
    }
    
    // Anniversary (you can customize this date)
    if (month === 8 && date === 20) { // Example: August 20th
        return {
            name: "Anniversary",
            icon: "💑",
            message: "Happy Anniversary, My Love! 💑",
            color: "#ff1493"
        };
    }
    
    // Diwali (approximate date - you can adjust)
    if (month === 11 && date >= 10 && date <= 15) {
        return {
            name: "Diwali",
            icon: "🪔",
            message: "Happy Diwali, My Love! 🪔",
            color: "#ffa500"
        };
    }
    
    return null;
}

function showHolidayMessage(holiday) {
    const holidayMessage = document.getElementById('holiday-message');
    const holidayIcon = document.getElementById('holiday-icon');
    const holidayText = document.getElementById('holiday-text');
    
    if (holidayMessage && holidayIcon && holidayText) {
        holidayIcon.innerHTML = holiday.icon;
        holidayText.textContent = holiday.message;
        holidayMessage.style.display = 'flex';
        holidayMessage.style.background = `linear-gradient(135deg, ${holiday.color}, #ffa500)`;
        
        // Add special animation
        holidayMessage.style.animation = 'bounceIn 1s ease-out';
    }
}

function createHolidayEffects(holiday) {
    // Create confetti effect
    createHolidayConfetti(holiday);
    
    // Add special background effect
    addHolidayBackground(holiday);
}

function createHolidayConfetti(holiday) {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'holiday-special';
    document.body.appendChild(confettiContainer);
    
    const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff6b6b', '#ffa500', '#ff69b4'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'holiday-confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }, i * 100);
    }
}

function addHolidayBackground(holiday) {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        // Add special gradient based on holiday
        heroSection.style.background = `linear-gradient(135deg, ${holiday.color} 0%, #ff1493 50%, #f093fb 100%)`;
        
        // Add floating holiday icons
        addFloatingHolidayIcons(holiday);
    }
}

function addFloatingHolidayIcons(holiday) {
    const floatingHearts = document.querySelector('.floating-hearts');
    if (floatingHearts) {
        for (let i = 0; i < 10; i++) {
            const holidayIcon = document.createElement('div');
            holidayIcon.innerHTML = holiday.icon;
            holidayIcon.style.position = 'absolute';
            holidayIcon.style.left = Math.random() * 100 + '%';
            holidayIcon.style.top = Math.random() * 100 + '%';
            holidayIcon.style.fontSize = '2rem';
            holidayIcon.style.animation = 'float 6s ease-in-out infinite';
            holidayIcon.style.animationDelay = Math.random() * 6 + 's';
            holidayIcon.style.zIndex = '1000';
            
            floatingHearts.appendChild(holidayIcon);
        }
    }
}

// ========================================
// PWA MOBILE APP FEATURES
// ========================================
function initializePWAFeatures() {
    // Add pull-to-refresh functionality
    initializePullToRefresh();
    
    // Add touch gestures
    initializeTouchGestures();
    
    // Add offline detection
    initializeOfflineDetection();
    
    // Add app-like navigation
    initializeAppNavigation();
    
    // Add haptic feedback
    initializeHapticFeedback();
}

function initializePullToRefresh() {
    let startY = 0;
    let currentY = 0;
    let pullDistance = 0;
    const threshold = 100;
    
    document.addEventListener('touchstart', (e) => {
        if (window.scrollY === 0) {
            startY = e.touches[0].clientY;
        }
    });
    
    document.addEventListener('touchmove', (e) => {
        if (window.scrollY === 0 && startY > 0) {
            currentY = e.touches[0].clientY;
            pullDistance = currentY - startY;
            
            if (pullDistance > 0) {
                e.preventDefault();
                showPullToRefreshIndicator(pullDistance);
            }
        }
    });
    
    document.addEventListener('touchend', () => {
        if (pullDistance > threshold) {
            refreshApp();
        }
        hidePullToRefreshIndicator();
        startY = 0;
        pullDistance = 0;
    });
}

function showPullToRefreshIndicator(distance) {
    let indicator = document.querySelector('.pull-to-refresh');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'pull-to-refresh';
        indicator.innerHTML = '🔄 Pull to refresh...';
        document.body.appendChild(indicator);
    }
    
    const opacity = Math.min(distance / 200, 1);
    indicator.style.opacity = opacity;
    
    if (distance > 100) {
        indicator.innerHTML = '🔄 Release to refresh';
    }
}

function hidePullToRefreshIndicator() {
    const indicator = document.querySelector('.pull-to-refresh');
    if (indicator) {
        indicator.style.opacity = '0';
        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        }, 300);
    }
}

function refreshApp() {
    // Reload the app with a smooth transition
    document.body.style.opacity = '0.5';
    setTimeout(() => {
        window.location.reload();
    }, 300);
}

function initializeTouchGestures() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        endY = e.changedTouches[0].clientY;
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const minSwipeDistance = 50;
        
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            // Horizontal swipe
            if (deltaX > 0) {
                // Swipe right - go back
                if (window.history.length > 1) {
                    window.history.back();
                }
            } else {
                // Swipe left - go forward
                window.history.forward();
            }
        }
    });
}

function initializeOfflineDetection() {
    window.addEventListener('online', () => {
        showNotification('🌐 Back online!', 'You are connected to the internet again.');
    });
    
    window.addEventListener('offline', () => {
        showNotification('📱 Offline mode', 'You can still enjoy the app offline!');
    });
}

function initializeAppNavigation() {
    // Add smooth page transitions
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initializeHapticFeedback() {
    // Add haptic feedback for touch interactions
    if ('vibrate' in navigator) {
        document.querySelectorAll('.btn, .choice-btn, .nav-link').forEach(element => {
            element.addEventListener('touchstart', () => {
                navigator.vibrate(10);
            });
        });
    }
}

function showNotification(title, message) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body: message,
            icon: '/icons/icon-192x192.png',
            badge: '/icons/icon-72x72.png'
        });
    } else {
        // Fallback to toast notification
        showToastNotification(title, message);
    }
}

function showToastNotification(title, message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
        color: white;
        padding: 1rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    toast.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 0.5rem;">${title}</div>
        <div style="font-size: 0.9rem;">${message}</div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// ========================================
// ENHANCED WEATHER INTEGRATION
// ========================================

// Enhanced weather display with live data
function updateWeatherDisplay(weatherData) {
    const weatherIcon = document.getElementById('weather-icon');
    const weatherTemp = document.getElementById('weather-temp');
    const weatherDesc = document.getElementById('weather-desc');
    const weatherLocation = document.getElementById('weather-location');
    
    if (weatherIcon && weatherTemp && weatherDesc && weatherLocation) {
        // Set weather icon based on conditions
        const icon = getWeatherIcon(weatherData.weather[0].main);
        weatherIcon.innerHTML = icon;
        
        // Set temperature
        const temp = Math.round(weatherData.main.temp);
        weatherTemp.textContent = `${temp}°C`;
        
        // Set description with romantic twist
        const description = getRomanticWeatherDescription(weatherData.weather[0].main, temp);
        weatherDesc.textContent = description;
        
        // Set location
        weatherLocation.textContent = `📍 ${weatherData.name}, ${weatherData.sys.country}`;
    }
}

function getWeatherIcon(weatherType) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Snow': '❄️',
        'Thunderstorm': '⛈️',
        'Drizzle': '🌦️',
        'Mist': '🌫️',
        'Smoke': '🌫️',
        'Haze': '🌫️',
        'Dust': '🌫️',
        'Fog': '🌫️',
        'Sand': '🌫️',
        'Ash': '🌫️',
        'Squall': '💨',
        'Tornado': '🌪️'
    };
    
    return icons[weatherType] || '🌤️';
}

function getRomanticWeatherDescription(weatherType, temperature) {
    const descriptions = {
        'Clear': temperature > 25 ? 'Perfect weather for our romantic walk! ☀️' : 'Beautiful clear sky for our love! ☀️',
        'Clouds': 'Cloudy skies, but our love shines bright! ☁️',
        'Rain': 'Rainy day, perfect for cuddling together! 🌧️',
        'Snow': 'Snowy day, let\'s build our love snowman! ❄️',
        'Thunderstorm': 'Stormy weather, but our love is our shelter! ⛈️',
        'Drizzle': 'Light rain, perfect for romantic moments! 🌦️'
    };
    
    return descriptions[weatherType] || 'Beautiful weather for our love! 🌤️';
}

function setFallbackWeatherDisplay() {
    const weatherIcon = document.getElementById('weather-icon');
    const weatherTemp = document.getElementById('weather-temp');
    const weatherDesc = document.getElementById('weather-desc');
    const weatherLocation = document.getElementById('weather-location');
    
    if (weatherIcon && weatherTemp && weatherDesc && weatherLocation) {
        const hour = new Date().getHours();
        const temp = hour >= 6 && hour <= 18 ? 22 : 15; // Day: 22°C, Night: 15°C
        
        weatherIcon.innerHTML = hour >= 6 && hour <= 18 ? '☀️' : '🌙';
        weatherTemp.textContent = `${temp}°C`;
        weatherDesc.textContent = hour >= 6 && hour <= 18 ? 'Beautiful day for our love! ☀️' : 'Peaceful night for our dreams! 🌙';
        weatherLocation.textContent = '📍 Your Location';
    }
}

console.log('🎉 Time-based features, holiday effects, and enhanced weather integration loaded!');
