<template>
  <div
    class="absolute rounded-xl select-none transition-all duration-300 ease-out group shadow-lg hover:shadow-xl border"
    :class="cardClasses"
    :style="cardStyle"
    @mousedown="$emit('start-drag', card, $event)"
    @click="$emit('bring-to-front', card)"
  >
    <div class="absolute -top-2 -right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
      <div class="relative">
        <button
          class="bg-gray-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-gray-500 transition-colors"
          @click.stop="isColorPickerOpen = !isColorPickerOpen"
          title="Change color"
        >
          🎨
        </button>
        <div
          v-if="isColorPickerOpen"
          class="absolute top-8 right-0 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-lg z-50 flex gap-1"
          @click.stop
        >
          <div
            v-for="color in colorOptions"
            :key="color.name"
            @click="changeColor(color)"
            class="w-5 h-5 rounded-full cursor-pointer border hover:scale-110 transition-transform"
            :class="[color.bg, color.border]"
          ></div>
        </div>
      </div>
      
      <button
        class="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
        @click.stop="$emit('delete', card.id)"
        title="Delete note"
      >
        ×
      </button>
    </div>

    <div
      class="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-0 group-hover:opacity-50 transition-opacity"
      @mousedown.stop="$emit('start-resize', $event, card)"
      title="Resize"
    >
      <div class="absolute bottom-1 right-1 w-0 h-0 border-l-2 border-b-2 border-current"></div>
      <div class="absolute bottom-0.5 right-0.5 w-0 h-0 border-l-2 border-b-2 border-current"></div>
    </div>

    <div class="p-4 pr-8 pb-8 h-full flex flex-col">
      <textarea
        v-if="isEditing"
        :value="card.text"
        @input="$emit('update-text', ($event.target as HTMLTextAreaElement).value)"
        @blur="$emit('stop-editing')"
        @keydown.enter.ctrl.prevent="$emit('stop-editing')"
        @keydown.escape.prevent="$emit('stop-editing')"
        @click.stop
        ref="editTextarea"
        class="w-full bg-transparent border-none outline-none resize-none font-medium text-sm leading-relaxed flex-1"
        :class="card.color.text"
        placeholder="Write your note here..."
        spellcheck="false"
      ></textarea>
      <div
        v-else
        @dblclick.stop="startEditing"
        class="whitespace-pre-wrap font-medium text-sm leading-relaxed cursor-text flex-1 min-h-12"
        title="Double-click to edit"
      >
        {{ card.text || 'Click to edit...' }}
      </div>
      
      <div class="flex justify-between items-center mt-auto pt-2 border-t border-current border-opacity-20">
        <p class="text-xs opacity-70">{{ formatDate(card.date) }}</p>
        <p class="text-xs opacity-50">{{ card.text.length }} chars</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, watch } from 'vue';
import type { Card, ColorOption } from '../types';

const props = defineProps<{
  card: Card;
  isDark: boolean;
  isEditing: boolean;
  isHighlighted: boolean;
  colorOptions: ColorOption[];
}>();

const emit = defineEmits<{
  (e: 'delete', id: string): void;
  (e: 'update-text', text: string): void;
  (e: 'change-color', card: Card, color: ColorOption): void;
  (e: 'start-editing', id: string): void;
  (e: 'stop-editing'): void;
  (e: 'start-drag', card: Card, event: MouseEvent): void;
  (e: 'start-resize', event: MouseEvent, card: Card): void;
  (e: 'bring-to-front', card: Card): void;
}>();

const isColorPickerOpen = ref(false);
const editTextarea = ref<HTMLTextAreaElement | null>(null);

const cardStyle = computed(() => ({
  left: props.card.x + 'px',
  top: props.card.y + 'px',
  width: props.card.width + 'px',
  height: props.card.height + 'px',
  zIndex: props.card.zIndex,
}));

const cardClasses = computed(() => [
  props.card.color.bg,
  props.card.color.text,
  props.card.color.border,
  props.isHighlighted ? 'ring-2 ring-teal-400' : '',
  props.isDark ? 'shadow-gray-800/50' : 'shadow-gray-300/50',
  props.isEditing ? 'ring-2 ring-blue-400' : ''
]);

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const startEditing = () => {
  isColorPickerOpen.value = false;
  emit('start-editing', props.card.id);
};

const changeColor = (color: ColorOption) => {
  emit('change-color', props.card, color);
  isColorPickerOpen.value = false;
};

watch(() => props.isEditing, (isEditing) => {
  if (isEditing) {
    nextTick(() => {
      editTextarea.value?.focus();
      editTextarea.value?.setSelectionRange(props.card.text.length, props.card.text.length);
    });
  }
});

watch(isColorPickerOpen, (isOpen) => {
  if (isOpen) {
    const close = () => {
      isColorPickerOpen.value = false;
      document.removeEventListener('click', close);
    };
    // Use timeout to prevent immediate closing due to event bubbling
    setTimeout(() => document.addEventListener('click', close), 0);
  }
});
</script>

<style scoped>
textarea {
  font-family: inherit;
  line-height: inherit;
}
textarea::placeholder {
  opacity: 0.6;
}
.cursor-se-resize {
  cursor: se-resize;
}
</style>
