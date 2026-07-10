<template>
  <div ref="chartRef" style="width: 800px;height: 200px;" />
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

/**
 * props 定义
 */
const props = defineProps({
  cdata:  {
    type: Object,
    default: () => ({
      date: ['01-08', '01-09', '01-10', '01-11', '01-12', '01-13', '01-14'],
      temperature: [28.3, 28.4, 25.3, 27.9, 28, 27.4, 26.7],
      humidity: [92, 93, 83, 80, 91, 89, 83],
      co2: [420, 450, 410, 480, 460, 440, 430], // 二氧化碳 (ppm)
      ammonia: [15, 18, 12, 22, 19, 16, 14] // 氨气 (ppm)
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
      right: 200,
      itemWidth: 20,
      itemHeight: 10,
      itemGap: 15,
      textStyle: {
        color: '#d0e5ff',
        fontSize: 13
      },
      data: ['温度', '湿度', '二氧化碳', '氨气']
    },

    grid: {
      containLabel: true,
      left: 10,
      right: 80,
      bottom: 10,
      top: 30
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderColor: '#2d6ebd',
      textStyle: { color: '#fff' },
      formatter: params => {
        let result = `${params[0].axisValue}<br/>`
        params.forEach(p => {
          let unit = ''
          switch(p.seriesName) {
            case '温度':
              unit = '°C'
              break
            case '湿度':
              unit = '%'
              break
            case '二氧化碳':
            case '氨气':
              unit = 'ppm'
              break
          }
          result += `${p.marker}${p.seriesName}：${p.value}${unit}<br/>`
        })
        return result
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
      axisLine: {
        lineStyle: { color:  '#2d6ebd' }
      },
      axisLabel: {
        color: '#d0e5ff',
        fontSize: 14
      },
      axisTick: { show: false }
    },

    yAxis: [
      // Y轴1:  温度
      {
        type: 'value',
        name: '温度(°C)',
        nameTextStyle: {
          color:  '#d0e5ff',
          fontSize: 12
        },
        position: 'left',
        min: 0,
        max: 50,
        interval: 10,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 14
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#294a6d',
            type: 'dashed'
          }
        }
      },
      // Y轴2: 湿度
      {
        type: 'value',
        name: '湿度(%)',
        nameTextStyle: {
          color: '#d0e5ff',
          fontSize: 12
        },
        position: 'left',
        offset: 60,
        min: 0,
        max: 100,
        interval: 20,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 14
        },
        splitLine: {
          show: false
        }
      },
      // Y轴3: 二氧化碳
      {
        type: 'value',
        name: 'CO₂(ppm)',
        nameTextStyle: {
          color:  '#d0e5ff',
          fontSize: 12
        },
        position: 'right',
        min: 0,
        max: 2000,
        interval: 400,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 14
        },
        splitLine: {
          show: false
        }
      },
      // Y轴4: 氨气
      {
        type: 'value',
        name: 'NH₃(ppm)',
        nameTextStyle: {
          color: '#d0e5ff',
          fontSize: 12
        },
        position: 'right',
        offset: 60,
        min:  0,
        max: 50,
        interval: 10,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 14
        },
        splitLine: {
          show:  false
        }
      }
    ],

    series: [
      // 温度
      {
        name: '温度',
        type: 'line',
        yAxisIndex:  0,
        data: props.cdata.temperature,
        smooth: true,
        symbol:  'circle',
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: '#5B8FF9'
        },
        itemStyle: {
          color: '#5B8FF9',
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'top',
          color: '#5B8FF9',
          fontWeight: 'bold',
          fontSize: 11,
          formatter: '{c}°C'
        }
      },
      // 湿度
      {
        name: '湿度',
        type:  'line',
        yAxisIndex: 1,
        data: props.cdata.humidity,
        smooth: true,
        symbol: 'rect',
        symbolSize: 7,
        lineStyle: {
          width:  3,
          color: '#61DDAA'
        },
        itemStyle: {
          color: '#61DDAA',
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'bottom',
          color: '#61DDAA',
          fontWeight:  'bold',
          fontSize:  11,
          formatter: '{c}%'
        }
      },
      // 二氧化碳
      {
        name: '二氧化碳',
        type: 'line',
        yAxisIndex: 2,
        data:  props.cdata.co2,
        smooth: true,
        symbol: 'triangle',
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: '#F6BD16'
        },
        itemStyle: {
          color: '#F6BD16',
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'top',
          color: '#F6BD16',
          fontWeight:  'bold',
          fontSize:  11,
          formatter: '{c}'
        }
      },
      // 氨气
      {
        name: '氨气',
        type: 'line',
        yAxisIndex: 3,
        data: props. cdata.ammonia,
        smooth: true,
        symbol:  'diamond',
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: '#E8684A'
        },
        itemStyle: {
          color: '#E8684A',
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'bottom',
          color: '#E8684A',
          fontWeight:  'bold',
          fontSize:  11,
          formatter: '{c}'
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