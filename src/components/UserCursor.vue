<template>
  <div
      class="absolute pointer-events-none z-50 transition-all duration-100 ease-out"
      :style="cursorStyle"
  >
    <!-- Cursor -->
    <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        class="drop-shadow-lg"
    >
      <path
          d="M2 2L18 8L8 10L2 18Z"
          :fill="user.color"
          stroke="white"
          stroke-width="1"
      />
    </svg>

    <!-- User name label -->
    <div
        class="ml-5 -mt-1 px-2 py-1 rounded-md text-white text-xs font-medium whitespace-nowrap shadow-lg"
        :style="{ backgroundColor: user.color }"
    >
      {{ user.name }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: Object,
  isDark: Boolean
})

const cursorStyle = computed(() => ({
  left: props.user.cursor.x + 'px',
  top: props.user.cursor.y + 'px',
  transform: 'translate(-2px, -2px)'
}))
</script>