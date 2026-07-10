<template>
  <div ref="chartRef" style="width: 470px;height:180px;" />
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
      date: ['09-09', '09-10', '09-11', '09-12', '09-13', '09-14', '09-15'],
      ydata: [12.5, 8.2, 15.6, 9.4, 7.8, 11.2, 6.5]
    })
  },
  name: {
    type: String,
    default: '异常粪便'
  }
})

const chartRef = ref(null)
let chartInstance = null

/**
 * 更新图表 - 渐变柱状图，健康监测配色
 */
const updateChart = () => {
  if (!chartInstance) return

  const option = {
    backgroundColor: 'rgba(0, 0, 0, 0)',

    title: {
      text: '异常粪便(%)',
      left: 'left',
      top: 0,
      textStyle: {
        color: '#00E5A0',        // 青绿色标题
        fontSize: 18,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 229, 160, 0.5)',
        textShadowBlur: 6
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
      backgroundColor: 'rgba(15, 40, 50, 0.95)',
      borderColor: '#00E5A0',
      borderWidth: 2,
      textStyle: {
        color: '#fff',
        fontSize: 14
      },
      formatter: params => {
        const p = params[0]
        const color = p.value > 12 ? '#FFA726' : '#00E5A0'
        return `<div style="padding:  5px;">
          <div style="color: #00E5A0; font-weight: bold; font-size: 15px;">${p.axisValue}</div>
          <div style="margin-top: 8px;">
            <span style="display: inline-block;width: 12px;height: 12px;border-radius: 2px;background: ${color};margin-right: 8px;"></span>
            ${props.name}：<span style="color: ${color}; font-weight: bold; font-size: 16px;">${p.value}%</span>
          </div>
          <div style="margin-top:  5px; color: #B0BEC5; font-size: 12px;">
            ${p.value > 12 ? '⚠️ 超过正常值' : '✓ 正常范围'}
          </div>
        </div>`
      },
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(0, 229, 160, 0.1)'
        }
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
      axisLine: {
        lineStyle:  {
          color: '#4A90A4',
          width: 2
        }
      },
      axisLabel: {
        color: '#A8D5E2',
        fontSize: 13,
        fontWeight: '500'
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: '#4A90A4'
        }
      }
    },

    yAxis:  {
      type: 'value',
      min: function (value) {
        return Math.floor(value.min)
      },
      max:function (value) {
        return Math.floor(value.max + 5)
      },
      axisLine: {
        show: true,
        lineStyle: {
          color:  '#4A90A4',
          width: 2
        }
      },
      axisLabel: {
        color: '#A8D5E2',
        fontSize: 13,
        fontWeight: '500',
        formatter: '{value}%'
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(74, 144, 164, 0.25)',
          type: 'dashed',
          width: 1
        }
      }
    },

    series: [
      {
        name: props.name,
        type: 'bar',
        barWidth: '45%',
        data: props.cdata.ydata. map(value => ({
          value,
          itemStyle: {
            // 根据数值动态改变颜色
            color:  value > 12
                ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#FFA726' },
                  { offset: 0.5, color: '#FF9800' },
                  { offset: 1, color: '#F57C00' }
                ])
                : new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset:  0, color: '#00E5A0' },
                  { offset: 0.5, color: '#00BFA5' },
                  { offset: 1, color: '#00897B' }
                ]),
            borderRadius: [8, 8, 0, 0],
            shadowColor: value > 12 ? 'rgba(255, 167, 38, 0.5)' : 'rgba(0, 229, 160, 0.5)',
            shadowBlur: 10,
            shadowOffsetY: 3
          }
        })),
        label: {
          show: true,
          position: 'top',
          color: '#E0F7FA',
          fontSize: 13,
          fontWeight: 'bold',
          formatter: '{c}%',
          textShadowColor:  'rgba(0, 0, 0, 0.8)',
          textShadowBlur: 3
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 20,
            shadowOffsetY:  5
          },
          label: {
            fontSize: 15,
            color: '#FFFFFF'
          }
        },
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