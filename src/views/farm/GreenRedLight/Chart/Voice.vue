<template>
  <div ref="chartRef" style="width:470px;height:300px;" />
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import * as echarts from 'echarts'

// props 定义
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      xdata: ['7月', '8月', '9月', '10月', '11月', '12月'],
      ydata: [5, 5, 5, 4, 3, 5]
    })
  },
  name: {
    type: String,
    default: '异常音频次数'
  },
  color: {
    type: String,
    default: '#4caff9'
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
      top: '0%',
      left: 'right',
      textStyle: { color: '#ffffff', fontSize: 14 },
      data: [props.name]
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderColor: '#28d87f',
      textStyle: { color: '#fff' },
      formatter: '{b}: {c} 次'
    },
    grid: { containLabel: true, left: 20, right: 20, bottom: 20, top: 50 },
    xAxis: {
      type: 'category',
      data: props.cdata.xdata,
      axisLine: { lineStyle: { color: '#2d6ebd' } },
      axisLabel: { color: '#d0e5ff', fontSize: 14 }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisLabel: { color: '#d0e5ff', fontSize: 14 },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255,255,255,0.1)'
        }
      },
    },
    series: [
      {
        data: props.cdata.ydata,
        name: props.name,
        type: 'line',
        smooth: true,
        showAllSymbol: true,
        symbol: 'circle',
        symbolSize: 16, // 节点更大
        lineStyle: {
          width: 3,
          color: new echarts.graphic.LinearGradient(0,0,1,0, [
            { offset: 0, color: '#a8e6cf' }, // 浅马卡龙绿
            { offset: 0.5, color: '#85dcb0' },
            { offset: 1, color: '#66d9a2' }  // 稍深马卡龙绿
          ]),
          shadowColor: 'rgba(0,0,0,0.3)',
          shadowBlur: 4,
          shadowOffsetX: 2,
          shadowOffsetY: 2
        },
        itemStyle: {
          borderColor: '#ffffff', // 外圈白色
          borderWidth: 3,
          color: '#386c5f',        // 内部绿色
          shadowColor: 'rgba(0,0,0,0.3)',
          shadowBlur: 2
        },
        label: {
          show: true,
          position: 'top',
          color: '#c4e6f1'
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: 'rgba(140,255,94,0.5)'
            },
              {
                offset: 1,
                color: 'rgba(0,202,149,0)'
              }
            ], false),
            shadowColor: 'rgba(15,174,60,0.1)',
            shadowBlur: 20
          }
        },
      }
    ]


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
