import {defineStore} from 'pinia'
import type { Creature } from '../types/Creature'

export const creatureStore = defineStore('CreatureStore', {
    state: () => ({
        creatures: [] as Creature[],
    }),
    actions: {
        initGame() {
            this.creatures = [{
                id: 1,
                name: 'Flamix',
                type: 'feu',
                health: 80,
                hunger: 20,
                energy: 60,
                mood: 4,
                level: 1,
                evolutionStage: 0,
            }]
        }
    },
})