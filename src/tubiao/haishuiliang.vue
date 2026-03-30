<template>
  <div ref="chartRef" style="width: 500px;height: 240px;" />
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
      water: [17560, 17290, 15000, 16320, 16740, 16780, 16510], // 用水量 (L)
      feed: [9.134, 9.746, 9.714, 9.609, 9.848, 9.937, 9.575] // 耗料量 (t)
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
      itemHeight: 10,
      itemGap: 15,
      textStyle: {
        color: '#d0e5ff',
        fontSize: 13
      },
      data: ['耗水量', '耗料量']
    },

    grid: {
      containLabel: true,
      left: 10,
      right:  20,
      bottom: 10,
      top: 30
    },

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderColor: '#2d6ebd',
      textStyle: { color: '#fff' },
      formatter: params => {
        let result = `${params[0]. axisValue}<br/>`
        params.forEach(p => {
          if (p.seriesName === '耗水量') {
            const kL = p.value
            const L = (p.value * 1000).toFixed(0)
            result += `${p.marker}${p.seriesName}：${kL}kL (${L}L)<br/>`
          } else {
            result += `${p.marker}${p.seriesName}：${p.value}t<br/>`
          }
        })
        return result
      }
    },

    xAxis: {
      type: 'category',
      data: props.cdata.date,
      boundaryGap:true,
      axisLine: {
        lineStyle: { color: '#2d6ebd' }
      },
      axisLabel: {
        color:  '#d0e5ff',
        fontSize: 13
      },
      axisTick: { show: false }
    },

    yAxis:  [
      {
        type: 'value',
        name: '耗水量(kL)',
        nameTextStyle: {
          color:  '#d0e5ff',
          fontSize: 12
        },
        min: 0,
        max: 20,
        interval: 5,
        axisLine: { show: false },
        axisLabel: {
          color: '#d0e5ff',
          fontSize: 14
        },
        splitLine:  {
          show: true,
          lineStyle: {
            color: '#294a6d',
            type: 'dashed'
          }
        }
      },
      {
        type: 'value',
        name: '耗料量(t)',
        nameTextStyle: {
          color: '#d0e5ff',
          fontSize: 12
        },
        min: 0,
        max:function (value) {
          return Math.floor(value.max + 5)
        },
        interval: 40,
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
      {
        name: '耗水量',
        type: 'line',
        yAxisIndex: 0,
        data: props. cdata.water. map(v => (v / 1000).toFixed(2)), // 转换为千升
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
          width:  3,
          color: '#42A5F5'
        },
        itemStyle: {
          color: '#42A5F5',
          borderColor: '#fff',
          borderWidth: 2
        },
        // label: {
        //   show: true,
        //   position: 'top',
        //   color: '#ffffff',
        //   fontWeight: 'bold',
        //   fontSize: 11,
        //   formatter: '{c}kL'
        // },
        areaStyle: {
          color:  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(66, 165, 245, 0.3)' },
            { offset:  1, color: 'rgba(66, 165, 245, 0)' }
          ])
        }
      },
      {
        name: '耗料量',
        type: 'line',
        yAxisIndex: 1,
        data: props.cdata.feed,
        smooth: true,
        symbol: 'rect',
        symbolSize: 7,
        lineStyle: {
          width:  3,
          color: '#66BB6A'
        },
        itemStyle: {
          color: '#66BB6A',
          borderColor: '#fff',
          borderWidth: 2
        },
        // label: {
        //   show: true,
        //   position:  'bottom',
        //   color:  '#ffffff',
        //   fontWeight:  'bold',
        //   fontSize:  11,
        //   formatter: '{c}t'
        // }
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
})

onUnmounted(() => {
  chartInstance && chartInstance. dispose()
})
</script>