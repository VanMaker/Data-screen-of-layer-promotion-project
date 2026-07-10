<template>
  <div ref="chartRef" class="production-chart"></div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'

/**
 * props 定义
 * 如果父组件传入 cdata，则优先使用传入的数据；
 * 如果没有传入完整数据，则继续使用自动日期和稳定随机数据。
 */
const props = defineProps({
  cdata: {
    type: Object,
    default: () => ({
      date: [],
      eggRates: [],
      eggWeights: []
    })
  }
})

const chartRef = ref(null)
let chartInstance = null

/**
 * 生成当前系统时间最近 7 天日期
 * 格式：MM-DD
 */
const getLast7Days = () => {
  const dates = []
  const today = new Date()

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)

    // 保留你原来的逻辑：从前 7 天开始，不包含当天
    d.setDate(today.getDate() - i - 1)

    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')

    dates.push(`${month}-${day}`)
  }

  return dates
}

/**
 * 根据日期字符串生成稳定 hash
 * 同一个日期每次得到的结果都相同
 */
const getStableHash = (dateString, seed = 0) => {
  let hash = seed

  for (let i = 0; i < dateString.length; i++) {
    hash = (hash * 31 + dateString.charCodeAt(i)) % 100000
  }

  return (hash * 9301 + 49297) % 233280
}

/**
 * 根据日期稳定生成产蛋率
 * 范围约为 78.0% ～ 88.0%
 */
const getEggRateForDate = dateString => {
  const rand = getStableHash(dateString, 17)

  const value = 78 + (rand % 101) / 10

  return Number(value.toFixed(1))
}

/**
 * 根据日期稳定生成平均蛋重
 * 范围约为 56.0g ～ 61.0g
 */
const getEggWeightForDate = dateString => {
  const rand = getStableHash(dateString, 53)

  const value = 56 + (rand % 51) / 10

  return Number(value.toFixed(1))
}

/**
 * 自动生成最近 7 天的产蛋率数据
 */
const getDailyEggRates = dates => {
  return dates.map(date => getEggRateForDate(date))
}

/**
 * 自动生成最近 7 天的平均蛋重数据
 */
const getDailyEggWeights = dates => {
  return dates.map(date => getEggWeightForDate(date))
}

/**
 * 获取最终显示日期
 * 父组件有传值就优先使用，否则自动生成
 */
const getChartDates = () => {
  const incomingDates =
      props.cdata?.date ||
      props.cdata?.days ||
      []

  if (Array.isArray(incomingDates) && incomingDates.length > 0) {
    return incomingDates
  }

  return getLast7Days()
}

/**
 * 获取最终产蛋率数据
 */
const getChartEggRates = dates => {
  const incomingData =
      props.cdata?.eggRates ||
      props.cdata?.productionRate ||
      []

  if (Array.isArray(incomingData) && incomingData.length === dates.length) {
    return incomingData.map(item => Number(item))
  }

  return getDailyEggRates(dates)
}

/**
 * 获取最终蛋重数据
 */
const getChartEggWeights = dates => {
  const incomingData =
      props.cdata?.eggWeights ||
      props.cdata?.averageWeight ||
      []

  if (Array.isArray(incomingData) && incomingData.length === dates.length) {
    return incomingData.map(item => Number(item))
  }

  return getDailyEggWeights(dates)
}

/**
 * 更新图表
 */
const updateChart = () => {
  if (!chartInstance) return

  const dates = getChartDates()
  const eggRates = getChartEggRates(dates)
  const eggWeights = getChartEggWeights(dates)

  const option = {
    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(59, 136, 178, 0.12)'
        }
      },
      backgroundColor: 'rgba(4, 18, 27, 0.92)',
      borderColor: '#2b7087',
      borderWidth: 1,
      textStyle: {
        color: '#ffffff',
        fontSize: 12
      },
      formatter: params => {
        let result = `${params[0].axisValue}<br/>`

        params.forEach(item => {
          const unit = item.seriesName === '产蛋率' ? '%' : 'g'

          result +=
              `${item.marker}` +
              `${item.seriesName}：` +
              `${Number(item.value).toFixed(1)}${unit}<br/>`
        })

        return result
      }
    },

    legend: {
      show: true,
      top: 0,
      right: 18,
      itemWidth: 14,
      itemHeight: 9,
      itemGap: 18,
      icon: 'roundRect',
      textStyle: {
        color: '#c8dbe6',
        fontSize: 11
      },
      data: ['产蛋率', '蛋重']
    },

    grid: {
      left: 42,
      right: 42,
      top: 38,
      bottom: 28,
      containLabel: false
    },

    xAxis: {
      type: 'category',
      data: dates,
      axisTick: {
        show: false
      },
      axisLine: {
        lineStyle: {
          color: '#31596c',
          width: 1
        }
      },
      axisLabel: {
        color: '#a8bcc8',
        fontSize: 10,
        interval: 0
      }
    },

    yAxis: [
      {
        type: 'value',
        name: '产蛋率(%)',
        min: 0,
        max: 100,
        interval: 20,
        nameGap: 10,
        nameTextStyle: {
          color: '#a8bcc8',
          fontSize: 10
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#a8bcc8',
          fontSize: 10
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: 'rgba(65, 96, 112, 0.42)',
            type: 'dashed'
          }
        }
      },
      {
        type: 'value',
        name: '蛋重(g)',
        min: 0,
        max: 100,
        interval: 20,
        nameGap: 10,
        nameTextStyle: {
          color: '#a8bcc8',
          fontSize: 10
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#a8bcc8',
          fontSize: 10
        },
        splitLine: {
          show: false
        }
      }
    ],

    series: [
      {
        name: '产蛋率',
        type: 'bar',
        yAxisIndex: 0,
        data: eggRates,
        barWidth: 12,
        barGap: '35%',
        itemStyle: {
          color: '#83b94d',
          borderRadius: [3, 3, 0, 0]
        },
        emphasis: {
          itemStyle: {
            color: '#95cb59'
          }
        }
      },
      {
        name: '蛋重',
        type: 'bar',
        yAxisIndex: 1,
        data: eggWeights,
        barWidth: 12,
        itemStyle: {
          color: '#f2a338',
          borderRadius: [3, 3, 0, 0]
        },
        emphasis: {
          itemStyle: {
            color: '#ffb64c'
          }
        },
        label: {
          show: true,
          position: 'insideBottom',
          distance: 5,
          color: '#ffffff',
          fontSize: 8,
          formatter: params => Number(params.value).toFixed(1)
        }
      }
    ]
  }

  chartInstance.setOption(option, true)
}

/**
 * 响应式缩放
 */
const resizeChart = () => {
  chartInstance?.resize()
}

/**
 * 监听父组件数据变化
 */
watch(
    () => props.cdata,
    async () => {
      await nextTick()
      updateChart()
    },
    {
      deep: true
    }
)

/**
 * 生命周期
 */
onMounted(async () => {
  await nextTick()

  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value)
  updateChart()

  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeChart)

  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
})
</script>

<style scoped>
.production-chart {
  width: 100%;
  height: 100%;
  min-height: 190px;
}
</style>