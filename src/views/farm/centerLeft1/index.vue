<template>
  <div class="centreLeft1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-tongji4" />
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2">{{props.TextTitle}}</span>
        </div>
      </div>
      <!-- 4个主要的数据 -->
      <div class="bottom-data">
        <dv-capsule-chart :config="config" style="width:400px;height:200px" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
const props = defineProps<{
  title: string;
  data: any;
  TextTitle: string;
  colors: string[]
}>()
// 定义图表配置
import {reactive} from "vue";
const config = reactive({
  data: props.data,
  unit: props.title,
  showValue: true,
  colors: props.colors,
})

</script>

<style lang="scss" scoped>
$box-width: 100%;
$box-height:270px;

.centreLeft1 {
  padding: 16px;
  height: $box-height;
  width: $box-width;
  border-radius: 10px;
  .bg-color-black {
    height: $box-height - 30px;
    border-radius: 10px;
  }
  .text {
    color: #ffffff;
  }
  .dv-dec-3 {
    position: relative;
    width: 100px;
    height: 20px;
    top: -3px;
  }

  .bottom-data {
    display: flex;
    align-items: center;
    justify-content: center;
  }

}
</style>
