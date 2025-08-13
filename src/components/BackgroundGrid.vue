<template>
  <div
      class="absolute inset-0 opacity-10 transition-opacity duration-500"
      :style="gridPattern"
      :class="{ 'opacity-5': isDark }"
  ></div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  isDark: Boolean
})

const gridPattern = computed(() => ({
  backgroundImage: `
    linear-gradient(${props.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 1px, transparent 1px),
    linear-gradient(90deg, ${props.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 1px, transparent 1px)
  `,
  backgroundSize: '20px 20px',
  backgroundPosition: '0 0, 0 0'
}))
</script>