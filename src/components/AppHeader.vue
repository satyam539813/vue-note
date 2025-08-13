<template>
  <header class="flex justify-between items-center absolute top-0 inset-x-0 p-4 z-50 bg-opacity-90 backdrop-blur-sm"
          :class="isDark ? 'bg-gray-900' : 'bg-gray-100'">
    <div class="flex items-center gap-4">
      <h1 class="bg-teal-500 rounded-md px-3 py-2 text-white font-semibold">Notes</h1>

      <!-- Search -->
      <div class="relative">
        <input
            :value="searchQuery"
            @input="$emit('update:searchQuery', $event.target.value)"
            type="text"
            placeholder="Search notes... (Ctrl+K)"
            class="px-3 py-2 rounded-lg border text-sm w-48 transition-all focus:w-64 focus:ring-2 focus:ring-teal-400"
            :class="isDark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
        />
        <span
            v-if="searchQuery"
            @click="$emit('clearSearch')"
            class="absolute right-2 top-2 cursor-pointer text-gray-400 hover:text-gray-600 text-lg"
        >
          ×
        </span>
      </div>
    </div>

    <div class="flex gap-2 items-center">
      <!-- Color palette -->
      <div class="flex gap-1">
        <div
            v-for="color in colorOptions"
            :key="color.name"
            @click="$emit('update:selectedColor', color)"
            class="w-6 h-6 rounded-full cursor-pointer border-2 transition-all hover:scale-110"
            :class="[
            color.bg,
            selectedColor.name === color.name
              ? 'border-gray-800 dark:border-gray-200'
              : 'border-transparent'
          ]"
            :title="`${color.name} theme`"
        ></div>
      </div>

      <!-- Connection status -->
      <div class="flex items-center gap-2">
        <div
            class="w-2 h-2 rounded-full transition-colors"
            :class="{
            'bg-green-500': connectionStatus === 'connected',
            'bg-yellow-500': connectionStatus === 'connecting',
            'bg-red-500': connectionStatus === 'disconnected'
          }"
            :title="`Connection: ${connectionStatus}`"
        ></div>
        <span class="text-xs" :class="isDark ? 'text-gray-300' : 'text-gray-600'">
          {{ isOnline ? 'Online' : 'Offline' }}
        </span>
      </div>

      <!-- Stats -->
      <div class="text-sm px-2 py-1 rounded bg-opacity-50"
           :class="isDark ? 'text-gray-300 bg-gray-800' : 'text-gray-600 bg-gray-200'">
        {{ notesCount }} notes
      </div>

      <!-- Undo/Redo -->
      <div class="flex gap-1">
        <button
            @click="$emit('undo')"
            :disabled="!canUndo"
            class="px-2 py-1 text-xs rounded transition-colors disabled:opacity-30"
            :class="isDark ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
            title="Undo (Ctrl+Z)"
        >
          ↶
        </button>
        <button
            @click="$emit('redo')"
            :disabled="!canRedo"
            class="px-2 py-1 text-xs rounded transition-colors disabled:opacity-30"
            :class="isDark ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
            title="Redo (Ctrl+Y)"
        >
          ↷
        </button>
      </div>

      <!-- Dark mode toggle -->
      <button
          @click="$emit('toggleDarkMode')"
          class="bg-gray-700 text-white px-3 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        {{ isDark ? '☀️' : '🌙' }}
      </button>

      <!-- Add card -->
      <button
          @click="$emit('createCard')"
          class="bg-teal-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl hover:bg-teal-600 transition-all hover:scale-105"
          title="Add note"
      >
        +
      </button>
    </div>
  </header>
</template>

<script setup>
defineProps({
  searchQuery: String,
  selectedColor: Object,
  colorOptions: Array,
  notesCount: Number,
  isDark: Boolean,
  isOnline: Boolean,
  connectionStatus: String,
  roomId: String,
  canUndo: Boolean,
  canRedo: Boolean
})

defineEmits([
  'update:searchQuery',
  'update:selectedColor',
  'toggleDarkMode',
  'createCard',
  'clearSearch',
  'undo',
  'redo'
])
</script>