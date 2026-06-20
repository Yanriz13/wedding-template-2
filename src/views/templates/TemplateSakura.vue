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

const weddingDate = computed(() => props.weddingData.date)

// Lightbox gallery logic
const activeAlbumIndex = ref(-1)
const activePageIndex = ref(-1)
const galleryAlbums = ref([
  {
    id: 'sma',
    coverImage: '/gallery1.png',
    title: 'Masa SMA Kita',
    description: 'Awal kisah kasih di sekolah',
    pages: [
      {
        url: '/gallery1.png',
        title: 'Cinta Mula-Mula',
        date: '10 Agustus 2018',
        note: 'Di koridor sekolah yang ramai, mata kita pertama kali bertemu. Seragam abu-abu putih menjadi saksi bisu getar pertama di hati kita.'
      },
      {
        url: '/couple_portrait.png',
        title: 'Pulang Bersama',
        date: '15 September 2018',
        note: 'Menunggu hujan reda di halte depan sekolah. Percakapan canggung dan tawa malu-malu yang menandai awal perjalanan indah kita.'
      }
    ]
  },
  {
    id: 'kuliah',
    coverImage: '/gallery2.png',
    title: 'Masa Kuliah',
    description: 'Tumbuh dewasa dan berjuang bersama',
    pages: [
      {
        url: '/gallery2.png',
        title: 'Berjuang Bersama',
        date: '14 November 2022',
        note: 'Melewati malam-malam panjang mengerjakan tugas perkuliahan di kedai kopi. Saling menyemangati dan mendukung saat lelah menerpa.'
      },
      {
        url: '/gallery1.png',
        title: 'Hari Wisuda',
        date: '20 Mei 2023',
        note: 'Dengan senyum bangga, kita berfoto bersama dengan toga kita. Langkah pembuktian bahwa perjuangan kita berdua membuahkan hasil.'
      }
    ]
  },
  {
    id: 'perjalanan',
    coverImage: '/couple_portrait.png',
    title: 'Perjalanan Kita',
    description: 'Menjelajahi dunia berdua',
    pages: [
      {
        url: '/couple_portrait.png',
        title: 'Petualangan Baru',
        date: '18 Juni 2024',
        note: 'Menikmati hembusan angin laut dan hangatnya pasir pantai. Menjelajahi tempat baru membuat kita menyadari betapa luasnya dunia untuk diarungi bersama.'
      },
      {
        url: '/gallery2.png',
        title: 'Matahari Terbenam',
        date: '20 Juni 2024',
        note: 'Menyaksikan langit senja yang jingga keemasan. Di bawah langit itu, aku berjanji untuk selalu menemanimu di setiap senja kehidupan.'
      }
    ]
  },
  {
    id: 'pernikahan',
    coverImage: '/couple_portrait.png',
    title: 'Menuju Pernikahan',
    description: 'Ikatan janji suci selamanya',
    pages: [
      {
        url: '/couple_portrait.png',
        title: 'Hari Lamaran',
        date: '12 Juni 2025',
        note: 'Hari di mana kita memantapkan niat di depan kedua orang tua. Air mata haru dan senyuman restu mengiringi langkah kita berdua.'
      },
      {
        url: '/couple_portrait.png',
        title: 'Mempersiapkan Masa Depan',
        date: '10 Oktober 2026',
        note: 'Di depan altar janji suci, dengan restu ilahi, kita mengikat janji sehidup semati. Menuliskan lembaran baru sebagai suami istri.'
      }
    ]
  }
])

const activeAlbum = computed(() => {
  return activeAlbumIndex.value !== -1 ? galleryAlbums.value[activeAlbumIndex.value] : null
})

const activeItem = computed(() => {
  return activeAlbum.value && activePageIndex.value !== -1 ? activeAlbum.value.pages[activePageIndex.value] : null
})

const activeImage = computed(() => {
  return activeItem.value ? activeItem.value.url : null
})

const activeIndex = computed(() => {
  return activePageIndex.value
})

const openLightbox = (albumIdx) => {
  activeAlbumIndex.value = albumIdx
  activePageIndex.value = 0
}

const closeLightbox = () => {
  activeAlbumIndex.value = -1
  activePageIndex.value = -1
}

const nextImage = () => {
  if (activeAlbum.value) {
    activePageIndex.value = (activePageIndex.value + 1) % activeAlbum.value.pages.length
  }
}

const prevImage = () => {
  if (activeAlbum.value) {
    activePageIndex.value = (activePageIndex.value - 1 + activeAlbum.value.pages.length) % activeAlbum.value.pages.length
  }
}

const isFoliageOpen = ref(false)

onMounted(() => {
  setTimeout(() => {
    isFoliageOpen.value = true
  }, 100)

  // Scroll-reveal Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active')
      }
    })
  }, { 
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  })

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el)
  })
})
</script>

<template>
  <div class="invitation-content">


    <!-- HERO / COVER SECTION -->
    <section id="section-home" class="hero-section text-center">
      <!-- Vintage Watercolor Foliage Framing (4 corner WebP ornaments from indoinvite.com) -->
      <div class="foliage-frame-container" :class="{ 'foliage-open': isFoliageOpen }">
        <div class="ornaments-wrapper">
          <div class="orn-1">
            <div class="image-element">
              <img src="/tree-3.webp" alt="tree-3" class="foliage-img-el" />
            </div>
          </div>
          <div class="orn-2">
            <div class="image-element">
              <img src="/tree-2.webp" alt="tree-2" class="foliage-img-el" />
            </div>
          </div>
          <div class="orn-3">
            <div class="image-element">
              <img src="/tree-1.webp" alt="tree-1" class="foliage-img-el" />
            </div>
          </div>
          <div class="orn-4">
            <div class="image-element">
              <img src="/tree-3.webp" alt="tree-3" class="foliage-img-el" />
            </div>
          </div>
        </div>
      </div>

      <div class="floral-accent-top"></div>
      <span class="hero-tag">THE WEDDING OF</span>
      
      <!-- Couple Portrait Frame -->
      <div class="portrait-container">
        <div class="portrait-arch">
          <img :src="weddingData.couplePortrait || '/couple_portrait.png'" :alt="weddingData.groom.nickname + ' & ' + weddingData.bride.nickname" class="portrait-img" />
        </div>
        <div class="frame-border"></div>
      </div>
      
      <h1 class="couple-names">{{ weddingData.groom.nickname }} & {{ weddingData.bride.nickname }}</h1>
      <p class="wedding-date-text">{{ weddingData.dateText }}</p>
      
      <div class="timer-wrapper">
        <CountdownTimer :targetDate="weddingDate" />
      </div>
      
      <div class="scroll-down-icon">
        <span>Scroll Ke Bawah</span>
        <div class="arrow-down-glow"></div>
      </div>
    </section>

    <!-- QUOTE SECTION -->
    <section class="quote-section text-center glass-panel reveal-on-scroll">
      <div class="quote-ornament">✿</div>
      <p class="quote-text">
        "{{ weddingData.quote.text }}"
      </p>
      <span class="quote-author">{{ weddingData.quote.source }}</span>
    </section>

    <!-- MEMPELAI (BRIDE & GROOM) SECTION -->
    <section id="section-couple" class="mempelai-section reveal-on-scroll">
      <div class="section-title-wrap text-center">
        <span class="small-title">MEMPELAI</span>
        <h2 class="section-title">Kenali Kami Lebih Dekat</h2>
        <div class="divider-gold"></div>
      </div>

      <div class="mempelai-container">
        <!-- Groom Card (Vertical Layout) -->
        <div class="mempelai-card groom-card">
          <div class="mempelai-avatar-wrap">
            <div class="mempelai-avatar">
              <img :src="weddingData.groom.avatar || '/groom_avatar.png'" :alt="weddingData.groom.fullName" class="avatar-img" />
            </div>
            <div class="avatar-ring"></div>
          </div>
          <div class="mempelai-details">
            <span class="couple-label">THE GROOM</span>
            <h3 class="mempelai-nickname">{{ weddingData.groom.nickname }}</h3>
            <span class="mempelai-fullname">{{ weddingData.groom.fullName }}</span>
            
            <div class="mempelai-divider-leaf">
              <svg width="80" height="20" viewBox="0 0 80 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 40 5 L 43 10 L 40 15 L 37 10 Z" fill="var(--color-accent)" />
                <path d="M 35 10 C 25 10, 20 15, 10 10 C 20 5, 25 10, 35 10" stroke="var(--color-accent)" stroke-width="1" />
                <path d="M 25 10 C 22 7, 18 7, 15 10" stroke="var(--color-accent)" stroke-width="0.8" />
                <path d="M 45 10 C 55 10, 60 15, 70 10 C 60 5, 55 10, 45 10" stroke="var(--color-accent)" stroke-width="1" />
                <path d="M 55 10 C 58 7, 62 7, 65 10" stroke="var(--color-accent)" stroke-width="0.8" />
              </svg>
            </div>
 
            <p class="parent-names" v-html="weddingData.groom.parentNames"></p>
            <a :href="'https://instagram.com/' + weddingData.groom.instagram" target="_blank" class="ig-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              <span>@{{ weddingData.groom.instagram }}</span>
            </a>
          </div>
        </div>

        <!-- Gold Elegant Rings/Heart Divider -->
        <div class="rings-divider-wrap">
          <div class="divider-line-gold"></div>
          <div class="divider-icon-glow">
            <svg class="interlocking-hearts" viewBox="0 0 100 50" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="42" cy="25" r="14" stroke="var(--color-accent)" stroke-width="1.8" />
              <circle cx="58" cy="25" r="14" stroke="var(--color-accent-dark)" stroke-width="1.8" />
              <path d="M 46 16 A 12 12 0 0 1 54 34" stroke="var(--color-accent)" stroke-width="1" stroke-dasharray="2,2" />
            </svg>
          </div>
          <div class="divider-line-gold"></div>
        </div>

        <!-- Bride Card (Vertical Layout) -->
        <div class="mempelai-card bride-card">
          <div class="mempelai-avatar-wrap">
            <div class="mempelai-avatar female">
              <img :src="weddingData.bride.avatar || '/bride_avatar.png'" :alt="weddingData.bride.fullName" class="avatar-img" />
            </div>
            <div class="avatar-ring"></div>
          </div>
          <div class="mempelai-details">
            <span class="couple-label">THE BRIDE</span>
            <h3 class="mempelai-nickname">{{ weddingData.bride.nickname }}</h3>
            <span class="mempelai-fullname">{{ weddingData.bride.fullName }}</span>

            <div class="mempelai-divider-leaf">
              <svg width="80" height="20" viewBox="0 0 80 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 40 5 L 43 10 L 40 15 L 37 10 Z" fill="var(--color-accent)" />
                <path d="M 35 10 C 25 10, 20 15, 10 10 C 20 5, 25 10, 35 10" stroke="var(--color-accent)" stroke-width="1" />
                <path d="M 25 10 C 22 7, 18 7, 15 10" stroke="var(--color-accent)" stroke-width="0.8" />
                <path d="M 45 10 C 55 10, 60 15, 70 10 C 60 5, 55 10, 45 10" stroke="var(--color-accent)" stroke-width="1" />
                <path d="M 55 10 C 58 7, 62 7, 65 10" stroke="var(--color-accent)" stroke-width="0.8" />
              </svg>
            </div>

            <p class="parent-names" v-html="weddingData.bride.parentNames"></p>
            <a :href="'https://instagram.com/' + weddingData.bride.instagram" target="_blank" class="ig-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              <span>@{{ weddingData.bride.instagram }}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ACARA (EVENTS) SECTION -->
    <section id="section-events" class="events-section reveal-on-scroll">
      <div class="section-title-wrap text-center">
        <span class="small-title">ACARA</span>
        <h2 class="section-title">Waktu & Tempat</h2>
        <div class="divider-gold"></div>
      </div>

      <div class="events-container">
        <!-- Akad Nikah Card -->
        <div class="event-card glass-panel text-center">
          <div class="event-badge">AKAD NIKAH</div>
          <div class="event-icon-wrap">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <h3 class="event-time">{{ weddingData.akad.time }}</h3>
          <p class="event-date">{{ weddingData.dateText }}</p>
          <div class="event-divider"></div>
          <p class="event-location-title">{{ weddingData.akad.locationTitle }}</p>
          <p class="event-address">{{ weddingData.akad.address }}</p>
          
          <a :href="weddingData.akad.mapUrl || 'https://maps.google.com'" target="_blank" class="maps-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            Petunjuk Arah
          </a>
        </div>

        <!-- Resepsi Card -->
        <div class="event-card glass-panel text-center">
          <div class="event-badge gold">RESEPSI</div>
          <div class="event-icon-wrap">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </div>
          <h3 class="event-time">{{ weddingData.resepsi.time }}</h3>
          <p class="event-date">{{ weddingData.dateText }}</p>
          <div class="event-divider"></div>
          <p class="event-location-title">{{ weddingData.resepsi.locationTitle }}</p>
          <p class="event-address">{{ weddingData.resepsi.address }}</p>
          
          <a :href="weddingData.resepsi.mapUrl || 'https://maps.google.com'" target="_blank" class="maps-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            Petunjuk Arah
          </a>
        </div>
      </div>

      <!-- Add to calendar -->
      <div class="calendar-wrap text-center">
        <a :href="'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+' + weddingData.groom.nickname + '+dan+' + weddingData.bride.nickname + '&details=Selamat+datang+di+pernikahan+' + weddingData.groom.nickname + '+dan+' + weddingData.bride.nickname" target="_blank" class="calendar-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          Tambahkan Ke Kalender
        </a>
      </div>
    </section>

    <!-- GALERI SECTION -->
    <section id="section-gallery" class="gallery-section reveal-on-scroll">
      <div class="section-title-wrap text-center">
        <span class="small-title">GALERI</span>
        <h2 class="section-title">Momen Bahagia Kami</h2>
        <div class="divider-gold"></div>
      </div>

      <div class="gallery-grid">
        <div 
          v-for="(album, idx) in galleryAlbums" 
          :key="album.id" 
          class="gallery-item"
          @click="openLightbox(idx)"
        >
          <img :src="album.coverImage" :alt="album.title" class="gallery-img" />
          <div class="gallery-hover">
            <span class="gallery-hover-text">{{ album.title }}</span>
            <span class="gallery-hover-sub">{{ album.description }}</span>
            <div class="gallery-hover-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Full-screen Lightbox overlay -->
      <Teleport to="body">
        <div v-if="activeAlbumIndex !== -1 && activeItem" class="lightbox" @click="closeLightbox">
          <!-- Close Button -->
          <button class="lightbox-close-btn" @click="closeLightbox" aria-label="Close lightbox">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <!-- Book Container -->
          <div class="scrapbook-wrapper" @click.stop>
            <div class="scrapbook-book">
              <!-- Left Page: Photo -->
              <div class="scrapbook-page page-left">
                <div class="polaroid-frame">
                  <div class="photo-corners">
                    <span class="corner top-left"></span>
                    <span class="corner top-right"></span>
                    <span class="corner bottom-left"></span>
                    <span class="corner bottom-right"></span>
                  </div>
                  <img :src="activeImage" :alt="activeItem.title" class="polaroid-img" />
                </div>
              </div>

              <!-- Spine Center crease -->
              <div class="scrapbook-spine"></div>

              <!-- Right Page: Romantic note -->
              <div class="scrapbook-page page-right">
                <div class="lined-paper">
                  <div class="journal-header">
                    <span class="journal-date">{{ activeItem.date }}</span>
                  </div>
                  <h3 class="journal-title">{{ activeItem.title }}</h3>
                  
                  <div class="journal-divider">
                    <svg width="60" height="12" viewBox="0 0 60 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 5 6 C 20 2, 40 2, 55 6" stroke="var(--color-accent)" stroke-width="1" />
                      <circle cx="30" cy="6" r="2.5" fill="var(--color-accent-dark)" />
                    </svg>
                  </div>

                  <p class="journal-note">{{ activeItem.note }}</p>
                  
                  <div class="journal-signature">
                    <span>With Love,</span>
                    <span class="couple-sig">{{ weddingData.groom.nickname }} & {{ weddingData.bride.nickname }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Navigation controls -->
            <button class="lightbox-nav-btn prev-btn" @click="prevImage" aria-label="Previous image">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            
            <button class="lightbox-nav-btn next-btn" @click="nextImage" aria-label="Next image">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>

            <!-- Counter info -->
            <div class="scrapbook-counter text-center">
              <span>{{ activeAlbum.title }} &bull; Lembaran {{ activePageIndex + 1 }} dari {{ activeAlbum.pages.length }}</span>
            </div>
          </div>
        </div>
      </Teleport>
    </section>

    <!-- RSVP SECTION -->
    <section id="section-rsvp" class="rsvp-section-wrap reveal-on-scroll">
      <RSVPForm />
    </section>

    <!-- GIFT SECTION -->
    <section id="section-gift" class="gift-section-wrap reveal-on-scroll">
      <GiftSection :gift="weddingData.gift" />
    </section>

    <!-- FOOTER SECTION -->
    <footer class="footer-section text-center reveal-on-scroll">
      <div class="footer-ornament">✿</div>
      <p class="footer-greetings">
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.
      </p>
      <p class="footer-thankyou">Terima Kasih</p>
      <h3 class="footer-sign">{{ weddingData.groom.nickname }} & {{ weddingData.bride.nickname }}</h3>
      <p class="credits">© Nuansa Wedding by Elsa</p>
    </footer>
  </div>
</template>

<style scoped>
.invitation-content {
  display: flex;
  flex-direction: column;
  gap: 60px;
  padding: 0 20px 90px;
  position: relative;
  z-index: 10;
}

.text-center {
  text-align: center;
}

/* SECTION HEADER STYLE */
.section-title-wrap {
  margin-bottom: 30px;
}

.small-title {
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--color-accent-dark);
  letter-spacing: 4px;
  display: block;
  margin-bottom: 6px;
}

.section-title {
  font-family: var(--font-serif);
  font-size: 1.8rem;
  color: var(--color-primary-dark);
}

.divider-gold {
  width: 50px;
  height: 1px;
  background-color: var(--color-accent);
  margin: 12px auto 0;
}

/* HERO SECTION */
.hero-section {
  min-height: 85vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 40px;
  position: relative;
  background: linear-gradient(180deg, #d2e1eb 0%, #faf8f5 100%);
  overflow: hidden;
}

.hero-tag {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  letter-spacing: 5px;
  color: var(--color-text-light);
  margin-bottom: 24px;
}

.portrait-container {
  position: relative;
  width: 220px;
  height: 300px;
  margin-bottom: 30px;
}

.portrait-arch {
  width: 100%;
  height: 100%;
  border-radius: 110px 110px 0 0;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 4px solid var(--color-bg-warm);
  position: relative;
  z-index: 2;
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
  transition: transform 0.8s ease;
}

.portrait-container:hover .portrait-img {
  transform: scale(1.08);
}

.frame-border {
  position: absolute;
  top: -8px;
  left: -8px;
  right: -8px;
  bottom: -8px;
  border: 1px solid var(--color-accent);
  border-radius: 118px 118px 0 0;
  pointer-events: none;
  z-index: 1;
}

.couple-names {
  font-family: var(--font-script);
  font-size: 3.5rem;
  color: var(--color-primary-dark);
  margin-bottom: 8px;
  font-weight: normal;
}

.wedding-date-text {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  color: var(--color-accent-dark);
  letter-spacing: 1px;
  margin-bottom: 30px;
}

.timer-wrapper {
  margin-bottom: 40px;
  width: 100%;
}

.scroll-down-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--color-text-light);
  font-size: 0.7rem;
  letter-spacing: 1.5px;
  animation: bounceDown 1.5s infinite alternate;
}

.arrow-down-glow {
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--color-text-light);
  border-bottom: 2px solid var(--color-text-light);
  transform: rotate(45deg);
}

@keyframes bounceDown {
  from { transform: translateY(0); opacity: 0.6; }
  to { transform: translateY(8px); opacity: 1; }
}

/* QUOTE SECTION */
.quote-section {
  padding: 24px;
  border-radius: 20px;
  margin: 0 10px;
  border-color: var(--color-border);
}

.quote-ornament {
  font-size: 1.5rem;
  color: var(--color-accent);
  margin-bottom: 12px;
}

.quote-text {
  font-family: var(--font-serif);
  font-size: 1rem;
  line-height: 1.6;
  font-style: italic;
  color: var(--color-text-dark);
  margin-bottom: 14px;
}

.quote-author {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  letter-spacing: 1px;
}

/* MEMPELAI SECTION */
.mempelai-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 30px;
  position: relative;
}

.mempelai-card {
  width: 92%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 35px 24px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(197, 168, 128, 0.3);
  box-shadow: var(--shadow-md);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.mempelai-card::before {
  content: '';
  position: absolute;
  top: 6px;
  left: 6px;
  right: 6px;
  bottom: 6px;
  border: 1px solid rgba(197, 168, 128, 0.15);
  pointer-events: none;
}

.groom-card {
  align-self: flex-start;
  border-radius: 40px 40px 0 40px;
}

.groom-card::before {
  border-radius: 34px 34px 0 34px;
}

.bride-card {
  align-self: flex-end;
  border-radius: 40px 40px 40px 0;
}

.bride-card::before {
  border-radius: 34px 34px 34px 0;
}

.mempelai-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(78, 110, 88, 0.15);
  border-color: var(--color-accent);
}

.mempelai-avatar-wrap {
  position: relative;
  width: 130px;
  height: 170px;
  margin-bottom: 20px;
  flex-shrink: 0;
}

.mempelai-avatar {
  width: 100%;
  height: 100%;
  border-radius: 65px 65px 0 0;
  background-color: var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
  border: 4px solid white;
  z-index: 2;
  position: relative;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-ring {
  position: absolute;
  top: -6px;
  left: -6px;
  right: -6px;
  bottom: -6px;
  border: 1.5px solid var(--color-accent);
  border-radius: 71px 71px 0 0;
  pointer-events: none;
  z-index: 1;
}

.avatar-ring::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  right: 2px;
  bottom: 2px;
  border: 0.8px dashed var(--color-accent-dark);
  border-radius: 69px 69px 0 0;
}

.mempelai-details {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 100%;
}

.couple-label {
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--color-accent-dark);
  margin-bottom: 4px;
}

.mempelai-nickname {
  font-family: var(--font-script);
  font-size: 2.5rem;
  font-weight: normal;
  color: var(--color-primary-dark);
  line-height: 1.1;
  margin-bottom: 2px;
}

.mempelai-fullname {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text-dark);
  letter-spacing: 0.5px;
}

.mempelai-divider-leaf {
  color: var(--color-accent);
  margin: 8px 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.parent-names {
  font-family: var(--font-serif);
  font-size: 0.85rem;
  color: var(--color-text-light);
  line-height: 1.6;
  margin-bottom: 12px;
}

.parent-names strong {
  color: var(--color-text-dark);
  font-weight: 600;
}

.ig-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--color-accent-dark);
  border: 1px solid rgba(197, 168, 128, 0.4);
  padding: 5px 15px;
  border-radius: 20px;
  background-color: white;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.ig-link:hover {
  background-color: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
  color: white;
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(78, 110, 88, 0.25);
}

/* Interlocking Rings Divider */
.rings-divider-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 10px 0;
  width: 100%;
}

.divider-line-gold {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(197, 168, 128, 0) 0%, rgba(197, 168, 128, 0.6) 50%, rgba(197, 168, 128, 0) 100%);
}

.divider-icon-glow {
  width: 50px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent);
}

.interlocking-hearts {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 2px 5px rgba(197, 168, 128, 0.25));
}

/* EVENTS SECTION */
.events-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 30px;
}

.event-card {
  padding: 24px;
  border-radius: 20px;
  border-color: var(--color-border);
  position: relative;
}

.event-badge {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--color-primary-dark);
  color: white;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 4px 16px;
  border-radius: 20px;
  letter-spacing: 1.5px;
  box-shadow: var(--shadow-sm);
}

.event-badge.gold {
  background-color: var(--color-accent-dark);
}

.event-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: var(--color-accent-light);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px auto 14px;
}

.event-time {
  font-family: var(--font-sans);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 4px;
}

.event-date {
  font-family: var(--font-serif);
  font-size: 0.95rem;
  color: var(--color-text-light);
  margin-bottom: 14px;
}

.event-divider {
  width: 30px;
  height: 1px;
  background-color: var(--color-border);
  margin: 0 auto 14px;
}

.event-location-title {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 6px;
}

.event-address {
  font-size: 0.75rem;
  color: var(--color-text-light);
  line-height: 1.5;
  margin-bottom: 20px;
}

.maps-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: var(--color-primary);
  color: white;
  padding: 8px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(78, 110, 88, 0.15);
}

.maps-btn:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-1px);
}

.calendar-wrap {
  margin-top: 24px;
}

.calendar-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  border: 1px solid var(--color-primary);
  padding: 10px 24px;
  border-radius: 30px;
  background-color: transparent;
}

.calendar-btn:hover {
  background-color: var(--color-primary-light);
  border-color: var(--color-primary-dark);
}

/* GALLERY SECTION */
.gallery-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  grid-auto-rows: 140px;
  gap: 15px;
  margin-top: 30px;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-md);
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background-color: white;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.gallery-item:nth-child(1) {
  grid-column: 1;
  grid-row: 1 / 3;
  height: 100%;
  border-radius: 80px 80px 15px 15px; /* Arch frame */
}

.gallery-item:nth-child(2) {
  grid-column: 2;
  grid-row: 1;
  height: 100%;
  border-radius: 15px 50px 15px 15px;
}

.gallery-item:nth-child(3) {
  grid-column: 2;
  grid-row: 2;
  height: 100%;
  border-radius: 15px 15px 50px 15px;
}

.gallery-item:nth-child(4) {
  grid-column: 1 / 3;
  grid-row: 3;
  height: 100%;
  border-radius: 15px 15px 80px 80px;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.gallery-hover {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(247, 243, 237, 0.95); /* Warm cream gold overlay */
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.gallery-hover-text {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  letter-spacing: 0.5px;
  transform: translateY(10px);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.gallery-hover-sub {
  font-family: var(--font-serif);
  font-size: 0.78rem;
  font-style: italic;
  color: var(--color-text-light);
  transform: translateY(10px);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.03s;
  margin-bottom: 4px;
}

.gallery-hover-icon {
  color: var(--color-accent-dark);
  transform: translateY(10px);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.06s;
}

.gallery-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(78, 110, 88, 0.15);
  border-color: var(--color-accent);
}

.gallery-item:hover .gallery-img {
  transform: scale(1.08);
}

.gallery-item:hover .gallery-hover {
  opacity: 1;
}

.gallery-item:hover .gallery-hover-text,
.gallery-item:hover .gallery-hover-sub,
.gallery-item:hover .gallery-hover-icon {
  transform: translateY(0);
}

/* LIGHTBOX MODAL REDESIGN: BUKU KENANGAN */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(13, 20, 16, 0.94); /* Dark sage overlay */
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  z-index: 10000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.lightbox-close-btn {
  position: absolute;
  top: 30px;
  right: 30px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(250, 248, 245, 0.15);
  border: 1.5px solid rgba(197, 168, 128, 0.4);
  color: var(--color-accent-light);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10100;
}

.lightbox-close-btn:hover {
  background: var(--color-accent);
  color: var(--color-bg-dark);
  border-color: var(--color-accent);
  transform: rotate(90deg) scale(1.05);
}

.scrapbook-wrapper {
  position: relative;
  width: 100%;
  max-width: 820px;
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: scaleReveal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes scaleReveal {
  from {
    opacity: 0;
    transform: scale(0.92) rotate(-1deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

.scrapbook-book {
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 460px;
  background-color: #faf6ee; /* Cream vintage parchment */
  background-image: radial-gradient(circle at 50% 50%, rgba(253, 251, 247, 0.9) 0%, rgba(243, 233, 211, 0.9) 100%);
  border: 2px solid var(--color-accent-dark);
  outline: 6px solid #faf6ee;
  border-radius: 16px;
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.6), inset 0 0 40px rgba(216, 205, 178, 0.3);
  overflow: hidden;
  position: relative;
}

.scrapbook-page {
  flex: 1;
  padding: 35px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  z-index: 1;
  position: relative;
}

/* Left Page - Polaroid frame */
.page-left {
  align-items: center;
  background: linear-gradient(to right, rgba(255, 255, 255, 0.1) 0%, rgba(0, 0, 0, 0.02) 100%);
}

.polaroid-frame {
  background-color: white;
  padding: 15px 15px 35px 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15), 0 2px 5px rgba(0,0,0,0.05);
  border-radius: 4px;
  position: relative;
  width: 100%;
  max-width: 290px;
  transform: rotate(-1.5deg);
  transition: transform 0.3s ease;
}

.polaroid-frame:hover {
  transform: rotate(0deg) scale(1.02);
}

.polaroid-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border: 1px solid #e9e9e9;
  border-radius: 2px;
}

/* Vintage photo corners */
.photo-corners .corner {
  position: absolute;
  width: 20px;
  height: 20px;
  border-color: rgba(197, 168, 128, 0.5);
  border-style: solid;
  pointer-events: none;
  z-index: 10;
}
.corner.top-left { top: 12px; left: 12px; border-width: 2px 0 0 2px; }
.corner.top-right { top: 12px; right: 12px; border-width: 2px 2px 0 0; }
.corner.bottom-left { bottom: 32px; left: 12px; border-width: 0 0 2px 2px; }
.corner.bottom-right { bottom: 32px; right: 12px; border-width: 0 2px 2px 0; }

/* Book Crease/Spine Shadow */
.scrapbook-spine {
  width: 30px;
  height: 100%;
  position: absolute;
  left: calc(50% - 15px);
  top: 0;
  background: linear-gradient(to right, 
    rgba(0,0,0,0.01) 0%, 
    rgba(0,0,0,0.08) 30%, 
    rgba(0,0,0,0.2) 50%, 
    rgba(0,0,0,0.08) 70%, 
    rgba(0,0,0,0.01) 100%);
  border-left: 0.5px solid rgba(0, 0, 0, 0.05);
  border-right: 0.5px solid rgba(0, 0, 0, 0.05);
  z-index: 5;
}

/* Right Page - Journal Note */
.page-right {
  background: linear-gradient(to left, rgba(255, 255, 255, 0.15) 0%, rgba(0, 0, 0, 0.02) 100%);
  display: block;
  overflow-y: auto;
}

.lined-paper {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.journal-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 8px;
}

.journal-date {
  font-family: var(--font-serif);
  font-size: 0.8rem;
  font-style: italic;
  letter-spacing: 1px;
  color: var(--color-accent-dark);
  border-bottom: 1px double var(--color-accent);
  padding-bottom: 2px;
}

.journal-title {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  text-align: center;
  margin-top: 10px;
}

.journal-divider {
  text-align: center;
  margin: 10px 0 15px;
}

.journal-note {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-style: italic;
  line-height: 1.8;
  color: var(--color-text-dark);
  text-align: center;
  padding: 0 10px;
  flex-grow: 1;
}

.journal-signature {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  color: var(--color-text-light);
  font-size: 0.75rem;
  gap: 2px;
}

.couple-sig {
  font-family: var(--font-script);
  font-size: 1.7rem;
  color: var(--color-accent-dark);
  line-height: 1;
}

/* Nav buttons override */
.scrapbook-wrapper .lightbox-nav-btn {
  position: absolute;
  top: calc(50% - 22px);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(250, 248, 245, 0.95);
  border: 1.2px solid var(--color-accent);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  z-index: 10050;
}

.scrapbook-wrapper .prev-btn {
  left: -22px;
}

.scrapbook-wrapper .next-btn {
  right: -22px;
}

.scrapbook-wrapper .lightbox-nav-btn:hover {
  background: var(--color-primary-dark);
  color: white;
  border-color: var(--color-primary-dark);
  transform: scale(1.1);
}

.scrapbook-counter {
  margin-top: 20px;
  color: rgba(255, 255, 255, 0.5);
  font-family: var(--font-sans);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* RESPONSIVE SCROLLBOOK FOR MOBILE SCREEN */
@media (max-width: 768px) {
  .scrapbook-wrapper {
    max-width: 380px;
    width: calc(100% - 40px);
  }
  
  .scrapbook-book {
    flex-direction: column;
    height: auto;
    max-height: 75vh;
    overflow-y: auto;
    outline: 4px solid #faf6ee;
  }
  
  .scrapbook-page {
    padding: 24px 24px;
  }
  
  .page-left {
    background: none;
    border-bottom: 1.5px dashed rgba(197, 168, 128, 0.3);
  }
  
  .polaroid-frame {
    padding: 10px 10px 25px 10px;
    margin: 0 auto;
  }
  
  .polaroid-img {
    height: 190px;
  }
  
  .scrapbook-spine {
    display: none;
  }
  
  .page-right {
    background: none;
  }
  
  .journal-title {
    font-size: 1.25rem;
  }
  
  .journal-note {
    font-size: 0.95rem;
    line-height: 1.6;
  }
  
  .scrapbook-wrapper .prev-btn {
    left: -12px;
  }

  .scrapbook-wrapper .next-btn {
    right: -12px;
  }
}

/* FOOTER SECTION */
.footer-section {
  padding: 40px 10px 10px;
  border-top: 1px solid var(--color-border);
}

.footer-ornament {
  font-size: 1.25rem;
  color: var(--color-accent);
  margin-bottom: 16px;
}

.footer-greetings {
  font-size: 0.8rem;
  color: var(--color-text-light);
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto 24px;
}

.footer-thankyou {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-light);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.footer-sign {
  font-family: var(--font-script);
  font-size: 2.8rem;
  color: var(--color-primary-dark);
  font-weight: normal;
  margin-bottom: 30px;
}

.credits {
  font-size: 0.65rem;
  color: #adb5bd;
}

/* Scroll Reveal Animations */
.reveal-on-scroll {
  opacity: 0;
  transform: scale(0.95) translateY(45px) rotateX(2deg);
  transform-origin: center bottom;
  perspective: 1000px;
  transition: opacity 1.6s cubic-bezier(0.16, 1, 0.3, 1), transform 1.6s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;
}

.reveal-active {
  opacity: 1;
  transform: scale(1) translateY(0) rotateX(0deg);
}

/* Staggered reveal for children of active sections */
.reveal-on-scroll .section-title-wrap {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-active .section-title-wrap {
  opacity: 1;
  transform: translateY(0);
}

.reveal-on-scroll .mempelai-card {
  opacity: 0;
  transform: scale(0.95) translateY(30px);
  transition: opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-active .mempelai-card:nth-child(1) {
  opacity: 1;
  transform: scale(1) translateY(0);
  transition-delay: 0.2s;
}

.reveal-active .mempelai-card:nth-child(3) {
  opacity: 1;
  transform: scale(1) translateY(0);
  transition-delay: 0.5s;
}

.reveal-on-scroll .heart-divider {
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-active .heart-divider {
  opacity: 1;
  transform: scale(1);
  transition-delay: 0.35s;
}

.reveal-on-scroll .event-card {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-active .event-card:nth-child(1) {
  opacity: 1;
  transform: translateY(0);
  transition-delay: 0.2s;
}

.reveal-active .event-card:nth-child(2) {
  opacity: 1;
  transform: translateY(0);
  transition-delay: 0.4s;
}

.reveal-on-scroll .gallery-item {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
  transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-active .gallery-item:nth-child(1) { opacity: 1; transform: scale(1) translateY(0); transition-delay: 0.1s; }
.reveal-active .gallery-item:nth-child(2) { opacity: 1; transform: scale(1) translateY(0); transition-delay: 0.25s; }
.reveal-active .gallery-item:nth-child(3) { opacity: 1; transform: scale(1) translateY(0); transition-delay: 0.4s; }
.reveal-active .gallery-item:nth-child(4) { opacity: 1; transform: scale(1) translateY(0); transition-delay: 0.55s; }

.reveal-on-scroll :deep(.rsvp-container),
.reveal-on-scroll :deep(.gift-container) {
  opacity: 0;
  transform: scale(0.98) translateY(20px);
  transition: opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-active :deep(.rsvp-container),
.reveal-active :deep(.gift-container) {
  opacity: 1;
  transform: scale(1) translateY(0);
  transition-delay: 0.2s;
}

/* Hero section entry reveal animations (triggered when foliage opens) */
.foliage-open ~ .hero-tag {
  animation: revealFadeIn 1.0s cubic-bezier(0.25, 1, 0.5, 1) 0.8s both;
}

.foliage-open ~ .portrait-container {
  animation: revealPortrait 1.8s cubic-bezier(0.25, 1, 0.5, 1) 0.4s both;
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
  transition: transform 0.8s ease;
}

.foliage-open ~ .couple-names {
  animation: revealNames 1.4s cubic-bezier(0.25, 1, 0.5, 1) 1.0s both;
}

.foliage-open ~ .wedding-date-text {
  animation: revealFadeUp 1.2s cubic-bezier(0.25, 1, 0.5, 1) 1.2s both;
}

.foliage-open ~ .timer-wrapper {
  animation: revealFadeUp 1.2s cubic-bezier(0.25, 1, 0.5, 1) 1.4s both;
}

.foliage-open ~ .scroll-down-icon {
  animation: revealFadeIn 1.5s cubic-bezier(0.25, 1, 0.5, 1) 1.8s both;
}

@keyframes revealFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes revealPortrait {
  from {
    opacity: 0;
    transform: scale(0.65) translateY(40px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes revealNames {
  from {
    opacity: 0;
    letter-spacing: -3px;
    transform: scale(0.8) translateY(25px);
  }
  to {
    opacity: 1;
    letter-spacing: 0px;
    transform: scale(1) translateY(0);
  }
}

@keyframes revealFadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Vintage Watercolor Foliage Framing Styles */
.foliage-frame-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 5;
  pointer-events: none;
  overflow: hidden;
}

.ornaments-wrapper {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}

.orn-1 {
  position: absolute;
  top: 0;
  left: 0;
  width: 120%;
  transform: translate(-40%, -10%);
  z-index: 10;
}

.orn-1 .image-element {
  transition: transform 3.0s cubic-bezier(0.76, 0, 0.24, 1);
  will-change: transform;
}

.orn-2 {
  position: absolute;
  top: 0;
  right: 0;
  width: 130%;
  transform: translate(50%, -20%);
  z-index: 10;
}

.orn-2 .image-element {
  transition: transform 3.0s cubic-bezier(0.76, 0, 0.24, 1) 150ms;
  will-change: transform;
}

.orn-3 {
  position: absolute;
  top: 50%;
  left: 0;
  width: 120%;
  transform: translate(-50%, -8%);
  z-index: 10;
}

.orn-3 .image-element {
  transition: transform 3.0s cubic-bezier(0.76, 0, 0.24, 1) 150ms;
  will-change: transform;
}

.orn-4 {
  position: absolute;
  top: 50%;
  right: 0;
  width: 120%;
  transform: translate(50%, -10%);
  z-index: 10;
}

.orn-4 .image-element {
  transition: transform 3.0s cubic-bezier(0.76, 0, 0.24, 1);
  will-change: transform;
}

.foliage-img-el {
  width: 100%;
  height: auto;
  display: block;
}

/* Open state: slide to the sides */
.foliage-frame-container.foliage-open .orn-1 .image-element {
  transform: translateX(-100%);
}

.foliage-frame-container.foliage-open .orn-2 .image-element {
  transform: translateX(100%);
}

.foliage-frame-container.foliage-open .orn-3 .image-element {
  transform: translateX(-100%);
}

.foliage-frame-container.foliage-open .orn-4 .image-element {
  transform: translateX(100%);
}

/* Wind sway animation on the images directly */
.orn-1 .foliage-img-el {
  animation: windSwayLeft 6.5s ease-in-out infinite alternate;
  transform-origin: top left;
}

.orn-2 .foliage-img-el {
  animation: windSwayRight 6s ease-in-out infinite alternate;
  transform-origin: top right;
}

.orn-3 .foliage-img-el {
  animation: windSwayLeft 7.5s ease-in-out infinite alternate;
  transform-origin: bottom left;
}

.orn-4 .foliage-img-el {
  animation: windSwayRight 7s ease-in-out infinite alternate;
  transform-origin: bottom right;
}

@keyframes windSwayLeft {
  0% {
    transform: rotate(0deg) scale(1);
  }
  100% {
    transform: rotate(1.2deg) scale(1.015) translate(1px, 2px);
  }
}

@keyframes windSwayRight {
  0% {
    transform: rotate(0deg) scale(1);
  }
  100% {
    transform: rotate(-1.2deg) scale(1.015) translate(-1px, 2px);
  }
}
</style>
