<template lang="pug">
Carousel(
  autoplay
  arrows 
  dots-class="slick-dots slick-thumb" 
  :autoplaySpeed="8000"
)
  template(#customPaging="props")
    img(:src="getImgUrl(props.i)")
  div(v-for="(item, idx) in infoArr", :key="item.title")
    h3(
      class="text-center !mt-0 !text-2xl" 
      :style="{color: item.color}"
    ) {{ item.title }}
    div(class="p-2")
      img(
        class="shadow-md shadow-slate-500"
        style="border-radius: 20px;"
        :src="getImgUrl(idx)" 
      )
  </template>
  
  <script setup lang="ts">
  import { Carousel } from "ant-design-vue";
  import img1 from "./assets/查词.jpg";
  import img2 from "./assets/翻译+朗读.jpg";
  import img3 from "./assets/词法.jpg";
  import img4 from "./assets/语法.jpg";
  
  const infoArr = [
    { title: "查词 & 高亮", src: img1, color: "purple" },
    { title: "翻译 & 朗读", src: img2, color: "orange" },
    { title: "词法依赖", src: img3, color: "blue" },
    { title: "语法分析", src: img4, color: "darkred" },
  ];
  
  const getImgUrl = (i: number) => {
    return infoArr[i].src;
  };
  </script>
  <style scoped lang="scss">
  :deep(.slick-dots) {
    position: relative;
    height: auto;
    li {
      margin-top: unset !important;
    }
  }
  :deep(.slick-slide img) {
    display: block;
    margin: auto;
    max-width: 90%;
  }
  :deep(.slick-arrow) {
    display: none !important;
  }
  :deep(.slick-thumb) {
    bottom: 0px;
    li {
      width: 64px;
      height: 40px;
      border: 1px solid lightgray;
      img {
        width: 100%;
        height: 100%;
        display: block;
        filter: grayscale(100%);
        cursor: pointer;
      }
      &.slick-active {
        img {
          filter: grayscale(0%);
        }
      }
    }
  }
  </style>
  