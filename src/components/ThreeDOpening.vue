<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  groomNickname: { type: String, default: 'Yanuar' },
  brideNickname: { type: String, default: 'Elsa' },
  templateId: { type: Number, default: 1 }
})

const emit = defineEmits(['open', 'play-music'])

const isOpen = ref(false)
const isFullyOpened = ref(false)
const guestName = ref('')
const sparkles = ref([])

// Interactive 3D tilt
const rotateX = ref(0)
const rotateY = ref(0)
const isHovered = ref(false)

const initials = computed(() => {
  const g = props.groomNickname ? props.groomNickname.trim().charAt(0).toUpperCase() : 'Y'
  const b = props.brideNickname ? props.brideNickname.trim().charAt(0).toUpperCase() : 'E'
  return { groom: g, bride: b }
})

const envelopeStyle = computed(() => {
  if (isOpen.value) {
    return {
      transform: 'rotateX(25deg) rotateY(0deg) translateY(45px) scale(0.95)',
      transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 1.2s'
    }
  }
  
  if (!isHovered.value) {
    return {
      transform: 'rotateX(8deg) rotateY(0deg)',
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    }
  }
  
  return {
    transform: `rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg) scale(1.04)`,
    transition: 'transform 0.15s ease'
  }
})

// Handle mouse/touch tilt
const handleMouseMove = (event) => {
  if (isOpen.value) return
  isHovered.value = true
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left - rect.width / 2
  const y = event.clientY - rect.top - rect.height / 2
  
  rotateY.value = (x / (rect.width / 2)) * 18
  rotateX.value = -(y / (rect.height / 2)) * 18
}

const handleMouseLeave = () => {
  isHovered.value = false
  rotateX.value = 0
  rotateY.value = 0
}

// Sparkle particle emitter
const emitSparkles = () => {
  const count = 35
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 50 + Math.random() * 80
    sparkles.value.push({
      id: i,
      x: 0,
      y: 0,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 15,
      size: 2.5 + Math.random() * 4.5,
      color: Math.random() > 0.4 ? '#c5a880' : '#fff5e6',
      opacity: 1
    })
  }

  const start = Date.now()
  const updateParticles = () => {
    const elapsed = (Date.now() - start) / 1000
    if (elapsed > 1.2) {
      sparkles.value = []
      return
    }
    
    sparkles.value.forEach(p => {
      p.x += p.vx * 0.016
      p.y += p.vy * 0.016
      p.vy += 120 * 0.016
      p.opacity = Math.max(0, 1 - elapsed / 1.2)
    })
    
    requestAnimationFrame(updateParticles)
  }
  requestAnimationFrame(updateParticles)
}

const openInvitation = () => {
  if (isOpen.value) return
  isOpen.value = true
  
  // Play music IMMEDIATELY in the same tick of user interaction
  emit('play-music')
  
  // Fire sparkles
  emitSparkles()
  
  // Envelope opens, card slides up (complete at 1.8s)
  setTimeout(() => {
    emit('open')
  }, 1800)
}

onMounted(() => {
  const urlParams = new URLSearchParams(window.location.search)
  const to = urlParams.get('to') || urlParams.get('u')
  if (to) {
    guestName.value = decodeURIComponent(to.replace(/\+/g, ' '))
  }
})
</script>

<template>
  <div class="opening-overlay" :class="['theme-' + templateId, { 'fade-out': isFullyOpened }]">
    <div class="overlay-mesh"></div>
    <div class="stars-bg"></div>

    <!-- TEMPLATE 2: LUXURY ROYAL GATE OPENING -->
    <div v-if="templateId === 2" class="luxury-gate-wrapper" :class="{ 'gate-opened': isOpen }">
      <div class="gate-container">
        <!-- Left Door -->
        <div class="gate-door left-door">
          <div class="door-frame"></div>
          <div class="door-pattern"></div>
        </div>
        
        <!-- Right Door -->
        <div class="gate-door right-door">
          <div class="door-frame"></div>
          <div class="door-pattern"></div>
        </div>

        <!-- Gold Plaque / Seal in the center -->
        <div class="gate-seal-center" :class="{ 'seal-disappear': isOpen }" @click.stop="openInvitation">
          <div class="seal-ring">
            <span class="seal-initials">{{ initials.groom }} & {{ initials.bride }}</span>
            <div class="seal-button-hint">
              <span class="gold-sparkle-icon">✦</span>
              <p class="buka-text">BUKA UNDANGAN</p>
              <span class="gold-sparkle-icon">✦</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Interactive hint -->
      <div class="swipe-hint" :class="{ 'hide': isOpen }">
        <p>Sentuh segel emas untuk membuka gerbang</p>
      </div>
    </div>

    <!-- TEMPLATE 1 & 3: ENVELOPE OPENING -->
    <div v-else class="envelope-wrapper" :class="{ 'is-open': isOpen }">
      <!-- Romantic Header -->
      <div class="invitation-intro">
        <span class="wedding-tag">UNDANGAN PERNIKAHAN</span>
        <h1 class="wedding-couple-title">{{ groomNickname }} & {{ brideNickname }}</h1>
        <div class="intro-line"></div>
      </div>
      
      <!-- Envelope Container -->
      <div 
        class="envelope" 
        :style="envelopeStyle"
        @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave"
      >
        <!-- Sparkle particles -->
        <div class="sparkle-container">
          <div 
            v-for="s in sparkles" 
            :key="s.id" 
            class="sparkle" 
            :style="{ 
              transform: `translate(calc(-50% + ${s.x}px), calc(-50% + ${s.y}px))`, 
              width: s.size + 'px', 
              height: s.size + 'px', 
              backgroundColor: s.color, 
              opacity: s.opacity 
            }"
          ></div>
        </div>

        <!-- Envelope Flap (Top) -->
        <div class="envelope-flap"></div>
        
        <!-- Envelope Paper (Inside card) -->
        <div class="envelope-paper" :class="{ 'slide-up': isOpen }">
          <div class="paper-content">
            <span class="paper-tag">Kpd. Yth. Bapak/Ibu/Saudara/i:</span>
            <div class="guest-name-box">
              <h3 class="guest-name">{{ guestName || 'Tamu Undangan' }}</h3>
            </div>
            <p class="guest-text">Kami mengundang Anda untuk merayakan hari istimewa pernikahan kami.</p>
            
            <button class="open-button" @click.stop="openInvitation">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mail-icon"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              Buka Undangan
            </button>
          </div>
        </div>
        
        <!-- Envelope Front Cover (Pocket) -->
        <div class="envelope-front"></div>
        
        <!-- Split Wax Seal -->
        <div class="wax-seal" :class="{ 'seal-broken': isOpen }" @click.stop="openInvitation">
          <div class="seal-half left">
            <div class="seal-half-inner">
              <span class="seal-letters-left">{{ initials.groom }}</span>
            </div>
          </div>
          <div class="seal-half right">
            <div class="seal-half-inner">
              <span class="seal-letters-right">{{ initials.bride }}</span>
            </div>
          </div>
          <div class="seal-heart-center">❤</div>
        </div>
      </div>
      
      <!-- Interactive hint -->
      <div class="swipe-hint" :class="{ 'hide': isOpen }">
        <div class="arrow-up"></div>
        <p>Sentuh segel lilin untuk membuka undangan</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.opening-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1);
}

.opening-overlay.theme-1 {
  background: radial-gradient(circle at center, #1a2720 0%, #080f0a 100%);
}

.opening-overlay.theme-2 {
  background: radial-gradient(circle at center, #092114 0%, #030e08 100%);
  --color-primary: #0a2e1d;
  --color-primary-dark: #051a10;
  --color-accent: #d4af37;
  --color-accent-light: #fdfaf0;
  --color-bg-warm: #fafaf7;
  --color-border: rgba(212, 175, 55, 0.3);
}

.opening-overlay.theme-3 {
  background: radial-gradient(circle at center, #3b281f 0%, #1e120c 100%);
  --color-primary: #8e624b;
  --color-primary-dark: #633f2e;
  --color-accent: #c5a880;
  --color-accent-light: #faf6f2;
  --color-bg-warm: #faf5f0;
  --color-border: #ebdcd5;
}

.opening-overlay.fade-out {
  opacity: 0;
  pointer-events: none;
}

.overlay-mesh {
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(rgba(197, 168, 128, 0.1) 1px, transparent 0);
  background-size: 24px 24px;
  pointer-events: none;
}

.stars-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(rgba(255, 255, 255, 0.3) 1.5px, transparent 30px),
    radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 20px);
  background-size: 320px 320px, 200px 200px;
  background-position: 0 0, 40px 60px;
  opacity: 0.25;
}

/* 3D Envelope Wrapper */
.envelope-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 24px;
  perspective: 1200px;
  box-sizing: border-box;
}

.invitation-intro {
  text-align: center;
  margin-bottom: 45px;
  animation: fadeIn 1.5s ease;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.wedding-tag {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  letter-spacing: 5px;
  color: var(--color-accent);
  display: block;
}

.wedding-couple-title {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  color: #fff;
  font-weight: 300;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  letter-spacing: 1px;
}

.intro-line {
  width: 40px;
  height: 1px;
  background-color: var(--color-accent);
  opacity: 0.5;
}

/* 3D Envelope Container */
.envelope {
  position: relative;
  width: 320px;
  height: 220px;
  background-color: var(--color-primary-dark);
  box-shadow: 
    0 15px 35px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  transform-style: preserve-3d;
  z-index: 5;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

/* Sparkles container */
.sparkle-container {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  z-index: 99;
  pointer-events: none;
}

.sparkle {
  position: absolute;
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(255,255,255,0.8);
  pointer-events: none;
}

/* Flap (top cover) of envelope */
.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--color-primary-dark);
  clip-path: polygon(0 0, 50% 52%, 100% 0);
  transform-origin: top center;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s, z-index 0.2s step-end 0.7s;
  z-index: 4;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.is-open .envelope-flap {
  transform: rotateX(180deg);
  z-index: 1;
}

/* Inside card */
.envelope-paper {
  position: absolute;
  left: 10px;
  top: 8px;
  width: 300px;
  height: 202px;
  background-color: var(--color-bg-warm);
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.15);
  z-index: 2;
  transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.9s, top 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.9s;
  padding: 16px;
  box-sizing: border-box;
  border: 1px solid var(--color-border);
}

/* Slide paper up and settle */
.envelope-paper.slide-up {
  top: -140px;
  transform: scale(1.03) rotate(-1deg);
  z-index: 5;
  box-shadow: 0 20px 45px rgba(0,0,0,0.3);
}

.paper-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  border: 1px solid rgba(197, 168, 128, 0.35);
  border-radius: 6px;
  padding: 12px;
  position: relative;
}

.paper-content::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  right: 4px;
  bottom: 4px;
  border: 1px solid rgba(197, 168, 128, 0.15);
  border-radius: 4px;
  pointer-events: none;
}

.paper-tag {
  font-size: 0.65rem;
  color: var(--color-text-light);
  letter-spacing: 1px;
  margin-bottom: 6px;
  text-transform: uppercase;
}

.guest-name-box {
  margin: 6px 0;
  padding: 4px 18px;
  background-color: var(--color-accent-light);
  border-radius: 4px;
  border-bottom: 2px solid rgba(197, 168, 128, 0.25);
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.02);
}

.guest-name {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
}

.guest-text {
  font-size: 0.65rem;
  color: var(--color-text-light);
  line-height: 1.45;
  margin-bottom: 12px;
  max-width: 90%;
}

.open-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: var(--color-primary);
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  box-shadow: 0 4px 15px rgba(78, 110, 88, 0.35);
  transition: all 0.3s ease;
  text-transform: uppercase;
}

.open-button:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(78, 110, 88, 0.45);
}

.mail-icon {
  animation: pulse 1.8s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
}

/* Envelope Front Pocket */
.envelope-front {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--color-primary);
  clip-path: polygon(0 48%, 50% 98%, 100% 48%, 100% 100%, 0 100%);
  z-index: 3;
  border-radius: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

/* Split Wax Seal Container */
.wax-seal {
  position: absolute;
  top: 52%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 58px;
  height: 58px;
  z-index: 5;
  cursor: pointer;
}

.seal-half {
  position: absolute;
  top: 0;
  width: 29px;
  height: 58px;
  overflow: hidden;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease;
}

.seal-half.left {
  left: 0;
  border-radius: 58px 0 0 58px;
}

.seal-half.right {
  right: 0;
  border-radius: 0 58px 58px 0;
}

.seal-half-inner {
  width: 58px;
  height: 58px;
  background-color: var(--color-accent);
  border: 1.5px dashed rgba(255, 255, 255, 0.35);
  border-radius: 50%;
  box-shadow: 
    0 4px 10px rgba(0, 0, 0, 0.25),
    inset 0 2px 4px rgba(255, 255, 255, 0.3),
    inset 0 -2px 4px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
}

.seal-half.left .seal-half-inner {
  justify-content: flex-end;
  padding-right: 6px;
}

.seal-half.right .seal-half-inner {
  justify-content: flex-start;
  padding-left: 6px;
}

.seal-letters-left, .seal-letters-right {
  font-family: var(--font-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.seal-heart-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  font-size: 0.85rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
  z-index: 6;
  pointer-events: none;
  animation: beat 1.2s infinite alternate;
}

@keyframes beat {
  from { transform: translate(-50%, -50%) scale(0.9); }
  to { transform: translate(-50%, -50%) scale(1.15); }
}

/* Split seal animation triggers */
.seal-broken .seal-half.left {
  transform: translateX(-45px) rotate(-50deg);
  opacity: 0;
}

.seal-broken .seal-half.right {
  transform: translateX(45px) rotate(50deg);
  opacity: 0;
}

.seal-broken .seal-heart-center {
  transform: translate(-50%, -50%) scale(3.5);
  opacity: 0;
}

/* Swipe/Click Hint */
.swipe-hint {
  text-align: center;
  margin-top: 35px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.72rem;
  letter-spacing: 1.5px;
  animation: fadeIn 2s ease infinite alternate;
  z-index: 10;
  transition: opacity 0.5s ease;
}

.swipe-hint.hide {
  opacity: 0;
  pointer-events: none;
}

.arrow-up {
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 6px solid var(--color-accent);
  margin: 0 auto 8px;
  animation: bounce 1.2s infinite alternate;
}

@keyframes bounce {
  from { transform: translateY(0); }
  to { transform: translateY(-8px); }
}
/* 3D Gate Wrapper */
.luxury-gate-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  perspective: 1200px;
  box-sizing: border-box;
}

.gate-container {
  position: relative;
  width: 320px;
  height: 440px;
  transform-style: preserve-3d;
}

.gate-door {
  position: absolute;
  top: 0;
  width: 160px;
  height: 440px;
  background: linear-gradient(135deg, #092114 0%, #030e08 100%);
  border: 2px solid #d4af37;
  box-shadow: inset 0 0 20px rgba(212, 175, 55, 0.3);
  transition: transform 1.8s cubic-bezier(0.16, 1, 0.3, 1);
  transform-style: preserve-3d;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gate-door.left-door {
  left: 0;
  border-right: 1px solid rgba(212, 175, 55, 0.5);
  transform-origin: left center;
  border-radius: 12px 0 0 12px;
}

.gate-door.right-door {
  right: 0;
  border-left: 1px solid rgba(212, 175, 55, 0.5);
  transform-origin: right center;
  border-radius: 0 12px 12px 0;
}

/* Door patterns */
.door-frame {
  position: absolute;
  top: 15px;
  left: 15px;
  right: 15px;
  bottom: 15px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.door-pattern {
  position: absolute;
  top: 30px;
  left: 30px;
  right: 30px;
  bottom: 30px;
  border: 1px dashed rgba(212, 175, 55, 0.1);
  background-image: radial-gradient(rgba(212, 175, 55, 0.05) 1px, transparent 0);
  background-size: 16px 16px;
}

/* Swinging open animation triggers */
.gate-opened .gate-door.left-door {
  transform: rotateY(-110deg);
}

.gate-opened .gate-door.right-door {
  transform: rotateY(110deg);
}

/* Central Gold Seal Plaque */
.gate-seal-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 140px;
  height: 140px;
  z-index: 10;
  cursor: pointer;
  transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s;
}

.seal-ring {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle, #0a2e1d 0%, #030e08 100%);
  border: 3px double #d4af37;
  box-shadow: 
    0 10px 25px rgba(0, 0, 0, 0.6),
    inset 0 0 15px rgba(212, 175, 55, 0.4);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-sizing: border-box;
}

.gate-seal-center:hover .seal-ring {
  transform: scale(1.05);
  border-color: #ffffff;
}

.seal-initials {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  letter-spacing: 1px;
}

.seal-button-hint {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
}

.buka-text {
  font-size: 0.55rem;
  font-weight: 700;
  color: #d4af37;
  letter-spacing: 1px;
}

.gold-sparkle-icon {
  color: #d4af37;
  font-size: 0.6rem;
  animation: spinSlow 3s linear infinite;
}

.seal-disappear {
  transform: translate(-50%, -50%) scale(0.2);
  opacity: 0;
  pointer-events: none;
}
</style>
