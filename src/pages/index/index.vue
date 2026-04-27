<script setup lang="ts">
import { catergorypane, gethomebanner } from '@/services/home'
import CustomNavbar from './components/CustomNavbar.vue'
import Swaiper from '@/components/swaiper.vue'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import type { BannerItem, categoryitem } from '@/types/home'
import Categorypane from './components/categorypane.vue'
import Xtsguesslike from '@/components/Xtsguesslike.vue'
import type { XtxGuessInstance } from '@/types/component'
import Pageskeleton from './components/pageskeleton.vue'
// 是否在加载中
const isloading = ref(true)
onLoad(() => {
  isloading.value = true
  Promise.all([gethomebannerdata(), getcategorypane()]).then(() => {
    isloading.value = false
  })
})
const bannerlist = ref<BannerItem[]>([])
const gethomebannerdata = async () => {
  const res = await gethomebanner()
  console.log(res)
  bannerlist.value = res.result
}
const categorylist = ref<categoryitem[]>([])
const getcategorypane = () => {
  catergorypane()
    .then((data) => {
      console.log(data)
      categorylist.value = data.result
    })
    .catch((error) => {
      console.log(error)
    })
}
const hasmore = ref<boolean>(true)
const guessref = ref<XtxGuessInstance>()
const onscrolltolower = async () => {
  if (!hasmore.value) return
  if (guessref.value && typeof guessref.value.getmore === 'function') {
    hasmore.value = (await guessref.value.getmore()) ?? true
  }
}
const resetPage = () => {
  hasmore.value = true
  guessref.value?.reset()
}
// 下拉刷新的状态
const isTriggered = ref(false)
// 监听 @refresherrefresh 事件，判断用户是否执行了下拉操作
const onRefresherrefresh = () => {
  isTriggered.value = true
  // 模拟数据刷新完成后，重置下拉状态
  Promise.all([gethomebannerdata(), getcategorypane(), resetPage()]).then(() => {
    isTriggered.value = false
  })
}
</script>

<template>
  <CustomNavbar />
  <scroll-view
    scroll-y
    class="scroll-view"
    @scrolltolower="onscrolltolower"
    refresher-enabled
    @refresherrefresh="onRefresherrefresh"
    :refresher-triggered="isTriggered"
  >
    <Pageskeleton v-if="isloading"></Pageskeleton>
    <template v-else>
      <Swaiper :list="bannerlist"></Swaiper>
      <categorypane :list="categorylist" />
      <Xtsguesslike ref="guessref" :hasmore="hasmore" />
    </template>
  </scroll-view>
</template>

<style lang="scss">
page {
  background-color: #f7f7f7;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.scroll-view {
  flex: 1;
}
</style>
