<template>
  <div class="centreLeft1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-tongji4" />
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2">其他环境信息监测</span>
        </div>
      </div>
      <!-- 4个主要的数据 -->
      <div class="bottom-data">
        <div
            class="item-box mt-2 envcard"
            v-for="(item, index) in numberData"
            :key="index"
        >
          <div class="d-flex env">
            <i class="iconfont" :class="[iconFont[index]]" />
            <span class="text-with-icon"> {{ item.number }} </span>
            <!--            <dv-digital-flop class="dv-digital-flop"  />-->
          </div>
          <p style="margin: 7%">
            <span> {{ item.text }} </span>
            <span class="colorYellow"></span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineComponent,reactive } from "vue";

// 下层数据
const numberData = reactive([
  {
    number: "17.1",
    text: "氨气浓度",
  },
  {
    number: "58.2",
    text: "Co2浓度",
  },
  {
    number: "2.3",
    text: "光照强度",
  },
]);
// 对应图标
const iconFont = [
  "icon-diagnose",
  "icon-monitoring",
  "icon-cloudupload"
];
</script>

<style lang="scss" scoped>
$box-width: 100%;
$box-height: 180px;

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
    padding-top: 5px;
    padding-bottom: 5px;
    .item-box {
      & > div {
        padding-right: 5px;
      }
      font-size: 18px;
      float: right;
      position: relative;
      width: 52%;
      color: #ffffff;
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
