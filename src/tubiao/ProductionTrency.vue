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
      date: ['01-08', '01-09', '01-10', '01-11', '01-12', '01-13', '01-14'],
      eggRate: [92.1, 92.1, 92.1, 92.1, 92.1, 92.1, 92.1], // 产蛋率 (%)
      eggWeight: [65.7, 65.7, 65.7, 65.7, 65.7, 65.7, 65.7] // 蛋重 (g)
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
      data: ['产蛋率', '蛋重']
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
          const unit = p.seriesName === '产蛋率' ? '%' : 'g'
          result += `${p.marker}${p.seriesName}：${p.value}${unit}<br/>`
        })
        return result
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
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
        name: '产蛋率(%)',
        nameTextStyle: {
          color:  '#d0e5ff',
          fontSize: 12
        },
        min: 0,
        max: 100,
        interval: 20,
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
      },
      {
        type:  'value',
        name:  '蛋重(g)',
        nameTextStyle: {
          color: '#d0e5ff',
          fontSize: 12
        },
        min: 0,
        max: 100,
        interval: 20,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 13
        },
        splitLine: {
          show:  false
        }
      }
    ],

    series: [
      {
        name: '产蛋率',
        type:  'bar',
        yAxisIndex: 0,
        data: props.cdata. eggRate?. map(item => item * 1) || [],
        barWidth: 18,
        itemStyle: {
          color: '#7CB342',
          borderRadius: [4, 4, 0, 0]
        },
        label: {
          show: false,
          position: 'top',
          color: '#ffffff',
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}%'
        }
      },
      {
        name: '蛋重',
        type:  'bar',
        yAxisIndex: 1,
        data: props.cdata.eggWeight,
        barWidth: 18,
        itemStyle: {
          color: '#FFA726',
          borderRadius: [4, 4, 0, 0]
        },
        label: {
          show: true,
          position: 'inside',
          color: '#ffffff',
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}g',
          offset: [0, 15]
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