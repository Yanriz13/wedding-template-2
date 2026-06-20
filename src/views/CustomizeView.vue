<script setup>
import { ref, onMounted, computed, watch, defineAsyncComponent } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DEFAULT_WEDDING_DATA, encodeWeddingData } from '../utils/weddingData'
import ThreeDOpening from '../components/ThreeDOpening.vue'
import AudioPlayer from '../components/AudioPlayer.vue'

// Lazy-load the templates
const TemplateSakura = defineAsyncComponent(() => import('./templates/TemplateSakura.vue'))
const TemplateLuxury = defineAsyncComponent(() => import('./templates/TemplateLuxury.vue'))
const TemplateRustic = defineAsyncComponent(() => import('./templates/TemplateRustic.vue'))

const route = useRoute()
const router = useRouter()

const templateId = ref(1)

// Initialize customized wedding data
const weddingData = ref(null)
const activeTab = ref('mempelai') // 'mempelai', 'acara', 'desain'

const activeTemplateComponent = computed(() => {
  if (templateId.value === 1) return TemplateSakura
  if (templateId.value === 2) return TemplateLuxury
  if (templateId.value === 3) return TemplateRustic
  return TemplateSakura
})

// Preview state
const showMainContent = ref(false)
const isMusicPlaying = ref(false)
const isFoliageAnimating = ref(false)
const screenRef = ref(null)
const audioPlayerRef = ref(null)
const activeSection = ref('home')

// Loading default preset
const loadPreset = (id) => {
  weddingData.value = JSON.parse(JSON.stringify(DEFAULT_WEDDING_DATA[id]))
  templateId.value = id
  // Rustic has its own built-in opening — skip envelope
  showMainContent.value = id === 3
}

onMounted(() => {
  const id = Number(route.params.id)
  const chosenId = [1, 2, 3].includes(id) ? id : 1
  loadPreset(chosenId)
})

// Share Link Generation
const shareLink = ref('')
const copySuccess = ref(false)

const generateShareLink = () => {
  const base64 = encodeWeddingData(weddingData.value)
  const origin = window.location.origin
  // Generates preview link
  const link = `${origin}/preview/${templateId.value}?data=${base64}&to=Nama+Tamu`
  shareLink.value = link
  
  // Copy to clipboard
  navigator.clipboard.writeText(link)
    .then(() => {
      copySuccess.value = true
      setTimeout(() => {
        copySuccess.value = false
      }, 3000)
    })
    .catch((err) => {
      console.error('Failed to copy share link:', err)
    })
}

// Handlers for dynamic preview actions
const handlePlayMusic = () => {
  isMusicPlaying.value = true
  if (audioPlayerRef.value) {
    audioPlayerRef.value.playMusic()
  }
}

const handleOpenInvitation = () => {
  showMainContent.value = true
  isFoliageAnimating.value = true
  
  if (screenRef.value) {
    screenRef.value.scrollTop = 0
  }

  setTimeout(() => {
    isFoliageAnimating.value = false
  }, 3500)
}

const goBackToCatalog = () => {
  router.push('/')
}
</script>

<template>
  <div class="customizer-page" v-if="weddingData">
    
    <!-- Left panel: Form editor -->
    <div class="editor-panel">
      <!-- Back Header -->
      <div class="panel-header">
        <button class="back-btn" @click="goBackToCatalog">
          ← Kembali
        </button>
        <h2>Kustomisasi Undangan</h2>
      </div>

      <!-- Tab selection -->
      <div class="editor-tabs">
        <button 
          :class="['tab-btn', { 'is-active': activeTab === 'mempelai' }]" 
          @click="activeTab = 'mempelai'"
        >
          Mempelai
        </button>
        <button 
          :class="['tab-btn', { 'is-active': activeTab === 'acara' }]" 
          @click="activeTab = 'acara'"
        >
          Acara & Quote
        </button>
        <button 
          :class="['tab-btn', { 'is-active': activeTab === 'desain' }]" 
          @click="activeTab = 'desain'"
        >
          Desain & Rekening
        </button>
      </div>

      <div class="form-scroll-container">
        <!-- TAB 1: MEMPELAI -->
        <div v-if="activeTab === 'mempelai'" class="tab-content">
          <h3 class="form-section-title">Informasi Pengantin Pria</h3>
          
          <div class="input-group">
            <label>Nama Lengkap Pria</label>
            <input type="text" v-model="weddingData.groom.fullName" class="editor-input" />
          </div>

          <div class="input-group">
            <label>Nama Panggilan Pria</label>
            <input type="text" v-model="weddingData.groom.nickname" class="editor-input" />
          </div>

          <div class="input-group">
            <label>Orang Tua Pria (HTML didukung)</label>
            <textarea v-model="weddingData.groom.parentNames" class="editor-input text-area" rows="2"></textarea>
          </div>

          <div class="input-group">
            <label>Instagram Pria (tanpa @)</label>
            <input type="text" v-model="weddingData.groom.instagram" class="editor-input" />
          </div>

          <h3 class="form-section-title spacing-top">Informasi Pengantin Wanita</h3>
          
          <div class="input-group">
            <label>Nama Lengkap Wanita</label>
            <input type="text" v-model="weddingData.bride.fullName" class="editor-input" />
          </div>

          <div class="input-group">
            <label>Nama Panggilan Wanita</label>
            <input type="text" v-model="weddingData.bride.nickname" class="editor-input" />
          </div>

          <div class="input-group">
            <label>Orang Tua Wanita (HTML didukung)</label>
            <textarea v-model="weddingData.bride.parentNames" class="editor-input text-area" rows="2"></textarea>
          </div>

          <div class="input-group">
            <label>Instagram Wanita (tanpa @)</label>
            <input type="text" v-model="weddingData.bride.instagram" class="editor-input" />
          </div>
        </div>

        <!-- TAB 2: ACARA & QUOTE -->
        <div v-if="activeTab === 'acara'" class="tab-content">
          <h3 class="form-section-title">Waktu Utama Pernikahan</h3>
          
          <div class="input-group">
            <label>Waktu Penyelenggaraan (format ISO)</label>
            <input type="text" v-model="weddingData.date" class="editor-input" placeholder="YYYY-MM-DDTHH:MM:SS" />
          </div>

          <div class="input-group">
            <label>Teks Tanggal Utama</label>
            <input type="text" v-model="weddingData.dateText" class="editor-input" />
          </div>

          <h3 class="form-section-title spacing-top">Detail Akad Nikah</h3>
          <div class="input-group">
            <label>Waktu Akad</label>
            <input type="text" v-model="weddingData.akad.time" class="editor-input" />
          </div>
          <div class="input-group">
            <label>Lokasi Akad</label>
            <input type="text" v-model="weddingData.akad.locationTitle" class="editor-input" />
          </div>
          <div class="input-group">
            <label>Alamat Lengkap Akad</label>
            <textarea v-model="weddingData.akad.address" class="editor-input text-area" rows="2"></textarea>
          </div>
          <div class="input-group">
            <label>URL Google Maps Akad</label>
            <input type="text" v-model="weddingData.akad.mapUrl" class="editor-input" />
          </div>

          <h3 class="form-section-title spacing-top">Detail Resepsi</h3>
          <div class="input-group">
            <label>Waktu Resepsi</label>
            <input type="text" v-model="weddingData.resepsi.time" class="editor-input" />
          </div>
          <div class="input-group">
            <label>Lokasi Resepsi</label>
            <input type="text" v-model="weddingData.resepsi.locationTitle" class="editor-input" />
          </div>
          <div class="input-group">
            <label>Alamat Lengkap Resepsi</label>
            <textarea v-model="weddingData.resepsi.address" class="editor-input text-area" rows="2"></textarea>
          </div>
          <div class="input-group">
            <label>URL Google Maps Resepsi</label>
            <input type="text" v-model="weddingData.resepsi.mapUrl" class="editor-input" />
          </div>

          <h3 class="form-section-title spacing-top">Kutipan Romantis</h3>
          <div class="input-group">
            <label>Teks Kutipan</label>
            <textarea v-model="weddingData.quote.text" class="editor-input text-area" rows="3"></textarea>
          </div>
          <div class="input-group">
            <label>Sumber Kutipan (cth. Ar-Rum: 21)</label>
            <input type="text" v-model="weddingData.quote.source" class="editor-input" />
          </div>
        </div>

        <!-- TAB 3: DESAIN & REKENING -->
        <div v-if="activeTab === 'desain'" class="tab-content">
          <h3 class="form-section-title">Pilih Template Tema</h3>
          <div class="theme-picker-grid">
            <button 
              v-for="id in [1, 2, 3]" 
              :key="id" 
              :class="['theme-opt-btn', { 'is-selected': templateId === id }]"
              @click="loadPreset(id)"
            >
              Tema {{ id === 1 ? 'Sakura' : id === 2 ? 'Luxury' : 'Rustic' }}
            </button>
          </div>

          <h3 class="form-section-title spacing-top">Pengaturan Kado Digital</h3>
          <div class="input-group">
            <label>Nama Bank</label>
            <input type="text" v-model="weddingData.gift.bankName" class="editor-input" />
          </div>
          <div class="input-group">
            <label>Nomor Rekening</label>
            <input type="text" v-model="weddingData.gift.accountNumber" class="editor-input" />
          </div>
          <div class="input-group">
            <label>Nama Pemilik Rekening</label>
            <input type="text" v-model="weddingData.gift.accountHolder" class="editor-input" />
          </div>

          <h3 class="form-section-title spacing-top">Musik Latar (MP3 URL)</h3>
          <div class="input-group">
            <label>URL Track Musik</label>
            <input type="text" v-model="weddingData.musicUrl" class="editor-input" />
          </div>
        </div>
      </div>

      <!-- Action Footer -->
      <div class="panel-footer">
        <button class="generate-btn" @click="generateShareLink">
          {{ copySuccess ? '✓ Link Tersalin ke Clipboard' : 'Dapatkan Link Undangan' }}
        </button>
      </div>
    </div>

    <!-- Right panel: Smartphone Live Preview -->
    <div class="preview-panel">
      <div class="phone-mockup-wrapper scale-preview">
        <div class="phone-container">
          <div class="phone-notch"></div>
          
          <div class="phone-screen" ref="screenRef" :class="{ 'scroll-locked': isFoliageAnimating }">
            <!-- 3D envelope opening (only for templates 1 & 2) -->
            <ThreeDOpening 
              v-if="!showMainContent && templateId !== 3" 
              :groomNickname="weddingData.groom.nickname"
              :brideNickname="weddingData.bride.nickname"
              :templateId="templateId"
              @open="handleOpenInvitation" 
              @play-music="handlePlayMusic" 
            />

            <!-- Invitation main page -->
            <component 
              v-if="showMainContent"
              :is="activeTemplateComponent" 
              :weddingData="weddingData" 
            />
          </div>
        </div>
      </div>
      
      <!-- Audio player for previewing background music -->
      <AudioPlayer ref="audioPlayerRef" :url="weddingData.musicUrl" />
    </div>

  </div>
</template>

<style scoped>
.customizer-page {
  display: flex;
  width: 100vw;
  height: 100vh;
  background-color: #0b110e;
  overflow: hidden;
  font-family: 'Montserrat', sans-serif;
}

/* Left Editor Panel */
.editor-panel {
  width: 450px;
  background-color: #0e1612;
  border-right: 1px solid rgba(197, 168, 128, 0.15);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.panel-header {
  padding: 20px;
  border-bottom: 1px solid rgba(197, 168, 128, 0.1);
  display: flex;
  align-items: center;
  gap: 15px;
}

.panel-header h2 {
  font-size: 1.15rem;
  font-family: 'Cormorant Garamond', serif;
  color: #ffffff;
  margin: 0;
}

.back-btn {
  color: #c5a880;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.editor-tabs {
  display: flex;
  background-color: rgba(255,255,255,0.02);
  border-bottom: 1px solid rgba(197, 168, 128, 0.1);
}

.tab-btn {
  flex: 1;
  padding: 14px 10px;
  color: #a4bfae;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: center;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-btn.is-active {
  color: #c5a880;
  border-bottom-color: #c5a880;
  background-color: rgba(255,255,255,0.01);
}

.form-scroll-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.tab-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-section-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.25rem;
  color: #c5a880;
  border-left: 2px solid #c5a880;
  padding-left: 10px;
  margin-bottom: 4px;
}

.spacing-top {
  margin-top: 15px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-group label {
  font-size: 0.7rem;
  font-weight: 600;
  color: #a4bfae;
  letter-spacing: 0.5px;
}

.editor-input {
  width: 100%;
  padding: 10px 14px;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(197, 168, 128, 0.15);
  border-radius: 8px;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
  outline: none;
  transition: all 0.3s;
}

.editor-input:focus {
  border-color: #c5a880;
  background-color: rgba(255, 255, 255, 0.05);
}

.text-area {
  resize: none;
}

.theme-picker-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.theme-opt-btn {
  padding: 12px 5px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #a4bfae;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(197, 168, 128, 0.15);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.theme-opt-btn:hover {
  border-color: #c5a880;
}

.theme-opt-btn.is-selected {
  background: #c5a880;
  color: #0b120f;
  border-color: #c5a880;
}

.panel-footer {
  padding: 20px;
  border-top: 1px solid rgba(197, 168, 128, 0.1);
  background-color: #0b120f;
}

.generate-btn {
  width: 100%;
  padding: 14px;
  background-color: #c5a880;
  color: #0b120f;
  font-weight: 700;
  font-size: 0.8rem;
  border-radius: 8px;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: all 0.3s;
}

.generate-btn:hover {
  background-color: #ffffff;
}

/* Right Preview Panel */
.preview-panel {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: radial-gradient(circle at center, #14241d 0%, #0b110e 100%);
  position: relative;
  padding: 20px;
}

.scale-preview {
  transform: scale(0.92);
  height: 98%;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-height: 800px) {
  .scale-preview {
    transform: scale(0.85);
  }
}

@media (max-width: 900px) {
  .customizer-page {
    flex-direction: column-reverse;
    overflow-y: auto;
  }
  .editor-panel {
    width: 100%;
    height: auto;
  }
  .preview-panel {
    height: 600px;
    flex: none;
  }
}
</style>
