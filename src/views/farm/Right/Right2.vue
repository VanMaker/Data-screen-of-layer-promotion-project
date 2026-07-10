<template>
  <div class="bottomRight">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-chart-area"/>
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2 mt-1 title">{{props.title}}</span>
        </div>
      </div>
      <div style="display:flex;flex-direction: row;justify-content: space-around;">
        <chart :xdata="collectTimes" :ydata="waterAmounts"/>
      </div>
    </div>
  </div>
</template>




<script setup>
import {defineProps} from 'vue';
import chart from "@/views/farm/Right/chart/WaterWeek.vue";
import {DrinkList} from "@/api/healthsystem/Environment.js"
const props = defineProps({
  title: String,
  index: Number
})

const collectTimes = ref([])
const waterAmounts = ref([])
const getFeedData = async () =>{
  const res = await DrinkList(props.index)
  console.log(res,'饮水量数据')
  collectTimes.value  = res.map(item => item.collectTime)
  waterAmounts.value  = res.map(item => item.waterAmount)
}
onMounted(() => {
  getFeedData()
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
