<template>
  <div ref="chartRef" style="width:470px;height:250px;" />
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import * as echarts from 'echarts'

// props 定义（JS 写法）
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      xdata: ['8月', '9月', '10月', '11月', '12月', '1月'],
      ydata: [4.3, 4.297, 4.295, 4.294, 4.293, 4.293]
    })
  },
  name: {
    type: String,
    default: '默认标题'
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
    title: {
      text: props.name,
      textStyle: { align: 'center', color: '#fff', fontSize: 20 },
      top: '5%',
      left: 'center'
    },
    color: [props.color, '#185ba2'],
    unit: {
      type: String,
      default: '(/万羽)' // 例如：'℃'、'kg'、'%'、'分'
    },
    grid: { containLabel: true, left: 20, right: 20, bottom: 10, top: 70 },
    xAxis: {
      data: props.cdata.xdata,
      type: 'category',
      axisLabel: { color: '#c0c3cd', fontSize: 14 }
    },
    yAxis: {
      name: `单位:(/万羽)`,   // 👈 显示在 y 轴顶部
      splitLine: { show: true, lineStyle: { color: '#335971' } }
    },
    series: [
      {
        data: props.cdata.ydata,
        type: 'bar',
        barWidth: 30,
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#0D5EB1' },
              { offset: 1, color: props.color }
            ]
          }
        },
        label: { show: true, position: 'top', color: '#fff' }
      }
    ],
    tooltip: { show: true, formatter: '数据:{c0}' }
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
