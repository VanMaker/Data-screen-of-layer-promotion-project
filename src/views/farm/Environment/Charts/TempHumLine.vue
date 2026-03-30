<template>
  <div ref="chartRef" style="width: 100%; height: 250px;"></div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from "vue";
import * as echarts from "echarts";

// 定义接收的 props
const props = defineProps({
  xdata: {
    type: Array,
    required: true
  },
  tempdata: {
    type: Array,
    required: true
  },
  humidata: {
    type: Array,
    required: true
  }
});

const chartRef = ref(null);
let chart = null;

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value);
  setChart(); // 初始化一次空图表
};

// 配置并更新图表
const setChart = () => {
  if (!chart) return;
  const option = {
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(50,50,50,0.2)",
      borderRadius: 8
    },
    legend: {
      data: ["温度信息", "湿度信息"],
      right: "0",
      textStyle: { color: "#fff", fontSize: 12 }
    },
    grid: { left: "5%", right: "8%", bottom: "10%", containLabel: true },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: props.xdata || [],
      axisLine: { show: true },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { color: "#fff" }
    },
    yAxis: {
      type: "value",
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { color: "#fff" }
    },
    series: [
      {
        name: "温度信息",
        type: "line",
        data: props.tempdata || [],
        smooth: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: { width: 3, color: "#ff7f50" },
        itemStyle: { color: "#ff7f50", borderWidth: 2, borderColor: "#fff" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(255,127,80,0.4)" },
            { offset: 1, color: "rgba(255,127,80,0)" }
          ])
        }
      },
      {
        name: "湿度信息",
        type: "line",
        data: props.humidata || [],
        smooth: true,
        symbol: "triangle",
        symbolSize: 10,
        lineStyle: { width: 3, color: "#32c5e9" },
        itemStyle: { color: "#32c5e9", borderWidth: 2, borderColor: "#fff" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(50,197,233,0.4)" },
            { offset: 1, color: "rgba(50,197,233,0)" }
          ])
        }
      }
    ]
  };
  chart.setOption(option);
};

// 监听 props 变化，自动更新图表
watch(
    () => [props.xdata, props.tempdata, props.humidata],
    () => {
      setChart();
    },
    { deep: true }
);

onMounted(() => {
  initChart();
  window.addEventListener("resize", () => chart && chart.resize());
});

onUnmounted(() => {
  window.removeEventListener("resize", () => chart && chart.resize());
  chart && chart.dispose();
});
</script>

<style scoped>
</style>
