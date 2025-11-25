<script setup lang="ts">
import CreatureCard from '../components/CreatureCard.vue'
import type { Creature } from '../types/Creature'

const creatureTest: Creature = {
    id: 1,
    name: 'Flamix',
    type: 'feu',
    health: 80,
    hunger: 20,
    energy: 60,
    mood: 4,
    level: 1,
    evolutionStage: 0,
}


</script>

<template>
    <div class="game-view">
        <h1>Genesis Wilds</h1>
        <CreatureCard :creature="creatureTest" />
    </div>
</template>

<style scoped>
.game-view {
    padding: 2rem;
    display: flex;
    flex-direction: column;
gap: 1rem;
    font-family: sans-serif;
}
</style>