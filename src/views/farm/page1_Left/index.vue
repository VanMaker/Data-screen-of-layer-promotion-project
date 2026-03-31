<template>
  <!-- 柱状图 -->
  <div class="bottomLeft">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-chart-line" />
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2 mt-1 title">{{ moduleInfo[1].name }}</span>
        </div>
      </div>
      <div class="chart-container">
        <chart :name="title[0]" :color="color[0]"></chart>
        <chart2 :name="title[1]" :color="color[1]" ></chart2>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { moduleInfo } from '@/constant/index'
import chart from "@/views/farm/page1_Left/chart/index.vue"
import chart2 from "@/views/farm/page1_Left/chart/index2.vue"
// 标题
const title = ref(["鸡场月度存栏量", "鸡场月度死淘率"])
// 颜色
const color = ref(["#f1b2b1", "#afdbf1"])
</script>

<style lang="scss" scoped>
$box-height: 590px;
$box-width: 100%;

.bottomLeft {
  padding: 20px 16px;
  height: $box-height;
  width: $box-width;
  border-radius: 5px;

  .bg-color-black {
    height: $box-height - 35px;
    border-radius: 10px;
  }

  .text {
    color: #ffffff;
  }

  .chart-box {
    margin-top: 16px;
    width: 170px;
    height: 170px;

    .active-ring-name {
      padding-top: 10px;
    }
  }

  .title {
    font-size: 1.2em;
  }
}

.chart-container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}
</style>
