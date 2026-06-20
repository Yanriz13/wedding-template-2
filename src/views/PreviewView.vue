<script setup>
import { ref, onMounted, onUnmounted, computed, defineAsyncComponent } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DEFAULT_WEDDING_DATA, decodeWeddingData } from '../utils/weddingData'
import ThreeDOpening from '../components/ThreeDOpening.vue'
import AudioPlayer from '../components/AudioPlayer.vue'

// Lazy-load the templates to keep bundles lean
const TemplateSakura = defineAsyncComponent(() => import('./templates/TemplateSakura.vue'))
const TemplateLuxury = defineAsyncComponent(() => import('./templates/TemplateLuxury.vue'))
const TemplateRustic = defineAsyncComponent(() => import('./templates/TemplateRustic.vue'))

const route = useRoute()
const router = useRouter()

const templateId = computed(() => {
  const id = Number(route.params.id)
  return [1, 2, 3].includes(id) ? id : 1
})

const activeTemplateComponent = computed(() => {
  if (templateId.value === 1) return TemplateSakura
  if (templateId.value === 2) return TemplateLuxury
  if (templateId.value === 3) return TemplateRustic
  return TemplateSakura
})

const weddingData = ref(null)
const isOpened = ref(false)
const showMainContent = ref(false)
const isMusicPlaying = ref(false)
const isFoliageAnimating = ref(false)
const screenRef = ref(null)
const audioPlayerRef = ref(null)
const activeSection = ref('home')

// Load data on mount
onMounted(() => {
  const queryData = route.query.data
  if (queryData) {
    const decoded = decodeWeddingData(queryData)
    if (decoded) {
      weddingData.value = decoded
    }
  }
  
  if (!weddingData.value) {
    weddingData.value = { ...DEFAULT_WEDDING_DATA[templateId.value] }
  }

  // Rustic has its own built-in opening screen — skip ThreeDOpening
  if (templateId.value === 3) {
    showMainContent.value = true
  }

  // Lock main body scrolling
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  // Unlock main body scrolling
  document.body.style.overflow = ''
})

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

// Floating particles generator for mockup ambient background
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

// Scroll Spy
const handleScroll = (event) => {
  const scrollTop = event.target.scrollTop
  const clientHeight = event.target.clientHeight
  const scrollHeight = event.target.scrollHeight

  if (scrollTop + clientHeight >= scrollHeight - 15) {
    activeSection.value = 'gift'
    return
  }

  const sections = ['home', 'couple', 'events', 'gallery', 'rsvp', 'gift']
  for (const sec of sections) {
    const el = document.getElementById(`section-${sec}`)
    if (el) {
      const offsetTop = el.offsetTop - 130
      if (scrollTop >= offsetTop) {
        activeSection.value = sec
      }
    }
  }
}

// Scroll to section
const scrollToSection = (secId) => {
  const el = document.getElementById(`section-${secId}`)
  const screen = screenRef.value
  if (el && screen) {
    screen.scrollTo({
      top: el.offsetTop - 10,
      behavior: 'smooth'
    })
    activeSection.value = secId
  }
}

const handlePlayMusic = () => {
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

  // Lock scrolling during animation transition
  setTimeout(() => {
    isFoliageAnimating.value = false
  }, 3500)
}

const goBackToCatalog = () => {
  router.push('/')
}
</script>

<template>
  <div class="preview-page" v-if="weddingData">
    <!-- Ambient background outside the phone container on desktop -->
    <div class="ambient-bg">
      <!-- Back button to sales page -->
      <button class="back-to-catalog-btn" @click="goBackToCatalog">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Kembali ke Katalog
      </button>

      <div class="ambient-bokeh bokeh-1"></div>
      <div class="ambient-bokeh bokeh-2"></div>
      
      <!-- Petal Container -->
      <div class="petal-container">
        <div 
          v-for="n in 18" 
          :key="'bg-part-' + n" 
          :class="[
            templateId === 2 ? 'gold-sparkle' : templateId === 3 ? 'rustic-leaf' : (n % 2 === 0 ? 'petal' : 'heart-particle')
          ]" 
          :style="getParticleStyle(n)"
        >
          <span v-if="templateId === 2">✦</span>
          <span v-else-if="templateId === 3">🍃</span>
          <span v-else-if="n % 2 !== 0">❤</span>
        </div>
      </div>
    </div>

    <!-- Mockup smartphone wrap -->
    <div class="phone-mockup-wrapper">
      <div class="phone-container">
        <div class="phone-notch"></div>
        
        <!-- Container Screen with Scroll Spy Listener -->
        <div class="phone-screen" ref="screenRef" :class="{ 'scroll-locked': isFoliageAnimating }" @scroll="handleScroll">
          
          <!-- 3D Envelope Opening Screen (only for templates 1 & 2) -->
          <ThreeDOpening 
            v-if="!showMainContent && templateId !== 3" 
            :groomNickname="weddingData.groom.nickname"
            :brideNickname="weddingData.bride.nickname"
            :templateId="templateId"
            @open="handleOpenInvitation" 
            @play-music="handlePlayMusic" 
          />

          <!-- Main Wedding Invitation View -->
          <component 
            v-if="showMainContent"
            :is="activeTemplateComponent" 
            :weddingData="weddingData" 
          />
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

    <!-- Floating Audio Player -->
    <AudioPlayer ref="audioPlayerRef" :url="weddingData.musicUrl" />
  </div>
</template>

<style scoped>
.preview-page {
  width: 100vw;
  height: 100vh;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.back-to-catalog-btn {
  position: absolute;
  top: 30px;
  left: 30px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.back-to-catalog-btn:hover {
  background: rgba(255, 255, 255, 0.18);
  transform: translateX(-2px);
}

@media (max-width: 768px) {
  .back-to-catalog-btn {
    top: 15px;
    left: 15px;
    padding: 8px 16px;
    font-size: 0.72rem;
  }
}
</style>
