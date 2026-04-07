<template>
  <div ref="chartRef" style="width: 470px;height: 220px;" />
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
      mortality: [28.88, 19.84, 19.86, 24.33, 23.39, 22.54, 23.98], // 死淘率
      piling: [66, 18.5, 12.3, 20.1, 17.8, 16.4, 19.2],           // 打堆率
      gaping:  [8.5, 12.3, 9.7, 14.2, 11.8, 10.5, 13.6],             // 张口率
      comb: [50, 20, 60, 21, 22, 10, 24]              // 鸡冠状况
    })
  },
  title: {
    type: String,
    default: '异常监测(%)'
  }
})

const chartRef = ref(null)
let chartInstance = null

/**
 * 更新图表 - 多系列折线图
 */
const updateChart = () => {
  if (!chartInstance) return

  const option = {
    backgroundColor: 'rgba(0, 0, 0, 0)',

    title: {
      text: props. title,
      left: 'left',
      top: 0,
      textStyle: {
        color: '#FF4757',
        fontSize: 18,
        fontWeight: 'bold',
        textShadowColor: 'rgba(255, 71, 87, 0.5)',
        textShadowBlur: 6
      }
    },

    legend: {
      show: true,
      top: 5,
      right: 20,
      itemWidth: 16,
      itemHeight: 10,
      itemGap: 12,
      textStyle: {
        color: '#B8C5D6',
        fontSize: 12,
        fontWeight: '500'
      },
      data: ['打堆率', '张口率', '鸡冠状况'] // ✅ 添加鸡冠状况
    },

    grid: {
      containLabel: true,
      left:  15,
      right: 25,
      bottom: 15,
      top: 50
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(30, 30, 30, 0.95)',
      borderColor: '#FF4757',
      borderWidth: 2,
      textStyle: {
        color: '#fff',
        fontSize: 13
      },
      formatter: params => {
        let html = `<div style="padding: 5px;">
          <div style="color: #FF4757; font-weight: bold; font-size: 14px; margin-bottom: 8px;">${params[0]. axisValue}</div>`

        params. forEach(p => {
          // ✅ 鸡冠状况不显示百分号
          const unit = p.seriesName === '鸡冠状况' ? '' : '%'
          html += `<div style="margin-top: 5px;">
            ${p.marker}
            ${p.seriesName}：<span style="color: ${p.color}; font-weight: bold; font-size: 14px;">${p.value}${unit}</span>
          </div>`
        })

        html += '</div>'
        return html
      },
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: 'rgba(255, 71, 87, 0.4)',
          width: 2,
          type: 'dashed'
        }
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
      axisLine: {
        lineStyle: {
          color: '#5A6C7D',
          width: 2
        }
      },
      axisLabel: {
        color: '#B8C5D6',
        fontSize: 12,
        fontWeight: '500'
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: '#5A6C7D'
        }
      }
    },

    yAxis:  {
      type: 'value',
      min: function (value) {
        return Math.floor(value. min)
      },
      max:100,
      axisLine: {
        show: true,
        lineStyle:  {
          color: '#5A6C7D',
          width: 2
        }
      },
      axisLabel: {
        color: '#B8C5D6',
        fontSize: 12,
        fontWeight: '500',
        formatter: '{value}%'
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(90, 108, 125, 0.3)',
          type: 'dashed',
          width: 1
        }
      }
    },

    series: [
      // 死淘率
      // {
      //   name: '死淘率',
      //   type: 'line',
      //   data: props.cdata.mortality,
      //   smooth: true,
      //   symbol: 'circle',
      //   symbolSize: 7,
      //   lineStyle: {
      //     width: 3,
      //     color: '#FF4757',
      //     shadowColor: 'rgba(255, 71, 87, 0.5)',
      //     shadowBlur: 10
      //   },
      //   itemStyle: {
      //     color: '#FF4757',
      //     borderColor:  '#fff',
      //     borderWidth: 2,
      //     shadowColor: 'rgba(255, 71, 87, 0.6)',
      //     shadowBlur: 8
      //   },
      //   label:  {
      //     show: false,
      //     position: 'top',
      //     color: '#FF4757',
      //     fontSize: 11,
      //     fontWeight: 'bold',
      //     formatter: '{c}%'
      //   },
      //   emphasis:  {
      //     scale: true,
      //     itemStyle: {
      //       shadowBlur: 15,
      //       shadowColor: 'rgba(255, 71, 87, 0.8)'
      //     }
      //   },
      //   areaStyle: {
      //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      //       { offset: 0, color:  'rgba(255, 71, 87, 0.3)' },
      //       { offset:  1, color: 'rgba(255, 71, 87, 0.05)' }
      //     ])
      //   }
      // },
      // 打堆率
      {
        name: '打堆率',
        type:  'line',
        data:  props.cdata.piling,
        smooth: true,
        symbol: 'rect',
        symbolSize: 6,
        lineStyle: {
          width: 3,
          color: '#F6BD16',
          shadowColor: 'rgba(246, 189, 22, 0.5)',
          shadowBlur:  10
        },
        itemStyle: {
          color: '#F6BD16',
          borderColor: '#fff',
          borderWidth: 2,
          shadowColor: 'rgba(246, 189, 22, 0.6)',
          shadowBlur: 8
        },
        label: {
          show: false,
          position: 'bottom',
          color: '#F6BD16',
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}%'
        },
        emphasis: {
          scale:  true,
          itemStyle: {
            shadowBlur: 15,
            shadowColor: 'rgba(246, 189, 22, 0.8)'
          }
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color:  'rgba(246, 189, 22, 0.25)' },
            { offset:  1, color: 'rgba(246, 189, 22, 0.03)' }
          ])
        }
      },
      // 张口率
      {
        name: '张口率',
        type:  'line',
        data:  props.cdata.gaping,
        smooth: true,
        symbol: 'triangle',
        symbolSize: 7,
        lineStyle: {
          width:  3,
          color: '#E8684A',
          shadowColor: 'rgba(232, 104, 74, 0.5)',
          shadowBlur: 10
        },
        itemStyle: {
          color:  '#E8684A',
          borderColor: '#fff',
          borderWidth: 2,
          shadowColor: 'rgba(232, 104, 74, 0.6)',
          shadowBlur: 8
        },
        label: {
          show:  false,
          position: 'top',
          color: '#E8684A',
          fontSize:  11,
          fontWeight:  'bold',
          formatter:  '{c}%'
        },
        emphasis: {
          scale: false,
          itemStyle: {
            shadowBlur: 15,
            shadowColor: 'rgba(232, 104, 74, 0.8)'
          }
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color:  'rgba(232, 104, 74, 0.25)' },
            { offset:  1, color: 'rgba(232, 104, 74, 0.03)' }
          ])
        }
      },
      // ✅ 新增：鸡冠状况
      {
        name: '鸡冠状况',
        type: 'line',
        data: props.cdata.comb,
        smooth: true,
        symbol: 'diamond',        // 菱形符号
        symbolSize: 8,
        lineStyle: {
          width: 3,
          color: '#7B68EE',       // 紫色
          shadowColor: 'rgba(123, 104, 238, 0.5)',
          shadowBlur: 10
        },
        itemStyle: {
          color: '#7B68EE',
          borderColor: '#fff',
          borderWidth: 2,
          shadowColor: 'rgba(123, 104, 238, 0.6)',
          shadowBlur: 8
        },
        label: {
          show: false,
          position: 'top',
          color: '#7B68EE',
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}'        // 不显示百分号
        },
        emphasis: {
          scale: true,
          itemStyle: {
            shadowBlur: 15,
            shadowColor: 'rgba(123, 104, 238, 0.8)'
          }
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color:  'rgba(123, 104, 238, 0.25)' },
            { offset:  1, color: 'rgba(123, 104, 238, 0.03)' }
          ])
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
  chartInstance = echarts.init(chartRef. value)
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