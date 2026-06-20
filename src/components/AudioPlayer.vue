<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  url: {
    type: String,
    default: 'https://archive.org/download/westlifebeautifulinwhite_201911/Westlife%20-%20Beautiful%20in%20White.mp3'
  }
})

const isPlaying = ref(false)
let audio = null

watch(() => props.url, (newUrl) => {
  if (audio) {
    audio.pause()
    audio = null
  }
  initAudio()
  if (isPlaying.value) {
    playMusic()
  }
})

const playMusic = () => {
  if (!audio) {
    initAudio()
  }
  
  audio.play()
    .then(() => {
      isPlaying.value = true
    })
    .catch((err) => {
      console.warn('Audio play failed:', err)
    })
}

const togglePlay = () => {
  if (!audio) {
    initAudio()
  }
  
  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
  } else {
    playMusic()
  }
}

const initAudio = () => {
  audio = new Audio(props.url)
  audio.loop = true
  audio.volume = 0.5
}

onMounted(() => {
  initAudio()
})

onUnmounted(() => {
  if (audio) {
    audio.pause()
    audio = null
  }
})

// Expose the playMusic method so parent can trigger it in the click handler
defineExpose({
  playMusic
})
</script>

<template>
  <div class="audio-control-wrapper is-active">
    <button 
      class="audio-btn" 
      :class="{ 'is-playing': isPlaying }"
      @click="togglePlay"
      title="Putar/Jeda Musik"
    >
      <!-- Vinyl outline -->
      <div class="vinyl-disc">
        <div class="vinyl-label">
          <div class="vinyl-center"></div>
        </div>
      </div>
      <!-- Musical Notes Icon -->
      <div class="notes-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
      </div>
    </button>
  </div>
</template>

<style scoped>
.audio-control-wrapper {
  position: absolute;
  bottom: 84px; /* Shifted up slightly to clear the new footbar */
  right: 20px;
  z-index: 95;
  transition: all 0.3s ease;
}

.audio-btn {
  position: relative;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background-color: var(--color-glass);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--color-glass-border);
  box-shadow: var(--shadow-md);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.audio-btn:hover {
  transform: scale(1.08);
  border-color: var(--color-accent);
}

.vinyl-disc {
  position: absolute;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: radial-gradient(circle, #333 40%, #111 100%);
  border: 1px solid #000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    inset 0 0 0 1px rgba(255,255,255,0.05),
    inset 0 0 0 3px rgba(0,0,0,0.4),
    inset 0 0 0 5px rgba(255,255,255,0.03),
    inset 0 0 0 7px rgba(0,0,0,0.4);
}

.is-playing .vinyl-disc {
  animation: spinSlow 4s linear infinite;
}

.vinyl-label {
  width: 14px;
  height: 14px;
  background-color: var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vinyl-center {
  width: 3.5px;
  height: 3.5px;
  background-color: #faf8f5;
  border-radius: 50%;
}

.notes-icon {
  position: absolute;
  color: var(--color-accent);
  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.2));
  pointer-events: none;
}

.is-playing .notes-icon {
  animation: bounceNote 1s ease-in-out infinite alternate;
}

@keyframes bounceNote {
  from { transform: translateY(0); }
  to { transform: translateY(-3px); }
}
</style>
