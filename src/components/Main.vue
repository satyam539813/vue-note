<template>
  <main :class="['min-h-screen', isDark ? 'bg-gray-900' : 'bg-gray-100']">
    <AppHeader
        :search-query="searchQuery"
        @update:searchQuery="searchQuery = $event"
        @toggleDarkMode="toggleDarkMode"
        @createCard="createNewCard"
    />
    <BackgroundGrid :is-dark="isDark" />
    <div ref="containerRef" class="relative w-full h-screen">
      <UserCursor
          v-for="user in activeUsers"
          :key="user.id"
          :user="user"
      />
      <NoteCard
          v-for="card in filteredCards"
          :key="card.id"
          :card="card"
          :isEditing="editingCard === card.id"
          @startEditing="startEditing"
          @stopEditing="stopEditing"
          @startDrag="handleStartDrag"
      />
    </div>
    <EmptyState v-if="cards.length === 0" />
    <CollaborationPanel
        v-if="showCollabPanel"
        :active-users="activeUsers"
        @close="showCollabPanel = false"
        @shareRoom="shareRoom"
    />
    <NotificationToast
        v-for="n in notifications"
        :key="n.id"
        :notification="n"
        @dismiss="dismissNotification"
    />
  </main>
</template>

<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import BackgroundGrid from './components/BackgroundGrid.vue'
import NoteCard from './components/NoteCard.vue'
import EmptyState from './components/EmptyState.vue'
import CollaborationPanel from './components/CollaborationPanel.vue'
import UserCursor from './components/UserCursor.vue'
import NotificationToast from './components/NotificationToast.vue'

// Import your existing script logic here...
</script>
