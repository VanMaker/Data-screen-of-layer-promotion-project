<template>
  <div ref="chartRef" style="width:470px;height:300px;" />
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import * as echarts from 'echarts'

// props 定义（JS 写法）
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      xdata: ['7月', '8月', '9月', '10月', '11月', '12月'],
      ydata: [2.5, 5, 2.6, 2.8, 2.8, 2.9]
    })
  },
  name: {
    type: String,
    default: '异常粪便'
  },
  color: {
    type: String,
    default: '#4caf50'
  }
})

const chartRef = ref(null)
let chartInstance = null

// 更新图表方法
const updateChart = () => {
  if (!chartInstance) return
  const options = {
    backgroundColor: 'rgba(3,18,69,0)',
    legend: {
      show: true,
      top: '5%',      // 距离顶部位置
      left: 'right',  // 居中
      textStyle: {
        color: '#ffffff',
        fontSize: 15
      },
      data: [props.name] // 显示的系列名
    },
    grid: { containLabel: true, left: 20, right: 20, bottom: 20, top: 50 },
    xAxis: {
      data: props.cdata.xdata,
      type: 'category',
      axisLine: { lineStyle: { color: '#2d6ebd' } },
      axisLabel: { color: '#d0e5ff', fontSize: 14 }
    },
    yAxis: {
      axisLine: { show: false },
      axisLabel: { color: '#d0e5ff', fontSize: 14 },
      splitLine: { show: true, lineStyle: { color: '#294a6d', type: 'dashed' } }
    },
    series: [
      {
        name: props.name, // 系列名与 legend 对应
        data: props.cdata.ydata,
        type: 'bar',
        barWidth: 28,
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#5ecbff' },
              { offset: 0.5, color: '#2d8cf0' },
              { offset: 1, color: '#0a2342' }
            ]
          }
        },
        label: {
          show: true,
          position: 'top',
          color: '#ffffff',
          fontWeight: 'bold'
        }
      }
    ],
    tooltip: {
      show: true,
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderColor: '#2d8cf0',
      textStyle: { color: '#fff' },
      formatter: '{b}: {c}' // X轴名称 + 数据值
    }
  }
  chartInstance.setOption(options)
}




// 监听 props 更新
watch(
    () => props.cdata,
    () => updateChart(),
    { deep: true, immediate: true }
)

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    updateChart()
  }
})
</script>
