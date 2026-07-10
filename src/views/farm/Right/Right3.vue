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
        <chart :xdata="collectTimes" :ydata="feedAmounts"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import {defineProps} from 'vue';
import chart from "@/views/farm/Right/chart/FoodWeek.vue";
import {FeedList } from "@/api/healthsystem/Environment.js"
const props = defineProps({
  title: String,
  index: Number
})

const collectTimes = ref([])
const feedAmounts = ref([])
const getFeedData = async () =>{
  const res = await FeedList(props.index)
  console.log(res,'最近7天采食量数据')
  collectTimes.value  = res.map(item => item.collectTime)
  feedAmounts.value  = res.map(item => item.feedAmount)
  console.log(collectTimes.value)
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
