<template>
  <div class="fixed bottom-6 right-6 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-80 z-50">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-semibold text-lg text-gray-800 dark:text-gray-200">
        Collaboration
      </h3>
      <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600 text-xl"
      >
        ×
      </button>
    </div>

    <!-- Connection Status -->
    <div class="mb-4 p-3 rounded-lg border" :class="statusClasses">
      <div class="flex items-center gap-2 mb-2">
        <div
            class="w-3 h-3 rounded-full"
            :class="statusDotColor"
        ></div>
        <span class="font-medium">{{ statusText }}</span>
      </div>
      <p class="text-xs opacity-75">
        {{ statusDescription }}
      </p>
    </div>

    <!-- Room Info -->
    <div class="mb-4">
      <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
        Room ID
      </label>
      <div class="flex gap-2">
        <input
            :value="roomId"
            readonly
            class="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-mono"
        />
        <button
            @click="copyRoomId"
            class="px-3 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 rounded-lg transition-colors"
            title="Copy Room ID"
        >
          📋
        </button>
      </div>
    </div>

    <!-- Share Button -->
    <button
        @click="$emit('shareRoom')"
        class="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded-lg transition-colors mb-4"
    >
      📤 Share Room Link
    </button>

    <!-- Active Users -->
    <div class="mb-4">
      <h4 class="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
        Active Users ({{ activeUsers.length }})
      </h4>
      <div class="space-y-2 max-h-32 overflow-y-auto">
        <div
            v-for="user in activeUsers"
            :key="user.id"
            class="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
        >
          <div
              class="w-3 h-3 rounded-full"
              :style="{ backgroundColor: user.color }"
          ></div>
          <span class="text-sm text-gray-700 dark:text-gray-300 flex-1">
            {{ user.name }}
          </span>
          <span class="text-xs text-gray-500 dark:text-gray-400">
            {{ getLastSeenText(user.lastSeen) }}
          </span>
        </div>
      </div>
      <div v-if="activeUsers.length === 0" class="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
        No other users online
      </div>
    </div>

    <!-- Settings -->
    <div class="border-t border-gray-200 dark:border-gray-700 pt-3">
      <h4 class="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
        Settings
      </h4>
      <div class="space-y-2">
        <label class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <input
              v-model="showCursors"
              type="checkbox"
              class="rounded"
          />
          Show user cursors
        </label>
        <label class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <input
              v-model="soundEnabled"
              type="checkbox"
              class="rounded"
          />
          Sound notifications
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  activeUsers: Array,
  roomId: String,
  isOnline: Boolean,
  connectionStatus: String
})

const emit = defineEmits(['close', 'shareRoom'])

const showCursors = ref(true)
const soundEnabled = ref(false)

const statusClasses = computed(() => {
  const base = 'border-l-4 '
  switch (props.connectionStatus) {
    case 'connected':
      return base + 'border-green-400 bg-green-50 dark:bg-green-900/20'
    case 'connecting':
      return base + 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20'
    default:
      return base + 'border-red-400 bg-red-50 dark:bg-red-900/20'
  }
})

const statusDotColor = computed(() => {
  switch (props.connectionStatus) {
    case 'connected':
      return 'bg-green-400'
    case 'connecting':
      return 'bg-yellow-400 animate-pulse'
    default:
      return 'bg-red-400'
  }
})

const statusText = computed(() => {
  switch (props.connectionStatus) {
    case 'connected':
      return 'Connected'
    case 'connecting':
      return 'Connecting...'
    default:
      return 'Disconnected'
  }
})

const statusDescription = computed(() => {
  if (!props.isOnline) {
    return 'You are offline. Changes will sync when reconnected.'
  }
  switch (props.connectionStatus) {
    case 'connected':
      return 'Real-time collaboration is active'
    case 'connecting':
      return 'Attempting to connect to collaboration server'
    default:
      return 'Unable to connect to collaboration server'
  }
})

const getLastSeenText = (timestamp) => {
  const now = Date.now()
  const diff = now - timestamp

  if (diff < 5000) return 'now'
  if (diff < 60000) return `${Math.floor(diff / 1000)}s ago`
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  return `${Math.floor(diff / 3600000)}h ago`
}

const copyRoomId = async () => {
  try {
    await navigator.clipboard.writeText(props.roomId)
    // Could emit an event for showing a toast notification
  } catch (err) {
    console.error('Failed to copy room ID:', err)
  }
}
</script>