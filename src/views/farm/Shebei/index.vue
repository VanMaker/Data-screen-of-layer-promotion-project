<template>
  <div class="centreLeft1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-application" />
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2">设备状态信息</span>
        </div>
      </div>
      <!-- 4个主要的数据 -->
      <div class="bottom-data">
        <div
            class="item-box mt-2"
            v-for="(item, index) in numberData"
            :key="index"
        >
          <div class="d-flex jc-end env">
            <i class="iconfont" :class="[iconFont[index]]" />
            <span class="text-with-icon"> {{ item.number }} </span>
            <!--            <dv-digital-flop class="dv-digital-flop"  />-->
          </div>
          <p style="margin-top: 3%">
            <span> {{ item.text }} </span>
            <span class="colorYellow"></span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
const numberData =reactive( [
  {
    number: '风机1',
    text: '关闭状态'
  },
  {
    number: '风机2',
    text: '关闭状态'
  }
])
// 对应图标
const iconFont = [
  'icon-laptop',
  'icon-laptop',
  'icon-laptop'
]
</script>

<style lang="scss" scoped>
$box-width: 100%;
$box-height:150px;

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
    flex-direction: row;
    .item-box {
      & > div {
        padding-right: 5px;
      }
      font-size: 18px;
      float: right;
      position: relative;
      width: 52%;
      color: #d3d6dd;
      .dv-digital-flop {
        width: 120px;
        height: 30px;
      }
      i {
        font-size: 22px;
        line-height: 30px;
        margin-left: 20px;
      }
      .colorYellow {
        color: yellowgreen;
      }
      p {
        text-align: center;
      }
    }
  }

}
</style>
