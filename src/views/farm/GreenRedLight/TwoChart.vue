<template>
  <div class="bottomRight">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-chart-area"/>
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2 mt-1 title">异常粪便和异常声音监测</span>
        </div>
      </div>
      <div style="display:flex;flex-direction: row;justify-content: space-around;">
        <chart/>
        <voice/>
      </div>
    </div>
  </div>
</template>

<script setup>
import {defineProps} from 'vue';
import chart from "@/views/farm/GreenRedLight/Chart/index.vue";
import voice from "@/views/farm/GreenRedLight/Chart/Voice.vue"
const props = defineProps({
  title: String
})
</script>

<style lang="scss" scoped>
$box-height: 350px;
$box-width: 100%;
.bottomRight {
  padding: 14px 16px;
  height: $box-height;
  width: $box-width;
  border-radius: 5px;

  .bg-color-black {
    height: $box-height - 30px;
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
    font-size: 18px;
  }
}
</style>
