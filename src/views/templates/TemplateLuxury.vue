<script setup>
import { ref, onMounted, computed } from 'vue'
import CountdownTimer from '../../components/CountdownTimer.vue'
import RSVPForm from '../../components/RSVPForm.vue'
import GiftSection from '../../components/GiftSection.vue'

const props = defineProps({
  weddingData: {
    type: Object,
    required: true
  }
})

const isFoliageOpen = ref(false)

onMounted(() => {
  setTimeout(() => {
    isFoliageOpen.value = true
  }, 100)
})

// Gallery stack interactive state (Tinder/card deck swapping style)
const currentCardIndex = ref(0)
const isSwapping = ref(false)
const photos = ref([
  { url: '/gallery1.png', caption: 'Kebersamaan Kita', date: 'September 2024' },
  { url: '/gallery2.png', caption: 'Canda Tawa', date: 'Oktober 2024' },
  { url: '/couple_portrait.png', caption: 'Langkah Baru', date: 'November 2025' }
])

const nextCard = () => {
  if (isSwapping.value) return
  isSwapping.value = true
  setTimeout(() => {
    currentCardIndex.value = (currentCardIndex.value + 1) % photos.value.length
    isSwapping.value = false
  }, 450) // matches transition duration
}

const getCardStyle = (idx) => {
  const N = photos.value.length
  const relativeIndex = (idx - currentCardIndex.value + N) % N

  // If this card is currently sliding out to the back
  if (idx === currentCardIndex.value && isSwapping.value) {
    return {
      transform: 'translateX(130%) rotate(15deg) scale(0.95)',
      zIndex: N + 2,
      opacity: 0.8,
      pointerEvents: 'none'
    }
  }

  const zIndex = N - relativeIndex
  const scale = 1 - relativeIndex * 0.06
  const translateY = relativeIndex * -18
  const rotate = (idx % 2 === 0 ? 1 : -1) * (relativeIndex * 5 + (idx * 2) % 5)

  return {
    transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
    zIndex: zIndex,
    pointerEvents: relativeIndex === 0 ? 'auto' : 'none'
  }
}
</script>

<template>
  <div class="luxury-content">
    <!-- Royal Gold Ornate Framing opening animation -->
    <div class="foliage-frame-container" :class="{ 'foliage-open': isFoliageOpen }">
      <div class="ornaments-wrapper">
        <!-- Top Left gold corner scrollwork -->
        <div class="orn-1 gold-corner">
          <svg viewBox="0 0 100 100" fill="none" stroke="#d4af37" stroke-width="1.8" stroke-linecap="round">
            <path d="M 0 0 L 100 0 C 70 0, 50 20, 50 50 C 50 50, 20 50, 0 100 L 0 0 Z" fill="rgba(10, 46, 29, 0.5)" />
            <path d="M 15 15 Q 45 15 45 45 Q 15 45 15 15 Z" stroke-width="1.2" />
            <circle cx="30" cy="30" r="3.5" fill="#d4af37" />
            <path d="M 0 35 C 15 35, 25 25, 25 0" />
            <path d="M 35 0 C 35 15, 25 25, 0 25" />
          </svg>
        </div>
        <!-- Top Right gold corner -->
        <div class="orn-2 gold-corner">
          <svg viewBox="0 0 100 100" fill="none" stroke="#d4af37" stroke-width="1.8" stroke-linecap="round" style="transform: scaleX(-1);">
            <path d="M 0 0 L 100 0 C 70 0, 50 20, 50 50 C 50 50, 20 50, 0 100 L 0 0 Z" fill="rgba(10, 46, 29, 0.5)" />
            <path d="M 15 15 Q 45 15 45 45 Q 15 45 15 15 Z" stroke-width="1.2" />
            <circle cx="30" cy="30" r="3.5" fill="#d4af37" />
            <path d="M 0 35 C 15 35, 25 25, 25 0" />
            <path d="M 35 0 C 35 15, 25 25, 0 25" />
          </svg>
        </div>
        <!-- Bottom Left gold corner -->
        <div class="orn-3 gold-corner">
          <svg viewBox="0 0 100 100" fill="none" stroke="#d4af37" stroke-width="1.8" stroke-linecap="round" style="transform: scaleY(-1);">
            <path d="M 0 0 L 100 0 C 70 0, 50 20, 50 50 C 50 50, 20 50, 0 100 L 0 0 Z" fill="rgba(10, 46, 29, 0.5)" />
            <path d="M 15 15 Q 45 15 45 45 Q 15 45 15 15 Z" stroke-width="1.2" />
            <circle cx="30" cy="30" r="3.5" fill="#d4af37" />
            <path d="M 0 35 C 15 35, 25 25, 25 0" />
            <path d="M 35 0 C 35 15, 25 25, 0 25" />
          </svg>
        </div>
        <!-- Bottom Right gold corner -->
        <div class="orn-4 gold-corner">
          <svg viewBox="0 0 100 100" fill="none" stroke="#d4af37" stroke-width="1.8" stroke-linecap="round" style="transform: scale(-1);">
            <path d="M 0 0 L 100 0 C 70 0, 50 20, 50 50 C 50 50, 20 50, 0 100 L 0 0 Z" fill="rgba(10, 46, 29, 0.5)" />
            <path d="M 15 15 Q 45 15 45 45 Q 15 45 15 15 Z" stroke-width="1.2" />
            <circle cx="30" cy="30" r="3.5" fill="#d4af37" />
            <path d="M 0 35 C 15 35, 25 25, 25 0" />
            <path d="M 35 0 C 35 15, 25 25, 0 25" />
          </svg>
        </div>
      </div>
    </div>
    
    <!-- Hero / Cover -->
    <section id="section-home" class="luxury-hero text-center">
      <div class="gold-frame-border"></div>
      <div class="luxury-stars"></div>
      
      <span class="hero-tag">THE WEDDING CELEBRATION</span>
      
      <!-- Interlocking Rings 3D Decor -->
      <div class="rings-deco-3d">
        <svg class="gold-rings-svg" viewBox="0 0 100 60" fill="none" stroke="currentColor">
          <circle cx="35" cy="30" r="20" class="ring ring-1" />
          <circle cx="65" cy="30" r="20" class="ring ring-2" />
        </svg>
      </div>

      <div class="portrait-container">
        <div class="portrait-arch">
          <img :src="weddingData.couplePortrait || '/couple_portrait.png'" :alt="weddingData.groom.nickname" class="portrait-img" />
        </div>
      </div>

      <h1 class="couple-names">{{ weddingData.groom.nickname }} & {{ weddingData.bride.nickname }}</h1>
      <p class="wedding-date-text">{{ weddingData.dateText }}</p>
      
      <div class="timer-wrapper">
        <CountdownTimer :targetDate="weddingData.date" />
      </div>

      <div class="scroll-down-icon">
        <div class="arrow-down-gold"></div>
      </div>
    </section>

    <!-- Quote -->
    <section class="luxury-quote text-center glass-panel reveal-on-scroll">
      <span class="quote-sparkle">✦</span>
      <p class="quote-text">"{{ weddingData.quote.text }}"</p>
      <span class="quote-author">{{ weddingData.quote.source }}</span>
    </section>

    <!-- Mempelai -->
    <section id="section-couple" class="luxury-couple reveal-on-scroll">
      <div class="section-title-wrap text-center">
        <span class="small-title">THE BRIDE & GROOM</span>
        <h2 class="section-title">Mempelai</h2>
        <div class="gold-line"></div>
      </div>

      <div class="couple-cards">
        <!-- Groom -->
        <div class="luxury-card">
          <div class="avatar-wrap">
            <img :src="weddingData.groom.avatar || '/groom_avatar.png'" :alt="weddingData.groom.fullName" class="avatar-img" />
            <div class="avatar-gold-border"></div>
          </div>
          <h3 class="mempelai-nickname">{{ weddingData.groom.nickname }}</h3>
          <span class="mempelai-fullname">{{ weddingData.groom.fullName }}</span>
          <p class="parent-names" v-html="weddingData.groom.parentNames"></p>
          <a :href="'https://instagram.com/' + weddingData.groom.instagram" target="_blank" class="ig-link">
            <span>@{{ weddingData.groom.instagram }}</span>
          </a>
        </div>

        <!-- Intersect divider -->
        <div class="mid-divider">✦</div>

        <!-- Bride -->
        <div class="luxury-card">
          <div class="avatar-wrap">
            <img :src="weddingData.bride.avatar || '/bride_avatar.png'" :alt="weddingData.bride.fullName" class="avatar-img" />
            <div class="avatar-gold-border"></div>
          </div>
          <h3 class="mempelai-nickname">{{ weddingData.bride.nickname }}</h3>
          <span class="mempelai-fullname">{{ weddingData.bride.fullName }}</span>
          <p class="parent-names" v-html="weddingData.bride.parentNames"></p>
          <a :href="'https://instagram.com/' + weddingData.bride.instagram" target="_blank" class="ig-link">
            <span>@{{ weddingData.bride.instagram }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Events -->
    <section id="section-events" class="luxury-events reveal-on-scroll">
      <div class="section-title-wrap text-center">
        <span class="small-title">SAVE THE DATE</span>
        <h2 class="section-title">Acara Pernikahan</h2>
        <div class="gold-line"></div>
      </div>

      <div class="events-stack">
        <!-- Akad -->
        <div class="luxury-event-card glass-panel">
          <div class="event-header">
            <span class="event-tag-box">AKAD NIKAH</span>
          </div>
          <h3 class="event-title">{{ weddingData.akad.locationTitle }}</h3>
          <p class="event-time">{{ weddingData.akad.time }}</p>
          <p class="event-date">{{ weddingData.dateText }}</p>
          <p class="event-address">{{ weddingData.akad.address }}</p>
          <a :href="weddingData.akad.mapUrl" target="_blank" class="luxury-maps-btn">
            Petunjuk Lokasi Maps
          </a>
        </div>

        <!-- Resepsi -->
        <div class="luxury-event-card glass-panel">
          <div class="event-header">
            <span class="event-tag-box gold">RESEPSI</span>
          </div>
          <h3 class="event-title">{{ weddingData.resepsi.locationTitle }}</h3>
          <p class="event-time">{{ weddingData.resepsi.time }}</p>
          <p class="event-date">{{ weddingData.dateText }}</p>
          <p class="event-address">{{ weddingData.resepsi.address }}</p>
          <a :href="weddingData.resepsi.mapUrl" target="_blank" class="luxury-maps-btn">
            Petunjuk Lokasi Maps
          </a>
        </div>
      </div>
    </section>

    <!-- 3D Polaroid Gallery -->
    <section id="section-gallery" class="luxury-gallery reveal-on-scroll">
      <div class="section-title-wrap text-center">
        <span class="small-title">OUR MEMORIES</span>
        <h2 class="section-title">Galeri Foto</h2>
        <div class="gold-line"></div>
      </div>

      <!-- 3D stack layout -->
      <div class="gallery-polaroid-stack">
        <div 
          v-for="(p, idx) in photos" 
          :key="idx" 
          class="polaroid-card-3d"
          :style="getCardStyle(idx)"
          @click="nextCard"
        >
          <div class="polaroid-img-box">
            <img :src="p.url" :alt="p.caption" />
          </div>
          <div class="polaroid-footer">
            <p class="p-caption">{{ p.caption }}</p>
            <p class="p-date">{{ p.date }}</p>
          </div>
        </div>
      </div>
      <p class="click-hint text-center">Sentuh foto untuk geser/tukar ke belakang stack</p>
    </section>

    <!-- RSVP -->
    <section id="section-rsvp" class="luxury-rsvp reveal-on-scroll">
      <RSVPForm />
    </section>

    <!-- Gift -->
    <section id="section-gift" class="luxury-gift reveal-on-scroll">
      <GiftSection :gift="weddingData.gift" />
    </section>

    <!-- Footer -->
    <footer class="luxury-footer text-center">
      <span class="quote-sparkle">✦</span>
      <p class="footer-note">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.</p>
      <h3 class="footer-sign">{{ weddingData.groom.nickname }} & {{ weddingData.bride.nickname }}</h3>
      <p class="credits">© Nuansa Wedding by Elsa</p>
    </footer>

  </div>
</template>

<style scoped>
.luxury-content {
  display: flex;
  flex-direction: column;
  gap: 50px;
  padding: 0 16px 80px;
  position: relative;
  background-color: #030e08;
  color: #fdfaf0;
  overflow-x: hidden;
}

.text-center {
  text-align: center;
}

/* Hero Section */
.luxury-hero {
  min-height: 85vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  background: radial-gradient(circle at center, #092114 0%, #030e08 100%);
  border-radius: 20px;
  padding: 30px 10px;
  box-sizing: border-box;
  margin-top: 15px;
}

.gold-frame-border {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  bottom: 10px;
  border: 1.5px solid rgba(212, 175, 55, 0.4);
  border-radius: 12px;
  pointer-events: none;
}

.luxury-stars {
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(rgba(212, 175, 55, 0.25) 1px, transparent 15px);
  background-size: 20px 20px;
  pointer-events: none;
  opacity: 0.5;
}

.hero-tag {
  font-size: 0.65rem;
  letter-spacing: 4px;
  color: #d4af37;
  font-weight: 600;
  margin-bottom: 20px;
}

.rings-deco-3d {
  width: 60px;
  height: 35px;
  margin-bottom: 20px;
  opacity: 0.85;
}

.gold-rings-svg {
  width: 100%;
  height: 100%;
  color: #d4af37;
}

.ring {
  stroke-width: 2.2;
  stroke: #d4af37;
  filter: drop-shadow(0 2px 5px rgba(212, 175, 55, 0.4));
}

.ring-1 {
  animation: ringFloat 3s infinite alternate ease-in-out;
}

.ring-2 {
  animation: ringFloat 3s infinite alternate-reverse ease-in-out;
}

@keyframes ringFloat {
  0% { transform: translateY(0) scale(1); }
  100% { transform: translateY(-4px) scale(1.03); }
}

.portrait-container {
  width: 190px;
  height: 250px;
  margin-bottom: 24px;
  position: relative;
}

.portrait-arch {
  width: 100%;
  height: 100%;
  border-radius: 95px 95px 0 0;
  overflow: hidden;
  border: 3px solid #d4af37;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.portrait-container:hover .portrait-img {
  transform: scale(1.06);
}

.couple-names {
  font-family: var(--font-serif);
  font-size: 2.4rem;
  color: #ffffff;
  font-weight: 300;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
  margin-bottom: 8px;
}

.wedding-date-text {
  font-size: 0.95rem;
  color: #d4af37;
  letter-spacing: 1px;
  margin-bottom: 24px;
}

.timer-wrapper {
  width: 100%;
  margin-bottom: 15px;
}

.arrow-down-gold {
  width: 10px;
  height: 10px;
  border-right: 2px solid #d4af37;
  border-bottom: 2px solid #d4af37;
  transform: rotate(45deg);
  margin: 0 auto;
  animation: bounceGold 1.5s infinite alternate;
}

@keyframes bounceGold {
  from { transform: translateY(0) rotate(45deg); opacity: 0.5; }
  to { transform: translateY(8px) rotate(45deg); opacity: 1; }
}

/* Quote */
.luxury-quote {
  padding: 24px 16px;
  border-radius: 16px;
  border-color: rgba(212, 175, 55, 0.2);
  margin: 0 8px;
  background: rgba(10, 46, 29, 0.4);
}

.quote-sparkle {
  color: #d4af37;
  font-size: 1.2rem;
  display: block;
  margin-bottom: 8px;
}

.quote-text {
  font-family: var(--font-serif);
  font-size: 1rem;
  line-height: 1.6;
  font-style: italic;
  margin-bottom: 10px;
}

.quote-author {
  font-size: 0.72rem;
  color: #d4af37;
  font-weight: 600;
}

/* Title helpers */
.small-title {
  font-size: 0.6rem;
  letter-spacing: 3px;
  color: #d4af37;
  font-weight: 700;
  display: block;
}

.section-title {
  color: #ffffff;
  font-size: 1.6rem;
  font-weight: 300;
}

.gold-line {
  width: 40px;
  height: 1px;
  background-color: #d4af37;
  margin: 10px auto 0;
}

/* Mempelai Card */
.couple-cards {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 24px;
}

.luxury-card {
  background: rgba(10, 46, 29, 0.35);
  border: 1px solid rgba(212, 175, 55, 0.15);
  border-radius: 24px;
  padding: 30px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.luxury-card:hover {
  border-color: rgba(212, 175, 55, 0.4);
  transform: translateY(-3px);
}

.avatar-wrap {
  position: relative;
  width: 100px;
  height: 100px;
  margin-bottom: 16px;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #0a2e1d;
}

.avatar-gold-border {
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  border: 1.5px solid #d4af37;
  border-radius: 50%;
}

.mempelai-nickname {
  font-family: var(--font-serif);
  font-size: 1.8rem;
  color: #ffffff;
  margin-bottom: 4px;
}

.mempelai-fullname {
  font-size: 0.85rem;
  color: #d4af37;
  font-weight: 600;
  margin-bottom: 8px;
}

.parent-names {
  font-size: 0.72rem;
  color: #b0c0b5;
  line-height: 1.5;
  margin-bottom: 12px;
}

.ig-link {
  font-size: 0.75rem;
  color: #fdfaf0;
  border: 1px solid rgba(253, 250, 240, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  transition: all 0.3s ease;
}

.ig-link:hover {
  background-color: #d4af37;
  color: #030e08;
  border-color: #d4af37;
}

.mid-divider {
  font-size: 1.3rem;
  color: #d4af37;
  text-align: center;
  margin: 10px 0;
}

/* Event Cards */
.events-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 24px;
}

.luxury-event-card {
  padding: 24px;
  border-radius: 20px;
  border-color: rgba(212, 175, 55, 0.15);
  background: rgba(10, 46, 29, 0.3);
  text-align: center;
}

.event-tag-box {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: #fff;
  border: 1px solid #fff;
  padding: 4px 12px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 16px;
}

.event-tag-box.gold {
  border-color: #d4af37;
  color: #d4af37;
}

.event-title {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  color: #fff;
  margin-bottom: 8px;
}

.event-time, .event-date {
  font-size: 0.85rem;
  color: #d4af37;
  margin-bottom: 4px;
}

.event-address {
  font-size: 0.72rem;
  color: #b0c0b5;
  margin-top: 10px;
  margin-bottom: 18px;
}

.luxury-maps-btn {
  display: inline-block;
  padding: 8px 20px;
  background-color: #d4af37;
  color: #030e08;
  font-weight: 600;
  font-size: 0.75rem;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.luxury-maps-btn:hover {
  background-color: #fff;
  color: #030e08;
}

/* 3D Stack Gallery */
.luxury-gallery {
  margin-top: 20px;
}

.gallery-polaroid-stack {
  position: relative;
  height: 380px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 30px;
}

.polaroid-card-3d {
  position: absolute;
  width: 230px;
  height: 290px;
  background-color: #fff;
  color: #2c352f;
  padding: 12px 12px 24px;
  box-sizing: border-box;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s;
  cursor: pointer;
}

.polaroid-card-3d:hover {
  transform: translateY(-8px) scale(1.02) !important;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
}

.polaroid-img-box {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: #ddd;
  border: 1px solid #eee;
}

.polaroid-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.polaroid-footer {
  margin-top: 12px;
  text-align: center;
  font-family: var(--font-serif);
}

.p-caption {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 2px;
}

.p-date {
  font-size: 0.7rem;
  color: #7a7a7a;
}

.click-hint {
  font-size: 0.65rem;
  color: #b0c0b5;
  margin-top: 10px;
}

/* RSVP / Gift override styles to adapt Luxury theme colors */
:deep(.rsvp-card), :deep(.wish-item), :deep(.bank-card) {
  background: rgba(10, 46, 29, 0.35) !important;
  border-color: rgba(212, 175, 55, 0.15) !important;
  color: #fdfaf0 !important;
}

:deep(.form-input) {
  background-color: rgba(10, 46, 29, 0.5) !important;
  border-color: rgba(212, 175, 55, 0.2) !important;
  color: #fff !important;
}

:deep(.radio-label) {
  background-color: rgba(10, 46, 29, 0.3) !important;
  border-color: rgba(212, 175, 55, 0.2) !important;
  color: #b0c0b5 !important;
}

:deep(.radio-label.is-selected) {
  background-color: rgba(212, 175, 55, 0.15) !important;
  border-color: #d4af37 !important;
  color: #fff !important;
}

:deep(.submit-btn), :deep(.copy-btn) {
  background-color: #d4af37 !important;
  color: #030e08 !important;
  border-color: #d4af37 !important;
  font-weight: 600;
}

:deep(.submit-btn:hover), :deep(.copy-btn:hover) {
  background-color: #ffffff !important;
  color: #030e08 !important;
}

:deep(.section-subtitle), :deep(.wishes-title), :deep(.bank-name), :deep(.acc-number), :deep(.wish-name) {
  color: #fff !important;
}

:deep(.section-desc), :deep(.wish-message) {
  color: #b0c0b5 !important;
}

/* Footer */
.luxury-footer {
  padding: 30px 10px 10px;
  border-top: 1px dashed rgba(212, 175, 55, 0.2);
  margin-top: 30px;
}

.footer-note {
  font-size: 0.75rem;
  line-height: 1.6;
  color: #b0c0b5;
  margin-bottom: 20px;
}

.footer-sign {
  font-family: var(--font-serif);
  font-size: 1.8rem;
  color: #ffffff;
  margin-bottom: 12px;
}

.credits {
  font-size: 0.6rem;
  color: rgba(253, 250, 240, 0.4);
}
/* Gold Corner Opening Frame */
.foliage-frame-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 100;
  transition: all 1.8s cubic-bezier(0.25, 1, 0.5, 1);
}

.ornaments-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.gold-corner {
  position: absolute;
  width: 110px;
  height: 110px;
  transition: transform 2s cubic-bezier(0.25, 1, 0.5, 1), opacity 1.8s ease;
}

.orn-1 {
  top: 0;
  left: 0;
}

.orn-2 {
  top: 0;
  right: 0;
}

.orn-3 {
  bottom: 0;
  left: 0;
}

.orn-4 {
  bottom: 0;
  right: 0;
}

/* Slide and fade open triggers */
.foliage-open .orn-1 {
  transform: translate(-100px, -100px) rotate(-15deg);
  opacity: 0;
}

.foliage-open .orn-2 {
  transform: scaleX(-1) translate(-100px, -100px) rotate(-15deg);
  opacity: 0;
}

.foliage-open .orn-3 {
  transform: scaleY(-1) translate(-100px, -100px) rotate(-15deg);
  opacity: 0;
}

.foliage-open .orn-4 {
  transform: scale(-1) translate(-100px, -100px) rotate(-15deg);
  opacity: 0;
}
</style>
