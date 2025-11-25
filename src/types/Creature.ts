export interface Creature {
  id: number
  name: string
  type: 'feu' | 'eau' | 'plante' | 'électrik'
  health: number
  hunger: number
  energy: number
  mood: number
  level: number
  evolutionStage: number
}