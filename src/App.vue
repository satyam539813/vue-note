<template>
  <main :class="['min-h-screen relative overflow-hidden', isDark ? 'bg-gray-900' : 'bg-gray-100']">
    <TheHeader
      v-model:searchQuery="searchQuery"
      v-model:selectedColor="selectedColor"
      :is-dark="isDark"
      :note-count="filteredCards.length"
      :color-options="colorOptions"
      @add-note="createNewCard"
      @toggle-dark="isDark = !isDark"
    />

    <div class="absolute inset-0 opacity-10" :style="gridPattern"></div>

    <div 
      ref="containerRef"
      class="relative w-full h-screen pt-20 pb-4 px-4"
      @dblclick="createCardAtPosition"
    >
      <transition-group name="card" tag="div">
        <NoteCard
          v-for="card in filteredCards"
          :key="card.id"
          :card="card"
          :is-dark="isDark"
          :is-editing="editingCardId === card.id"
          :is-highlighted="isHighlighted(card)"
          :color-options="colorOptions"
          @delete="deleteCard"
          @update-text="text => card.text = text"
          @change-color="(c, color) => c.color = color"
          @start-editing="startEditing"
          @stop-editing="stopEditing"
          @start-drag="handleCardMouseDown"
          @start-resize="startResize"
          @bring-to-front="bringToFront"
        />
      </transition-group>
    </div>

    <Instructions v-if="cards.length === 0" :is-dark="isDark" />
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useStorage, useDark } from "@vueuse/core";
import TheHeader from './components/TheHeader.vue';
import NoteCard from './components/NoteCard.vue';
import Instructions from './components/Instructions.vue';
import type { Card, ColorOption } from './types';

// Reactive state
const isDark = useDark();
const containerRef = ref<HTMLElement | null>(null);
const editingCardId = ref<string | null>(null);
const searchQuery = ref("");
const maxZIndex = ref(1);

// Dragging state
const dragCard = ref<Card | null>(null);
const dragOffset = ref({ x: 0, y: 0 });

// Color options
const colorOptions: ColorOption[] = [
  { name: "yellow", bg: "bg-yellow-200 dark:bg-yellow-300", text: "text-yellow-900", border: "border-yellow-300" },
  { name: "blue", bg: "bg-blue-200 dark:bg-blue-300", text: "text-blue-900", border: "border-blue-300" },
  { name: "green", bg: "bg-green-200 dark:bg-green-300", text: "text-green-900", border: "border-green-300" },
  { name: "pink", bg: "bg-pink-200 dark:bg-pink-300", text: "text-pink-900", border: "border-pink-300" },
  { name: "purple", bg: "bg-purple-200 dark:bg-purple-300", text: "text-purple-900", border: "border-purple-300" },
  { name: "orange", bg: "bg-orange-200 dark:bg-orange-300", text: "text-orange-900", border: "border-orange-300" },
  { name: "gray", bg: "bg-gray-200 dark:bg-gray-300", text: "text-gray-900", border: "border-gray-300" }
];
const selectedColor = ref<ColorOption>(colorOptions[0]);

// Persist cards
const cards = useStorage<Card[]>("enhanced-notes-cards-refactored", []);

// Computed properties
const filteredCards = computed(() => {
  if (!searchQuery.value) return cards.value;
  return cards.value.filter(card =>
    card.text.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const gridPattern = computed(() => ({
  backgroundImage: `linear-gradient(${isDark.value ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 1px, transparent 1px),
    linear-gradient(90deg, ${isDark.value ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 1px, transparent 1px)`,
  backgroundSize: '20px 20px'
}));

// Helper functions
const generateId = (): string => Math.random().toString(36).substr(2, 9);
const isHighlighted = (card: Card): boolean => searchQuery.value ? card.text.toLowerCase().includes(searchQuery.value.toLowerCase()) : false;
const getContainerBounds = () => {
  if (!containerRef.value) return { width: window.innerWidth, height: window.innerHeight };
  const rect = containerRef.value.getBoundingClientRect();
  return { width: rect.width, height: rect.height };
};
const constrainPosition = (x: number, y: number, width: number, height: number) => {
  const bounds = getContainerBounds();
  // Adjust for container padding
  const paddingX = 16;
  const paddingY = 16 + 80; // top padding + header
  return {
    x: Math.max(0, Math.min(x, bounds.width - width - (paddingX * 2))),
    y: Math.max(0, Math.min(y, bounds.height - height - (paddingY))),
  };
};

const addCard = (x: number, y: number) => {
  const cardWidth = 200;
  const cardHeight = 150;
  const constrained = constrainPosition(x, y, cardWidth, cardHeight);
  const newCard: Card = {
    id: generateId(),
    text: "",
    date: new Date().toISOString().split("T")[0],
    x: constrained.x,
    y: constrained.y,
    width: cardWidth,
    height: cardHeight,
    color: selectedColor.value,
    zIndex: ++maxZIndex.value,
  };
  cards.value.push(newCard);
  startEditing(newCard.id);
};

// Card management methods
const createNewCard = () => {
  const bounds = getContainerBounds();
  const cardWidth = 200;
  const cardHeight = 150;
  const x = (bounds.width - cardWidth) / 2 + (Math.random() - 0.5) * 100;
  const y = (bounds.height - cardHeight) / 2 + (Math.random() - 0.5) * 100;
  addCard(x, y);
};

const createCardAtPosition = (event: MouseEvent) => {
  if (editingCardId.value || (event.target as HTMLElement) !== containerRef.value) return;
  const rect = containerRef.value?.getBoundingClientRect();
  if (!rect) return;
  addCard(event.clientX - rect.left - 100, event.clientY - rect.top - 75);
};

const deleteCard = (cardId: string) => {
  cards.value = cards.value.filter(c => c.id !== cardId);
};

const bringToFront = (card: Card) => {
  if (card.zIndex < maxZIndex.value) {
    card.zIndex = ++maxZIndex.value;
  }
};

// Editing
const startEditing = (cardId: string) => { editingCardId.value = cardId; };
const stopEditing = () => { editingCardId.value = null; };

// Dragging
const handleCardMouseDown = (card: Card, event: MouseEvent) => {
  if (editingCardId.value === card.id) return;
  bringToFront(card);
  dragCard.value = card;
  const cardElement = (event.currentTarget as HTMLElement).parentElement as HTMLElement;
  const rect = cardElement.getBoundingClientRect();
  const containerRect = containerRef.value!.getBoundingClientRect();
  dragOffset.value = {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
  event.preventDefault();
};

const handleMouseMove = (event: MouseEvent) => {
  if (dragCard.value && containerRef.value) {
    const rect = containerRef.value.getBoundingClientRect();
    const x = event.clientX - rect.left - dragOffset.value.x;
    const y = event.clientY - rect.top - dragOffset.value.y;
    const constrained = constrainPosition(x, y, dragCard.value.width, dragCard.value.height);
    dragCard.value.x = constrained.x;
    dragCard.value.y = constrained.y;
  }
};
const handleMouseUp = () => { dragCard.value = null; };

// Resizing
const startResize = (event: MouseEvent, card: Card) => {
  const startX = event.clientX;
  const startY = event.clientY;
  const startWidth = card.width;
  const startHeight = card.height;
  
  const resize = (e: MouseEvent) => {
    const newWidth = Math.max(150, startWidth + (e.clientX - startX));
    const newHeight = Math.max(120, startHeight + (e.clientY - startY));
    const bounds = getContainerBounds();
    card.width = Math.min(newWidth, bounds.width - card.x - 32);
    card.height = Math.min(newHeight, bounds.height - card.y - 96);
  };
  
  const stopResize = () => {
    document.removeEventListener("mousemove", resize);
    document.removeEventListener("mouseup", stopResize);
  };
  
  document.addEventListener("mousemove", resize);
  document.addEventListener("mouseup", stopResize);
};

// Lifecycle
onMounted(() => {
  maxZIndex.value = Math.max(1, ...cards.value.map(c => c.zIndex || 1));
  document.addEventListener("mousemove", handleMouseMove);
  document.addEventListener("mouseup", handleMouseUp);
});

onUnmounted(() => {
  document.removeEventListener("mousemove", handleMouseMove);
  document.removeEventListener("mouseup", handleMouseUp);
});

</script>

<style>
/* Card transitions */
.card-enter-active { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
.card-enter-from { opacity: 0; transform: scale(0.8) rotate(-5deg); }
.card-leave-active { transition: all 0.3s cubic-bezier(0.32, 0, 0.67, 0); }
.card-leave-to { opacity: 0; transform: scale(0.8) translateY(-20px); }
.card-move { transition: transform 0.3s ease; }
</style>
