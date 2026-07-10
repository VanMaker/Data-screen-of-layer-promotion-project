<template>
  <div class="Big">
    <div id="index" ref="appRef">
      <div class="bg">
        <dv-loading v-if="loading">Loading...</dv-loading>
        <div v-else class="host-body">
          <!-- 第一行 -->
          <div class="d-flex jc-center">
            <dv-decoration-10 class="dv-dec-10" />
            <div class="d-flex jc-center">
              <dv-decoration-8 class="dv-dec-8" />
              <div class="title">
                <span class="title-text">{{ title }}</span>
              </div>
              <dv-decoration-8 class="dv-dec-8" :reverse="true" />
            </div>
            <div
                style="display: flex;flex-direction: column;align-items: end;justify-content:space-between;width: 33.3%"
            >
              <dv-decoration-10 class="dv-dec-10-s" />
              <div class="buttonStyle">
                <button class="button-link" @click="goDataPage3()">
                  健康得分
                </button>
                <button class="button-link" @click="goBack()">返回</button>
              </div>
            </div>
          </div>

          <!-- 第二行 -->
          <div class="body-box">
            <!-- 左边 -->
            <div class="content-box">
              <div class="box-wendu-inner">
                <dv-border-box-7>
                  <OtherEnvironment></OtherEnvironment>
                </dv-border-box-7>
                <dv-border-box-7 style="margin-top: 5px;">
                  <!-- 实时温度信息数据 -->
                  <center-left1 :index="index" :title="'单位(℃)'" :data="TempData" :TextTitle="'温度信息监测'"/>
                </dv-border-box-7>

                <dv-border-box-7 style="margin-top: 10px;">
                  <!-- 实时湿度信息数据 -->
                  <center-left1 :index="index" :title="'单位(%)'" :data="HumData" :TextTitle="'湿度信息监测'" :colors="['#e062ae', '#fb7293', '#e690d1', '#32c5e9', '#96bfff']"/>
                </dv-border-box-7>

                <dv-border-box7 style="margin-top: 15px;">
                   <WeekTemp :index="houseId"></WeekTemp>
                </dv-border-box7>


              </div>

              <!-- 中间 -->
              <div class="boxcenter-light">
                  <center2 />
                <!-- 鸡只评价模型及图表显示 -->
                <dv-border-box-12>
                  <TwoChart></TwoChart>
                </dv-border-box-12>

                <dv-border-box13>
                 <!--  红绿灯设置-->
                  <Light></Light>
                </dv-border-box13>

              </div>

              <!-- 右边 -->
              <div class="box-inner-right">
                <dv-border-box-12>
                  <Shebei></Shebei>
                </dv-border-box-12>

                <dv-border-box-12>
                  <!-- 采食饮水 -->
                  <TotalWater :index="farmId" ></TotalWater>
                </dv-border-box-12>

                <dv-border-box-12>
                  <!-- 历史采食 -->
                     <Right3  :title="'历史耗料量'"  :index="farmId"/>
                </dv-border-box-12>

                <dv-border-box-12>
                  <!-- 历史饮水 -->
                    <Right2  :title="'历史耗水量'" :index="farmId"/>
                </dv-border-box-12>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup>
import {ref, reactive, onMounted, onUnmounted, computed, h} from 'vue'
import { formatTime } from '@/utils/index'
import { WEEK } from '@/constant/index'
import useDraw from '@/utils/useDraw'
import { title, moduleInfo } from '@/constant/index'
import CenterLeft1 from '@/views/farm/centerLeft1/index.vue'
import OtherEnvironment from "@/views/farm/Environment/index.vue"
import WeekTemp from "@/views/farm/Environment/WeekEnvironment.vue"
import { useRoute,useRouter } from 'vue-router'
import TotalWater from "@/views/farm/Right/TotalWater.vue";
import Shebei from "@/views/farm/Shebei/index.vue"
import Right2 from "@/views/farm/Right/Right2.vue";
import Right3 from "@/views/farm/Right/Right3.vue";
import Center2 from "@/views/farm/center/page2.vue";
import Light from "@/views/farm/GreenRedLight/index.vue"
import TwoChart from "@/views/farm/GreenRedLight/TwoChart.vue"
// import {TempList,HumiList,HumiTempList,DrinkList,LatestConsumption,LatestAbnormalAudio} from "@/api/healthsystem/Environment.js"
import {TempList,HumiList,HumiTempList} from "@/api/healthsystem/Environment.js";


// 获取路由参数:从中获取信息
const route = useRoute()
const router = useRouter();
// 从路由参数中获取 index（注意：和 props.index 会有覆盖冲突）
const houseId = route.params.house;
const farmId = route.params.farm;
console.log(farmId,'farmId')

const TempData = ref([
  { name: '前', value: 23.5 },
  { name: '中', value: 22.5 },
  { name: '后', value: 21 }
])

//进行页面的跳转
const goDataPage3 = () =>{
  router.push({
    name: 'page3',
    params: {
      houseId
    }
  });
}


const HumData =ref([
  {
    name: '前',
    value: 78
  },
  {
    name: '中',
    value: 45
  },
  {
    name: '后',
    value: 56
  }
])


// 位置英文 → 中文映射
const positionMap = {
  front: '前',
  middle: '中',
  rear: '后'
}

// 从后端加载温度数据
const loadTemperature = async () => {
  try {
    const res = await TempList(houseId) // houseId 是数字

    if (res && res.length > 0) {
      // 直接根据后端返回生成数组
      TempData.value = res.map(item => ({
        name: positionMap[item.name] || item.position,
        value: item.value
      }))
    } else {
      // 如果后端没返回数据，可以设置为空数组或者提示
      TempData.value = []
      console.warn('后端未返回温度数据')
    }
  } catch (error) {
    console.error('❌ 温度数据加载失败:', error)
    TempData.value = [] // 请求失败时清空
  }
}


// 从后端加载湿度数据
const loadHumi = async () => {
  try {
    const res = await HumiList(houseId) // houseId 是数字

    if (res && res.length > 0) {
      // 直接根据后端返回生成数组
      HumData.value = res.map(item => ({
        name: positionMap[item.name] || item.position,
        value: item.value
      }))

    } else {
      // 如果后端没返回数据，可以设置为空数组或者提示
      HumData.value = []
      console.warn('后端未返回温度数据')
    }
  } catch (error) {
    console.error('❌ 温度数据加载失败:', error)
    HumData.value = [] // 请求失败时清空
  }
}


// 颜色
const decorationColors = ['#568aea', '#000000']
// 加载标识
const loading = ref(true);

// 时间内容
const timeInfo = reactive({
  setInterval: 0,
  dateDay: '',
  dateYear: '',
  dateWeek: ''
})

// 适配处理
const { appRef, calcRate, windowDraw, unWindowDraw } = useDraw()

onMounted(() => {
  cancelLoading()
  handleTime()
  // 屏幕适应
  windowDraw()
  calcRate()
  loadTemperature()
  loadHumi()

})

onUnmounted(() => {
  unWindowDraw()
  clearInterval(timeInfo.setInterval)
})

// methods
const cancelLoading = () => {
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const handleTime = () => {
  timeInfo.setInterval = setInterval(() => {
    const date = new Date()
    timeInfo.dateDay = formatTime(date, 'HH: mm: ss')
    timeInfo.dateYear = formatTime(date, 'yyyy-MM-dd')
    timeInfo.dateWeek = WEEK[date.getDay()]
  }, 1000)
}

const goBack = () => {
  window.history.back()
}



</script>

<style lang="scss" scoped>
@import '@/assets/scss/index.scss';
.Big{
  background-color: #020308;
  width: 100%;
  height: 100%;
}

.box-wendu-inner {
  display: grid;
  grid-template-rows: 175px 255px 260px 280px;
  width: 100%;
}

.buttonStyle{
  display: flex;
  flex-direction: row;
  align-items: end;
  justify-content: space-between;
  width: 33.3%;
}
</style>
