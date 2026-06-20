<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import CountdownTimer from '../../components/CountdownTimer.vue'
import RSVPForm from '../../components/RSVPForm.vue'
import GiftSection from '../../components/GiftSection.vue'

const props = defineProps({
  weddingData: {
    type: Object,
    required: true,
  },
})

// ─── Opening Screen State ───────────────────────────────
const showOpening = ref(true)       // full-screen overlay visible
const openingPhase = ref(0)         // 0=idle 1=blooming 2=text-in 3=fade-out
const heroVisible = ref(false)

// Petals for the rain effect
const petals = ref([])
function spawnPetals() {
  const icons = ['🌸', '🍃', '🌿', '🌺', '✿', '❀']
  petals.value = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    icon: icons[i % icons.length],
    left: Math.random() * 90 + 5,          // % across screen
    delay: Math.random() * 2.5,            // s
    duration: 3.5 + Math.random() * 2.5,   // s
    size: 0.9 + Math.random() * 0.9,       // rem
    rotate: (Math.random() - 0.5) * 360,   // deg end rotation
  }))
}

function openInvitation() {
  // Phase 3: start fade-out
  openingPhase.value = 3
  setTimeout(() => {
    showOpening.value = false
    heroVisible.value = true
    // kick off scroll observer after content is visible
    document.querySelectorAll('.reveal').forEach((el) => observer && observer.observe(el))
  }, 900)
}

// ─── Gallery Slider ─────────────────────────────────────
const galleryPhotos = ref([
  { url: '/gallery1.png', label: 'Tawa Pertama' },
  { url: '/gallery2.png', label: 'Pertemuan Indah' },
  { url: '/couple_portrait.png', label: 'Menatap Masa Depan' },
])
const currentSlide = ref(0)
const isSliding = ref(false)
const slideDirection = ref('next')
let autoSlideInterval = null

function nextSlide() {
  if (isSliding.value) return
  slideDirection.value = 'next'
  isSliding.value = true
  setTimeout(() => {
    currentSlide.value = (currentSlide.value + 1) % galleryPhotos.value.length
    isSliding.value = false
  }, 500)
}

function prevSlide() {
  if (isSliding.value) return
  slideDirection.value = 'prev'
  isSliding.value = true
  setTimeout(() => {
    currentSlide.value =
      (currentSlide.value - 1 + galleryPhotos.value.length) % galleryPhotos.value.length
    isSliding.value = false
  }, 500)
}

function goToSlide(idx) {
  if (isSliding.value || idx === currentSlide.value) return
  slideDirection.value = idx > currentSlide.value ? 'next' : 'prev'
  isSliding.value = true
  setTimeout(() => {
    currentSlide.value = idx
    isSliding.value = false
  }, 500)
}

// ─── Intersection Observer ───────────────────────────────
let observer = null

onMounted(() => {
  spawnPetals()

  // Opening sequence: bloom → text-in
  setTimeout(() => { openingPhase.value = 1 }, 200)   // start bloom
  setTimeout(() => { openingPhase.value = 2 }, 1400)  // text slides in

  // Scroll reveal
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          const children = entry.target.querySelectorAll('[data-stagger]')
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('is-visible'), i * 120)
          })
        }
      })
    },
    { threshold: 0.12 },
  )

  // Auto-slide gallery
  autoSlideInterval = setInterval(nextSlide, 3500)
})

onUnmounted(() => {
  if (observer) observer.disconnect()
  if (autoSlideInterval) clearInterval(autoSlideInterval)
})
</script>

<template>
  <div class="rustic-root">

    <!-- ══════════════════════════════════
         ROMANTIC BOTANICAL OPENING SCREEN
    ══════════════════════════════════ -->
    <Transition name="opening-fade">
      <div
        v-if="showOpening"
        class="opening-screen"
        :class="`phase-${openingPhase}`"
      >
        <!-- Animated gradient background -->
        <div class="op-bg"></div>

        <!-- Raining petals -->
        <div class="petals-layer" aria-hidden="true">
          <span
            v-for="p in petals"
            :key="p.id"
            class="petal"
            :style="{
              left: p.left + '%',
              animationDelay: p.delay + 's',
              animationDuration: p.duration + 's',
              fontSize: p.size + 'rem',
              '--rotate-end': p.rotate + 'deg',
            }"
          >{{ p.icon }}</span>
        </div>

        <!-- Central bloom SVG -->
        <div class="op-bloom" aria-hidden="true">
          <svg viewBox="0 0 200 200" fill="none" class="bloom-svg">
            <!-- Outer ring petals -->
            <g class="bloom-ring bloom-r1">
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(0 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(45 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(90 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(135 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(180 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(225 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(270 100 100)"/>
              <ellipse cx="100" cy="60" rx="14" ry="40" fill="rgba(196,158,120,0.35)" transform="rotate(315 100 100)"/>
            </g>
            <!-- Inner petals -->
            <g class="bloom-ring bloom-r2">
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(22.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(67.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(112.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(157.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(202.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(247.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(292.5 100 100)"/>
              <ellipse cx="100" cy="72" rx="10" ry="28" fill="rgba(160,112,80,0.45)" transform="rotate(337.5 100 100)"/>
            </g>
            <!-- Stamens/center -->
            <circle cx="100" cy="100" r="18" fill="rgba(122,92,63,0.6)" class="bloom-center"/>
            <circle cx="100" cy="100" r="10" fill="rgba(196,158,120,0.9)"/>
            <circle cx="100" cy="100" r="4" fill="#7a5c3f"/>
          </svg>
        </div>

        <!-- Text content -->
        <div class="op-text">
          <span class="op-eyebrow">UNDANGAN PERNIKAHAN</span>
          <h1 class="op-names">
            {{ weddingData.groom.nickname }}
            <span class="op-amp">&amp;</span>
            {{ weddingData.bride.nickname }}
          </h1>
          <p class="op-date">{{ weddingData.dateText }}</p>
          <div class="op-divider"></div>
          <button class="op-enter-btn" @click="openInvitation">
            <span class="op-btn-icon">🌿</span>
            Buka Undangan
            <span class="op-btn-icon">🌿</span>
          </button>
          <p class="op-swipe-hint">Ketuk untuk membuka</p>
        </div>

        <!-- Corner botanical accents -->
        <svg class="op-corner op-c-tl" viewBox="0 0 80 80" fill="none">
          <path d="M4 4 Q35 20 76 76" stroke="#a07050" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M20 16 Q14 28 6 23 Q12 10 20 16Z" fill="rgba(160,112,80,0.3)"/>
          <path d="M36 30 Q34 42 24 40 Q26 28 36 30Z" fill="rgba(160,112,80,0.3)"/>
          <path d="M52 46 Q56 58 44 60 Q40 48 52 46Z" fill="rgba(160,112,80,0.3)"/>
        </svg>
        <svg class="op-corner op-c-tr" viewBox="0 0 80 80" fill="none" style="transform:scaleX(-1)">
          <path d="M4 4 Q35 20 76 76" stroke="#a07050" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M20 16 Q14 28 6 23 Q12 10 20 16Z" fill="rgba(160,112,80,0.3)"/>
          <path d="M36 30 Q34 42 24 40 Q26 28 36 30Z" fill="rgba(160,112,80,0.3)"/>
          <path d="M52 46 Q56 58 44 60 Q40 48 52 46Z" fill="rgba(160,112,80,0.3)"/>
        </svg>
        <svg class="op-corner op-c-bl" viewBox="0 0 80 80" fill="none" style="transform:scaleY(-1)">
          <path d="M4 4 Q35 20 76 76" stroke="#a07050" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M20 16 Q14 28 6 23 Q12 10 20 16Z" fill="rgba(160,112,80,0.3)"/>
          <path d="M36 30 Q34 42 24 40 Q26 28 36 30Z" fill="rgba(160,112,80,0.3)"/>
        </svg>
        <svg class="op-corner op-c-br" viewBox="0 0 80 80" fill="none" style="transform:scale(-1)">
          <path d="M4 4 Q35 20 76 76" stroke="#a07050" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M20 16 Q14 28 6 23 Q12 10 20 16Z" fill="rgba(160,112,80,0.3)"/>
          <path d="M36 30 Q34 42 24 40 Q26 28 36 30Z" fill="rgba(160,112,80,0.3)"/>
        </svg>
      </div>
    </Transition>

    <!-- Static botanical corner frame (persistent, visible after opening) -->
    <div class="foliage-frame" :class="{ 'foliage-open': !showOpening }">
      <!-- Top-left -->
      <svg class="corner c-tl" viewBox="0 0 120 120" fill="none">
        <path d="M5 5 Q50 30 115 115" stroke="#7a5c3f" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M28 22 Q22 38 10 32 Q18 16 28 22Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M48 40 Q46 55 34 52 Q36 38 48 40Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M66 60 Q70 75 56 77 Q52 63 66 60Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M38 28 Q46 38 34 44 Q28 34 38 28Z" fill="rgba(122,92,63,0.15)"/>
        <circle cx="12" cy="12" r="2.5" fill="rgba(122,92,63,0.3)"/>
      </svg>
      <!-- Top-right -->
      <svg class="corner c-tr" viewBox="0 0 120 120" fill="none" style="transform:scaleX(-1)">
        <path d="M5 5 Q50 30 115 115" stroke="#7a5c3f" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M28 22 Q22 38 10 32 Q18 16 28 22Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M48 40 Q46 55 34 52 Q36 38 48 40Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M66 60 Q70 75 56 77 Q52 63 66 60Z" fill="rgba(122,92,63,0.22)"/>
        <circle cx="12" cy="12" r="2.5" fill="rgba(122,92,63,0.3)"/>
      </svg>
      <!-- Bottom-left -->
      <svg class="corner c-bl" viewBox="0 0 120 120" fill="none" style="transform:scaleY(-1)">
        <path d="M5 5 Q50 30 115 115" stroke="#7a5c3f" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M28 22 Q22 38 10 32 Q18 16 28 22Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M48 40 Q46 55 34 52 Q36 38 48 40Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M66 60 Q70 75 56 77 Q52 63 66 60Z" fill="rgba(122,92,63,0.22)"/>
        <circle cx="12" cy="12" r="2.5" fill="rgba(122,92,63,0.3)"/>
      </svg>
      <!-- Bottom-right -->
      <svg class="corner c-br" viewBox="0 0 120 120" fill="none" style="transform:scale(-1)">
        <path d="M5 5 Q50 30 115 115" stroke="#7a5c3f" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M28 22 Q22 38 10 32 Q18 16 28 22Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M48 40 Q46 55 34 52 Q36 38 48 40Z" fill="rgba(122,92,63,0.22)"/>
        <path d="M66 60 Q70 75 56 77 Q52 63 66 60Z" fill="rgba(122,92,63,0.22)"/>
        <circle cx="12" cy="12" r="2.5" fill="rgba(122,92,63,0.3)"/>
      </svg>
    </div>

    <!-- ══════════════════════════════════
         HERO SECTION
    ══════════════════════════════════ -->
    <section id="section-home" class="hero-section" :class="{ 'hero-in': heroVisible }">
      <!-- Textured background layer -->
      <div class="hero-bg-texture"></div>

      <!-- Top botanical divider -->
      <div class="botanical-divider top-div">
        <svg viewBox="0 0 320 28" fill="none" preserveAspectRatio="xMidYMid meet">
          <path d="M0 14 Q80 2 160 14 Q240 26 320 14" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.5"/>
          <circle cx="160" cy="14" r="3" fill="#7a5c3f" opacity="0.5"/>
          <path d="M145 14 Q152 6 160 14" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.4"/>
          <path d="M175 14 Q168 6 160 14" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.4"/>
        </svg>
      </div>

      <span class="hero-label">THE WEDDING OF</span>

      <!-- Portrait with layered botanical frame -->
      <div class="portrait-block">
        <div class="portrait-ring r3"></div>
        <div class="portrait-ring r2"></div>
        <div class="portrait-ring r1"></div>
        <div class="portrait-arch">
          <img
            :src="weddingData.couplePortrait || '/couple_portrait.png'"
            :alt="weddingData.groom.nickname"
            class="portrait-img"
          />
        </div>
        <!-- Floating leaf accents -->
        <span class="leaf-accent la-1">🌿</span>
        <span class="leaf-accent la-2">🌸</span>
        <span class="leaf-accent la-3">🍃</span>
      </div>

      <h1 class="hero-names">
        <span class="name-part">{{ weddingData.groom.nickname }}</span>
        <span class="name-amp">&amp;</span>
        <span class="name-part">{{ weddingData.bride.nickname }}</span>
      </h1>

      <p class="hero-date">{{ weddingData.dateText }}</p>

      <div class="timer-wrap">
        <CountdownTimer :targetDate="weddingData.date" />
      </div>

      <!-- Scroll cue -->
      <div class="scroll-cue">
        <span class="scroll-text">Gulir ke bawah</span>
        <div class="scroll-chevrons">
          <div class="chev"></div>
          <div class="chev"></div>
        </div>
      </div>

      <!-- Bottom botanical divider -->
      <div class="botanical-divider bot-div">
        <svg viewBox="0 0 320 28" fill="none" preserveAspectRatio="xMidYMid meet">
          <path d="M0 14 Q80 26 160 14 Q240 2 320 14" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.5"/>
          <circle cx="160" cy="14" r="3" fill="#7a5c3f" opacity="0.5"/>
        </svg>
      </div>
    </section>

    <!-- ══════════════════════════════════
         QUOTE SECTION
    ══════════════════════════════════ -->
    <section class="quote-section reveal">
      <div class="quote-glyph">✦</div>
      <blockquote class="quote-body">
        <p class="quote-text">"{{ weddingData.quote.text }}"</p>
        <footer class="quote-source">— {{ weddingData.quote.source }}</footer>
      </blockquote>
      <div class="quote-glyph">✦</div>
    </section>

    <!-- ══════════════════════════════════
         MEMPELAI SECTION
    ══════════════════════════════════ -->
    <section id="section-couple" class="couple-section reveal">
      <div class="sec-head">
        <span class="sec-eyebrow">KEDUA MEMPELAI</span>
        <h2 class="sec-title">Kenali Kami</h2>
        <div class="sec-ornament">
          <svg viewBox="0 0 100 12" fill="none">
            <line x1="0" y1="6" x2="36" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="6" r="3" fill="#7a5c3f" opacity="0.5"/>
            <line x1="64" y1="6" x2="100" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
          </svg>
        </div>
      </div>

      <div class="couple-grid">
        <!-- Groom Card -->
        <div class="mempelai-card" data-stagger>
          <div class="card-photo-wrap">
            <img
              :src="weddingData.groom.avatar || '/groom_avatar.png'"
              :alt="weddingData.groom.fullName"
              class="card-photo"
            />
            <div class="card-photo-ring"></div>
            <div class="card-photo-deco">♂</div>
          </div>
          <h3 class="card-nickname">{{ weddingData.groom.nickname }}</h3>
          <p class="card-fullname">{{ weddingData.groom.fullName }}</p>
          <div class="card-divider"></div>
          <p class="card-parents" v-html="weddingData.groom.parentNames"></p>
          <a
            :href="'https://instagram.com/' + weddingData.groom.instagram"
            target="_blank"
            class="card-ig"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            @{{ weddingData.groom.instagram }}
          </a>
        </div>

        <!-- Heart Divider -->
        <div class="couple-divider" data-stagger>
          <div class="divider-line-v"></div>
          <div class="heart-icon">♥</div>
          <div class="divider-line-v"></div>
        </div>

        <!-- Bride Card -->
        <div class="mempelai-card" data-stagger>
          <div class="card-photo-wrap">
            <img
              :src="weddingData.bride.avatar || '/bride_avatar.png'"
              :alt="weddingData.bride.fullName"
              class="card-photo"
            />
            <div class="card-photo-ring"></div>
            <div class="card-photo-deco">♀</div>
          </div>
          <h3 class="card-nickname">{{ weddingData.bride.nickname }}</h3>
          <p class="card-fullname">{{ weddingData.bride.fullName }}</p>
          <div class="card-divider"></div>
          <p class="card-parents" v-html="weddingData.bride.parentNames"></p>
          <a
            :href="'https://instagram.com/' + weddingData.bride.instagram"
            target="_blank"
            class="card-ig"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            @{{ weddingData.bride.instagram }}
          </a>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════
         EVENTS SECTION
    ══════════════════════════════════ -->
    <section id="section-events" class="events-section reveal">
      <div class="sec-head">
        <span class="sec-eyebrow">WAKTU &amp; TEMPAT</span>
        <h2 class="sec-title">Agenda Acara</h2>
        <div class="sec-ornament">
          <svg viewBox="0 0 100 12" fill="none">
            <line x1="0" y1="6" x2="36" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="6" r="3" fill="#7a5c3f" opacity="0.5"/>
            <line x1="64" y1="6" x2="100" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
          </svg>
        </div>
      </div>

      <div class="events-list">
        <!-- Akad Nikah -->
        <div class="event-card" data-stagger>
          <div class="event-card-inner">
            <div class="event-icon-wrap">
              <span class="event-icon">🕌</span>
            </div>
            <div class="event-badge">AKAD NIKAH</div>
            <h3 class="event-venue">{{ weddingData.akad.locationTitle }}</h3>
            <div class="event-details">
              <div class="event-detail-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                <span>{{ weddingData.akad.time }}</span>
              </div>
              <div class="event-detail-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                <span>{{ weddingData.dateText }}</span>
              </div>
              <div class="event-detail-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>{{ weddingData.akad.address }}</span>
              </div>
            </div>
            <a :href="weddingData.akad.mapUrl" target="_blank" class="event-maps-btn">
              Lihat di Google Maps →
            </a>
          </div>
        </div>

        <!-- Resepsi -->
        <div class="event-card" data-stagger>
          <div class="event-card-inner">
            <div class="event-icon-wrap">
              <span class="event-icon">🌺</span>
            </div>
            <div class="event-badge">RESEPSI</div>
            <h3 class="event-venue">{{ weddingData.resepsi.locationTitle }}</h3>
            <div class="event-details">
              <div class="event-detail-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                <span>{{ weddingData.resepsi.time }}</span>
              </div>
              <div class="event-detail-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                <span>{{ weddingData.dateText }}</span>
              </div>
              <div class="event-detail-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>{{ weddingData.resepsi.address }}</span>
              </div>
            </div>
            <a :href="weddingData.resepsi.mapUrl" target="_blank" class="event-maps-btn">
              Lihat di Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════
         GALLERY SLIDER SECTION
    ══════════════════════════════════ -->
    <section id="section-gallery" class="gallery-section reveal">
      <div class="sec-head">
        <span class="sec-eyebrow">MOMEN BAHAGIA</span>
        <h2 class="sec-title">Galeri Foto</h2>
        <div class="sec-ornament">
          <svg viewBox="0 0 100 12" fill="none">
            <line x1="0" y1="6" x2="36" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="6" r="3" fill="#7a5c3f" opacity="0.5"/>
            <line x1="64" y1="6" x2="100" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
          </svg>
        </div>
      </div>

      <div class="gallery-slider">
        <!-- Main photo frame -->
        <div class="gallery-frame">
          <!-- Wooden frame corners -->
          <div class="frame-corner fc-tl"></div>
          <div class="frame-corner fc-tr"></div>
          <div class="frame-corner fc-bl"></div>
          <div class="frame-corner fc-br"></div>

          <div class="gallery-photo-wrap" :class="[{ sliding: isSliding }, slideDirection]">
            <img
              :src="galleryPhotos[currentSlide].url"
              :alt="galleryPhotos[currentSlide].label"
              class="gallery-photo"
            />
            <div class="gallery-overlay">
              <p class="gallery-label">{{ galleryPhotos[currentSlide].label }}</p>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <div class="gallery-controls">
          <button class="gallery-btn" @click="prevSlide" aria-label="Previous">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          </button>

          <div class="gallery-dots">
            <button
              v-for="(_, idx) in galleryPhotos"
              :key="idx"
              class="gallery-dot"
              :class="{ active: idx === currentSlide }"
              @click="goToSlide(idx)"
              :aria-label="`Slide ${idx + 1}`"
            ></button>
          </div>

          <button class="gallery-btn" @click="nextSlide" aria-label="Next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <!-- Thumbnails strip -->
        <div class="gallery-thumbs">
          <div
            v-for="(photo, idx) in galleryPhotos"
            :key="idx"
            class="gallery-thumb"
            :class="{ 'thumb-active': idx === currentSlide }"
            @click="goToSlide(idx)"
          >
            <img :src="photo.url" :alt="photo.label" />
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════
         RSVP SECTION
    ══════════════════════════════════ -->
    <section id="section-rsvp" class="rsvp-section reveal">
      <div class="sec-head">
        <span class="sec-eyebrow">KONFIRMASI KEHADIRAN</span>
        <h2 class="sec-title">RSVP</h2>
        <div class="sec-ornament">
          <svg viewBox="0 0 100 12" fill="none">
            <line x1="0" y1="6" x2="36" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="6" r="3" fill="#7a5c3f" opacity="0.5"/>
            <line x1="64" y1="6" x2="100" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
          </svg>
        </div>
      </div>
      <RSVPForm />
    </section>

    <!-- ══════════════════════════════════
         GIFT SECTION
    ══════════════════════════════════ -->
    <section id="section-gift" class="gift-section reveal">
      <div class="sec-head">
        <span class="sec-eyebrow">AMPLOP DIGITAL</span>
        <h2 class="sec-title">Hadiah</h2>
        <div class="sec-ornament">
          <svg viewBox="0 0 100 12" fill="none">
            <line x1="0" y1="6" x2="36" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="6" r="3" fill="#7a5c3f" opacity="0.5"/>
            <line x1="64" y1="6" x2="100" y2="6" stroke="#7a5c3f" stroke-width="1" opacity="0.4"/>
          </svg>
        </div>
      </div>
      <GiftSection :gift="weddingData.gift" />
    </section>

    <!-- ══════════════════════════════════
         FOOTER
    ══════════════════════════════════ -->
    <footer class="rustic-footer">
      <div class="footer-botanical">
        <svg viewBox="0 0 200 40" fill="none">
          <path d="M10 20 Q50 5 100 20 Q150 35 190 20" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.4"/>
          <circle cx="100" cy="20" r="3.5" fill="#7a5c3f" opacity="0.4"/>
          <path d="M85 20 Q92 10 100 20" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.3"/>
          <path d="M115 20 Q108 10 100 20" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.3"/>
        </svg>
      </div>
      <p class="footer-note">
        Merupakan kehormatan serta kebahagiaan bagi kami bila Bapak/Ibu/Saudara/i
        sekalian berkenan hadir dan memberikan doa restu bagi kami.
      </p>
      <h3 class="footer-names">
        {{ weddingData.groom.nickname }} &amp; {{ weddingData.bride.nickname }}
      </h3>
      <div class="footer-botanical" style="transform:scaleY(-1); margin-top:0; margin-bottom:16px">
        <svg viewBox="0 0 200 40" fill="none">
          <path d="M10 20 Q50 5 100 20 Q150 35 190 20" stroke="#7a5c3f" stroke-width="1" fill="none" opacity="0.4"/>
          <circle cx="100" cy="20" r="3.5" fill="#7a5c3f" opacity="0.4"/>
        </svg>
      </div>
      <p class="footer-credits">© Nuansa Wedding by Elsa</p>
    </footer>
  </div>
</template>

<style scoped>
/* ════════════════════════════════════════
   ROOT & TOKENS
════════════════════════════════════════ */
.rustic-root {
  --clr-bg: #faf6f1;
  --clr-surface: #ffffff;
  --clr-brown-dk: #3d2010;
  --clr-brown-md: #7a5c3f;
  --clr-brown-lt: #c4a882;
  --clr-cream: #ebddd0;
  --clr-accent: #a07050;
  --radius-card: 20px;
  --shadow-card: 0 6px 30px rgba(61, 32, 16, 0.08);
  --shadow-hover: 0 12px 40px rgba(61, 32, 16, 0.14);
  --transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  display: flex;
  flex-direction: column;
  gap: 0;
  background-color: var(--clr-bg);
  color: var(--clr-brown-dk);
  overflow-x: hidden;
  font-family: var(--font-sans, 'Inter', sans-serif);
}

/* ════════════════════════════════════════
   BOTANICAL FRAME (OPENING)
════════════════════════════════════════ */
.foliage-frame {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 100;
}

.corner {
  position: absolute;
  width: 90px;
  height: 90px;
  transition: all 1.1s cubic-bezier(0.4, 0, 0.2, 1);
}

.c-tl { top: 0; left: 0; }
.c-tr { top: 0; right: 0; }
.c-bl { bottom: 0; left: 0; }
.c-br { bottom: 0; right: 0; }

/* Before open: corners stack to center */
.foliage-frame:not(.foliage-open) .c-tl { transform: translate(calc(50vw - 45px), calc(50vh - 45px)); opacity: 0; }
.foliage-frame:not(.foliage-open) .c-tr { transform: translate(calc(-50vw + 45px), calc(50vh - 45px)) scaleX(-1); opacity: 0; }
.foliage-frame:not(.foliage-open) .c-bl { transform: translate(calc(50vw - 45px), calc(-50vh + 45px)) scaleY(-1); opacity: 0; }
.foliage-frame:not(.foliage-open) .c-br { transform: translate(calc(-50vw + 45px), calc(-50vh + 45px)) scale(-1); opacity: 0; }

/* After open: snap to corners */
.foliage-frame.foliage-open .c-tl { transform: translate(0, 0); opacity: 1; }
.foliage-frame.foliage-open .c-tr { transform: translate(0, 0) scaleX(-1); opacity: 1; }
.foliage-frame.foliage-open .c-bl { transform: translate(0, 0) scaleY(-1); opacity: 1; }
.foliage-frame.foliage-open .c-br { transform: translate(0, 0) scale(-1); opacity: 1; }

/* ════════════════════════════════════════
   SCROLL REVEAL
════════════════════════════════════════ */
.reveal {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

[data-stagger] {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

[data-stagger].is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ════════════════════════════════════════
   SECTION HEADER (shared)
════════════════════════════════════════ */
.sec-head {
  text-align: center;
  margin-bottom: 32px;
}

.sec-eyebrow {
  display: block;
  font-size: 0.6rem;
  letter-spacing: 4px;
  color: var(--clr-brown-md);
  font-weight: 700;
  margin-bottom: 8px;
}

.sec-title {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1.7rem;
  color: var(--clr-brown-dk);
  font-weight: 600;
  margin-bottom: 12px;
  line-height: 1.25;
}

.sec-ornament svg {
  width: 100px;
  height: 12px;
}

/* ════════════════════════════════════════
   HERO SECTION
════════════════════════════════════════ */
.hero-section {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 60px 20px 50px;
  box-sizing: border-box;
  background: linear-gradient(170deg, #f5ede2 0%, #faf6f1 55%, #ede3d8 100%);
  overflow: hidden;
}

/* Subtle texture overlay */
.hero-bg-texture {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 20% 25%, rgba(122,92,63,0.06) 0%, transparent 55%),
    radial-gradient(circle at 80% 75%, rgba(122,92,63,0.06) 0%, transparent 55%);
  pointer-events: none;
}

.botanical-divider {
  width: 100%;
  max-width: 300px;
}

.botanical-divider svg {
  width: 100%;
}

.top-div { margin-bottom: 16px; }
.bot-div { margin-top: 24px; }

.hero-label {
  font-size: 0.6rem;
  letter-spacing: 5px;
  color: var(--clr-brown-md);
  font-weight: 700;
  margin-bottom: 24px;
}

/* Hero entrance animation */
.hero-section .hero-label,
.hero-section .portrait-block,
.hero-section .hero-names,
.hero-section .hero-date,
.hero-section .timer-wrap,
.hero-section .scroll-cue {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.hero-section.hero-in .hero-label { opacity: 1; transform: translateY(0); transition-delay: 0.0s; }
.hero-section.hero-in .portrait-block { opacity: 1; transform: translateY(0); transition-delay: 0.15s; }
.hero-section.hero-in .hero-names { opacity: 1; transform: translateY(0); transition-delay: 0.3s; }
.hero-section.hero-in .hero-date { opacity: 1; transform: translateY(0); transition-delay: 0.42s; }
.hero-section.hero-in .timer-wrap { opacity: 1; transform: translateY(0); transition-delay: 0.54s; }
.hero-section.hero-in .scroll-cue { opacity: 1; transform: translateY(0); transition-delay: 0.7s; }

/* Portrait */
.portrait-block {
  position: relative;
  width: 190px;
  height: 260px;
  margin: 0 auto 28px;
}

.portrait-arch {
  width: 100%;
  height: 100%;
  border-radius: 95px 95px 0 0;
  overflow: hidden;
  position: relative;
  z-index: 2;
  border: 3px solid #fff;
  box-shadow: 0 10px 35px rgba(61, 32, 16, 0.18);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.portrait-block:hover .portrait-img {
  transform: scale(1.05);
}

/* Concentric ring decorations */
.portrait-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.r1 {
  inset: -6px;
  border: 1.5px dashed rgba(122,92,63,0.4);
  border-radius: 100px 100px 0 0;
  z-index: 3;
}

.r2 {
  inset: -12px;
  border: 1px solid rgba(122,92,63,0.2);
  border-radius: 106px 106px 0 0;
  z-index: 3;
}

.r3 {
  inset: -18px;
  border: 0.5px solid rgba(122,92,63,0.1);
  border-radius: 112px 112px 0 0;
  z-index: 3;
}

/* Floating leaves */
.leaf-accent {
  position: absolute;
  z-index: 4;
  pointer-events: none;
  animation: leafFloat 3s ease-in-out infinite alternate;
}

.la-1 { top: 30px; left: -20px; font-size: 1.1rem; animation-delay: 0s; }
.la-2 { top: 10px; right: -18px; font-size: 0.85rem; animation-delay: 0.7s; }
.la-3 { bottom: 20px; right: -22px; font-size: 1rem; animation-delay: 1.4s; }

@keyframes leafFloat {
  from { transform: translateY(0) rotate(-5deg); }
  to   { transform: translateY(-8px) rotate(5deg); }
}

/* Names */
.hero-names {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 2.3rem;
  color: var(--clr-brown-dk);
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
  margin-bottom: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.name-part {
  display: block;
}

.name-amp {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1.3rem;
  color: var(--clr-brown-md);
  font-weight: 400;
  font-style: italic;
  line-height: 1;
}

.hero-date {
  font-size: 0.85rem;
  color: var(--clr-brown-md);
  letter-spacing: 1px;
  font-weight: 500;
  margin-bottom: 28px;
  text-align: center;
}

.timer-wrap {
  width: 100%;
  margin-bottom: 20px;
}

/* Scroll cue */
.scroll-cue {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.scroll-text {
  font-size: 0.6rem;
  letter-spacing: 2px;
  color: var(--clr-brown-lt);
}

.scroll-chevrons {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.chev {
  width: 9px;
  height: 9px;
  border-right: 1.5px solid var(--clr-brown-lt);
  border-bottom: 1.5px solid var(--clr-brown-lt);
  transform: rotate(45deg);
  animation: chevBounce 1.4s ease-in-out infinite;
}

.chev:nth-child(2) {
  animation-delay: 0.2s;
  opacity: 0.5;
}

@keyframes chevBounce {
  0%, 100% { transform: translateY(0) rotate(45deg); }
  50%       { transform: translateY(5px) rotate(45deg); }
}

/* ════════════════════════════════════════
   QUOTE SECTION
════════════════════════════════════════ */
.quote-section {
  margin: 0 16px;
  padding: 30px 24px;
  background: rgba(196, 168, 130, 0.15);
  border: 1px solid rgba(196, 168, 130, 0.4);
  border-radius: var(--radius-card);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.quote-glyph {
  font-size: 0.8rem;
  color: var(--clr-brown-lt);
  letter-spacing: 3px;
}

.quote-body {
  margin: 0;
}

.quote-text {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 0.98rem;
  line-height: 1.7;
  font-style: italic;
  color: var(--clr-brown-dk);
  margin-bottom: 10px;
}

.quote-source {
  font-size: 0.7rem;
  color: var(--clr-brown-md);
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* ════════════════════════════════════════
   COUPLE SECTION
════════════════════════════════════════ */
.couple-section {
  padding: 48px 20px;
}

.couple-grid {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.mempelai-card {
  background: var(--clr-surface);
  border: 1px solid var(--clr-cream);
  border-radius: var(--radius-card);
  padding: 32px 22px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: box-shadow var(--transition), transform var(--transition);
  box-shadow: var(--shadow-card);
  width: 100%;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

.mempelai-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--clr-brown-lt), transparent);
}

.mempelai-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.card-photo-wrap {
  position: relative;
  width: 100px;
  height: 100px;
  margin-bottom: 18px;
}

.card-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 4px 14px rgba(61, 32, 16, 0.15);
}

.card-photo-ring {
  position: absolute;
  inset: -5px;
  border: 1.5px dashed var(--clr-brown-md);
  border-radius: 50%;
  opacity: 0.5;
}

.card-photo-deco {
  position: absolute;
  bottom: 0;
  right: 0;
  background: var(--clr-brown-md);
  color: #fff;
  font-size: 0.65rem;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
  font-weight: 700;
}

.card-nickname {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1.65rem;
  color: var(--clr-brown-dk);
  margin-bottom: 4px;
  line-height: 1.2;
}

.card-fullname {
  font-size: 0.75rem;
  color: var(--clr-brown-md);
  font-weight: 600;
  letter-spacing: 0.3px;
  margin-bottom: 14px;
}

.card-divider {
  width: 36px;
  height: 1px;
  background: var(--clr-brown-lt);
  margin: 0 auto 14px;
  opacity: 0.6;
}

.card-parents {
  font-size: 0.72rem;
  color: #8a7468;
  line-height: 1.6;
  margin-bottom: 16px;
}

.card-ig {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.73rem;
  color: var(--clr-brown-md);
  border: 1px solid var(--clr-cream);
  padding: 6px 14px;
  border-radius: 20px;
  background: var(--clr-bg);
  transition: all 0.3s ease;
  font-weight: 500;
}

.card-ig:hover {
  background: var(--clr-brown-md);
  color: #fff;
  border-color: var(--clr-brown-md);
}

.couple-divider {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: 14px 0;
}

.divider-line-v {
  width: 1px;
  height: 28px;
  background: linear-gradient(to bottom, transparent, var(--clr-brown-lt), transparent);
}

.heart-icon {
  font-size: 1.3rem;
  color: var(--clr-brown-md);
  animation: heartBeat 1.8s ease-in-out infinite;
  line-height: 1.8;
}

@keyframes heartBeat {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.2); }
}

/* ════════════════════════════════════════
   EVENTS SECTION
════════════════════════════════════════ */
.events-section {
  padding: 48px 20px;
  background: linear-gradient(180deg, #f5ede2 0%, var(--clr-bg) 100%);
}

.events-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.event-card {
  background: var(--clr-surface);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  border: 1px solid var(--clr-cream);
  transition: transform var(--transition), box-shadow var(--transition);
}

.event-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.event-card-inner {
  padding: 28px 22px;
  text-align: center;
  position: relative;
}

.event-card-inner::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--clr-brown-lt), transparent);
}

.event-icon-wrap {
  margin-bottom: 12px;
}

.event-icon {
  font-size: 2rem;
  filter: sepia(0.3);
}

.event-badge {
  display: inline-block;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: var(--clr-brown-md);
  background: rgba(196, 168, 130, 0.2);
  padding: 4px 14px;
  border-radius: 4px;
  border: 1px solid rgba(196, 168, 130, 0.5);
  margin-bottom: 14px;
}

.event-venue {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1.2rem;
  color: var(--clr-brown-dk);
  margin-bottom: 16px;
  line-height: 1.35;
}

.event-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.event-detail-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.78rem;
  color: #8a7468;
  text-align: left;
}

.event-detail-row svg {
  flex-shrink: 0;
  color: var(--clr-brown-md);
  margin-top: 1px;
}

.event-maps-btn {
  display: inline-block;
  padding: 10px 22px;
  background: var(--clr-brown-md);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 10px;
  letter-spacing: 0.3px;
  box-shadow: 0 4px 14px rgba(122, 92, 63, 0.3);
  transition: all 0.3s ease;
}

.event-maps-btn:hover {
  background: var(--clr-brown-dk);
  box-shadow: 0 6px 20px rgba(61, 32, 16, 0.3);
}

/* ════════════════════════════════════════
   GALLERY SECTION
════════════════════════════════════════ */
.gallery-section {
  padding: 48px 20px;
}

.gallery-slider {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

/* Photo frame */
.gallery-frame {
  position: relative;
  width: 100%;
  max-width: 320px;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(61, 32, 16, 0.14);
  border: 8px solid #fff;
  box-sizing: border-box;
}

/* Wooden frame corners */
.frame-corner {
  position: absolute;
  width: 22px;
  height: 22px;
  z-index: 10;
  pointer-events: none;
}

.fc-tl { top: 4px; left: 4px; border-top: 2px solid var(--clr-brown-lt); border-left: 2px solid var(--clr-brown-lt); border-radius: 4px 0 0 0; }
.fc-tr { top: 4px; right: 4px; border-top: 2px solid var(--clr-brown-lt); border-right: 2px solid var(--clr-brown-lt); border-radius: 0 4px 0 0; }
.fc-bl { bottom: 4px; left: 4px; border-bottom: 2px solid var(--clr-brown-lt); border-left: 2px solid var(--clr-brown-lt); border-radius: 0 0 0 4px; }
.fc-br { bottom: 4px; right: 4px; border-bottom: 2px solid var(--clr-brown-lt); border-right: 2px solid var(--clr-brown-lt); border-radius: 0 0 4px 0; }

.gallery-photo-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4;
  overflow: hidden;
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.gallery-photo-wrap.sliding.next {
  animation: slideOutLeft 0.5s ease forwards;
}

.gallery-photo-wrap.sliding.prev {
  animation: slideOutRight 0.5s ease forwards;
}

@keyframes slideOutLeft {
  0%   { opacity: 1; transform: translateX(0) scale(1); }
  50%  { opacity: 0; transform: translateX(-20px) scale(0.97); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

@keyframes slideOutRight {
  0%   { opacity: 1; transform: translateX(0) scale(1); }
  50%  { opacity: 0; transform: translateX(20px) scale(0.97); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

.gallery-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 30px 16px 16px;
  background: linear-gradient(to top, rgba(61,32,16,0.7) 0%, transparent 100%);
}

.gallery-label {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1rem;
  color: #fff;
  font-style: italic;
  text-align: center;
  text-shadow: 0 1px 4px rgba(0,0,0,0.4);
}

/* Controls */
.gallery-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.gallery-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--clr-surface);
  border: 1.5px solid var(--clr-cream);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(61, 32, 16, 0.1);
  transition: all 0.3s ease;
  color: var(--clr-brown-md);
  flex-shrink: 0;
}

.gallery-btn svg {
  width: 18px;
  height: 18px;
}

.gallery-btn:hover {
  background: var(--clr-brown-md);
  color: #fff;
  border-color: var(--clr-brown-md);
  transform: scale(1.05);
}

.gallery-dots {
  display: flex;
  gap: 8px;
  align-items: center;
}

.gallery-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--clr-cream);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.gallery-dot.active {
  background: var(--clr-brown-md);
  transform: scale(1.3);
}

/* Thumbnails */
.gallery-thumbs {
  display: flex;
  gap: 10px;
}

.gallery-thumb {
  width: 58px;
  height: 72px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  border: 2.5px solid transparent;
  transition: all 0.3s ease;
  opacity: 0.6;
}

.gallery-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-thumb.thumb-active {
  border-color: var(--clr-brown-md);
  opacity: 1;
  box-shadow: 0 4px 14px rgba(122, 92, 63, 0.3);
}

/* ════════════════════════════════════════
   RSVP & GIFT SECTIONS
════════════════════════════════════════ */
.rsvp-section,
.gift-section {
  padding: 48px 20px;
}

.gift-section {
  background: linear-gradient(180deg, var(--clr-bg) 0%, #f5ede2 100%);
}

/* Theme overrides for child components */
:deep(.rsvp-card),
:deep(.wish-item),
:deep(.bank-card) {
  background: var(--clr-surface) !important;
  border-color: var(--clr-cream) !important;
  color: var(--clr-brown-dk) !important;
  box-shadow: var(--shadow-card) !important;
}

:deep(.form-input) {
  background-color: var(--clr-bg) !important;
  border-color: var(--clr-cream) !important;
  color: var(--clr-brown-dk) !important;
}

:deep(.radio-label) {
  background-color: var(--clr-bg) !important;
  border-color: var(--clr-cream) !important;
}

:deep(.radio-label.is-selected) {
  background-color: var(--clr-cream) !important;
  border-color: var(--clr-brown-md) !important;
  color: var(--clr-brown-dk) !important;
}

:deep(.submit-btn),
:deep(.copy-btn) {
  background-color: var(--clr-brown-md) !important;
  color: #fff !important;
  border-color: var(--clr-brown-md) !important;
  box-shadow: 0 4px 14px rgba(122, 92, 63, 0.25) !important;
}

:deep(.submit-btn:hover),
:deep(.copy-btn:hover) {
  background-color: var(--clr-brown-dk) !important;
}

:deep(.section-subtitle),
:deep(.wishes-title),
:deep(.bank-name),
:deep(.acc-number),
:deep(.wish-name) {
  color: var(--clr-brown-dk) !important;
}

:deep(.section-desc),
:deep(.wish-message) {
  color: #8a7468 !important;
}

/* ════════════════════════════════════════
   FOOTER
════════════════════════════════════════ */
.rustic-footer {
  padding: 40px 24px 24px;
  border-top: 1px solid var(--clr-cream);
  text-align: center;
  background: #f5ede2;
}

.footer-botanical {
  margin-bottom: 20px;
}

.footer-botanical svg {
  width: 160px;
  height: auto;
}

.footer-note {
  font-size: 0.75rem;
  line-height: 1.7;
  color: #8a7468;
  margin-bottom: 20px;
  max-width: 300px;
  margin-left: auto;
  margin-right: auto;
}

.footer-names {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1.9rem;
  color: var(--clr-brown-dk);
  font-weight: 600;
  margin-bottom: 18px;
}

.footer-credits {
  font-size: 0.58rem;
  color: rgba(61, 32, 16, 0.35);
  letter-spacing: 1px;
}

/* ════════════════════════════════════════
   ROMANTIC BOTANICAL OPENING SCREEN
════════════════════════════════════════ */

/* Vue transition for dismissal */
.opening-fade-leave-active {
  transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}
.opening-fade-leave-to {
  opacity: 0;
  transform: scale(1.06);
}

/* Opening overlay */
.opening-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 24px;
  box-sizing: border-box;
}

/* Animated gradient bg */
.op-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 40%, #f5e8d8 0%, #ead5bc 40%, #d4b896 100%);
  animation: bgPulse 6s ease-in-out infinite alternate;
}

@keyframes bgPulse {
  from { background: radial-gradient(ellipse at 50% 40%, #f5e8d8 0%, #ead5bc 40%, #d4b896 100%); }
  to   { background: radial-gradient(ellipse at 50% 55%, #fdf3e7 0%, #f0d9c0 40%, #c9a880 100%); }
}

/* ── Petal rain ── */
.petals-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.petal {
  position: absolute;
  top: -60px;
  animation: petalFall linear infinite;
  user-select: none;
  will-change: transform, opacity;
}

@keyframes petalFall {
  0%   {
    transform: translateY(-60px) rotate(0deg);
    opacity: 0;
  }
  10% { opacity: 1; }
  85% { opacity: 0.8; }
  100% {
    transform: translateY(110vh) rotate(var(--rotate-end, 360deg));
    opacity: 0;
  }
}

/* ── Bloom SVG ── */
.op-bloom {
  position: relative;
  z-index: 2;
  width: 170px;
  height: 170px;
  margin-bottom: 20px;
}

.bloom-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Bloom rings start scaled-down, expand on phase-1 */
.bloom-ring {
  transform-origin: 100px 100px;
  transition: transform 1.1s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 1s ease;
}

.bloom-r1 { transform: scale(0); opacity: 0; }
.bloom-r2 { transform: scale(0); opacity: 0; }
.bloom-center { transition: r 1s ease, opacity 0.8s ease; }

/* Phase 0 → 1: bloom expands */
.opening-screen.phase-1 .bloom-r1,
.opening-screen.phase-2 .bloom-r1,
.opening-screen.phase-3 .bloom-r1 {
  transform: scale(1);
  opacity: 1;
}
.opening-screen.phase-1 .bloom-r2,
.opening-screen.phase-2 .bloom-r2,
.opening-screen.phase-3 .bloom-r2 {
  transform: scale(1);
  opacity: 1;
  transition-delay: 0.18s;
}

/* Continuous slow rotation on the bloom (feels like dancing) */
.opening-screen.phase-1 .bloom-svg,
.opening-screen.phase-2 .bloom-svg {
  animation: bloomSpin 18s linear infinite;
}

@keyframes bloomSpin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* ── Text content ── */
.op-text {
  position: relative;
  z-index: 3;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  /* starts hidden */
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.85s ease, transform 0.85s cubic-bezier(0.34, 1.3, 0.64, 1);
}

/* Phase 2: text slides in */
.opening-screen.phase-2 .op-text,
.opening-screen.phase-3 .op-text {
  opacity: 1;
  transform: translateY(0);
}

.op-eyebrow {
  display: block;
  font-size: 0.55rem;
  letter-spacing: 5px;
  color: #8a6040;
  font-weight: 700;
  margin-bottom: 4px;
}

.op-names {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 2.1rem;
  color: #3d2010;
  font-weight: 600;
  line-height: 1.15;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.op-amp {
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 1.1rem;
  color: #a07050;
  font-style: italic;
  font-weight: 400;
  line-height: 1.5;
}

.op-date {
  font-size: 0.8rem;
  color: #8a6040;
  letter-spacing: 1px;
  font-weight: 500;
}

.op-divider {
  width: 50px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a07050, transparent);
  margin: 6px 0;
}

/* Enter button */
.op-enter-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  padding: 12px 28px;
  background: linear-gradient(135deg, #7a5c3f 0%, #a07050 100%);
  color: #fff;
  font-family: var(--font-serif, 'Georgia', serif);
  font-size: 0.95rem;
  font-style: italic;
  border: none;
  border-radius: 40px;
  cursor: pointer;
  box-shadow: 0 6px 24px rgba(122, 92, 63, 0.4);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  animation: btnGlow 2.5s ease-in-out infinite alternate;
}

.op-enter-btn:hover,
.op-enter-btn:active {
  transform: scale(1.06);
  box-shadow: 0 10px 32px rgba(122, 92, 63, 0.55);
}

@keyframes btnGlow {
  from { box-shadow: 0 6px 24px rgba(122, 92, 63, 0.4); }
  to   { box-shadow: 0 8px 36px rgba(160, 112, 80, 0.65); }
}

.op-btn-icon {
  font-size: 1rem;
  animation: leafSway 2s ease-in-out infinite alternate;
  display: inline-block;
}
.op-btn-icon:last-child { animation-direction: alternate-reverse; }

@keyframes leafSway {
  from { transform: rotate(-10deg) scale(0.9); }
  to   { transform: rotate(10deg) scale(1.1); }
}

.op-swipe-hint {
  font-size: 0.62rem;
  color: rgba(122, 92, 63, 0.6);
  letter-spacing: 1px;
  margin-top: 2px;
  animation: hintPulse 2s ease-in-out infinite;
}

@keyframes hintPulse {
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
}

/* ── Corner botanical accents (fixed in opening screen) ── */
.op-corner {
  position: absolute;
  width: 70px;
  height: 70px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1s ease 0.3s;
}

.opening-screen.phase-1 .op-corner,
.opening-screen.phase-2 .op-corner,
.opening-screen.phase-3 .op-corner {
  opacity: 1;
}

.op-c-tl { top: 0; left: 0; }
.op-c-tr { top: 0; right: 0; }
.op-c-bl { bottom: 0; left: 0; }
.op-c-br { bottom: 0; right: 0; }
</style>
