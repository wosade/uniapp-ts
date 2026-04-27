import type { categoryitem, BannerItem, PageParams, GuessItem, PageResult } from '@/types/home'
import { http } from '@/utils/http'
export const gethomebanner = (distributionSite = 1) => {
  return http<BannerItem[]>({
    method: 'GET',
    url: '/home/banner',
    data: {
      distributionSite,
    },
  })
}
export const catergorypane = () => {
  return http<categoryitem[]>({
    method: 'GET',
    url: '/home/category/mutli',
  })
}
// src/services/home.ts
/**
 * 猜你喜欢-小程序
 */
export const getHomeGoodsGuessLikeAPI = (data?: PageParams) => {
  return http<PageResult<GuessItem>>({
    method: 'GET',
    url: '/home/goods/guessLike',
    data,
  })
}
