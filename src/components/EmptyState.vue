<template>
  <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div class="text-center p-8 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm max-w-md">
      <div class="mb-4 text-6xl">📝</div>
      <h2 class="text-2xl font-bold mb-2" :class="isDark ? 'text-gray-200' : 'text-gray-800'">
        Welcome to Collaborative Notes!
      </h2>
      <p class="text-sm opacity-70 mb-6 leading-relaxed">
        Create, organize, and collaborate on notes in real-time.<br>
        Start by creating your first note.
      </p>

      <div class="space-y-3 text-left">
        <div class="flex items-center gap-3 text-sm">
          <span class="w-8 h-8 bg-teal-500 text-white rounded-full flex items-center justify-center font-bold">+</span>
          <span>Click the + button to create a note</span>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <span class="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">👆</span>
          <span>Double-click anywhere to create a note</span>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <span class="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center">✏️</span>
          <span>Double-click text to edit</span>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <span class="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center">👥</span>
          <span>Share with others for collaboration</span>
        </div>
      </div>

      <div class="mt-6 p-3 rounded-lg bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-700">
        <p class="text-xs text-teal-700 dark:text-teal-300">
          💡 <strong>Pro tip:</strong> Use <kbd class="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">Ctrl+K</kbd> to search,
          <kbd class="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">Ctrl+Z</kbd> to undo
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isDark: Boolean
})
</script>

<style scoped>
kbd {
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}
</style>