<template>
  <div class="chart-box" ref="chartRef" />
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  data: Array
})

const chartRef = ref(null)
let chart = null

const renderChart = () => {
  const dateList = props.data.map(i => i.date_md)
  const values = props.data.map(i => Number(i.total_calls || 0))
  const max = Math.ceil(Math.max(...values) / 1000) * 1000 || 10000

  const markArea = [
    [{ yAxis: 0, itemStyle: { color: 'rgba(144,238,144,0.3)' } }, { yAxis: max * 0.3 }],
    [{ yAxis: max * 0.3, itemStyle: { color: 'rgba(255,255,0,0.3)' } }, { yAxis: max * 0.6 }],
    [{ yAxis: max * 0.6, itemStyle: { color: 'rgba(255,99,71,0.3)' } }, { yAxis: max }]
  ]

  const option = {
    title: {
      text: '每日鸣叫次数',
      left: 'center'
    },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: dateList },
    yAxis: { type: 'value', max },
    series: [{
      name: '鸣叫次数',
      type: 'line',
      data: values,
      smooth: true,
      areaStyle: { color: 'rgba(84,112,198,0.15)' },
      markArea: { silent: true, data: markArea }
    }]
  }

  if (chart) chart.dispose()
  chart = echarts.init(chartRef.value)
  chart.setOption(option)
}

onMounted(() => {
  renderChart()
  window.addEventListener('resize', () => chart?.resize())
})

onUnmounted(() => {
  chart?.dispose()
})

watch(() => props.data, renderChart)
</script>

<style scoped>
.chart-box {
  width: 100%;
  height: 400px;
}
</style>
