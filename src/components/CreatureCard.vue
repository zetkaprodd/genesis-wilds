<script setup lang="ts">
import { computed } from 'vue'
import type { Creature } from '../types/Creature'

const props = defineProps<{ creature: Creature }>()

const moodLabel = computed(() => {
  if (props.creature.mood < -5) return '😡 Hostile'
  if (props.creature.mood < 0) return '😕 Méfiant'
  if (props.creature.mood < 5) return '🙂 Calme'
  return '😄 Fidèle'
})
</script>

<template>
  <div class="creature-card">
    <h2>{{ creature.name }} (Lvl {{ creature.level }})</h2>
    <p>📛 Type : {{ creature.type }}</p>
    <p>❤️ Santé : {{ creature.health }}</p>
    <p>🍗 Faim : {{ creature.hunger }}</p>
    <p>⚡ Énergie : {{ creature.energy }}</p>
    <p>🧠 Humeur : {{ moodLabel }}</p>
  </div>
</template>

<style scoped>
.creature-card {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 10px;
  width: 250px;
  background: #fafafa;
  color: black;
}
</style>
