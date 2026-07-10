<template>
  <div class="centreLeft1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <i class="iconfont icon-application" />
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2">耗水量和耗料量信息</span>
        </div>
      </div>
      <!-- 4个主要的数据 -->
      <div class="bottom-data">
        <div class="item-box mt-2">
          <div class="d-flex jc-end env">
            <i class="iconfont icon-tongji2" />
            <span class="text-with-icon">{{feedAmount}}kg</span>
            <dv-digital-flop class="dv-digital-flop" />
          </div>
          <p style="margin-top: 3%">
            <span>耗料量</span>
            <span class="colorYellow"></span>
          </p>
        </div>

        <div class="item-box mt-2">
          <div class="d-flex jc-end env">
            <i class="iconfont icon-tongji2" />
            <span class="text-with-icon">{{waterAmount}}L</span>
            <dv-digital-flop class="dv-digital-flop" />
          </div>
          <p style="margin-top: 3%">
            <span>耗料量</span>
            <span class="colorYellow"></span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps,onMounted,ref} from "vue";
import {LatestConsumption} from "../../../api/healthsystem/Environment"
// 定义图表配置
import {reactive} from "vue";

const props = defineProps<{
  title: string;
  data: any;
  TextTitle: string;
  colors: string[],
  index: {
    type: Number,
    required: true
  },
}>()

const numberData =ref( [
  {
    number: '124.03kg',
    text: '耗料量'
  },
  {
    number: '632.5L',
    text: '用水量'
  }
])
// 对应图标
const iconFont = [
  'icon-tongji2',
  'icon-tongji2'
]


// 定义响应式变量存储后端返回的数据
const feedAmount = ref(0)
const waterAmount = ref(0)

// 异步函数：从后端获取耗料量和耗水量
const getFeedandWater = async () => {
  try {
    const res = await LatestConsumption(props.index)
    console.log(res, '耗水量和耗料量数据')

    // 如果 res 是数组
    const data = Array.isArray(res) ? res[0] : res

    feedAmount.value = data?.feedAmount ?? 0
    waterAmount.value = data?.waterAmount ?? 0

  } catch (error) {
    console.error('获取耗水量和耗料量失败:', error)
  }
}

onMounted(()=>{
  getFeedandWater()}
)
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
