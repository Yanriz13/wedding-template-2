<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  targetDate: {
    type: String,
    required: true // Format: "YYYY-MM-DDTHH:mm:ss"
  }
})

const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)
const isExpired = ref(false)
let timerInterval = null

const calculateTime = () => {
  const target = new Date(props.targetDate).getTime()
  const now = new Date().getTime()
  const difference = target - now

  if (difference <= 0) {
    isExpired.value = true
    clearInterval(timerInterval)
    return
  }

  days.value = Math.floor(difference / (1000 * 60 * 60 * 24))
  hours.value = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  minutes.value = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
  seconds.value = Math.floor((difference % (1000 * 60)) / 1000)
}

const formatNumber = (num) => {
  return num.toString().padStart(2, '0')
}

onMounted(() => {
  calculateTime()
  timerInterval = setInterval(calculateTime, 1000)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>

<template>
  <div class="countdown-section">
    <div v-if="!isExpired" class="timer-container">
      <!-- Days -->
      <div class="timer-card glass-panel">
        <span class="timer-number">{{ formatNumber(days) }}</span>
        <span class="timer-label">Hari</span>
      </div>
      <!-- Hours -->
      <div class="timer-card glass-panel">
        <span class="timer-number">{{ formatNumber(hours) }}</span>
        <span class="timer-label">Jam</span>
      </div>
      <!-- Minutes -->
      <div class="timer-card glass-panel">
        <span class="timer-number">{{ formatNumber(minutes) }}</span>
        <span class="timer-label">Menit</span>
      </div>
      <!-- Seconds -->
      <div class="timer-card glass-panel">
        <span class="timer-number">{{ formatNumber(seconds) }}</span>
        <span class="timer-label">Detik</span>
      </div>
    </div>
    
    <div v-else class="timer-expired glass-panel">
      <p class="expired-text">Hari Bahagia Telah Tiba!</p>
    </div>
  </div>
</template>

<style scoped>
.countdown-section {
  width: 100%;
  padding: 10px 0;
  display: flex;
  justify-content: center;
}

.timer-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  width: 100%;
  max-width: 340px;
}

.timer-card {
  padding: 12px 6px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}

.timer-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
}

.timer-number {
  font-family: var(--font-sans);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  line-height: 1.2;
}

.timer-label {
  font-family: var(--font-serif);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-light);
  margin-top: 4px;
}

.timer-expired {
  padding: 16px 32px;
  border-radius: 12px;
  text-align: center;
  border-color: var(--color-accent);
}

.expired-text {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-primary-dark);
}
</style>
