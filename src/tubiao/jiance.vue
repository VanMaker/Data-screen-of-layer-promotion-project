<template>
  <div ref="chartRef" style="width: 100%; height:   240px;" />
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
      date: ['01-08', '01-09', '01-10', '01-11', '01-12', '01-13', '01-14'],
      environment: [65, 88, 62, 75, 73, 75, 76],      // 环境监测
      health: [95, 93, 95, 75, 75, 75, 76],           // 鸡群健康
      production: [93, 93, 93, 93, 93, 93, 93],       // 生产信息
      behavior: [95, 93, 95, 93, 93, 93, 95]          // 行为表现
    })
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
      text: '监测指标',
      left: 'left',
      top: 5,
      textStyle: {
        color: '#E8F4FF',
        fontSize: 16,
        fontWeight: 'bold'
      }
    },

    legend: {
      show: true,
      top: 8,
      right: 20,
      itemWidth: 20,
      itemHeight: 10,
      itemGap: 15,
      textStyle: {
        color: '#A8C5E0',
        fontSize: 13
      },
      data: ['环境监测', '鸡群健康', '生产信息', '行为表现']
    },

    grid: {
      containLabel: true,
      left: 20,
      right: 30,
      bottom: 20,
      top: 60
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(20, 40, 60, 0.9)',
      borderColor: '#4A90E2',
      borderWidth:  1,
      textStyle: {
        color: '#E8F4FF',
        fontSize: 13
      },
      formatter: params => {
        let result = `<div style="padding: 5px;">
          <div style="color:  #A8C5E0; font-weight: bold; margin-bottom: 8px;">${params[0]. axisValue}</div>`

        params.forEach(p => {
          result += `<div style="margin-top: 5px;">
            <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background:  ${p.color}; margin-right: 8px;"></span>
            <span style="color: #A8C5E0;">${p.seriesName}：</span>
            <span style="color: ${p.color}; font-weight: bold;">${p.value}</span>
          </div>`
        })

        result += '</div>'
        return result
      },
      axisPointer: {
        lineStyle: {
          color: 'rgba(168, 197, 224, 0.3)',
          width: 1,
          type: 'dashed'
        }
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: '#3A5A7D',
          width: 1
        }
      },
      axisLabel: {
        color: '#8BA7C7',
        fontSize: 12
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: false
      }
    },

    yAxis: {
      type:  'value',
      min:  50,
      max: 100,
      interval: 10,
      axisLine: {
        show: true,
        lineStyle: {
          color:  '#3A5A7D',
          width:  1
        }
      },
      axisLabel: {
        color: '#8BA7C7',
        fontSize: 12
      },
      splitLine:  {
        show: true,
        lineStyle: {
          color: 'rgba(58, 90, 125, 0.3)',
          type: 'dashed',
          width: 1
        }
      }
    },

    series: [
      // 环境监测
      {
        name: '环境监测',
        type: 'line',
        data: props. cdata.environment,
        smooth: false,
        symbol: 'circle',
        symbolSize:  6,
        showSymbol: true,
        lineStyle:  {
          width: 2,
          color: '#4A9EFF'
        },
        itemStyle: {
          color: '#4A9EFF',
          borderColor: '#0D2642',
          borderWidth: 2
        },
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 3,
            shadowBlur: 10,
            shadowColor: 'rgba(74, 158, 255, 0.5)'
          },
          lineStyle: {
            width: 3
          }
        }
      },
      // 鸡群健康
      {
        name: '鸡群健康',
        type: 'line',
        data: props. cdata.health,
        smooth: false,
        symbol: 'circle',
        symbolSize:  6,
        showSymbol: true,
        lineStyle:  {
          width: 2,
          color: '#52C41A'
        },
        itemStyle: {
          color: '#52C41A',
          borderColor: '#0D2642',
          borderWidth: 2
        },
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 3,
            shadowBlur: 10,
            shadowColor: 'rgba(82, 196, 26, 0.5)'
          },
          lineStyle: {
            width: 3
          }
        }
      },
      // 生产信息
      {
        name: '生产信息',
        type: 'line',
        data: props.cdata.production,
        smooth: false,
        symbol:  'circle',
        symbolSize: 6,
        showSymbol: true,
        lineStyle: {
          width: 2,
          color: '#FAAD14'
        },
        itemStyle: {
          color:  '#FAAD14',
          borderColor: '#0D2642',
          borderWidth: 2
        },
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 3,
            shadowBlur: 10,
            shadowColor: 'rgba(250, 173, 20, 0.5)'
          },
          lineStyle: {
            width: 3
          }
        }
      },
      // 行为表现
      {
        name: '行为表现',
        type: 'line',
        data: props.cdata.behavior,
        smooth: false,
        symbol:  'circle',
        symbolSize: 6,
        showSymbol: true,
        lineStyle: {
          width: 2,
          color: '#F5576C'
        },
        itemStyle: {
          color: '#F5576C',
          borderColor: '#0D2642',
          borderWidth: 2
        },
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 3,
            shadowBlur:  10,
            shadowColor:  'rgba(245, 87, 108, 0.5)'
          },
          lineStyle: {
            width: 3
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
    { deep: true }
)

/**
 * 生命周期
 */
onMounted(() => {
  chartInstance = echarts.init(chartRef.value)
  updateChart()

  // 响应式调整
  const resizeHandler = () => {
    chartInstance && chartInstance.resize()
  }
  window.addEventListener('resize', resizeHandler)

  // 保存清理函数
  chartRef.value._resizeHandler = resizeHandler
})

onUnmounted(() => {
  if (chartRef.value && chartRef.value._resizeHandler) {
    window.removeEventListener('resize', chartRef. value._resizeHandler)
  }
  chartInstance && chartInstance.dispose()
})
</script>