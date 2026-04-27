// types/components.d.ts
import XtxSwiper from '@/components/XtxSwiper.vue'
import Xtsguesslike from '@/components/Xtsguesslike.vue'

declare module 'vue' {
  export interface GlobalComponents {
    XtxSwiper: typeof XtxSwiper
    Xtsguesslike: typeof Xtsguesslike
  }
}

// 组件实例类型
export type XtxGuessInstance = InstanceType<typeof Xtsguesslike>
