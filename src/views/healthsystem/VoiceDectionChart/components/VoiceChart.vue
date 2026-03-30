<template>
  <div class="chart-container">
    <div ref="chartRef" style="width: 100%; height: 400px; margin: 20px auto;"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted,defineProps } from 'vue'
import * as echarts from 'echarts'
// 替换为你的实际接口
import { getAudioData } from "@/api/healthsystem/Videodetection.js";
const props = defineProps({
  deviceId: {
    type: [String, Number],
    required: true
  }
})

// 模拟数据
const mockAudioData = () => {
  return [
    { date_md: '2025-06-01', total_calls: 1500, total_coughs: 400 },
    { date_md: '2025-06-02', total_calls: 3200, total_coughs: 800 },
    { date_md: '2025-06-03', total_calls: 4500, total_coughs: 1200 },
    { date_md: '2025-06-04', total_calls: 6000, total_coughs: 2000 },
    { date_md: '2025-06-05', total_calls: 7500, total_coughs: 3000 }
  ]
}

const chartRef = ref(null)
let chartInstance = null
const chartData = ref([])

// 获取数据
const fetchData = async () => {
  try {
    if (!props.deviceId) return
    const res = await getAudioData({ deviceId: props.deviceId })
    console.log(res)
    chartData.value = Array.isArray(res) ? res : []
    renderChart()
  } catch (e) {
    console.error('获取图表数据失败:', e)
    chartData.value = []
    renderChart()
  }
}

const renderChart = () => {
  if (!chartData.value?.length) return
  const dateList = chartData.value.map(item => item.date_md)
  const callsList = chartData.value.map(item => Number(item.total_calls) || 0)
  const coughsList = chartData.value.map(item => Number(item.total_coughs) || 0)

  // 动态计算 Y 轴最大值及 markArea 分界
  const allValues = [...callsList, ...coughsList]
  const yMax = Math.ceil(Math.max(...allValues) / 1000) * 1000 || 10000
  const firstThreshold = Math.floor(yMax * 0.3)
  const secondThreshold = Math.floor(yMax * 0.6)

  const markAreaData = [
    [
      { yAxis: 0, itemStyle: { color: 'rgba(144,238,144,0.3)' } },
      { yAxis: firstThreshold }
    ],
    [
      { yAxis: firstThreshold, itemStyle: { color: 'rgba(255,255,0,0.3)' } },
      { yAxis: secondThreshold }
    ],
    [
      { yAxis: secondThreshold, itemStyle: { color: 'rgba(255,99,71,0.3)' } },
      { yAxis: yMax }
    ]
  ]

  const option = {
    title: {
      text: '每日鸣叫与咳嗽次数趋势',
      left: 'center',
      textStyle: { fontSize: 18, fontWeight: 'bold', color: '#333' }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(50,50,50,0.1)',
      borderRadius: 8
    },
    legend: {
      data: ['鸣叫次数', '咳嗽次数'],
      top: 35,
      right: 20
    },
    grid: {
      left: 80,
      right: 20,
      top: 70,
      bottom: 40
    },
    xAxis: {
      type: 'category',
      data: dateList,
      boundaryGap: false,
      axisLabel: { color: '#666' },
      axisLine: { lineStyle: { color: '#aaa' } }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: yMax,
      splitLine: { lineStyle: { color: '#eee' } },
      axisLine: { lineStyle: { color: '#aaa' } }
    },
    series: [
      {
        name: '鸣叫次数',
        type: 'line',
        data: callsList,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: { color: '#5470C6' },
        lineStyle: { width: 3 },
        areaStyle: { color: 'rgba(84,112,198,0.15)' },
        emphasis: { focus: 'series' },
        markArea: {
          silent: true,
          itemStyle: { opacity: 0.3 },
          data: markAreaData
        }
      },
      {
        name: '咳嗽次数',
        type: 'line',
        data: coughsList,
        smooth: true,
        symbol: 'diamond',
        symbolSize: 8,
        itemStyle: { color: '#91CC75' },
        lineStyle: { width: 3 },
        areaStyle: { color: 'rgba(145,204,117,0.15)' },
        emphasis: { focus: 'series' },
        markArea: {
          silent: true,
          itemStyle: { opacity: 0.3 },
          data: markAreaData
        }
      }
    ]
  }

  if (chartInstance) chartInstance.dispose()
  chartInstance = echarts.init(chartRef.value)
  chartInstance.setOption(option)
}

onMounted(() => {
  fetchData()
  window.addEventListener('resize', () => {
    chartInstance && chartInstance.resize()
  })
})
// 监听 deviceId 变化，重新请求数据
watch(() => props.deviceId, (newVal, oldVal) => {
  if (newVal !== oldVal) {
    fetchData()
  }
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  window.removeEventListener('resize', () => {
    chartInstance && chartInstance.resize()
  })
})
</script>

<style scoped>
.chart-container {
  width: 100%;
}
</style>
