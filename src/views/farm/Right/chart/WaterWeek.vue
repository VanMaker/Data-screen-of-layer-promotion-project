<template>
  <!-- 容器直接固定宽高，也可以用 props 动态传 -->
  <div ref="chartRef" style="width:470px;height:300px;" />
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'

// ✅ props 定义（不用 withDefaults）
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      xdata: ['7月', '8月', '9月', '10月', '11月', '12月'],
      ydata: [109, 109, 100, 100, 102, 102]
    })
  },
  name: {
    type: String,
    default: '默认标题'
  },
  color: {
    type: String,
    default: '#4caf50'
  },
  xdata: {
    type: Array,
    default: () => (['7月', '8月', '9月', '10月', '11月', '12月'])
  },
  ydata: {
    type: Array,
    default: () => ([109, 109, 100, 100, 102, 102])
  }
})
console.log(props.xdata)
console.log(props.ydata)

const chartRef = ref(null)
let chartInstance = null

// 封装更新图表方法
const updateChart = () => {
  if (!chartInstance) return
  const options = {
    color: [props.color, '#185ba2'],
    grid: { containLabel: true, left: 0, right: 0, bottom: 10, top: 40 },
    xAxis: {
      data: props.xdata,
      type: 'category',
      axisLabel: { color: '#c0c3cd', fontSize: 14 }
    },
    yAxis: {
      min: 0,
      // max: 140,
      splitNumber: 4,
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255,255,255,0.1)'
        }
      },
      axisLine: {
        show: false,
      },
      axisLabel: {
        show: false,
        margin: 20,
        textStyle: {
          color: '#d1e6eb',

        },
      },
      axisTick: {
        show: false,
      }
    },
    series: [
      {
        data: props.ydata,
        name: '',
        type: 'line',
        smooth: true, //是否平滑
        showAllSymbol: true,
        // symbol: 'image://./static/images/guang-circle.png',
        symbol: 'circle',
        symbolSize: 15,
        lineStyle: {
          normal: {
            color: "rgba(241,204,204,0.67)",
            shadowColor: 'rgba(0, 0, 0, .3)',
            shadowBlur: 0,
            shadowOffsetY: 5,
            shadowOffsetX: 5,
          },
        },
        label: {
          show: true,
          position: 'top',
          textStyle: {
            color: 'rgba(246,162,171,0.87)',
          }
        },

        itemStyle: {
          color: "rgba(246,162,171,0.87)",
          borderColor: "#fff",
          borderWidth: 3,
          shadowColor: 'rgba(0, 0, 0, .3)',
          shadowBlur: 0,
          shadowOffsetY: 2,
          shadowOffsetX: 2,
        },
        tooltip: {
          show: false
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: 'rgba(241,204,204,0.67)'
            },
              {
                offset: 1,
                color: 'rgba(0,202,149,0)'
              }
            ], false),
            shadowColor: 'rgba(241,204,204,0.67)',
            shadowBlur: 20
          }
        },
      }
    ],
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        lineStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [{
              offset: 0,
              color: 'rgba(0, 255, 233,0)'
            }, {
              offset: 0.5,
              color: 'rgba(255, 255, 255,1)',
            }, {
              offset: 1,
              color: 'rgba(0, 255, 233,0)'
            }],
            global: false
          }
        },
      },
    },
  }
  chartInstance.setOption(options)
}

// 监听 cdata 变化，更新图表
watch(
    () => [props.xdata, props.ydata],
    () => updateChart(),
    { deep: true, immediate: true }
)

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    updateChart()
    // ✅ 加上 resize 监听，保证自适应
    window.addEventListener('resize', resizeChart)
  }
})

// 适配窗口变化
const resizeChart = () => {
  if (chartInstance) {
    chartInstance.resize()
  }
}

onBeforeUnmount(() => {
  if (chartInstance) {
    window.removeEventListener('resize', resizeChart)
    chartInstance.dispose()
  }
})
</script>
