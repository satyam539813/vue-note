<template>
  <div
      class="fixed top-20 right-4 z-50 max-w-sm"
      :class="toastClasses"
  >
    <div class="flex items-start gap-3 p-4 rounded-lg shadow-lg border backdrop-blur-sm">
      <!-- Icon -->
      <div class="flex-shrink-0">
        <div
            class="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold"
            :class="iconBgColor"
        >
          {{ iconText }}
        </div>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
          {{ notification.message }}
        </p>
        <div class="mt-1 flex items-center gap-2">
          <div
              class="h-1 bg-gray-200 dark:bg-gray-700 rounded-full flex-1 overflow-hidden"
              v-if="showProgress"
          >
            <div
                class="h-full transition-all duration-100 ease-linear"
                :class="progressBarColor"
                :style="{ width: progress + '%' }"
            ></div>
          </div>
        </div>
      </div>

      <!-- Close button -->
      <button
          @click="$emit('dismiss', notification.id)"
          class="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'

const props = defineProps({
  notification: Object
})

const emit = defineEmits(['dismiss'])

const progress = ref(100)
const showProgress = computed(() => props.notification.duration > 0)

const toastClasses = computed(() => {
  const base = 'animate-slide-in-right '
  switch (props.notification.type) {
    case 'success':
      return base + 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'
    case 'error':
      return base + 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
    case 'warning':
      return base + 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-700'
    default:
      return base + 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
  }
})

const iconBgColor = computed(() => {
  switch (props.notification.type) {
    case 'success':
      return 'bg-green-500'
    case 'error':
      return 'bg-red-500'
    case 'warning':
      return 'bg-yellow-500'
    default:
      return 'bg-blue-500'
  }
})

const iconText = computed(() => {
  switch (props.notification.type) {
    case 'success':
      return '✓'
    case 'error':
      return '✗'
    case 'warning':
      return '⚠'
    default:
      return 'ℹ'
  }
})

const progressBarColor = computed(() => {
  switch (props.notification.type) {
    case 'success':
      return 'bg-green-500'
    case 'error':
      return 'bg-red-500'
    case 'warning':
      return 'bg-yellow-500'
    default:
      return 'bg-blue-500'
  }
})

onMounted(() => {
  if (props.notification.duration > 0) {
    const startTime = Date.now()
    const duration = props.notification.duration

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, duration - elapsed)
      progress.value = (remaining / duration) * 100

      if (remaining > 0) {
        requestAnimationFrame(updateProgress)
      }
    }

    requestAnimationFrame(updateProgress)
  }
})
</script>

<style scoped>
@keyframes slide-in-right {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-in-right {
  animation: slide-in-right 0.3s ease-out;
}
</style>