<script setup>
import { ref, onMounted } from 'vue'

const name = ref('')
const attendance = ref('hadir') // 'hadir' or 'absen'
const guestCount = ref(1)
const message = ref('')
const wishes = ref([])
const isSubmitted = ref(false)

// Seed standard mock wishes if storage is empty
const defaultWishes = [
  {
    name: 'Ahmad Syarif',
    attendance: 'hadir',
    guestCount: 2,
    message: 'Selamat Yanuar & Elsa! Semoga dilancarkan semua urusannya sampai hari H dan menjadi keluarga yang sakinah mawaddah warahmah.',
    date: '10 Juni 2026'
  },
  {
    name: 'Siti Rahma',
    attendance: 'hadir',
    guestCount: 1,
    message: 'Sangat senang mendengar kabar bahagia ini! Sayang sekali tidak bisa datang sendirian tapi dipastikan hadir. Selamat menempuh hidup baru.',
    date: '12 Juni 2026'
  },
  {
    name: 'Diana Putri',
    attendance: 'absen',
    guestCount: 0,
    message: 'Happy wedding Yanuar & Elsa! Maaf sekali berhalangan hadir karena sedang di luar kota, tapi doa terbaik selalu menyertai kalian berdua.',
    date: '14 Juni 2026'
  }
]

const loadWishes = () => {
  const stored = localStorage.getItem('wedding_wishes')
  if (stored) {
    wishes.value = JSON.parse(stored)
  } else {
    wishes.value = [...defaultWishes]
    localStorage.setItem('wedding_wishes', JSON.stringify(defaultWishes))
  }
}

const submitRSVP = () => {
  if (!name.value.trim() || !message.value.trim()) return

  const newWish = {
    name: name.value,
    attendance: attendance.value,
    guestCount: attendance.value === 'hadir' ? guestCount.value : 0,
    message: message.value,
    date: 'Baru saja'
  }

  wishes.value.unshift(newWish)
  localStorage.setItem('wedding_wishes', JSON.stringify(wishes.value))

  // Clear inputs & show success
  name.value = ''
  message.value = ''
  attendance.value = 'hadir'
  guestCount.value = 1
  isSubmitted.value = true

  setTimeout(() => {
    isSubmitted.value = false
  }, 3000)
}

const getInitials = (fullName) => {
  if (!fullName) return 'T'
  const parts = fullName.split(' ')
  if (parts.length > 1) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return parts[0][0].toUpperCase()
}

onMounted(() => {
  loadWishes()
})
</script>

<template>
  <div class="rsvp-wrapper">
    <!-- Form Card -->
    <div class="rsvp-card glass-panel">
      <h3 class="section-subtitle">Konfirmasi Kehadiran</h3>
      <p class="section-desc">Mohon konfirmasi kehadiran Anda melalui formulir di bawah ini:</p>

      <form @submit.prevent="submitRSVP" class="rsvp-form">
        <div class="form-group">
          <label for="name">Nama Tamu</label>
          <input 
            type="text" 
            id="name" 
            v-model="name" 
            placeholder="Tulis nama lengkap Anda" 
            required 
            class="form-input"
          />
        </div>

        <div class="form-group">
          <label>Konfirmasi Kehadiran</label>
          <div class="radio-group">
            <label class="radio-label" :class="{ 'is-selected': attendance === 'hadir' }">
              <input type="radio" value="hadir" v-model="attendance" class="radio-hidden" />
              <span>Hadir</span>
            </label>
            <label class="radio-label" :class="{ 'is-selected': attendance === 'absen' }">
              <input type="radio" value="absen" v-model="attendance" class="radio-hidden" />
              <span>Berhalangan</span>
            </label>
          </div>
        </div>

        <div v-if="attendance === 'hadir'" class="form-group slide-fade">
          <label for="guests">Jumlah Tamu</label>
          <select id="guests" v-model="guestCount" class="form-input">
            <option :value="1">1 Orang</option>
            <option :value="2">2 Orang</option>
            <option :value="3">3 Orang</option>
            <option :value="4">4 Orang</option>
            <option :value="5">5 Orang</option>
          </select>
        </div>

        <div class="form-group">
          <label for="message">Ucapan & Doa Restu</label>
          <textarea 
            id="message" 
            v-model="message" 
            placeholder="Tuliskan ucapan selamat dan doa restu Anda..." 
            rows="3" 
            required 
            class="form-input text-area"
          ></textarea>
        </div>

        <button type="submit" class="submit-btn" :disabled="isSubmitted">
          <span v-if="!isSubmitted">Kirim Konfirmasi</span>
          <span v-else class="success-msg">✓ Terkirim! Terima kasih</span>
        </button>
      </form>
    </div>

    <!-- Wishes List / Guestbook -->
    <div class="wishes-wrapper">
      <h3 class="wishes-title">Buku Ucapan ({{ wishes.length }})</h3>
      
      <div class="wishes-scroll-box">
        <div v-for="(wish, index) in wishes" :key="index" class="wish-item glass-panel">
          <div class="wish-header">
            <!-- User Initial Avatar -->
            <div class="wish-avatar">
              {{ getInitials(wish.name) }}
            </div>
            
            <!-- User Details -->
            <div class="wish-meta">
              <h4 class="wish-name">{{ wish.name }}</h4>
              <div class="wish-status-wrap">
                <span class="wish-time">{{ wish.date }}</span>
                <span :class="['attendance-badge', wish.attendance === 'hadir' ? 'badge-hadir' : 'badge-absen']">
                  {{ wish.attendance === 'hadir' ? `Hadir (${wish.guestCount} org)` : 'Absen' }}
                </span>
              </div>
            </div>
          </div>
          <p class="wish-message">"{{ wish.message }}"</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rsvp-wrapper {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

.rsvp-card {
  padding: 24px;
  border-radius: 20px;
  border-color: var(--color-border);
}

.section-subtitle {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-primary-dark);
  text-align: center;
  margin-bottom: 6px;
}

.section-desc {
  font-size: 0.8rem;
  color: var(--color-text-light);
  text-align: center;
  margin-bottom: 24px;
}

.rsvp-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  letter-spacing: 0.5px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background-color: rgba(255, 255, 255, 0.6);
  color: var(--color-text-dark);
  font-family: var(--font-sans);
  font-size: 0.85rem;
  transition: all 0.3s ease;
  outline: none;
}

.form-input:focus {
  border-color: var(--color-primary);
  background-color: #fff;
  box-shadow: 0 0 0 3px rgba(78, 110, 88, 0.1);
}

.text-area {
  resize: none;
}

/* Radio Group */
.radio-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.radio-label {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.3s ease;
  color: var(--color-text-light);
}

.radio-hidden {
  display: none;
}

.radio-label.is-selected {
  border-color: var(--color-primary);
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
  font-weight: 600;
}

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  background-color: var(--color-primary);
  color: white;
  font-weight: 600;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(78, 110, 88, 0.2);
  margin-top: 10px;
}

.submit-btn:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: 0 6px 15px rgba(78, 110, 88, 0.3);
}

.submit-btn:disabled {
  background-color: #a4b3a9;
  box-shadow: none;
  cursor: not-allowed;
}

.success-msg {
  animation: fadeIn 0.5s ease;
}

/* Wishes Feed */
.wishes-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wishes-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--color-primary-dark);
  font-weight: 600;
  border-left: 3px solid var(--color-accent);
  padding-left: 10px;
}

.wishes-scroll-box {
  max-height: 320px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 6px;
  /* Scrollbar */
  scrollbar-width: thin;
  scrollbar-color: var(--color-primary-light) transparent;
}

.wishes-scroll-box::-webkit-scrollbar {
  width: 4px;
}

.wishes-scroll-box::-webkit-scrollbar-track {
  background: transparent;
}

.wishes-scroll-box::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 10px;
}

.wish-item {
  padding: 16px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  border-color: rgba(197, 168, 128, 0.15);
}

.wish-header {
  display: flex;
  gap: 12px;
  align-items: center;
}

.wish-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: var(--color-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.85rem;
  box-shadow: var(--shadow-sm);
  flex-shrink: 0;
}

.wish-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-grow: 1;
}

.wish-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-primary-dark);
}

.wish-status-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.wish-time {
  font-size: 0.65rem;
  color: var(--color-text-light);
}

.attendance-badge {
  font-size: 0.6rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 10px;
  letter-spacing: 0.3px;
}

.badge-hadir {
  background-color: rgba(78, 110, 88, 0.12);
  color: var(--color-primary-dark);
}

.badge-absen {
  background-color: #ededed;
  color: #7a7a7a;
}

.wish-message {
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--color-text-dark);
  font-style: italic;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
