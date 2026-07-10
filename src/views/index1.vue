<template>
  <div class="dashboard-container">
    <el-row :gutter="20">
      <!-- 左侧列 -->
      <el-col :span="8">
        <!-- 鸡群健康监测 -->
        <el-card class="info-card">
          <template #header>
            <div class="container">
              <div class="main-score">
                <h3>🐔 鸡群健康智能监测:</h3>
                <span class="score">{{ healthScore }}</span>
                <span class="unit">分</span>
              </div>
            </div>
          </template>
          <div class="card-content">
            <div class="metric-grid">
              <div class="metric-item warning" v-for="(item, index) in healthMetrics" :key="item.label" :class="statusList[index]">
                <div class="label">{{ item.label }}</div>
                <div class="value">{{ item.value }}</div>
                <div class="sub-score">得分 <span class="score">{{ item.score }}</span></div>
              </div>
            </div>
            <div ref="soundHistoryChart" class="chart-container"></div>
            <div ref="mortalityChart" class="chart-container"></div>
            <div ref="fecesChart" class="chart-feces"></div>
          </div>
        </el-card>
      </el-col>

      <!-- 中间列 -->
      <el-col :span="8">
        <div class="central-score">
          <div class="container">
            <h2>亚健康总得分:</h2>
            <h1>{{ totalHealthScore }}</h1>
          </div>
          <div class="history-trend">
            <div ref="healthscoreChart" class="healthchart"></div>
          </div>
        </div>
        <el-card class="info-card">
          <template #header>
            <div class="container">
              <div class="main-score">
                <h3>📊 监测指标</h3>
              </div>
            </div>
          </template>
          <div ref="healthHistoryChart" class="chart-mini"></div>
        </el-card>

        <!-- 环境信息监测 -->
        <el-card class="info-card">
          <template #header>
            <div class="container">
              <div class="main-score">
                <h3>🌡️ 环境信息监测:</h3>
                <span class="score">{{ envScore }}</span>
                <span class="unit">分</span>
              </div>
            </div>
          </template>
          <div class="card-content">
            <div class="metric-grid env">
              <div class="metric-item" v-for="(env, index) in envMetrics" :key="env.label" :class="statusList[index]">
                <div class="label">{{ env.label }}</div>
                <div class="value">{{ env.value }}</div>
                <div class="sub-score">得分 <span class="score">{{ env.score }}</span></div>
              </div>
            </div>
            <div ref="envHistoryChart" class="chart-container"></div>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧列 -->
      <el-col :span="8">
        <!-- 生产信息管理 -->
        <el-card class="info-card production-card">
          <template #header>
            <div class="production-header">
              <div class="production-title">
                <span class="production-title-icon">📊</span>
                <span>生产信息管理</span>
              </div>
              <span class="production-total-score">{{ formatScore(productionScore) }}分</span>
            </div>
          </template>

          <div class="production-content">
            <div class="production-metric-grid">
              <div
                  v-for="(item, index) in productionMetrics"
                  :key="item.label"
                  class="production-metric-item"
                  :class="{ 'production-metric-item--weight': index === 1 }"
              >
                <div class="production-metric-label">{{ item.label }}</div>
                <div class="production-metric-value">{{ item.value }}</div>
                <div class="production-metric-score">得分 {{ formatScore(item.score) }}</div>
              </div>
            </div>

            <div class="production-history-title">
              <span>📉</span>
              <span>历史生产信息</span>
            </div>

            <div ref="eggTrendChart" class="chart-egg"></div>
          </div>
        </el-card>

        <!-- 行为表现监测 -->
        <el-card class="info-card">
          <template #header>
            <div class="container">
              <div class="main-score">
                <h3>📈 行为表现监测:</h3>
                <span class="score">{{ behaviorScore }}</span>
                <span class="unit">分</span>
              </div>
            </div>
          </template>
          <div class="card-content">
            <div class="metric-grid env">
              <div class="metric-item" v-for="(item, index) in behaviorMetrics" :key="item.label" :class="statusList[index]">
                <div class="label">{{ item.label }}</div>
                <div class="value">{{ item.value }}</div>
                <div class="sub-score">得分 <span class="score">{{ item.score }}</span></div>
              </div>
            </div>
            <div ref="consumptionChart" class="chart-container"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="Index">
import { nextTick, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import axios from 'axios'
import { useRoute } from 'vue-router';  // 引入 useRoute 来获取路由参数
import request from '@/utils/request'

const route = useRoute();  // 获取当前路由信息
const houseId = route.params.id;  // 获取路由参数 `id`


const soundHistoryChart = ref(null)
const mortalityChart = ref(null)
const fecesChart = ref(null)
const envHistoryChart = ref(null)
const eggTrendChart = ref(null)
const consumptionChart = ref(null)
const healthHistoryChart = ref(null)
const healthscoreChart = ref(null)

const healthScore = ref()
const totalHealthScore = ref()
const envScore = ref()
const productionScore = ref()
const behaviorScore = ref()

const healthMetrics = ref()
const envMetrics = ref()
const productionMetrics = ref()
const behaviorMetrics = ref()

const statusList = [ "danger","success","waring"]

const formatScore = (value) => {
  const score = Number(value)
  return Number.isFinite(score) ? score.toFixed(1) : '--'
}


// const houseId = router.params;


// API获取的数据
onMounted(() => {
  fetchHealthData()
  fetchEnvData()
  fetchProductionData()
  fetchBehaviorData()
  fetchOverallScore()
  fetchScore()

  // **确保 DOM 渲染完毕再初始化 ECharts**
  nextTick(() => {
    initscoreChart(HealthscoreData.healthScorehistory)
    initSoundHistoryChart(HealthData.healthHistory)
    initMortalityHistoryChart(HealthData.healthHistory)
    initFecesHistoryChart(HealthData.healthHistory)
    initEnvHistoryChart(envData.envHistory)
    initEggTrendChart(productionData.productionHistory)
    initConsumptionChart(behaviorData.behaviorHistory)
    inithealthHistoryChart(overallData)
  })
})

const HealthscoreData = {
  "score": 77.30,
  "healthScorehistory": {
    "days": ['0909', '0910', '0911', '0912', '0913', '0914', '0915'],
    "scores": [72.93, 80.56, 73.93, 77.72, 76.83, 76.45, 77.77]
  }
}

const HealthData = {
  "score": 75.82,
  "metrics": [
    {"label": "声音异常", "value": "21.51%", "score": 60},
    {"label": "死淘率", "value": "0.40%", "score": 69.7},
    {"label": "异常粪便", "value": "3.28%", "score": 96.72}
  ],
  "healthHistory": {
    "days": ['0909', '0910', '0911', '0912', '0913', '0914', '0915'],
    "soundHistory": [22.36, 28.88, 19.84, 19.86, 24.33, 23.39, 22.54],
    "mortalityHistory": [0.40, 0.40, 0.40, 0.40, 0.40, 0.40, 0.40],
    "fecesHistory": [ 0.37, 2.35, 3.03, 2.74, 2.14, 2.51,3.16]
  }
};

const envData = {
  "score": 41.4,
  "metrics": [
    {"label": "实时温度", "value": "26.7", "score": 60},
    {"label": "实时湿度", "value": "92%", "score": 20}
  ],
  "envHistory": {
    "days": ['0909', '0910', '0911', '0912', '0913', '0914', '0915'],
    "temperature": [28.3, 28.4, 25.3, 27.9, 28.0, 27.4, 26.7],
    "humidity": [92, 93.0, 83.0, 80.0, 91.0, 89.0, 83.0, 92.0]
  }}

const productionData = {
  "score": 93.88,
  "metrics": [
    {"label": "产蛋率", "value": "92.1%", "score": 100},
    {"label": "平均蛋重", "value": "65.7g", "score": 100}
  ],
  "productionHistory": {
    "days": ['0909', '0910', '0911', '0912', '0913', '0914', '0915'],
    "eggRates": [92.1, 92.1, 92.1, 92.1, 92.1, 92.1, 92.1],
    "eggWeights": [65.7, 65.7, 65.7, 65.7, 65.7, 65.7, 65.7]
  }}

const behaviorData = {
  "score": 98.03,
  "metrics": [
    {"label": "今日用水", "value": "16970L", "score": 100},
    {"label": "今日耗料", "value": "9.703t", "score": 96.15}
  ],
  "behaviorHistory": {
    "days": ['0909', '0910', '0911', '0912', '0913', '0914', '0915'],
    "waterUsage": [17560, 17290, 15990, 16320, 16740, 16780, 16510],
    "feedConsumption": [9.134, 9.746, 9.714, 9.609, 9.848, 9.937, 9.575]
  }}

const overallData = {
  "days": ['0909', '0910', '0911', '0912', '0913', '0914', '0915'],
  "envscores": [41.4,41.4,41.4,41.4,41.4,41.4,41.4],
  "healthscores": [63.62, 89.34, 62.71, 76.01, 76.21, 76.08, 75.86],
  "productionscores": [93.88,93.88,93.88,93.88,93.88,93.88,93.88],
  "behaviorscores": [92.86, 97.34, 97.86, 99.54, 95.71, 94.29, 99.92]
};

// API获取的数据
//总分模块
const fetchScore = async () => {
  try {
    // const { data } = await axios.get(`http://localhost:8080/api/dashboard/overall?id=${houseId}`)
    // const data = HealthscoreData

    const res = await request({
      url: '/api/dashboard/healthScoreHistory',
      method: 'get',
      params: { id: houseId }
    })

    const rawData = res

// 取最后一条作为当前综合评分
    const latest = rawData[rawData.length - 1]

    const data = {
      score: parseFloat(latest.total_score),
      healthScorehistory: {
        days: rawData.map(item => {
          // 兼容 "2024-04-16 15:46:21" -> "04-16"
          const d = item.time.split(" ")[0]; // "2024-04-16"
          const [year, month, day] = d.split("-");
          return `${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
        }),
        scores: rawData.map(item => parseFloat(item.total_score))
      }
    }

// 赋值
    totalHealthScore.value = data.score

    initscoreChart(data.healthScorehistory)

  } catch (error) {
    console.error('总分数据获取失败', error)
  }
}
//各模块总分
const fetchOverallScore = async () => {
  try {
    // const { data } = await axios.get(`http://localhost:8080/api/dashboard/overall?id=${houseId}`)
    // const data = HealthscoreData

    const res = await request({
      url: '/api/dashboard/overall',
      method: 'get',
      params: { id: houseId }
    })

    const rawData = res

    const data = {
      days: rawData.map(item => {
        // 兼容 "2024-04-16 15:46:21" -> "04-16"
        const d = item.time.split(" ")[0]; // "2024-04-16"
        const [year, month, day] = d.split("-");
        return `${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
      }),
      envscores: rawData.map(item => parseFloat(item.env_score)),
      healthscores: rawData.map(item => parseFloat(item.health_score)),
      productionscores: rawData.map(item => parseFloat(item.information_score)),
      behaviorscores: rawData.map(item => parseFloat(item.behavior_score))
    }

    inithealthHistoryChart(data)

    // initscoreChart(data.healthScorehistory)

  } catch (error) {
    console.error('总分数据获取失败', error)
  }
}
//健康监测
const fetchHealthData = async () => {
  try {
    // const { data } = await axios.get('/api/dashboard/health?id=${houseId}')
    // const data = HealthData
    const res = await request({
      url: '/api/dashboard/health',
      method: 'get',
      params: { id: houseId }
    })
// 假设后端返回的数组是 res
    const rawData = res

// 取最后一条作为当前综合评分
    const latest = rawData[rawData.length - 1]

    const data = {
      score: parseFloat(latest.health_score),
      metrics: [
        { label: "声音异常", value: latest.sound + "%", score: parseFloat(latest.sound_score) },
        { label: "死淘率", value: latest.dead_r + "%", score: parseFloat(latest.dead_score) },
        { label: "异常粪便", value: latest.soil_rate + "%", score: parseFloat(latest.soil_score) }
      ],
      healthHistory: {
        days: rawData.map(item => {
          // 兼容 "2024-04-16 15:46:21" -> "04-16"
          const d = item.time.split(" ")[0]; // "2024-04-16"
          const [year, month, day] = d.split("-");
          return `${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
        }),
        soundHistory: rawData.map(item => parseFloat(item.sound)),
        mortalityHistory: rawData.map(item => parseFloat(item.dead_r)),
        fecesHistory: rawData.map(item => parseFloat(item.soil_rate))
      }
    }

    healthScore.value = data.score
    healthMetrics.value = data.metrics
    initSoundHistoryChart(data.healthHistory)
    initMortalityHistoryChart(data.healthHistory)
    initFecesHistoryChart(data.healthHistory)
  } catch (error) {
    console.error('健康数据获取失败', error)
  }
}
//环境监测
const fetchEnvData = async () => {
  try {
    // const { data } = await axios.get(`/api/dashboard/env?id=${houseId}`)
    // const data = envData

    const res = await request({
      url: '/api/dashboard/env',
      method: 'get',
      params: { id: houseId }
    })

    const rawData = res

// 取最后一条作为当前综合评分
    const latest = rawData[rawData.length - 1]

    const data = {
      score: parseFloat(latest.env_score),
      metrics: [
        { label: "温度", value: latest.temp + "℃", score: parseFloat(latest.temp_score) },
        { label: "湿度", value: latest.hum + "%", score: parseFloat(latest.hum_score) }
      ],
      envHistory: {
        days: rawData.map(item => {
          // 兼容 "2024-04-16 15:46:21" -> "04-16"
          const d = item.time.split(" ")[0]; // "2024-04-16"
          const [year, month, day] = d.split("-");
          return `${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
        }),
        temperature: rawData.map(item => parseFloat(item.temp)),
        humidity: rawData.map(item => parseFloat(item.hum))
      }
    }


    envScore.value = data.score
    envMetrics.value = data.metrics
    initEnvHistoryChart(data.envHistory)

  } catch (error) {
    console.error('环境数据获取失败', error)
  }
}
//生产信息
const fetchProductionData = async () => {
  try {
    // const { data } = await axios.get(`/api/dashboard/production?id=${houseId}`)
    // const data = productionData
    const res = await request({
      url: '/api/dashboard/production',
      method: 'get',
      params: { id: houseId }
    })

    const rawData = res

// 取最后一条作为当前综合评分
    const latest = rawData[rawData.length - 1]

    const data = {
      score: parseFloat(latest.information_score),
      metrics: [
        { label: "产蛋率", value: parseFloat(latest.layegg).toFixed(1) + "%", score: parseFloat(latest.layegg_score) },
        { label: "平均蛋重", value: parseFloat(latest.awe).toFixed(1) + "g", score: parseFloat(latest.awe_score) }
      ],
      productionHistory: {
        days: rawData.map(item => {
          // 兼容 "2024-04-16 15:46:21" -> "04-16"
          const d = item.time.split(" ")[0]; // "2024-04-16"
          const [year, month, day] = d.split("-");
          return `${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
        }),
        eggRates: rawData.map(item => parseFloat(item.layegg)),
        eggWeights: rawData.map(item => parseFloat(item.awe))
      }
    }

    productionScore.value = data.score
    productionMetrics.value = data.metrics
    initEggTrendChart(data.productionHistory)
  } catch (error) {
    console.error('生产数据获取失败', error)
  }
}
//行为表现
const fetchBehaviorData = async () => {
  try {
    // const { data } = await axios.get(`/api/dashboard/behavior?id=${houseId}`)
    // const data = behaviorData

    const res = await request({
      url: '/api/dashboard/behavior',
      method: 'get',
      params: { id: houseId }
    })

    const rawData = res   // 可能要写 res.data，看你封装

// 取最后一条作为当前综合评分
    const latest = rawData[rawData.length - 1]

    const data = {
      score: parseFloat(latest.behavior_score),
      metrics: [
        { label: "今日用水", value: latest.drink + "L", score: parseFloat(latest.drink_score) },
        { label: "今日耗料", value: latest.feed + "t", score: parseFloat(latest.feed_score) }
      ],
      behaviorHistory: {
        days: rawData.map(item => {
          // 兼容 "2024-04-16 15:46:21" -> "04-16"
          const d = item.time.split(" ")[0]; // "2024-04-16"
          const [year, month, day] = d.split("-");
          return `${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
        }),
        waterUsage: rawData.map(item => parseFloat(item.drink)),
        feedConsumption: rawData.map(item => parseFloat(item.feed))
      }
    }


    behaviorScore.value = data.score
    behaviorMetrics.value = data.metrics
    initConsumptionChart(data.behaviorHistory)
  } catch (error) {
    console.error('行为数据获取失败', error)
  }
}


//历史总分柱状图
const initscoreChart = (data) => {
  const chart = echarts.init(healthscoreChart.value);
  chart.setOption({
    grid: {
      left: '5%',      // 左边距
      right: '5%',     // 右边距
      top: '30%',       // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    // title: { text: '健康历史趋势', textStyle: { color: '#fff' } },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['总分'],
      textStyle: { color: '#8FC6FF' }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: [
      {
        type: 'value',
        name: '健康得分',
        axisLabel: { color: '#5470C6' },
        splitLine: { show: false },
        nameTextStyle: {
          color: '#FAC858',
          fontSize: 12
        },
      }
    ],
    series: [
      {
        name: '历史总得分',
        type: 'bar',
        barWidth: '40%',
        data: data.scores,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#4b95e0' }, // 渐变起始颜色
            { offset: 1, color: '#48e1c6' }  // 渐变结束颜色
          ])
        },
        lineStyle: { color: '#5470C6', width: 2 },
        symbol: 'rect',
        symbolSize: 8,
        label: {
          show: true,
          position: 'top',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}'
        },
      }
    ]
  });
};

// 监测指标折线图
const inithealthHistoryChart = (data) => {
  const chart = echarts.init(healthHistoryChart.value);
  chart.setOption({
    grid: {
      left: '3%',      // 左边距
      right: '3%',     // 右边距
      top: '20%',      // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    // title: { text: '健康历史趋势', textStyle: { color: '#fff' } },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['环境监测', '鸡群健康', '生产信息', '行为表现'],
      textStyle: { color: '#8FC6FF' }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: [
      {
        type: 'value',
        name: '健康得分',
        min:50,
        max:100,
        nameTextStyle: {
          color: '#fac859',
          fontSize: 12
        },
        axisLabel: { color: '#5470C6' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: '环境监测',
        type: 'line',
        data: data.envscores,
        lineStyle: { color: '#E69D4F', width: 2 },
        symbol: 'rect',
        symbolSize: 8,
      },
      {
        name: '鸡群健康',
        type: 'line',
        data: data.healthscores,
        lineStyle: { color: '#4F9DE6', width: 2 },
        symbol: 'rect',
        symbolSize: 8
      },
      {
        name: '生产信息',
        type: 'line',
        data: data.productionscores,
        lineStyle: { color: '#E64F6F', width: 2 },
        symbol: 'rect',
        symbolSize: 8
      },
      {
        name: '行为表现',
        type: 'line',
        data: data.behaviorscores,
        lineStyle: { color: '#4FE66D', width: 2 },
        symbol: 'rect',
        symbolSize: 8
      }
    ]
  });
};

// 声音异常柱状图
const initSoundHistoryChart = (data) => {
  const chart = echarts.init(soundHistoryChart.value)
  chart.setOption({
    grid: {
      left: '5%',      // 左边距
      right: '5%',     // 右边距
      top: '25%',       // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    title: { text: '声音异常', textStyle: { color: '#fff' } },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['声音异常'],
      textStyle: { color: '#8FC6FF' }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: [
      {
        type: 'value',
        name: '声音异常(%)',
        nameTextStyle: {
          color: '#4b95e0',
          fontSize: 12
        },
        axisLabel: { color: '#EE6666' },
        splitLine: { lineStyle: { color: '#003353' } }
      }
    ],
    series: [
      {
        name: '声音异常',
        type: 'line',
        data: data.soundHistory,
        lineStyle: { color: '#EE6666', width: 2 },
        symbol: 'circle',
        symbolSize: 8,
        yAxisIndex: 0,
        label: {
          show: true,
          position: 'top',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}%'
        },
      }
    ]
  })
}

// 死淘率折线图
const initMortalityHistoryChart = (data) => {
  const chart = echarts.init(mortalityChart.value)
  chart.setOption({
    grid: {
      left: '5%',      // 左边距
      right: '5%',     // 右边距
      top: '25%',       // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    title: { text: '死淘率', textStyle: { color: '#fff' } },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['死淘率'],
      textStyle: { color: '#8FC6FF' }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: [
      {
        type: 'value',
        name: '死淘率(%)',
        nameTextStyle: {
          color: '#4b95e0',
          fontSize: 12
        },
        axisLabel: { color: '#EE6666' },
        splitLine: { lineStyle: { color: '#003353' } }
      }
    ],
    series: [
      {
        name: '死淘率',
        type: 'line',
        data: data.mortalityHistory,
        lineStyle: { color: '#EE6666', width: 2 },
        symbol: 'circle',
        symbolSize: 8,
        yAxisIndex: 0,
        label: {
          show: true,
          position: 'top',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}%'
        },
      }
    ]
  })
}

// 初始化异常粪便柱状图
const initFecesHistoryChart = (data) => {
  const chart = echarts.init(fecesChart.value)
  chart.setOption({
    grid: {
      left: '5%',      // 左边距
      right: '5%',     // 右边距
      top: '35%',       // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    title: { text: '异常粪便', textStyle: { color: '#fff' } },
    legend: {
      data: ['异常粪便'],
      textStyle: { color: '#8FC6FF' }
    },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: {
      type: 'value',
      name: '异常粪便(个)',
      nameTextStyle: {
        color: '#4b95e0',
        fontSize: 12
      },
      axisLabel: { color: '#8FC6FF' },
      splitLine: { lineStyle: { color: '#003353' } }
    },
    series: [{
      data: data.fecesHistory,
      name: '异常粪便',
      type: 'bar',
      barWidth: '40%',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#ec8d67' }, // 渐变起始颜色
          { offset: 1, color: '#e53434' }  // 渐变结束颜色
        ])
      },
      label: {
        show: true,
        position: 'top',
        color: '#fff'
      }
    }]
  })
}

// 环境历史数据双折线图
const initEnvHistoryChart = (data) => {
  const chart = echarts.init(envHistoryChart.value)
  chart.setOption({
    grid: {
      left: '5%',      // 左边距
      right: '5%',     // 右边距
      top: '25%',       // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    title: { text: '历史环境信息', textStyle: { color: '#fff' } },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['温度', '湿度'],
      textStyle: { color: '#8FC6FF' }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: [
      {
        type: 'value',
        name: '温度(℃)',
        nameTextStyle: {
          color: '#4b95e0',
          fontSize: 12
        },
        axisLabel: { color: '#EE6666' },
        splitLine: { lineStyle: { color: '#003353' } }
      },
      {
        type: 'value',
        name: '湿度(%rh)',
        nameTextStyle: {
          color: '#92cc76',
          fontSize: 12
        },
        axisLabel: { color: '#5470C6' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: '温度',
        type: 'line',
        data: data.temperature,
        lineStyle: { color: '#EE6666', width: 2 },
        symbol: 'circle',
        symbolSize: 8,
        yAxisIndex: 0,
        label: {
          show: true,
          position: 'top',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}℃'
        },
      },
      {
        name: '湿度',
        type: 'line',
        data: data.humidity,
        lineStyle: { color: '#5470C6', width: 2 },
        symbol: 'rect',
        symbolSize: 8,
        yAxisIndex: 1,
        label: {
          show: true,
          position: 'bottom',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}%'
        },
      }
    ]
  })
}

// 产蛋趋势双柱状图
const initEggTrendChart = (data) => {
  if (!eggTrendChart.value || !data) return

  const oldChart = echarts.getInstanceByDom(eggTrendChart.value)
  if (oldChart) oldChart.dispose()

  const chart = echarts.init(eggTrendChart.value)

  chart.setOption({
    backgroundColor: 'transparent',
    animationDuration: 700,
    grid: {
      left: 42,
      right: 42,
      top: 38,
      bottom: 28,
      containLabel: false
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params) => {
        const rate = params.find(item => item.seriesName === '产蛋率')
        const weight = params.find(item => item.seriesName === '蛋重')
        return [
          params[0]?.axisValue ?? '',
          rate ? `产蛋率：${rate.value}%` : '',
          weight ? `蛋重：${weight.value}g` : ''
        ].filter(Boolean).join('<br/>')
      }
    },
    legend: {
      top: 0,
      right: 8,
      data: ['产蛋率', '蛋重'],
      icon: 'roundRect',
      itemWidth: 13,
      itemHeight: 8,
      itemGap: 14,
      textStyle: {
        color: '#c5d6e6',
        fontSize: 11
      }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisTick: { show: false },
      axisLine: {
        lineStyle: {
          color: '#31506c'
        }
      },
      axisLabel: {
        color: '#a9bdd0',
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
        nameGap: 8,
        nameTextStyle: {
          color: '#9eb5c8',
          fontSize: 10,
          padding: [0, 0, 0, -8]
        },
        axisLabel: {
          color: '#9eb5c8',
          fontSize: 10
        },
        axisLine: { show: false },
        splitLine: {
          lineStyle: {
            color: 'rgba(57, 88, 112, 0.55)',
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
        nameGap: 8,
        nameTextStyle: {
          color: '#9eb5c8',
          fontSize: 10,
          padding: [0, -8, 0, 0]
        },
        axisLabel: {
          color: '#9eb5c8',
          fontSize: 10
        },
        axisLine: { show: false },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: '产蛋率',
        type: 'bar',
        yAxisIndex: 0,
        data: data.eggRates,
        barWidth: 10,
        barGap: '25%',
        itemStyle: {
          color: '#8dbd4d',
          borderRadius: [2, 2, 0, 0]
        }
      },
      {
        name: '蛋重',
        type: 'bar',
        yAxisIndex: 1,
        data: data.eggWeights,
        barWidth: 10,
        itemStyle: {
          color: '#f0a23a',
          borderRadius: [2, 2, 0, 0]
        },
        label: {
          show: true,
          position: 'insideBottom',
          distance: 3,
          rotate: 0,
          color: '#f5f8fb',
          fontSize: 8,
          formatter: ({ value }) => Number(value).toFixed(1)
        }
      }
    ]
  })

  requestAnimationFrame(() => chart.resize())
}

// 行为表现双折线图
const initConsumptionChart = (data) => {
  const chart = echarts.init(consumptionChart.value)
  chart.setOption({
    grid: {
      left: '5%',      // 左边距
      right: '5%',     // 右边距
      top: '25%',       // 上边距
      bottom: '5%',    // 下边距
      containLabel: true // 保证坐标轴标签不被裁剪
    },
    title: { text: '历史行为表现', textStyle: { color: '#fff' } },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['用水量', '耗料量'],
      textStyle: { color: '#8FC6FF' }
    },
    xAxis: {
      type: 'category',
      data: data.days,
      axisLabel: { color: '#8FC6FF' }
    },
    yAxis: [
      {
        type: 'value',
        name: '用水量(L)',
        nameTextStyle: {
          color: '#4b95e0',
          fontSize: 12
        },
        axisLabel: { color: '#5470C6' },
        splitLine: { lineStyle: { color: '#003353' } }
      },
      {
        type: 'value',
        name: '耗料量(t)',
        nameTextStyle: {
          color: '#92cc76',
          fontSize: 12
        },
        axisLabel: { color: '#FAC858' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: '用水量',
        type: 'line',
        data: data.waterUsage,
        lineStyle: { color: '#5470C6', width: 2 },
        symbol: 'circle',
        yAxisIndex: 0,
        label: {
          show: true,
          position: 'top',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}L'
        },
      },
      {
        name: '耗料量',
        type: 'line',
        data: data.feedConsumption,
        lineStyle: { color: '#FAC858', width: 2 },
        symbol: 'rect',
        yAxisIndex: 1,
        label: {
          show: true,
          position: 'bottom',
          color: '#fff',
          fontSize: 12,
          formatter: '{c}t'
        },
      }
    ]
  })
}

</script>

<style scoped lang="scss">
.dashboard-container {
  background: #001529;
  min-height: 100vh;
  padding: 8px;
  color: white;
  h3{
    color: white;
  }
}

.info-card {
  background: #002140;
  border: none;
  margin-bottom: 5px;
}

.card-content {
  padding: 5px;
}

.container {
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  height: 5px; /* 设置父容器高度为视口高度 */
}

.main-score {
  display: flex;
  align-items: center;
  gap: 5px; /* 调整元素之间的间距 */
  text-align: center;
}

.score {
  font-size: 24px; /* 调整分数的字体大小 */
  font-weight: bold;
  color: #48e1c6;
}

.unit {
  font-size: 20px; /* 调整单位的字体大小 */
  color: #4b95e0;
  font-weight: bold;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 4px 0;
}

.env {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
  margin: 8px 0;
}

.metric-item {
  background: #003366;
  padding: 10px;
  border-radius: 8px;
  border-left: 4px solid;

  &.warning { border-color: #FAC858; }
  &.danger { border-color: #EE6666; }
  &.success { border-color: #91CC75; }
}

.label {
  color: #8FC6FF;
  font-size: 12px;
}

.value {
  font-size: 24px;
  font-weight: 600;
  margin: 5px 0;
  color: white;
}

.sub-score {
  color: #8FC6FF;
  font-size: 1.3em;
}


.central-score {
  text-align: center;
  padding-top: 40px;

  background: #002140;
  border-radius: 8px;
  margin-bottom: 8px;

  h1 {
    font-size: 72px;
    margin: 0;
    color: #FAC858;
  }

  h2 {
    color: #8FC6FF;
    margin: 10px 0;
  }

  .history-trend{
    margin-top: 1%;
    height: 124px;
    .healthchart{
      height: 124px;
      width: 100%;
    }
  }
}

/* 添加这些样式 */
.chart-container {
  height: 230px; /* 确保有明确高度 */
  width: 100%;
  margin-top: 4%;
}

.chart-mini {
  height: 150px; /* 确保有明确高度 */
  width: 100%;
  margin-top: 4%;
}

.chart-egg {
  height: 218px; /* 确保有明确高度 */
  width: 100%;
  margin-top: 4%;
}

.chart-feces {
  height: 165px; /* 确保有明确高度 */
  width: 100%;
  margin-top: 4%;
}

/* 生产信息管理模块 */
.production-card {
  border: 1px solid #234d72;
  background: #071a2f;
  overflow: hidden;

  :deep(.el-card__header) {
    padding: 8px 12px 6px;
    border-bottom: none;
    background: transparent;
  }

  :deep(.el-card__body) {
    padding: 0 10px 8px;
  }
}

.production-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 28px;
  padding-bottom: 6px;
  border-bottom: 1px solid #20a5b6;
}

.production-title {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #38d28a;
  font-size: 14px;
  font-weight: 700;
}

.production-title-icon {
  font-size: 15px;
}

.production-total-score {
  min-width: 44px;
  padding: 3px 8px;
  border: 1px solid #8fb73b;
  border-radius: 14px;
  color: #a7d34b;
  background: rgba(74, 105, 24, 0.18);
  box-shadow: inset 0 0 7px rgba(139, 185, 58, 0.18);
  text-align: center;
  font-size: 11px;
  font-weight: 700;
}

.production-content {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.production-metric-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 8px;
}

.production-metric-item {
  height: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 1px solid #6f9d55;
  border-radius: 4px;
  background: rgba(19, 45, 46, 0.68);
}

.production-metric-item--weight {
  border-color: #9b812d;
}

.production-metric-label {
  color: #4eb9ee;
  font-size: 12px;
  line-height: 1.2;
}

.production-metric-value {
  margin-top: 4px;
  color: #ef6834;
  font-size: 14px;
  line-height: 1.15;
}

.production-metric-score {
  margin-top: 2px;
  color: #ffd21c;
  font-size: 17px;
  line-height: 1.15;
  font-weight: 700;
}

.production-history-title {
  height: 28px;
  display: flex;
  align-items: center;
  gap: 5px;
  color: #58b9e8;
  font-size: 11px;
}

.production-card .chart-egg {
  width: 100%;
  height: 175px;
  margin-top: 0;
}

</style>
