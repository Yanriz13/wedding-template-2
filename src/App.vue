<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import ThreeDOpening from './components/ThreeDOpening.vue'
import AudioPlayer from './components/AudioPlayer.vue'

const isOpened = ref(false)
const showMainContent = ref(false)
const isMusicPlaying = ref(false)
const isFoliageAnimating = ref(false)
const screenRef = ref(null)
const audioPlayerRef = ref(null)
const activeSection = ref('home')

const navItems = [
  { 
    id: 'home', 
    label: 'Home', 
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>` 
  },
  { 
    id: 'couple', 
    label: 'Mempelai', 
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>` 
  },
  { 
    id: 'events', 
    label: 'Acara', 
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>` 
  },
  { 
    id: 'gallery', 
    label: 'Galeri', 
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>` 
  },
  { 
    id: 'rsvp', 
    label: 'RSVP', 
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>` 
  },
  { 
    id: 'gift', 
    label: 'Kado', 
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>` 
  }
]

// Floating particles generator
const getParticleStyle = (index) => {
  const left = (index - 1) * 8.5 + Math.random() * 4
  const delay = Math.random() * 8
  const duration = 6 + Math.random() * 7
  const size = 8 + Math.random() * 9
  const rotateStart = Math.random() * 360

  return {
    left: `${left}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    width: `${size}px`,
    height: `${size * 1.2}px`,
    fontSize: `${size}px`,
    transform: `rotate(${rotateStart}deg)`,
  }
}

// Scroll Spy implementation
const handleScroll = (event) => {
  const scrollTop = event.target.scrollTop
  const clientHeight = event.target.clientHeight
  const scrollHeight = event.target.scrollHeight

  // Check if reached bottom
  if (scrollTop + clientHeight >= scrollHeight - 15) {
    activeSection.value = 'gift'
    return
  }

  const sections = ['home', 'couple', 'events', 'gallery', 'rsvp', 'gift']
  for (const sec of sections) {
    const el = document.getElementById(`section-${sec}`)
    if (el) {
      // Offset by 130px for better scrolling response trigger point
      const offsetTop = el.offsetTop - 130
      if (scrollTop >= offsetTop) {
        activeSection.value = sec
      }
    }
  }
}

// Scroll to section handler
const scrollToSection = (secId) => {
  const el = document.getElementById(`section-${secId}`)
  if (el && screenRef.value) {
    screenRef.value.scrollTo({
      top: el.offsetTop - 10,
      behavior: 'smooth'
    })
    activeSection.value = secId
  }
}

const handlePlayMusic = () => {
  // Synchronous direct play inside the click stack
  isMusicPlaying.value = true
  if (audioPlayerRef.value) {
    audioPlayerRef.value.playMusic()
  }
}

const handleOpenInvitation = () => {
  isOpened.value = true
  showMainContent.value = true
  isFoliageAnimating.value = true
  
  if (screenRef.value) {
    screenRef.value.scrollTop = 0
  }

  // Lock scrolling and navbar interactions for 3.5s during foliage opening transition
  setTimeout(() => {
    isFoliageAnimating.value = false
  }, 3500)
}
</script>

<template>
  <!-- Ambient background outside the phone container on desktop -->
  <div class="ambient-bg">
    <div class="ambient-bokeh bokeh-1"></div>
    <div class="ambient-bokeh bokeh-2"></div>
    <div class="petal-container">
      <div 
        v-for="n in 18" 
        :key="'bg-part-' + n" 
        :class="n % 2 === 0 ? 'petal' : 'heart-particle'" 
        :style="getParticleStyle(n)"
      >
        <span v-if="n % 2 !== 0">❤</span>
      </div>
    </div>
  </div>

  <!-- Mockup smartphone wrap -->
  <div class="phone-mockup-wrapper">
    <div class="phone-container">
      <div class="phone-notch"></div>
      
      <!-- Container Screen with Scroll Spy Listener -->
      <div class="phone-screen" ref="screenRef" :class="{ 'scroll-locked': isFoliageAnimating }" @scroll="handleScroll">
        <div class="petal-container">
          <div 
            v-for="n in 12" 
            :key="'screen-part-' + n" 
            :class="n % 2 === 0 ? 'petal' : 'heart-particle'" 
            :style="getParticleStyle(n)"
          >
            <span v-if="n % 2 !== 0">❤</span>
          </div>
        </div>

        <!-- 3D Envelope Opening Screen with curtain -->
        <ThreeDOpening 
          v-if="!showMainContent" 
          @open="handleOpenInvitation" 
          @play-music="handlePlayMusic" 
        />

        <!-- Main Wedding Invitation View -->
        <RouterView v-else />


      </div>

      <!-- Sticky bottom navigation bar inside mockup -->
      <div v-if="showMainContent" class="phone-footbar glass-panel" :class="{ 'nav-disabled': isFoliageAnimating }">
        <button 
          v-for="item in navItems" 
          :key="item.id" 
          class="footbar-btn" 
          :class="{ 'is-active': activeSection === item.id }"
          @click="scrollToSection(item.id)"
        >
          <span class="footbar-icon" v-html="item.icon"></span>
          <span class="footbar-label">{{ item.label }}</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Floating Audio Player (referenced using ref for direct calls) -->
  <AudioPlayer ref="audioPlayerRef" />
</template>

<style>
.phone-screen {
  position: relative;
}

/* Sticky Footbar Navigation */
.phone-footbar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background: rgba(250, 248, 245, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid rgba(197, 168, 128, 0.2);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 100;
  padding: 0 5px;
  box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.05);
  border-bottom-left-radius: 34px;
  border-bottom-right-radius: 34px;
}

.footbar-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  background: none;
  border: none;
  color: var(--color-text-light);
  cursor: pointer;
  transition: all 0.25s ease;
  flex: 1;
  padding: 6px 0;
}

.footbar-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, color 0.2s ease;
  color: var(--color-text-light);
}

.footbar-icon svg {
  stroke-width: 2.2px;
}

.footbar-label {
  font-family: var(--font-sans);
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.2px;
  transition: color 0.2s ease;
}

.footbar-btn.is-active {
  color: var(--color-primary-dark);
}

.footbar-btn.is-active .footbar-icon {
  color: var(--color-primary-dark);
  transform: scale(1.15) translateY(-2px);
}

.footbar-btn.is-active .footbar-label {
  font-weight: 700;
  color: var(--color-primary-dark);
}

@media (max-width: 480px) {
  .phone-footbar {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
}
</style>
