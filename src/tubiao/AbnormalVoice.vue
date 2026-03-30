<script setup>
</script>
<template>
  <div ref="chartRef" style="width: 470px;height: 180px;"/>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

/**
 * props 定义（统一风格）
 */
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      date: ['09-09', '09-10', '09-11', '09-12', '09-13', '09-14', '09-15'],
      ydata: [28.88, 19.84, 19.86, 24.33, 23.39, 22.54, 23.98]
    })
  },
  name: {
    type: String,
    default: '声音异常'
  }
})

const chartRef = ref(null)
let chartInstance = null

/**
 * 更新图表
 */
const updateChart = () => {
  if (!chartInstance) return

  const option = {
    backgroundColor: 'rgba(0, 0, 0, 0)',

    title: {
      text: '声音异常(%)',
      left: 'left',
      top: 0,
      textStyle: {
        color: '#FFD700',
        fontSize: 18,
        fontWeight: 'bold'
      }
    },

    grid: {
      containLabel: true,
      left: 15,
      right: 25,
      bottom: 15,
      top: 50
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(20, 35, 60, 0.9)',
      borderColor: '#FF8C42',
      borderWidth:  1,
      textStyle: {
        color: '#fff',
        fontSize: 14
      },
      formatter: params => {
        const p = params[0]
        return `<div style="padding: 5px;">
          <div style="color: #FFD700; font-weight: bold;">${p.axisValue}</div>
          <div style="margin-top: 5px;">
            <span style="display: inline-block;width: 10px;height: 10px;border-radius:50%;background:#FF8C42;margin-right: 5px;"></span>
            ${props.name}：<span style="color: #FF8C42; font-weight: bold;">${p.value}%</span>
          </div>
        </div>`
      },
      axisPointer: {
        lineStyle: {
          color: 'rgba(255, 140, 66, 0.3)',
          width: 1,
          type: 'dashed'
        }
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
      axisLine: {
        lineStyle: {
          color: '#4A90E2',
          width: 1
        }
      },
      axisLabel: {
        color:  '#A8D5FF',
        fontSize: 13
      },
      axisTick: {
        show:  true,
        lineStyle: {
          color: '#4A90E2'
        }
      }
    },

    yAxis: {
      type: 'value',
      min: function (value) {
        return Math.floor(value.min)
      },
      max:function (value) {
        return Math.floor(value.max + 5)
      },
      axisLine: {
        show:  true,
        lineStyle: {
          color: '#4A90E2',
          width: 1
        }
      },
      axisLabel: {
        color: '#A8D5FF',
        fontSize: 13,
        formatter: '{value}%'
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(74, 144, 226, 0.2)',
          type: 'dashed',
          width: 1
        }
      }
    },

    series: [
      {
        name: props.name,
        type: 'line',
        data: props.cdata.ydata,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: '#FF8C42'
        },
        itemStyle: {
          color: '#FF8C42',
          borderColor: '#FFD700',
          borderWidth: 2
        },
        label: {
          show: true,
          position: 'top',
          color: '#FFE66D',
          fontSize: 13,
          fontWeight: 'bold',
          formatter: '{c}%'
        },
        areaStyle: {
          color:  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255, 140, 66, 0.3)' },
            { offset:  0.7, color: 'rgba(255, 140, 66, 0.1)' },
            { offset: 1, color: 'rgba(255, 140, 66, 0)' }
          ])
        },
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 3
          }
        }
      }
    ]
  }

  chartInstance. setOption(option)
}

/**
 * 监听数据变化
 */
watch(
    () => props.cdata,
    () => updateChart(),
    { deep: true, immediate: true }
)

/**
 * 生命周期
 */
onMounted(() => {
  chartInstance = echarts.init(chartRef.value)
  updateChart()

  // 响应式调整
  window.addEventListener('resize', () => {
    chartInstance && chartInstance.resize()
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', () => {
    chartInstance && chartInstance.resize()
  })
  chartInstance && chartInstance.dispose()
})
</script>