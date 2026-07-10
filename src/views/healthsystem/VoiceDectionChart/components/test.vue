<!-- LineChart.vue -->
<template>
  <div ref="chartRef" style="width: 100%; height: 400px;"></div>
</template>

<script setup>
import * as echarts from 'echarts';
import { onMounted, ref } from 'vue';

const chartRef = ref(null);

onMounted(() => {
  const myChart = echarts.init(chartRef.value);

  const dates = [
    '2025-06-01', '2025-06-02', '2025-06-03', '2025-06-04', '2025-06-05',
    '2025-06-06', '2025-06-07', '2025-06-08', '2025-06-09', '2025-06-10'
  ];

  const series1 = [1200, 4500, 4800, 4300, 3900, 1100, 3800, 1800, 1900, 2800];
  const series2 = [1500, 3800, 3500, 1800, 5000, 5900, 5500, 1400, 3500, 5000];

  const option = {
    title: {
      text: '次数折线图（带背景区域）'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['系列1', '系列2']
    },
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: {
      type: 'value'
    },
    grid: {
      top: 60,
      left: 50,
      right: 20,
      bottom: 50
    },
    series: [
      {
        name: '系列1',
        type: 'line',
        data: series1,
        smooth: true,
        markArea: {
          silent: true,
          itemStyle: {
            opacity: 0.2
          },
          data: [
            [
              {
                yAxis: 0,
                itemStyle: { color: '#d0f0c0' } // 绿色
              },
              {
                yAxis: 3000
              }
            ],
            [
              {
                yAxis: 3000,
                itemStyle: { color: '#fff2b2' } // 黄色
              },
              {
                yAxis: 5000
              }
            ],
            [
              {
                yAxis: 5000,
                itemStyle: { color: '#f4cccc' } // 红色
              },
              {
                yAxis: 10000
              }
            ]
          ]
        }
      },
      {
        name: '系列2',
        type: 'line',
        data: series2,
        smooth: true
      }
    ]
  };

  myChart.setOption(option);
  window.addEventListener('resize', () => myChart.resize());
});
</script>
