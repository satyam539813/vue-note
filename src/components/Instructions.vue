<template>
  <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div class="text-center p-8 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
      <p class="text-lg font-medium mb-2" :class="isDark ? 'text-gray-200' : 'text-gray-800'">
        Welcome to Notes!
      </p>
      <p class="text-sm opacity-70 mb-4">
        • Click the + button to create a note<br>
        • Double-click anywhere to create a note<br>
        • Double-click text to edit • Drag to move<br>
        • Drag bottom-right corner to resize
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  isDark: boolean;
}>();
</script>
