<template>
  <div class="Big">
    <div id="index" ref="appRef">
      <div class="bgscore">
        <dv-loading v-if="loading">Loading...</dv-loading>
        <div v-else class="host-body">
          <!-- 第一行 -->
          <div class="d-flex jc-center">
            <dv-decoration-10 class="dv-dec-10" :color="['#2ecc71']" />
            <div class="d-flex jc-center">
              <dv-decoration-8 class="dv-dec-8" :color="['#2ecc71', '#27ae60']" />
              <div class="titlecontent">
                <div class="title-text">家禽健康智能监测系统</div>
                <div class="title-subtitle">Poultry Health Intelligent Monitoring System</div>
              </div>
              <dv-decoration-8 class="dv-dec-8" :reverse="true" :color="['#2ecc71', '#27ae60']" />
            </div>
            <div style="display: flex;flex-direction: column;align-items: end;justify-content: space-between;width: 33.3%">
              <dv-decoration-10 class="dv-dec-10-s" :color="['#00e94a']"/>
              <div class="buttonStyle">
                <button class="button-link" @click="goRobot()">机器人监测</button>
                <button class="button-link" @click="goModel()">模型检测</button>
                <button class="button-link" @click="goBack()">返回</button>
              </div>
            </div>
          </div>

          <!-- 第二行 -->
          <div class="body-box">
            <!-- 左边 -->
            <div class="content-box2">
              <div class="box-wendu-inner">
                <!-- 声音异常统计 -->
                <div class="panel-box">
                  <dv-border-box-8 :dur="20">
                    <div class="box-content">
                      <!-- 美化后的标题 -->
                      <div class="box-title-wrapper">

                        <div class="box-title">
                          <span class="title-icon">🐔</span>
                          <span>鸡群健康智能监测</span>
                          <span class="title-score">{{score.health}}分</span>
                        </div>
                      </div>
                      <div class="stat-cardsOne">
                        <div class="stat-card card-blue">
                          <div class="card-label">声音异常</div>
                          <div class="card-value">{{enviroScore.abnoramlVoice}}%</div>
                          <div class="card-score">得分 {{enviroScore.abnoramlVoiceScore}}</div>
                        </div>
                        <div class="stat-card card-cyan">
                          <div class="card-label">死淘率</div>
                          <div class="card-value">{{enviroScore.Deadrate}}%</div>
                          <div class="card-score">得分 {{enviroScore.DeadrateScore}}</div>
                        </div>
                        <div class="stat-card card-orange">
                          <div class="card-label">异常粪便</div>
                          <div class="card-value">{{enviroScore.abFenbian}}%</div>
                          <div class="card-score">得分 {{enviroScore.abFenbianScore}}</div>
                        </div>
                        <div class="stat-card card-orange">
                          <div class="card-label">张口率</div>
                          <div class="card-value">{{enviroScore.comb}}%</div>
                          <div class="card-score">得分 {{enviroScore.combScore}}</div>
                        </div>
                        <div class="stat-card card-orange">
                          <div class="card-label">啄羽率</div>
                          <div class="card-value">{{enviroScore.zhuoyu}}%</div>
                          <div class="card-score">得分 {{enviroScore.zhuoyuScore}}</div>
                        </div>
                          <div class="stat-card card-orange">
                          <div class="card-label">产蛋情况</div>
                          <div class="card-value">{{enviroScore.eggproductionrate}}%</div>
                          <div class="card-score">得分 {{enviroScore.eggproductionScore}}</div>
                        </div> -->
                      </div>
                    </div>
                  </dv-border-box-8>
                </div>

                <!-- 声音异常趋势 -->
                <div class="panel-box">
                  <dv-border-box-8 :dur="20">
                    <div class="box-content">
                      <!-- 美化后的标题 -->
                      <div class="box-title-wrapper">

                        <div class="box-title" @click="getVoiceAllArea()">
                          <span class="title-icon">📈</span>
                          <span >健康信息监测</span>
                        </div>
                      </div>
                      <div class="chart-container">
                        <AbnormalVoice :cdata="abvoice"/>
                        <sitaolv :cdata="Deadrate"/>
                        <AbnormalFenbian :cdata="abFenbian"/>
                      </div>
                    </div>
                  </dv-border-box-8>
                </div>

              </div>

              <!-- 中间 -->
              <div class="boxcenter-light2">
                <dv-border-box-13 :color="['#2ecc71', '#00ffc3']">
                <div class="total-score-area">
                  <div class="score-title"  @click="getTotalScore()"><span class="score-total">健康总得分:</span> <span class="score-main">{{score.total}}</span></div>
                  <div class="score-chart">
                    <TotalScore :week-data="Allscore"></TotalScore>
                  </div>

                </div>
                </dv-border-box-13>

                <!-- 监测指标 - 简化版 -->
                <div class="panel-box">
                  <dv-border-box-13 :color="['#27ae60', '#2ecc71']">
                    <div class="box-content">
                      <!-- 简化后的标题 - 只有左侧装饰 -->
<!--                      <div class="box-title-wrapper monitor-title">-->
<!--                        <div class="box-title">-->
<!--                          <span class="title-icon pulse">📊</span>-->
<!--                          <span>核心监测指标</span>-->
<!--                          <div class="title-status">-->
<!--                            <span class="status-dot"></span>-->
<!--                            <span class="status-text">实时监控</span>-->
<!--                          </div>-->
<!--                        </div>-->
<!--                      </div>-->

                      <!-- 简化的图表容器 -->
                      <div class="chart-container">
                        <jiance :cdata="FourScore"></jiance>
                      </div>
                    </div>
                  </dv-border-box-13>
                </div>

                <!-- 环境信息监测 -->
                <div class="panel-box">
                  <dv-border-box-13>
                    <div class="box-content">
                      <!-- 美化后的标题 -->
                      <div class="box-title-wrapper">
                        <div class="box-title">
                          <span class="title-icon">🌡️</span>
                          <span>环境信息监测</span>
                          <span class="title-score warn">{{score.enviro}} 分</span>
                        </div>
                      </div>
                      <div class="env-cards">
                        <div class="env-card">
                          <div class="env-label">温度</div>
                          <div class="env-value">{{enviroScore.temp}}℃</div>
                          <div class="env-score">得分 {{enviroScore.tempScore}}</div>
                        </div>
                        <div class="env-card">
                          <div class="env-label">湿度</div>
                          <div class="env-value">{{enviroScore.humidity}}%</div>
                          <div class="env-score">得分 {{enviroScore.humidityScore}}</div>
                        </div>
                        <div class="env-card">
                          <div class="env-label">二氧化碳</div>
                          <div class="env-value">{{enviroScore.co2}}ppm</div>
                          <div class="env-score">得分 {{enviroScore.co2Score}}</div>
                        </div>
                        <div class="env-card">
                          <div class="env-label">氨气浓度</div>
                          <div class="env-value">{{enviroScore.nh3}}ppm</div>
                          <div class="env-score">得分 {{enviroScore.nh3Score}}</div>
                        </div>
                      </div>
                      <div class="sub-title">
                        <dv-decoration-6 class="sub-title-decoration" :color="['#27ae60']" :dur="2" />
                        <span class="spanmargin">历史环境信息</span>
                      </div>
                      <div class="chart-container">
                        <EnviromentLish :cdata="envirnment"></EnviromentLish>
                      </div>
                    </div>
                  </dv-border-box-13>
                </div>
              </div>

              <!-- 右边 -->
              <div class="box-inner-right2">
                <!-- 产量与重量 -->
                <div class="panel-box">
                  <dv-border-box-8 :dur="20">
                    <div class="box-content">
                      <!-- 美化后的标题 -->
                      <div class="box-title-wrapper">
                        <div class="box-title">
                          <span class="title-icon">🏭</span>
                          <span>生产信息管理</span>
                          <span class="title-score success">{{score.production}} 分</span>
                        </div>
                      </div>
                      <div class="stat-cards">
                        <div class="stat-card card-green">
                          <div class="card-label">产量</div>
                          <div class="card-value">{{enviroScore.eggproductionrate}}%</div>
                          <div class="card-score">得分 {{enviroScore.eggproductionScore}}</div>
                        </div>
                        <div class="stat-card card-yellow">
                          <div class="card-label">平均重量</div>
                          <div class="card-value">{{enviroScore.Deadnum}}g</div>
                          <div class="card-score">得分 {{enviroScore.DeadnumScore}}</div>
                        </div>
                      </div>
                      <div class="sub-title">
                        <dv-decoration-6 class="sub-title-decoration" :color="['#27ae60']" :dur="2" />
                        <span class="spanmargin">历史生产信息</span>
                      </div>
                      <div class="chart-container">
                        <ProductionTrency :cdata="deadrate"/>
                      </div>
                    </div>
                  </dv-border-box-8>
                </div>

                <!-- 行为表现监测 -->
                <div class="panel-box">
                  <dv-border-box-8 :dur="20">
                    <div class="box-content">
                      <!-- 美化后的标题 -->
                      <div class="box-title-wrapper">

                        <div class="box-title">
                          <span class="title-icon">📝</span>
                          <span>采食饮水监测</span>
                          <span class="title-score success">{{score.behavior}} 分</span>
                        </div>
                      </div>
                      <div class="behavior-cards">
                        <div class="behavior-card">
                          <div class="behavior-label">今日用水</div>
                          <div class="behavior-value">{{enviroScore.water}}L</div>
                          <div class="behavior-score">得分 {{enviroScore.waterScore}}</div>
                        </div>
                        <div class="behavior-card">
                          <div class="behavior-label">今日耗料</div>
                          <div class="behavior-value">{{enviroScore.Feed}}t</div>
                          <div class="behavior-score">得分 {{enviroScore.FeedScore}}</div>
                        </div>
                      </div>
                      <div class="sub-title">
                        <dv-decoration-6 class="sub-title-decoration" :color="['#27ae60']" :dur="2" />
                        <span class="spanmargin">历史行为表现</span>
                      </div>
                      <div class="chart-container">
                        <haishuiliang :cdata="Feedandwater"/>
                      </div>
                    </div>
                  </dv-border-box-8>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup>
import {ref, reactive, onMounted, onUnmounted, computed, h} from 'vue'
import { formatTime } from '@/utils/index'
import { WEEK } from '@/constant/index'
import useDraw from '@/utils/useDraw'
import AbnormalVoice from "@/tubiao/AbnormalVoice.vue"
import Sitaolv from "@/tubiao/Sitaolv.vue"
import AbnormalFenbian from "@/tubiao/AbnormalFenbian.vue"
import ProductionTrency from "@/tubiao/ProductionTrency.vue";
import EnviromentLish from "@/tubiao/EnviromentLish.vue"
import TotalScore from "@/tubiao/TotalScore.vue";
import jiance from "@/tubiao/jiance.vue";
import haishuiliang from "@/tubiao/haishuiliang.vue"
import {useRoute, useRouter} from "vue-router";
import {
  getEnvironmentApi,
  getHealthVoiceApi,
  BehaviorHealth,
  getHealthFenbian,
  infomationHealth,
  HealthScore, TotalHealth, eggHealth, FeedHealth, ZhibiaoHealth
} from "@/api/healthsystem/total.js"
import {formatChartData} from "@/utils/getData.js"

//模型检测界面
const goModel= ()=>{
  router.push('/page7')
}


//进行得分数据的获取
const score = ref({
  health:'89',
  enviro:'87',
  production:'34',
  behavior:'89',
  total:'77.7'
})

const enviroScore = ref({
  temp:'23',
  tempScore:'90',
  humidity:'8',
  humidityScore:'90',
  co2:'1200',
  co2Score:'100',
  nh3:'342',
  nh3Score:'100',
  productionrate:'95',
  productioinrateScore:'95',
  avgweight:'56.7',
  avgweightScore:'56.7',
  Feed:'12,4',
  FeedScore:'100',
  water:'34',
  waterScore:'100',
  abnoramlVoice:'9.6',
  abnoramlVoiceScore:'96.0',
  abFenbian:'8',
  abFenbianScore:'93.0',
  Deadrate:'0.10',
  DeadrateScore:'94.5',
  Deadnum:'58.0',
  DeadnumScore:'95.0',
  comb:'10',
  combScore:'95.0',
  zhadui:'12',
  zhaduiScore:'89',
  zhuoyu:'27.1',
  zhuoyuScore:'93.0',
  eggproductionrate:'83.2',
  eggproductionScore:'94.8'
})
//8个图表的信息数据
const abvoice = ref(); //异常音频
const abFenbian = ref(); //异常粪便
const Deadrate = ref(); //死淘率
const Allscore = ref(); //总分书
const FourScore = ref(); //4个分数
const envirnment = ref(); //环境表
const eggProdcutioin = ref(); //产蛋量和产蛋率
const Feedandwater = ref(); //采食和饮水



//导入数据接口
const router = useRouter()
const route = useRoute()
const houseId = ref('1')
const farmId = ref('1')
//机器人监测界面
const goRobot = ()=> {
  router.push({ path: "/page4" })
}

// 声音异常界面
const getVoiceAllArea = ()=>{
  router.push('/page6')
  console.log('获取声音异常界面')
}


// 颜色
const decorationColors = ['#deea56', '#000000']
// 加载标识
const loading = ref(true);

const getData = async () => {
  try {
    const params = {
      farmId: farmId.value,
      houseId: houseId.value
    }


    // // 并发请求所有接口
    const [
      voice,
      fenbian,
      deadrate,
      allscore,
      fourScore,
      environment,
      egg,
      feed
    ] = await Promise. all([
      getHealthVoiceApi(params),
      getHealthFenbian(params),
      BehaviorHealth(params),
      TotalHealth(params),
      ZhibiaoHealth(params),
      getEnvironmentApi(params),
      eggHealth(params),
      FeedHealth(params)
    ]); // ⚠️ 这里应该是 ) 而不是 ),
    //
    // // 格式化数据
    // enviroScore.value = await infomationHealth(params)
    score.value = await HealthScore(params);
    abvoice.value = formatChartData(voice);
    console.log(abvoice.value);
    abFenbian.value = formatChartData(fenbian);
    Deadrate.value = formatChartData(deadrate);
    Allscore.value = formatChartData(allscore);
    FourScore.value = formatChartData(fourScore);
    envirnment.value = formatChartData(environment);
    eggProdcutioin. value = formatChartData(egg);
    Feedandwater.value = formatChartData(feed);


//
//     // 并发请求所有接口
//     const [
//       voice,
//       fenbian,
//       deadrate,
//       allscore,
//       fourScore,
//       environment,
//       egg,
//       feed
//     ] = await Promise.all([
//       getHealthVoiceApi(params),
//       getHealthFenbian(params),
//       BehaviorHealth(params),
//       TotalHealth(params),
//       ZhibiaoHealth(params),
//       getEnvironmentApi(params),
//       eggHealth(params),
//       FeedHealth(params)
//     ])
//
// // 格式化数据
//     enviroScore.value = await infomationHealth(params)
//     score.value = await HealthScore(params)
//
// // 直接赋值，不使用 formatChartData
//     abvoice.value = voice
//     console.log('异常声音数据:', abvoice.value)
//
//     abFenbian.value = fenbian
//     Deadrate.value = deadrate
//     Allscore.value = allscore
//     FourScore.value = fourScore
//     envirnment. value = environment
//     eggProdcutioin.value = egg
//     Feedandwater.value = feed


  } catch (error) {
    console.error('❌ 数据获取失败:', error);
  }
}


// 时间内容
const timeInfo = reactive({
  setInterval: 0,
  dateDay: '',
  dateYear: '',
  dateWeek: ''
})

// 周数据
const weekData = ref([
  { date: '04-15', value: 75 },
  { date: '04-16', value: 72 },
  { date: '04-17', value: 78 },
  { date: '04-18', value: 76 },
  { date: '04-19', value: 74 },
  { date: '04-20', value: 79 },
  { date: '今天', value: 77.77 },
])


/*
* 配置多个数据接口
*
* */
const voiceData = ref([])
const fenbianData = ref([])
const envirData =ref([])
const getTotalScore = ()=>{
  router.push('/page5')
}

/*
* 配置大屏数据接口
* 1、配置异常音频监测的
* 2、配置异常分辨个数的
* 3、配置环境信息数据的
* */

// 环境历史数据
// 适配处理
const { appRef, calcRate, windowDraw, unWindowDraw } = useDraw()

onMounted(() => {
  cancelLoading()
  handleTime()
  // 屏幕适应
  windowDraw()
  calcRate()
  // getAllData(houseId.value)
  getData()
})

onUnmounted(() => {
  unWindowDraw()
  clearInterval(timeInfo.setInterval)
})

// methods
const cancelLoading = () => {
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const handleTime = () => {
  timeInfo.setInterval = setInterval(() => {
    const date = new Date()
    timeInfo.dateDay = formatTime(date, 'HH: mm: ss')
    timeInfo.dateYear = formatTime(date, 'yyyy-MM-dd')
    timeInfo.dateWeek = WEEK[date.getDay()]
  }, 1000)
}

const goBack = () => {
  window.history.back()
}

</script>

<style lang="scss" scoped>
@import '@/assets/scss/index.scss';

.Big{
  background: linear-gradient(to bottom, #062115, #0a3a24);
  width: 100%;
  height:  100%;
}

.box-wendu-inner {
  display: grid;
  grid-template-rows: 300px 1fr;
  width: 100%;
  gap: 2px;
}

.buttonStyle{
  display: flex;
  flex-direction: row;
  align-items: end;
  justify-content: space-between;
  width: 50%;
}

.titlecontent{
  padding-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 350px;
}

.title-text{
  font-size:  30px;
  font-weight:  bold;
  color: #2ecc71;
  letter-spacing: 2px;
  text-shadow: 0 0 10px rgba(46, 204, 113, 0.5);
  margin-bottom: 5px;
}

.title-subtitle{
  font-size: 12px;
  color: #a2d5ab;
  letter-spacing: 1px;
  opacity: 0.9;
}

/* ========== 美化后的标题容器 ========== */
.box-title-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  position: relative;

  .title-decoration-left,
  .title-decoration-right {
    width: 80px;
    height: 20px;
  }

  /* 监测指标标题特殊样式 - 只有左侧装饰 */
  &.monitor-title {
    .title-decoration-left {
      width: 120px;
      height: 25px;
    }

    .box-title {
      background: linear-gradient(90deg,
          rgba(0, 215, 233, 0.1) 0%,
          rgba(74, 158, 255, 0.05) 100%);
      padding: 10px 15px;
      border-radius: 0 8px 8px 0;
      border-left: 3px solid #2ecc71;
      box-shadow: 0 0 15px rgba(0, 215, 233, 0.2);
    }
  }
}

/* ========== 排版布局 ========== */
.box-content {
  padding: 15px;
  height: 100%;
  display:  flex;
  flex-direction:  column;
}

.box-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size:  15px;
  font-weight:  bold;
  color: #27ae60;
  padding-bottom: 8px;
  border-bottom: 2px solid rgba(0, 148, 233, 0.3);
  flex:  1;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom:  -2px;
    left:  0;
    width: 60px;
    height: 2px;
    background: linear-gradient(to right, #2ecc71, transparent);
    box-shadow:0 0 8px #2ecc71;
    animation: titleLineMove 2s ease-in-out infinite;
  }

  .title-icon {
    font-size: 20px;
    filter: drop-shadow(0 0 5px rgba(0, 215, 233, 0.5));

    &.pulse {
      animation: iconPulse 2s ease-in-out infinite;
    }
  }

  .title-score {
    margin-left: auto;
    padding:  4px 12px;
    background: linear-gradient(135deg, rgba(255, 193, 7, 0.2), rgba(255, 138, 0, 0.2));
    border:  1px solid #ffc107;
    border-radius: 12px;
    font-size: 12px;
    color: #ffc107;
    box-shadow: 0 0 10px rgba(255, 193, 7, 0.3);

    &.success {
      background: linear-gradient(135deg, rgba(139, 195, 74, 0.2), rgba(76, 175, 80, 0.2));
      border-color: #8bc34a;
      color: #8bc34a;
      box-shadow: 0 0 10px rgba(139, 195, 74, 0.3);
    }

    &.warn {
      background: linear-gradient(135deg, rgba(255, 138, 0, 0.2), rgba(255, 87, 34, 0.2));
      border-color: #ff8a00;
      color: #ff8a00;
      box-shadow: 0 0 10px rgba(255, 138, 0, 0.3);
    }
  }

  /* 监测指标的实时监控状态 */
  .title-status {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    padding: 4px 12px;
    background: rgba(255, 0, 0, 0.1);
    border: 1px solid rgba(255, 0, 0, 0.5);
    border-radius: 12px;

    .status-dot {
      width: 8px;
      height: 8px;
      background: #ff0000;
      border-radius:  50%;
      box-shadow: 0 0 8px #ff0000;
      animation:  statusBlink 1.5s ease-in-out infinite;
    }

    .status-text {
      font-size: 12px;
      color: #ff5252;
      font-weight: normal;
    }
  }
}

/* ========== 子标题装饰 ========== */
.sub-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #7ec7ff;
  margin:  5px 0 10px;
  padding-left: 10px;
  border-left:  3px solid #27ae60;
  position: relative;

  .sub-title-decoration {
    position: absolute;
    left: -3px;
    width: 20px;
    height: 20px;
  }
}

/* ========== 图表容器 ========== */
.chart-container {
  flex: 1;
  min-height: 0;
}

/* ========== 动画效果 ========== */
@keyframes titleLineMove {
  0%, 100% {
    width: 60px;
    opacity: 1;
  }
  50% {
    width:  100px;
    opacity: 0.5;
  }
}

@keyframes iconPulse {
  0%, 100% {
    transform:  scale(1);
    filter: drop-shadow(0 0 5px rgba(0, 215, 233, 0.5));
  }
  50% {
    transform: scale(1.1);
    filter: drop-shadow(0 0 10px rgba(0, 215, 233, 0.8));
  }
}

@keyframes statusBlink {
  0%, 100% {
    opacity: 1;
    box-shadow: 0 0 8px #ff0000;
  }
  50% {
    opacity: 0.3;
    box-shadow: 0 0 3px #ff0000;
  }
}

/* ========== 统计卡片 ========== */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 12px;
}

.stat-cardsOne {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* ✅ 明确3列 */
  grid-template-rows: repeat(2, 1fr);     /* ✅ 明确2行 */
  gap: 12px;
}

.stat-card {
  padding: 15px;
  border-radius: 6px;
  text-align:  center;
  border: 1px solid;
  background: rgb(23, 178, 234);
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(233, 0, 113, 0.4);
}

.card-blue {
  border-color: #2ecc71;
  background: linear-gradient(135deg, rgba(0, 255, 195, 0.1), rgba(0, 255, 195, 0.05));
}

.card-cyan {
  border-color: #2ecc71;
  background: linear-gradient(135deg, rgba(0, 255, 195, 0.1), rgba(0, 255, 195, 0.05));
}

.card-orange {
  border-color: #2ecc71;
  background: linear-gradient(135deg, rgba(0, 255, 195, 0.1), rgba(0, 255, 195, 0.05));
}

.card-green {
  border-color: #2ecc71;
  background: linear-gradient(135deg, rgba(0, 255, 195, 0.1), rgba(0, 255, 195, 0.05));
}

.card-yellow {
  border-color: #2ecc71;
  background:  linear-gradient(135deg, rgba(0, 255, 195, 0.1), rgba(0, 255, 195, 0.05));
}

.card-label {
  font-size: 16px;
  color: #7ec7ff;
  margin-bottom: 8px;
}

.card-value {
  font-size: 18px;
  color: #c7512d;
  margin-bottom: 5px;
}

.card-score {
  font-size: 22px;
  color: #ffc107;
  font-weight: bold;
}

/* ========== 中间面板-亚健康得分的设置 ========== */
.header-item {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header-score {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size:  15px;
  color: #fff;
}

.header-score .icon {
  font-size: 20px;
}

.header-score .value {
  color: #2ecc71;
  font-weight: bold;
  font-size: 18px;
}

.header-center {
  flex:  1.5;
  display: flex;
  justify-content: center;
}

.total-score-area {
  display: grid;
  grid-template-rows: auto 1fr;
  width: 100%;
  gap: 2px;
}

.score-title {
  padding-top: 10px;
  font-size: 16px;
  color: #27ae60;
  justify-self: center;  // 让盒子在 grid 单元格中水平居中
  margin-top: 5px;
}

.score-main {
  font-size:  56px;
  font-weight:  bold;
  background: linear-gradient(135deg, #ff9d00 0%, #ff6b00 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  margin-bottom: 10px;
  text-shadow: 0 0 20px rgba(255, 157, 0, 0.5);
}

/* ========== 行为卡片 ========== */
.behavior-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 15px;
}

.behavior-card {
  padding: 15px;
  border-radius: 6px;
  text-align: center;
  border: 1px solid #27ae60;
  background: linear-gradient(135deg, rgba(74, 158, 255, 0.1), rgba(74, 158, 255, 0.05));
  transition: all 0.3s;
}

.behavior-card:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(74, 158, 255, 0.4);
}

.behavior-label {
  font-size: 12px;
  color: #7ec7ff;
  margin-bottom: 8px;
}

.behavior-value {
  font-size: 20px;
  font-weight: bold;
  color: #2ecc71;
  margin-bottom: 5px;
}

.behavior-score {
  font-size:  22px;
  color: #ffc107;
  font-weight: bold;
}

/* ========== ��境卡片 ========== */
.env-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 5px;
}

.env-card {
  padding: 15px;
  border-radius: 6px;
  text-align: center;
  border: 1px solid #27ae60;
  background: linear-gradient(135deg, rgba(39, 174, 96, 0.15), rgba(39, 174, 96, 0.05));
  transition: all 0.3s;
}

.env-card:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(0, 215, 233, 0.4);
}

.env-label {
  font-size:  12px;
  color:  #7ec7ff;
  margin-bottom: 8px;
}

.env-value {
  font-size: 24px;
  font-weight:  bold;
  color: #00ffc3;
  margin-bottom: 5px;
}

.env-score {
  font-size: 11px;
  color: #ffc107;
}

/* ========== 页面布局 ========== */
.boxcenter-light2{
  display: grid;
  grid-template-rows: 280px 250px 1fr;
}
.content-box2{
  display: grid;
  grid-template-columns: 3fr 2fr 3fr;
}

.spanmargin{
  margin-left: 15px;
  font-size: 14px;
}

.score-total {
  color: #2ecc71;
  font-weight: bold;
  font-size: 30px;
  text-shadow:
      0 0 10px rgba(0, 215, 233, 0.8),
      0 0 20px rgba(0, 215, 233, 0.6),
      0 0 30px rgba(0, 215, 233, 0.4),
      0 0 40px rgba(0, 215, 233, 0.2);
  letter-spacing: 2px;
  animation: glow 2s ease-in-out infinite alternate;
}
//
//@keyframes glow {
//  from {
//    text-shadow:
//        0 0 10px rgba(0, 215, 233, 0.8),
//        0 0 20px rgba(0, 215, 233, 0.6),
//        0 0 30px rgba(0, 215, 233, 0.4);
//  }
//  to {
//    text-shadow:
//        0 0 20px rgba(0, 215, 233, 1),
//        0 0 30px rgba(0, 215, 233, 0.8),
//        0 0 40px rgba(0, 215, 233, 0.6),
//        0 0 50px rgba(0, 215, 233, 0.4);
//  }
//}
</style>