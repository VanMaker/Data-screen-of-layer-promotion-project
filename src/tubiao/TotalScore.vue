<template>
  <div ref="chartRef" style="width: 100%;height:200px;" />
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

/**
 * props 定义
 */
const props = defineProps({
  score: {
    type: Number,
    default: 77.77
  },
  weekData:  {
    type: Object,
    default: () => ({
      date: ['09-09', '09-10', '09-11', '09-12', '09-13', '09-14', '9-15'],
      totalScore: [75, 72, 78, 76, 74, 79, 77.77]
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
    backgroundColor: 'rgba(0,0,0,0)',

    // title:  {
    //   text: '亚健康总得分',
    //   left: 'center',
    //   top: '5%',
    //   textStyle: {
    //     color: '#ff9d00',
    //     fontSize: 18,
    //     fontWeight:  'bold'
    //   }
    // },

    grid: {
      left: '5%',
      right: '8%',
      bottom: '10%',
      top: '13%',
      containLabel: false
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0,0,0,0.8)',
      borderColor: '#00d7e9',
      borderWidth: 1,
      textStyle: {
        color: '#fff',
        fontSize: 12
      },
      formatter: params => {
        const p = params[0]
        return `${p.axisValue}<br/>得分：${p.value}`
      }
    },

    xAxis:  {
      type: 'category',
      data: props.weekData.date || [],  // 直接使用 date 数组
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: '#4a9eff',
          width: 2
        }
      },
      axisLabel: {
        color:  '#7ec7ff',
        fontSize:  11,
        fontWeight:  'bold'
      },
      axisTick: { show: false }
    },

    yAxis:  {
      type: 'value',
      name: '健康得分',
      nameLocation: 'end',
      nameGap: 12,
      nameRotate: 0,
      nameTextStyle: {
        color: '#7ec7ff',
        fontSize: 11,
        fontWeight: 'bold',
        padding: [0, 0, 0, 0]
      },
      min: function (value) {
        return Math.floor(value. min - 3)
      },
      max:  function (value) {
        return Math.floor(value.max + 8)
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#4a9eff',
          width: 2
        }
      },
      axisLabel: {
        color:  '#7ec7ff',
        fontSize: 11,
        fontWeight: 'bold'
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(74, 158, 255, 0.15)',
          type: 'dashed'
        }
      }
    },

    series: [
      {
        name: '得分',
        type: 'line',
        data: props.weekData.totalScore || [],  // 直接使用 value 数组
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        lineStyle: {
          width: 4,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#ff6b00' },
              { offset: 1, color: '#ff9d00' }
            ]
          },
          shadowColor: 'rgba(255, 157, 0, 0.5)',
          shadowBlur: 10
        },
        itemStyle: {
          color: '#ff9d00',
          borderColor: '#fff',
          borderWidth: 3,
          shadowColor: 'rgba(255, 157, 0, 0.8)',
          shadowBlur: 8
        },
        areaStyle:  {
          color:  {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color:  'rgba(255, 157, 0, 0.4)' },
              { offset:  0.5, color: 'rgba(255, 157, 0, 0.2)' },
              { offset: 1, color: 'rgba(255, 157, 0, 0.05)' }
            ]
          }
        },
        markPoint: {
          data: [
            {
              type: 'max',
              name: '最高',
              symbol: 'pin',
              symbolSize: 50,
              itemStyle: {
                color:  '#8bc34a'
              },
              label: {
                color: '#fff',
                fontSize: 11
              }
            },
            {
              type:  'min',
              name:  '最低',
              symbol:  'pin',
              symbolSize: 50,
              itemStyle: {
                color: '#ff5252'
              },
              label:  {
                color: '#fff',
                fontSize: 11
              }
            }
          ]
        },
        // markLine: {
        //   silent: true,
        //   lineStyle: {
        //     color:  '#ffc107',
        //     type: 'dashed',
        //     width: 2
        //   },
        //   label: {
        //     color:  '#ffc107',
        //     fontSize: 11,
        //     formatter:  '健康线:  {c}'
        //   },
        //   data: [
        //     {
        //       yAxis: 75,
        //       name: '健康线'
        //     }
        //   ]
        // }
      }
    ]
  }

  chartInstance.setOption(option)
}

/**
 * 监听数据变化
 */
watch(
    () => [props.score, props.weekData],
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

  // 保存 handler 引用以便正确移除
  chartRef.value._resizeHandler = resizeHandler
})

onUnmounted(() => {
  if (chartRef.value && chartRef.value._resizeHandler) {
    window.removeEventListener('resize', chartRef.value._resizeHandler)
  }
  chartInstance && chartInstance.dispose()
})
</script>