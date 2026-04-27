<template name="skeleton">
  <view class="sk-container">
    <scroll-view :refresher-enabled="true" :scroll-y="true" class="scroll-view scroll-view">
      <view is="components/swaiper">
        <view class="carousel swaiper--carousel">
          <swiper :circular="true" :interval="3000" :current="0" :autoplay="false">
            <swiper-item
              style="
                position: absolute;
                width: 100%;
                height: 100%;
                transform: translate(0%, 0px) translateZ(0px);
              "
            >
              <navigator class="navigator swaiper--navigator" hover-class="none">
                <image class="image swaiper--image sk-image" mode="aspectFill"></image>
              </navigator>
            </swiper-item>
          </swiper>
          <view class="indicator swaiper--indicator">
            <text class="dot swaiper--dot active swaiper--active"></text>
            <text class="dot swaiper--dot"></text>
            <text class="dot swaiper--dot"></text>
            <text class="dot swaiper--dot"></text>
            <text class="dot swaiper--dot"></text>
          </view>
        </view>
      </view>
      <view is="pages/index/components/categorypane">
        <view class="category categorypane--category">
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-88 sk-text"
              >居家</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-776 sk-text"
              >锦鲤</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-931 sk-text"
              >服饰</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-311 sk-text"
              >母婴</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-895 sk-text"
              >个护</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-419 sk-text"
              >严选</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-587 sk-text"
              >数码</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-230 sk-text"
              >运动</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-918 sk-text"
              >杂项</text
            >
          </navigator>
          <navigator class="category-item categorypane--category-item" hover-class="none">
            <image class="icon categorypane--icon sk-image"></image>
            <text class="text categorypane--text sk-transparent sk-text-14-2857-309 sk-text"
              >品牌</text
            >
          </navigator>
        </view>
      </view>
      <view is="components/Xtsguesslike" class="r r">
        <view class="caption Xtsguesslike--caption">
          <text
            class="text Xtsguesslike--text sk-transparent sk-text-0-0000-222 sk-text sk-pseudo sk-pseudo-circle"
            >猜你喜欢</text
          >
        </view>
        <view class="guess Xtsguesslike--guess">
          <navigator class="guess-item Xtsguesslike--guess-item">
            <image class="image Xtsguesslike--image sk-image" mode="aspectFill"></image>
          </navigator>
          <navigator class="guess-item Xtsguesslike--guess-item">
            <image class="image Xtsguesslike--image sk-image" mode="aspectFill"></image>
          </navigator>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
<style lang="scss">
/*
此文件为开发者工具生成，生成时间: 2026/4/27上午11:30:05

在 C:\Users\29084\Desktop\uniapp\dist\dev\mp-weixin\pages\index\index.wxss 中引入样式
```
@import "./index.skeleton.wxss";
```

更多详细信息可以参考文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/skeleton.html
*/
.sk-transparent {
  color: transparent !important;
}
.sk-text-0-0000-887 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.7813rpx;
  position: relative !important;
}
.sk-text {
  background-origin: content-box !important;
  background-clip: content-box !important;
  background-color: transparent !important;
  color: transparent !important;
  background-repeat: repeat-y !important;
}
.sk-text-14-2857-607 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-88 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-776 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-931 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-311 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-895 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-419 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-587 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-230 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-918 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-14-2857-309 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.0938rpx;
  position: relative !important;
}
.sk-text-0-0000-222 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 30.4688rpx;
  position: relative !important;
}
.sk-image {
  background: #efefef !important;
}
.sk-pseudo::before,
.sk-pseudo::after {
  background: #efefef !important;
  background-image: none !important;
  color: transparent !important;
  border-color: transparent !important;
}
.sk-pseudo-rect::before,
.sk-pseudo-rect::after {
  border-radius: 0 !important;
}
.sk-pseudo-circle::before,
.sk-pseudo-circle::after {
  border-radius: 50% !important;
}
.sk-container {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: transparent;
}
</style>
