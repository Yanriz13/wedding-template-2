<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const templates = [
  {
    id: 1,
    name: 'Sakura Sweetness',
    description: 'Sentuhan romantis bunga sakura pink dengan scrapbook animasi 3D flip-book yang manis dan estetik.',
    image: '/gallery1.png',
    features: ['3D Scrapbook Album', 'Watercolor Frame', 'Petal Falling Effect'],
    originalPrice: 'Rp 299.000',
    discountPrice: 'Rp 149.000',
    rating: 4.9,
    reviewsCount: 184,
    badge: 'Paling Populer'
  },
  {
    id: 2,
    name: 'Emerald Luxury',
    description: 'Desain mewah hijau emerald dengan ornamen emas royal, cincin pernikahan 3D interaktif, dan galeri polaroid 3D.',
    image: '/couple_portrait.png',
    features: ['3D Interlocking Rings', '3D Polaroid Stack Gallery', 'Glitter Sparkle Effect'],
    originalPrice: 'Rp 399.000',
    discountPrice: 'Rp 149.000',
    rating: 5.0,
    reviewsCount: 243,
    badge: 'Terlaris'
  },
  {
    id: 3,
    name: 'Rustic Botanical',
    description: 'Tema kehangatan serat kayu dan kertas kraft cokelat dipadukan ilustrasi dedaunan botanik dan segel lilin 3D.',
    image: '/gallery2.png',
    features: ['3D Envelope Wax Seal', 'Botanical Frame Decor', 'Rustic Paper Aesthetic'],
    originalPrice: 'Rp 299.000',
    discountPrice: 'Rp 149.000',
    rating: 4.8,
    reviewsCount: 92,
    badge: 'Terbaru'
  }
]

const faqs = [
  {
    question: 'Apakah undangan digital ini aktif selamanya?',
    answer: 'Ya! Sekali aktivasi, undangan Anda akan aktif selamanya tanpa biaya perpanjangan bulanan atau tahunan. Sangat hemat dan praktis!'
  },
  {
    question: 'Bagaimana cara membagikan link ke para tamu undangan?',
    answer: 'Setelah selesai mendesain di Live Builder, Anda akan mendapatkan link utama. Anda juga bisa memasukkan daftar nama tamu untuk membuat tautan personalisasi (contoh: "invitation.com/wedding?to=Nama+Tamu") untuk dikirim langsung lewat WhatsApp.'
  },
  {
    question: 'Apakah saya bisa mengganti musik latar sendiri?',
    answer: 'Tentu saja! Kami menyediakan puluhan musik romantis bawaan, namun Anda juga bisa memasukkan URL lagu MP3 pilihan Anda sendiri langsung lewat editor kustomisasi.'
  },
  {
    question: 'Berapa banyak foto yang bisa saya upload di galeri?',
    answer: 'Kami tidak membatasi jumlah foto Anda. Anda bisa mengunggah foto-foto terbaik Anda secara bebas untuk ditampilkan di galeri 3D atau album foto scrapbook.'
  },
  {
    question: 'Apakah datanya aman jika ada tamu RSVP?',
    answer: 'Sangat aman! Seluruh data konfirmasi kehadiran tamu (RSVP) serta ucapan selamat akan tersimpan secara realtime di sistem lokal browser Anda dan bisa dipantau langsung kapan saja.'
  }
]

const activeFaq = ref(null)
const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index
}

const previewTemplate = (id) => {
  router.push(`/preview/${id}`)
}

const customizeTemplate = (id) => {
  router.push(`/customize/${id}`)
}

// Hero phone preview interactive state
const isHeroMockupOpen = ref(false)
const triggerHeroMockupOpen = () => {
  isHeroMockupOpen.value = !isHeroMockupOpen.value
}

// Scroll unlocking for landing view
onMounted(() => {
  document.documentElement.style.overflow = 'auto'
  document.body.style.overflow = 'auto'
  document.body.style.height = 'auto'
  
  const appEl = document.getElementById('app')
  if (appEl) {
    appEl.style.overflow = 'auto'
    appEl.style.height = 'auto'
    appEl.style.display = 'block'
  }
})

onUnmounted(() => {
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
  document.body.style.height = ''
  
  const appEl = document.getElementById('app')
  if (appEl) {
    appEl.style.overflow = ''
    appEl.style.height = ''
    appEl.style.display = ''
  }
})
</script>

<template>
  <div class="landing-page">
    
    <!-- Sticky Glassmorphic Navbar -->
    <nav class="sales-navbar">
      <div class="nav-container">
        <div class="nav-logo" @click="router.push('/')">
          <span class="logo-sparkle">✦</span>
          <span class="logo-text">Nuansa<span class="gold-text"> Wedding</span></span>
        </div>
        <div class="nav-links">
          <a href="#catalog" class="nav-link">Katalog</a>
          <a href="#features" class="nav-link">Fitur Premium</a>
          <a href="#compare" class="nav-link">Keunggulan</a>
          <a href="#testimonials" class="nav-link">Testimoni</a>
          <a href="#faq" class="nav-link">FAQ</a>
        </div>
        <div class="nav-actions">
          <a href="#catalog" class="nav-cta-btn">Mulai Buat</a>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <header class="sales-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-grid">
        
        <!-- Hero Left Column -->
        <div class="hero-text-content">
          <span class="promo-badge">✦ PROMO TERBATAS: DISKON 50% BULAN INI</span>
          <h1 class="hero-main-title">
            Buat Undangan Pernikahan Digital <span class="gold-gradient-text">3D Premium</span> Pertama Anda
          </h1>
          <p class="hero-subtitle">
            Hadirkan kesan mewah dan interaktif bagi para tamu dengan animasi amplop 3D, pintu gerbang royal, lagu romantis pilihan, galeri foto membalik halaman, dan kelola kehadiran RSVP instan.
          </p>
          
          <div class="hero-trust-bullets">
            <div class="bullet-item">
              <span class="bullet-icon">✓</span>
              <span>Aktif Selamanya (Tanpa Biaya Tahunan)</span>
            </div>
            <div class="bullet-item">
              <span class="bullet-icon">✓</span>
              <span>Bebas Kirim Link WhatsApp Sepuasnya</span>
            </div>
            <div class="bullet-item">
              <span class="bullet-icon">✓</span>
              <span>Kustomisasi Detail Sangat Mudah & Instan</span>
            </div>
          </div>

          <div class="hero-actions">
            <a href="#catalog" class="btn-sales-primary">Pilih Desain Template</a>
            <a href="#compare" class="btn-sales-text">Lihat Kelebihan Kami ➔</a>
          </div>
          
          <div class="hero-stats">
            <div class="stat-box">
              <span class="stat-number">12,500+</span>
              <span class="stat-label">Pasangan Puas</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-box">
              <span class="stat-number">4.9/5</span>
              <span class="stat-label">Rating Ulasan</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-box">
              <span class="stat-number">Instan</span>
              <span class="stat-label">Proses Pembuatan</span>
            </div>
          </div>
        </div>

        <!-- Hero Right Column (Interactive Phone Mockup) -->
        <div class="hero-visual-content">
          <div class="interactive-preview-card glass-panel">
            <span class="live-preview-badge">Demo Interaktif (Klik Amplop)</span>
            
            <div class="mock-phone">
              <div class="mock-phone-notch"></div>
              <div class="mock-phone-screen">
                
                <div class="mock-envelope-wrapper" :class="{ 'is-open': isHeroMockupOpen }">
                  <div class="mock-intro">
                    <span class="mock-tag">THE WEDDING OF</span>
                    <h3 class="mock-names">Yanuar & Elsa</h3>
                  </div>

                  <div class="mock-envelope" @click="triggerHeroMockupOpen">
                    <div class="mock-flap"></div>
                    <div class="mock-paper" :class="{ 'slide-up': isHeroMockupOpen }">
                      <div class="mock-paper-content">
                        <span class="mock-paper-tag">Kpd. Yth:</span>
                        <h4 class="mock-guest-name">Tamu Undangan</h4>
                        <button class="mock-open-btn">Buka Undangan</button>
                      </div>
                    </div>
                    <div class="mock-front"></div>
                    <div class="mock-wax-seal" :class="{ 'broken': isHeroMockupOpen }">
                      <span class="mock-heart">❤</span>
                    </div>
                  </div>
                  
                  <span class="mock-hint" v-if="!isHeroMockupOpen">Sentuh segel lilin merah untuk uji coba</span>
                  <span class="mock-hint success" v-else @click.stop="triggerHeroMockupOpen">Undangan Terbuka! Klik di sini untuk menutup</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Key Features Section -->
    <section id="features" class="features-section">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Fitur Premium Undangan 3D</h2>
          <p class="section-subtitle">Didesain khusus secara detail untuk memberikan pengalaman terbaik di genggaman tamu undangan Anda.</p>
        </div>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">✉</div>
            <h3>3D Envelope & Gate Opening</h3>
            <p>Segel lilin 3D interaktif yang terbelah anggun dan pintu gerbang royal emas yang terbuka otomatis dalam ruang 3D perspektif.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">📖</div>
            <h3>3D Scrapbook / Gallery</h3>
            <p>Halaman album kenangan foto Anda yang dapat dibalik secara interaktif 3D atau tumpukan polaroid yang dapat digeser (swipe).</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🎵</div>
            <h3>Background Music Romantis</h3>
            <p>Sinkronisasi lagu romantis pilihan Anda yang otomatis berputar merdu saat amplop atau pintu gerbang utama dibuka.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">✍</div>
            <h3>Live Realtime Builder</h3>
            <p>Kemudahan mengedit nama mempelai, tanggal acara, lokasi Google Maps, nomor rekening kado, dan galeri secara realtime.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">💬</div>
            <h3>Buku Tamu & RSVP Realtime</h3>
            <p>Tamu dapat mengonfirmasi kehadiran serta menuliskan ucapan selamat doa restu secara langsung pada formulir undangan.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">🔗</div>
            <h3>WhatsApp Guest Generator</h3>
            <p>Fitur gratis membuat ribuan tautan nama tamu secara instan dan bagikan sepuasnya tanpa biaya tambahan.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison Table Section -->
    <section id="compare" class="compare-section">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Mengapa Memilih Vows3D?</h2>
          <p class="section-subtitle">Berikut adalah perbandingan kualitas undangan 3D eksklusif kami dibandingkan dengan undangan digital standar.</p>
        </div>

        <div class="compare-table-wrapper glass-panel">
          <table class="compare-table">
            <thead>
              <tr>
                <th>Fitur & Kelebihan</th>
                <th class="highlight-column">Vows3D Premium</th>
                <th>Undangan Digital Biasa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Animasi Pembukaan</strong></td>
                <td class="highlight-column">✓ Efek 3D Amplop/Pintu Mewah Realistis</td>
                <td>✗ Transisi Slide Datar Biasa</td>
              </tr>
              <tr>
                <td><strong>Galeri Foto</strong></td>
                <td class="highlight-column">✓ Halaman Buku 3D Membalik & Polaroid Stack</td>
                <td>✗ Galeri Foto Grid Datar Biasa</td>
              </tr>
              <tr>
                <td><strong>Masa Aktif Link</strong></td>
                <td class="highlight-column">✓ Masa Aktif Selamanya (Lifetime)</td>
                <td>✗ Terbatas 3-6 Bulan (Wajib Bayar Lagi)</td>
              </tr>
              <tr>
                <td><strong>WhatsApp Tautan Tamu</strong></td>
                <td class="highlight-column">✓ Sepuasnya Tanpa Batas Jumlah Tamu</td>
                <td>✗ Dibatasi atau Dikenakan Biaya Tambahan</td>
              </tr>
              <tr>
                <td><strong>Watermark Logo</strong></td>
                <td class="highlight-column">✓ Tanpa Watermark (Terlihat Bersih & Eksklusif)</td>
                <td>✗ Logo Platform Besar di Bagian Bawah</td>
              </tr>
              <tr>
                <td><strong>Harga Lisensi</strong></td>
                <td class="highlight-column">✓ Rp 149.000 (Sekali Bayar)</td>
                <td>✗ Rp 199.000 - Rp 300.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="how-it-works">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Hanya 3 Langkah Mudah</h2>
          <p class="section-subtitle">Buat undangan pernikahan digital premium Anda sekarang juga tanpa perlu keahlian coding.</p>
        </div>

        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">1</div>
            <h3>Pilih Desain Template</h3>
            <p>Pilih dari 3 tema 3D premium terbaik kami (Sakura Romantis, Emerald Mewah, atau Rustic Botanikal) sesuai tema pernikahan.</p>
          </div>
          <div class="step-card">
            <div class="step-number">2</div>
            <h3>Kustomisasi Info</h3>
            <p>Isi nama mempelai, tanggal acara, lokasi Google Maps, unggah foto galeri terbaik Anda, dan pilih lagu latar belakang romantis.</p>
          </div>
          <div class="step-card">
            <div class="step-number">3</div>
            <h3>Sebarkan via WhatsApp</h3>
            <p>Dapatkan link undangan utama, buat nama tamu personalisasi sesuka Anda secara gratis, dan bagikan langsung ke kerabat.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Catalog Template Grid Section -->
    <section id="catalog" class="catalog-section">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Pilih Template Undangan Terbaik</h2>
          <p class="section-subtitle">Silakan pilih template di bawah ini untuk melihat demo interaktif atau mulai mendesain sekarang.</p>
        </div>

        <div class="templates-grid">
          <div v-for="t in templates" :key="t.id" class="template-card">
            <div class="card-image-wrap">
              <img :src="t.image" :alt="t.name" class="template-thumb" />
              <div class="card-badge" v-if="t.badge">{{ t.badge }}</div>
              <div class="image-overlay">
                <button class="preview-hover-btn" @click="previewTemplate(t.id)">Buka Demo Undangan</button>
              </div>
            </div>
            
            <div class="card-body">
              <div class="card-meta">
                <span class="card-rating">★ {{ t.rating }}</span>
                <span class="card-reviews">({{ t.reviewsCount }} Ulasan)</span>
              </div>
              <h3 class="template-name">{{ t.name }}</h3>
              <p class="template-desc">{{ t.description }}</p>
              
              <div class="features-tags">
                <span v-for="f in t.features" :key="f" class="tag">{{ f }}</span>
              </div>
              
              <div class="price-pricing-box">
                <span class="price-original">{{ t.originalPrice }}</span>
                <span class="price-discount">{{ t.discountPrice }}</span>
              </div>

              <div class="card-actions">
                <button class="btn-secondary" @click="previewTemplate(t.id)">Lihat Demo</button>
                <button class="btn-primary" @click="customizeTemplate(t.id)">Gunakan Template</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="testimonials-section">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Apa Kata Pasangan Menikah?</h2>
          <p class="section-subtitle">Ulasan jujur dari mereka yang telah mempercayakan undangan pernikahannya kepada platform kami.</p>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-text">"Suka sekali dengan template Sakura Sweetness! Animasi membalik halaman scrapbook-nya romantis banget. Tamu-tamu saya banyak yang puji karena amplop segel lilin 3D-nya unik saat diklik."</p>
            <div class="user-info">
              <div class="user-avatar green-initial">R</div>
              <div>
                <h4 class="user-name">Rian & Dita</h4>
                <span class="user-date">Menggunakan: Sakura Sweetness</span>
              </div>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-text">"Pintu gerbang emas royal di Emerald Luxury bener-bener berkelas! RSVP-nya juga membantu banget buat kelola kapasitas gedung. Sangat sebanding dengan harganya yang murah."</p>
            <div class="user-info">
              <div class="user-avatar brown-initial">A</div>
              <div>
                <h4 class="user-name">Aditya & Sandra</h4>
                <span class="user-date">Menggunakan: Emerald Luxury</span>
              </div>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-text">"Template Rustic Botanical cocok sekali dengan konsep outdoor wedding kami. Proses edit datanya juga sangat gampang, selesai dalam waktu 5 menit dan langsung bisa share link WA."</p>
            <div class="user-info">
              <div class="user-avatar gold-initial">M</div>
              <div>
                <h4 class="user-name">Mirza & Nabila</h4>
                <span class="user-date">Menggunakan: Rustic Botanical</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="pricing-section text-center">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Harga Paket Layanan</h2>
          <p class="section-subtitle">Satu harga terjangkau untuk semua fitur premium tanpa ada biaya tersembunyi.</p>
        </div>

        <div class="pricing-card glass-panel animate-border">
          <span class="price-tier">PREMIUM LIFETIME LICENSE</span>
          <div class="price-box">
            <span class="currency">IDR</span>
            <span class="amount">149.000</span>
            <span class="original-price-strike">Rp 299.000</span>
          </div>
          <p class="price-desc">Akses penuh selamanya ke semua fitur dan kustomisasi tanpa batas.</p>
          <ul class="pricing-list">
            <li>Akses penuh ke 3 Template 3D Premium</li>
            <li>Musik latar kustom & unggah foto tanpa batas</li>
            <li>Live Builder & Generator Link Tamu Personalisasi</li>
            <li>Form RSVP & Buku Tamu Realtime</li>
            <li>Masa aktif link selamanya (Lifetime)</li>
            <li>Tanpa Watermark logo platform</li>
          </ul>
          
          <div class="pricing-badges">
            <span>✓ Instan Aktif</span>
            <span>✓ Garansi 100% Puas</span>
          </div>
          
          <a href="#catalog" class="pricing-cta-btn">Mulai Buat Sekarang</a>
        </div>
      </div>
    </section>

    <!-- FAQ Accordion Section -->
    <section id="faq" class="faq-section">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">Pertanyaan yang Sering Diajukan (FAQ)</h2>
          <p class="section-subtitle">Temukan jawaban atas pertanyaan umum seputar platform undangan pernikahan digital kami.</p>
        </div>

        <div class="faq-accordion-wrapper">
          <div 
            v-for="(faq, idx) in faqs" 
            :key="idx" 
            class="faq-item" 
            :class="{ 'is-active': activeFaq === idx }"
            @click="toggleFaq(idx)"
          >
            <div class="faq-question">
              <span>{{ faq.question }}</span>
              <span class="faq-arrow">{{ activeFaq === idx ? '▲' : '▼' }}</span>
            </div>
            <div class="faq-answer">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="landing-footer text-center">
      <div class="container">
        <div class="footer-logo">
          <span class="logo-sparkle">✦</span>
          <span>Nuansa Wedding by Elsa</span>
        </div>
        <p class="footer-description">Platform pembuatan undangan pernikahan digital 3D premium terbaik di Indonesia. Mudah digunakan, mewah, dan aktif selamanya.</p>
        <div class="footer-divider-line"></div>
        <p class="copyright">&copy; 2026 Nuansa Wedding by Elsa. Seluruh Hak Cipta Dilindungi.</p>
        <p class="sub-credits">Crafted with ❤ by Elsa</p>
      </div>
    </footer>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

.landing-page {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: #050c08;
  color: #eaf0eb;
  min-height: 100vh;
  overflow-x: hidden;
  scroll-behavior: smooth;
  line-height: 1.6;
}

.container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 0;
}

.text-center {
  text-align: center;
}

.gold-text {
  color: #d4af37;
}

.gold-gradient-text {
  background: linear-gradient(135deg, #fdfaf0 0%, #d4af37 60%, #c5a880 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  font-weight: 700;
}

/* Sales Navbar */
.sales-navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(5, 12, 8, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(197, 168, 128, 0.12);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
}

.nav-container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  height: 75px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.logo-sparkle {
  color: #d4af37;
  font-size: 1.4rem;
  animation: pulse 2s infinite;
}

.logo-text {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-link {
  font-size: 0.82rem;
  font-weight: 500;
  color: #a4bfae;
  text-decoration: none;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #d4af37;
}

.nav-cta-btn {
  background: linear-gradient(135deg, #d4af37 0%, #c5a880 100%);
  color: #050c08;
  padding: 10px 22px;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-radius: 25px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.25);
}

.nav-cta-btn:hover {
  background: #ffffff;
  color: #050c08;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
}

/* Sales Hero Section */
.sales-hero {
  position: relative;
  background: radial-gradient(circle at center, #0a1f14 0%, #050c08 100%);
  padding: 160px 0 90px;
  border-bottom: 1px solid rgba(197, 168, 128, 0.1);
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(rgba(197, 168, 128, 0.05) 1.5px, transparent 0);
  background-size: 32px 32px;
  pointer-events: none;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 50px;
  align-items: center;
  position: relative;
  z-index: 10;
}

.promo-badge {
  display: inline-block;
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid rgba(212, 175, 55, 0.25);
  color: #d4af37;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 2px;
  padding: 6px 14px;
  border-radius: 6px;
  margin-bottom: 24px;
}

.hero-main-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 3.8rem;
  font-weight: 300;
  line-height: 1.15;
  color: #ffffff;
  margin-bottom: 20px;
}

.hero-subtitle {
  font-size: 1.05rem;
  line-height: 1.7;
  color: #a4bfae;
  margin-bottom: 35px;
}

.hero-trust-bullets {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 40px;
}

.bullet-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
  color: #eaf0eb;
}

.bullet-icon {
  color: #d4af37;
  font-weight: 700;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 50px;
}

.btn-sales-primary {
  background: linear-gradient(135deg, #d4af37 0%, #c5a880 100%);
  color: #050c08;
  padding: 15px 35px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-radius: 30px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.3);
}

.btn-sales-primary:hover {
  background: #ffffff;
  color: #050c08;
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(255, 255, 255, 0.25);
}

.btn-sales-text {
  color: #d4af37;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;
  transition: color 0.3s ease;
}

.btn-sales-text:hover {
  color: #ffffff;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 30px;
  border-top: 1px solid rgba(197, 168, 128, 0.15);
  padding-top: 30px;
}

.stat-box {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffffff;
}

.stat-label {
  font-size: 0.75rem;
  color: #a4bfae;
  margin-top: 4px;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background-color: rgba(197, 168, 128, 0.2);
}

/* Smartphone Mockup */
.hero-visual-content {
  display: flex;
  justify-content: center;
}

.interactive-preview-card {
  padding: 24px;
  border-radius: 36px;
  border: 1px solid rgba(197, 168, 128, 0.2);
  background: rgba(255, 255, 255, 0.015);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  backdrop-filter: blur(8px);
}

.live-preview-badge {
  position: absolute;
  top: -12px;
  background: #d4af37;
  color: #050c08;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.35);
  letter-spacing: 0.5px;
}

.mock-phone {
  width: 260px;
  height: 460px;
  border: 10px solid #1c2620;
  border-radius: 30px;
  background-color: #030a06;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 0 20px rgba(0,0,0,0.9);
}

.mock-phone-notch {
  width: 120px;
  height: 20px;
  background-color: #1c2620;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  z-index: 100;
}

.mock-phone-screen {
  width: 100%;
  height: 100%;
  position: relative;
}

.mock-envelope-wrapper {
  width: 100%;
  height: 100%;
  padding: 24px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  background: radial-gradient(circle at center, #092316 0%, #030a06 100%);
}

.mock-intro {
  text-align: center;
  margin-top: 30px;
}

.mock-tag {
  font-size: 0.55rem;
  letter-spacing: 3px;
  color: #d4af37;
}

.mock-names {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.45rem;
  color: #ffffff;
  margin-top: 6px;
  font-weight: 300;
}

.mock-envelope {
  position: relative;
  width: 210px;
  height: 145px;
  background-color: #05190f;
  border-radius: 6px;
  cursor: pointer;
  perspective: 800px;
  box-shadow: 0 12px 25px rgba(0,0,0,0.6);
  border: 1px solid rgba(255,255,255,0.06);
}

.mock-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #05190f;
  clip-path: polygon(0 0, 50% 52%, 100% 0);
  transform-origin: top center;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 4;
  border-bottom: 1px solid rgba(0, 0, 0, 0.15);
}

.is-open .mock-flap {
  transform: rotateX(180deg);
  z-index: 1;
}

.mock-paper {
  position: absolute;
  left: 8px;
  top: 8px;
  width: 194px;
  height: 129px;
  background-color: #fafaf7;
  border-radius: 6px;
  z-index: 2;
  transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.5s, top 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.5s;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #ebdcd5;
}

.mock-paper.slide-up {
  top: -95px;
  transform: scale(1.05) rotate(-1deg);
  z-index: 5;
  box-shadow: 0 15px 30px rgba(0,0,0,0.4);
}

.mock-paper-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  border: 1px solid rgba(197, 168, 128, 0.45);
  border-radius: 4px;
  text-align: center;
  padding: 6px;
}

.mock-paper-tag {
  font-size: 0.5rem;
  color: #7a635b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.mock-guest-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 0.8rem;
  font-weight: 700;
  color: #4a2e25;
  margin: 4px 0;
}

.mock-open-btn {
  background-color: #8e624b;
  color: #ffffff;
  border: none;
  font-size: 0.45rem;
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  box-shadow: 0 3px 6px rgba(142, 98, 75, 0.3);
}

.mock-front {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #072315;
  clip-path: polygon(0 46%, 50% 96%, 100% 46%, 100% 100%, 0 100%);
  z-index: 3;
  border-radius: 6px;
}

.mock-wax-seal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  background-color: #c5a880;
  border-radius: 50%;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 6px rgba(0,0,0,0.3);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease;
  border: 1px dashed rgba(255,255,255,0.4);
}

.mock-wax-seal.broken {
  transform: translate(-50%, -50%) scale(0.2);
  opacity: 0;
}

.mock-heart {
  color: #ffffff;
  font-size: 0.65rem;
  animation: pulse 1s infinite alternate;
}

.mock-hint {
  font-size: 0.55rem;
  color: rgba(164, 191, 174, 0.5);
  letter-spacing: 0.5px;
  text-align: center;
  margin-bottom: 20px;
  animation: pulse 2s infinite;
}

.mock-hint.success {
  color: #d4af37;
  cursor: pointer;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .hero-main-title {
    font-size: 2.6rem;
  }
  .sales-hero {
    padding: 120px 0 60px;
  }
}

/* Features Section */
.features-section {
  background-color: #030805;
}

.section-header {
  margin-bottom: 60px;
}

.section-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.8rem;
  color: #ffffff;
  margin-bottom: 15px;
  font-weight: 300;
}

.section-subtitle {
  font-size: 0.92rem;
  color: #a4bfae;
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.feature-card {
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(197, 168, 128, 0.08);
  border-radius: 20px;
  padding: 40px 30px;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  border-color: #c5a880;
  background: rgba(197, 168, 128, 0.02);
  box-shadow: 0 15px 35px rgba(0,0,0,0.4);
}

.feature-icon {
  font-size: 2.6rem;
  margin-bottom: 22px;
  color: #c5a880;
  display: inline-block;
}

.feature-card h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.55rem;
  color: #ffffff;
  margin-bottom: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.feature-card p {
  font-size: 0.85rem;
  color: #a4bfae;
  line-height: 1.65;
}

/* Compare Section */
.compare-section {
  background-color: #050c08;
}

.compare-table-wrapper {
  margin-top: 45px;
  border-radius: 24px;
  border: 1px solid rgba(197, 168, 128, 0.12);
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0,0,0,0.5);
  background: rgba(5, 12, 8, 0.3);
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.88rem;
}

.compare-table th, .compare-table td {
  padding: 22px 28px;
  border-bottom: 1px solid rgba(197, 168, 128, 0.08);
}

.compare-table th {
  background-color: rgba(197, 168, 128, 0.04);
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.3rem;
  color: #ffffff;
  font-weight: 600;
}

.compare-table tr:last-child td {
  border-bottom: none;
}

.highlight-column {
  background-color: rgba(197, 168, 128, 0.025);
  color: #fdfaf0;
}

.compare-table td.highlight-column {
  font-weight: 500;
  border-left: 1px solid rgba(197, 168, 128, 0.08);
  border-right: 1px solid rgba(197, 168, 128, 0.08);
}

.compare-table th.highlight-column {
  color: #d4af37;
  border-left: 1px solid rgba(197, 168, 128, 0.08);
  border-right: 1px solid rgba(197, 168, 128, 0.08);
}

@media (max-width: 768px) {
  .compare-table {
    font-size: 0.78rem;
  }
  .compare-table th, .compare-table td {
    padding: 14px 16px;
  }
}

/* How It Works Section */
.how-it-works {
  background-color: #030805;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
  margin-top: 50px;
}

.step-card {
  position: relative;
  background: rgba(255, 255, 255, 0.008);
  border: 1px solid rgba(197, 168, 128, 0.08);
  border-radius: 20px;
  padding: 50px 30px 40px;
  text-align: center;
  transition: all 0.3s ease;
}

.step-card:hover {
  border-color: #c5a880;
  transform: translateY(-3px);
  background: rgba(197, 168, 128, 0.015);
}

.step-number {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #d4af37 0%, #c5a880 100%);
  color: #050c08;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(212, 175, 55, 0.3);
}

.step-card h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.5rem;
  color: #ffffff;
  margin: 15px 0 12px;
  font-weight: 600;
}

.step-card p {
  font-size: 0.85rem;
  color: #a4bfae;
  line-height: 1.6;
}

/* Catalog Showcase Grid */
.catalog-section {
  background-color: #050c08;
}

.templates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 40px;
  margin-top: 40px;
}

.template-card {
  background: rgba(255, 255, 255, 0.012);
  border: 1px solid rgba(197, 168, 128, 0.12);
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
  box-shadow: 0 12px 30px rgba(0,0,0,0.3);
}

.template-card:hover {
  border-color: #c5a880;
  transform: translateY(-6px);
  box-shadow: 0 25px 45px rgba(0, 0, 0, 0.5);
}

.card-image-wrap {
  position: relative;
  height: 250px;
  overflow: hidden;
  background-color: #030805;
}

.template-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.template-card:hover .template-thumb {
  transform: scale(1.04);
}

.card-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: #d4af37;
  color: #050c08;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.4);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(5, 12, 8, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card-image-wrap:hover .image-overlay {
  opacity: 1;
}

.preview-hover-btn {
  padding: 10px 24px;
  background-color: #ffffff;
  color: #050c08;
  font-weight: 600;
  font-size: 0.75rem;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  border: none;
  transition: all 0.3s ease;
}

.preview-hover-btn:hover {
  transform: scale(1.05);
  background-color: #d4af37;
}

.card-body {
  padding: 28px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
}

.card-rating {
  color: #d4af37;
  font-weight: 700;
}

.card-reviews {
  color: #a4bfae;
}

.template-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.7rem;
  color: #ffffff;
  font-weight: 600;
}

.template-desc {
  font-size: 0.82rem;
  color: #a4bfae;
  line-height: 1.6;
  flex: 1;
}

.features-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.features-tags .tag {
  font-size: 0.65rem;
  background-color: rgba(197, 168, 128, 0.08);
  border: 1px solid rgba(197, 168, 128, 0.15);
  color: #c5a880;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 500;
}

.price-pricing-box {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 5px;
}

.price-original {
  font-size: 0.8rem;
  text-decoration: line-through;
  color: #a4bfae;
  opacity: 0.7;
}

.price-discount {
  font-size: 1.3rem;
  font-weight: 700;
  color: #c5a880;
}

.card-actions {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 12px;
  margin-top: 10px;
}

.card-actions button {
  padding: 12px;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary {
  border: 1px solid rgba(197, 168, 128, 0.3);
  color: #c5a880;
  background: transparent;
}

.btn-secondary:hover {
  border-color: #c5a880;
  background-color: rgba(197, 168, 128, 0.05);
}

.btn-primary {
  background: linear-gradient(135deg, #d4af37 0%, #c5a880 100%);
  color: #050c08;
  border: none;
  box-shadow: 0 4px 10px rgba(212, 175, 55, 0.2);
}

.btn-primary:hover {
  background: #ffffff;
  color: #050c08;
}

/* Testimonials Grid */
.testimonials-section {
  background-color: #030805;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.testimonial-card {
  background: rgba(255, 255, 255, 0.008);
  border: 1px solid rgba(197, 168, 128, 0.08);
  border-radius: 20px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  border-color: #c5a880;
  background: rgba(197, 168, 128, 0.015);
}

.stars {
  color: #d4af37;
  font-size: 0.9rem;
}

.testimonial-text {
  font-size: 0.85rem;
  line-height: 1.65;
  color: #eaf0eb;
  font-style: italic;
  flex: 1;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid rgba(197, 168, 128, 0.1);
  padding-top: 15px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.95rem;
  color: #ffffff;
}

.green-initial { background-color: #3b7a57; }
.brown-initial { background-color: #8e624b; }
.gold-initial { background-color: #bfa054; }

.user-name {
  font-size: 0.88rem;
  font-weight: 600;
  color: #ffffff;
}

.user-date {
  font-size: 0.68rem;
  color: #a4bfae;
  display: block;
  margin-top: 2px;
}

/* Pricing Section */
.pricing-section {
  background-color: #050c08;
  border-top: 1px solid rgba(197, 168, 128, 0.1);
}

.pricing-card {
  max-width: 500px;
  margin: 40px auto 0;
  padding: 50px 35px;
  border-radius: 28px;
  border: 1px solid rgba(197, 168, 128, 0.2);
  background: radial-gradient(circle at top, #0b1a11 0%, #050c08 100%);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  position: relative;
  overflow: hidden;
}

.pricing-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #d4af37, #c5a880);
}

.price-tier {
  font-size: 0.75rem;
  letter-spacing: 3px;
  color: #c5a880;
  font-weight: 700;
}

.price-box {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8px;
  position: relative;
}

.currency {
  font-size: 1.15rem;
  font-weight: 600;
  color: #c5a880;
}

.amount {
  font-size: 3.8rem;
  font-weight: 300;
  color: #ffffff;
  font-family: 'Cormorant Garamond', serif;
}

.original-price-strike {
  font-size: 0.9rem;
  text-decoration: line-through;
  color: #a4bfae;
  opacity: 0.6;
  margin-left: 8px;
}

.price-desc {
  font-size: 0.85rem;
  color: #a4bfae;
  margin-bottom: 10px;
  text-align: center;
}

.pricing-list {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  list-style: none;
  font-size: 0.82rem;
  color: #eaf0eb;
  border-top: 1px solid rgba(197, 168, 128, 0.12);
  padding-top: 25px;
}

.pricing-list li {
  position: relative;
  padding-left: 26px;
}

.pricing-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #d4af37;
  font-weight: 700;
}

.pricing-badges {
  display: flex;
  gap: 20px;
  font-size: 0.72rem;
  color: #c5a880;
  font-weight: 600;
  margin-top: 10px;
}

.pricing-cta-btn {
  width: 100%;
  text-align: center;
  background: linear-gradient(135deg, #d4af37 0%, #c5a880 100%);
  color: #050c08;
  padding: 16px;
  font-size: 0.88rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-radius: 30px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(212, 175, 55, 0.25);
  box-sizing: border-box;
}

.pricing-cta-btn:hover {
  background: #ffffff;
  color: #050c08;
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(255, 255, 255, 0.25);
}

/* FAQ Accordion Section */
.faq-section {
  background-color: #030805;
}

.faq-accordion-wrapper {
  max-width: 800px;
  margin: 45px auto 0;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.faq-item {
  border: 1px solid rgba(197, 168, 128, 0.1);
  background-color: rgba(255, 255, 255, 0.005);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq-item:hover {
  border-color: #c5a880;
  background-color: rgba(197, 168, 128, 0.008);
}

.faq-question {
  padding: 22px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 0.9rem;
  color: #ffffff;
}

.faq-arrow {
  color: #c5a880;
  font-size: 0.72rem;
  transition: transform 0.3s ease;
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, padding 0.4s ease;
  padding: 0 28px;
  background-color: rgba(0, 0, 0, 0.2);
}

.faq-item.is-active .faq-answer {
  max-height: 220px;
  padding: 20px 28px 28px;
}

.faq-answer p {
  font-size: 0.85rem;
  color: #a4bfae;
  line-height: 1.65;
}

/* Footer Section */
.landing-footer {
  background-color: #020604;
  border-top: 1px solid rgba(197, 168, 128, 0.12);
  padding: 60px 0;
  color: #a4bfae;
}

.footer-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.9rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 14px;
}

.footer-description {
  font-size: 0.82rem;
  max-width: 520px;
  margin: 0 auto 30px;
  line-height: 1.6;
  opacity: 0.85;
}

.footer-divider-line {
  width: 100%;
  max-width: 180px;
  height: 1px;
  background-color: rgba(197, 168, 128, 0.15);
  margin: 0 auto 25px;
}

.copyright {
  font-size: 0.75rem;
  opacity: 0.6;
}

.sub-credits {
  font-size: 0.65rem;
  color: rgba(197, 168, 128, 0.4);
  margin-top: 8px;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
</style>
