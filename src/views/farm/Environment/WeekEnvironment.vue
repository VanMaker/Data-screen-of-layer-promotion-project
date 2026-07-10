<template>
  <div class="centreLeft1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-tongji4" />
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2">历史环境数据</span>
        </div>
      </div>
      <!-- 4个主要的数据 -->
      <div class="bottom-data">
        <TempHumLine :xdata="collectTimes" :tempdata="temperatures" :humidata="humidities"></TempHumLine>
      </div>
    </div>
  </div>
</template>

<script setup>
import TempHumLine from "./Charts/TempHumLine.vue";
import {HumiTempList} from "@/api/healthsystem/Environment.js"
const props = defineProps({
  index: {
    type: Number,
    required: true
  }
});

const collectTimes = ref([])
const temperatures = ref([])
const humidities = ref([])



//从后端加载温湿度数据
const getTempHumi = async () =>{
  const res = await HumiTempList(props.index)
  console.log(res)
  collectTimes.value  = res.map(item => item.collectDate)
  temperatures.value  = res.map(item => item.avgTemperature)
  humidities.value    = res.map(item => item.avgHumidity)
}


onMounted(() => {
  getTempHumi()
  console.log('温湿度数据加载完成');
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
