<template>
  <div ref="chartRef" style="width:  470px;height: 240px;" />
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

/**
 * props 定义
 */
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      date: ['01-08', '01-09', '01-10', '01-11', '01-12', '16-13', '03-14'],
      Deadrate: [10, 12, 8, 15, 9, 11, 12] // 死淘数量 (只)
    })
  }
})

const chartRef = ref(null)
let chartInstance = null

// 生成当前系统时间的最近 7 天日期（MM-DD）
const getLast7Days = () => {
  const dates = []
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i-1)
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    dates.push(`${month}-${day}`)
  }
  return dates
}

// 对某个固定日期生成稳定的死淘数量 (0~6)
const getDeadnumForDate = (dateString) => {
  let hash = 0
  for (let i = 0; i < dateString.length; i++) {
    hash = (hash * 31 + dateString.charCodeAt(i)) % 100000
  }
  const rand = (hash * 9301 + 49297) % 233280
  return rand % 7
}

// 生成最近7天死淘数据
const getDailyDeadnum = () => {
  const dates = getLast7Days()
  return dates.map(date => getDeadnumForDate(date))
}

/**
 * 更新图表
 */
const updateChart = () => {
  if (!chartInstance) return

  const option = {
    backgroundColor: 'rgba(3,18,69,0)',

    legend: {
      show: true,
      top: 0,
      right: 120,
      itemWidth: 20,
      itemHeight: 12,
      itemGap: 15,
      textStyle: {
        color: '#d0e5ff',
        fontSize: 13
      },
      data: ['死淘数量']
    },

    grid: {
      containLabel: true,
      left: 5,
      right: 0,
      bottom: 5,
      top: 35
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderColor: '#2d6ebd',
      textStyle: { color: '#fff' },
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(45, 110, 189, 0.1)'
        }
      },
      formatter: params => {
        let result = `${params[0]. axisValue}<br/>`
        params.forEach(p => {
          const unit = p.seriesName === '死淘数量' ? '只' : ''
          result += `${p.marker}${p.seriesName}：${p.value}${unit}<br/>`
        })
        return result
      }
    },

    xAxis: {
      type: 'category',
      data: getLast7Days(),
      axisLine: {
        lineStyle: { color: '#2d6ebd' }
      },
      axisLabel: {
        color: '#d0e5ff',
        fontSize: 13
      },
      axisTick: { show: false }
    },

    yAxis:  [
      {
        type: 'value',
        name: '死淘数量(只)',
        nameTextStyle: {
          color:  '#d0e5ff',
          fontSize: 12
        },
        min: 0,
        max: 6,
        interval: 1,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 13
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#294a6d',
            type: 'dashed'
          }
        }
      }
    ],

    series: [
      {
        name: '死淘数量',
        type:  'bar',
        yAxisIndex: 0,
        data: getDailyDeadnum(),
        barWidth: 18,
        itemStyle: {
          color: '#7CB342',
          borderRadius: [4, 4, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          color: '#ffffff',
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}只'
        }
      }
    ]
  }

  chartInstance.setOption(option)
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
})

onUnmounted(() => {
  chartInstance && chartInstance.dispose()
})
</script> 