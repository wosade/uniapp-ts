import type Swaiper from './swaiper.vue'
// src/types/components.d.ts
declare module 'vue' {
  export interface GlobalComponents {
    Swaiper: typeof Swaiper
  }
}
