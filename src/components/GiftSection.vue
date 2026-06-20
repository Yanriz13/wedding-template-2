<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  gift: {
    type: Object,
    default: null
  }
})

const copiedIndex = ref(-1)

const accounts = computed(() => {
  if (props.gift && props.gift.accountNumber) {
    return [
      {
        bankName: props.gift.bankName || 'Bank BCA',
        accountNumber: props.gift.accountNumber,
        accountHolder: props.gift.accountHolder || 'Mempelai',
        copied: copiedIndex.value === 0
      }
    ]
  }
  
  return [
    {
      bankName: 'Bank BCA',
      accountNumber: '8620987123',
      accountHolder: 'Yanuar Rizki',
      copied: copiedIndex.value === 0
    },
    {
      bankName: 'Bank Mandiri',
      accountNumber: '1370019283746',
      accountHolder: 'Elsa Novitasari',
      copied: copiedIndex.value === 1
    }
  ]
})

const copyToClipboard = (account, index) => {
  navigator.clipboard.writeText(account.accountNumber)
    .then(() => {
      copiedIndex.value = index
      setTimeout(() => {
        if (copiedIndex.value === index) {
          copiedIndex.value = -1
        }
      }, 2000)
    })
    .catch((err) => {
      console.error('Failed to copy text: ', err)
    })
}
</script>

<template>
  <div class="gift-container">
    <div class="gift-intro">
      <div class="gift-icon-wrap">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="gift-icon"><line x1="12" y1="2" x2="12" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
      </div>
      <h3 class="section-subtitle">Kado Digital</h3>
      <p class="section-desc">Bagi Bapak/Ibu/Saudara/i yang ingin mengirimkan tanda kasih, Anda dapat menyalurkannya secara cashless melalui rekening di bawah ini:</p>
    </div>

    <div class="cards-grid">
      <div v-for="(acc, index) in accounts" :key="index" class="bank-card glass-panel">
        <div class="bank-header">
          <span class="bank-name">{{ acc.bankName }}</span>
          <div class="chip"></div>
        </div>
        
        <div class="bank-body">
          <div class="acc-num-row">
            <span class="acc-number">{{ acc.accountNumber }}</span>
          </div>
          <span class="acc-holder">a.n. {{ acc.accountHolder }}</span>
        </div>

        <button 
          @click="copyToClipboard(acc, index)" 
          :class="['copy-btn', { 'copied': acc.copied }]"
        >
          <span v-if="!acc.copied" class="btn-content">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="copy-svg"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>
            Salin No. Rekening
          </span>
          <span v-else class="btn-content">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-svg"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Tersalin!
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gift-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.gift-intro {
  text-align: center;
  max-width: 90%;
}

.gift-icon-wrap {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
  box-shadow: var(--shadow-sm);
}

.gift-icon {
  animation: wobble 2s infinite ease-in-out;
}

@keyframes wobble {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-8deg); }
  75% { transform: rotate(8deg); }
}

.section-subtitle {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-primary-dark);
  margin-bottom: 6px;
}

.section-desc {
  font-size: 0.8rem;
  color: var(--color-text-light);
  line-height: 1.5;
}

.cards-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.bank-card {
  padding: 20px;
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  border-color: var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: transform 0.3s ease;
}

.bank-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
}

.bank-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(197, 168, 128, 0.08) 0%, rgba(197, 168, 128, 0) 70%);
  pointer-events: none;
}

.bank-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bank-name {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  letter-spacing: 0.5px;
}

.chip {
  width: 32px;
  height: 22px;
  background: linear-gradient(135deg, #dfc098 0%, #bca177 100%);
  border-radius: 4px;
  opacity: 0.8;
  position: relative;
}

.chip::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 8px;
  right: 8px;
  bottom: 4px;
  border: 1px solid rgba(255,255,255,0.2);
}

.bank-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.acc-num-row {
  display: flex;
  align-items: center;
}

.acc-number {
  font-family: var(--font-sans);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  letter-spacing: 1px;
}

.acc-holder {
  font-size: 0.75rem;
  color: var(--color-text-light);
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* Copy Button */
.copy-btn {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  font-size: 0.75rem;
  font-weight: 600;
  background-color: transparent;
  transition: all 0.3s ease;
}

.copy-btn:hover {
  background-color: var(--color-primary);
  color: white;
}

.copy-btn.copied {
  border-color: #3e7e55;
  color: white;
  background-color: #3e7e55;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.copy-svg, .check-svg {
  flex-shrink: 0;
}
</style>
