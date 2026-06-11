<template>
  <div class="Big">
    <div id="index" ref="appRef">
      <div class="bgscore">
        <dv-loading v-if="loading">Loading...</dv-loading>
        <div v-else class="host-body">
          <!-- 第一行 - 标题区域 -->
          <div class="header-section">
            <!-- 左侧装饰 -->
            <div class="header-left"></div>

            <!-- 中间标题 -->
            <div class="title-wrapper">
              <dv-decoration-8 class="dv-dec-8-left" :color="['#00d7e9', '#4a9eff']" />
              <div class="titlecontent">
                <div class="title-text">异常检测界面</div>
                <dv-decoration-5 class="title-decoration" :color="['#4a9eff']" />
                <div class="title-subtitle">Abnormal Detection Interface</div>
              </div>
              <dv-decoration-8 class="dv-dec-8-right" :reverse="true" :color="['#00d7e9', '#4a9eff']" />
            </div>

            <!-- 右侧按钮 -->
            <div class="header-right">
              <button class="button-link" @click="goBack()">
                <span>← 返回</span>
              </button>
            </div>
          </div>

          <!-- 主要内容区域 -->
          <div class="content-wrapper">
            <!-- 第一部分：异常音频检测 -->
            <!-- 异常音频检测 -->
            <div class="detection-section">
              <dv-border-box-12 class="section-container">
                <div class="section-header">
                  <div class="header-icon">🔊</div>
                  <div class="header-title">异常音频检测</div>
                  <div class="header-subtitle">Audio Anomaly Detection</div>
                </div>

                <div class="devices-grid">
                  <div
                      v-for="(device, index) in audioDevices"
                      :key="`audio-${index}`"
                      class="device-card"
                  >
                    <div class="device-header">
                      <div class="device-number">设备 {{ index + 1 }}</div>
                      <div class="device-area">{{ device.area }}</div>
                    </div>

                    <div class="device-content">
                      <div class="image-placeholder">
                        <span class="placeholder-icon">🎧</span>
                        <span class="placeholder-text">待上传音频</span>
                      </div>
                    </div>

                    <div class="device-info">
                      <div class="info-row">
                        <span class="info-label">异常咳嗽次数</span>
                        <span class="info-value">{{ device.result.type }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </dv-border-box-12>
            </div>

            <!-- 第二部分：异常粪便检测 -->
            <div class="detection-section">
              <dv-border-box-12 class="section-container">
                <div class="section-header">
                  <div class="header-icon">💩</div>
                  <div class="header-title">异常粪便检测</div>
                  <div class="header-subtitle">Feces Anomaly Detection</div>
                </div>

                <div class="devices-grid">
                  <!-- 粪便检测设备卡片 -->
                  <div
                      v-for="(device, index) in fecesDevices"
                      :key="`feces-${index}`"
                      class="device-card"
                  >
                    <!-- 设备头部 -->
                    <div class="device-header">
                      <div class="device-number">设备 {{ index + 1 }}</div>
                      <div class="device-area">{{ device.area }}</div>
                    </div>

                    <!-- 检测图片轮播 -->
                    <div class="device-content">
                      <div class="image-wrapper">
                        <swiper
                            v-if="device.items && device.items.length"
                            :modules="[Autoplay]"
                            :loop="true"
                            :autoplay="{ delay: 1500, disableOnInteraction: false }"
                            @slideChange="(swiper) => currentIndex[index] = swiper.realIndex"
                            class="image-swiper"
                        >
                          <swiper-slide
                              v-for="(item, imgIndex) in device.items"
                              :key="imgIndex"
                          >
                            <img
                                :src="item.img"
                                alt="粪便检测图片"
                                class="detection-image"
                                @click="handleImageClick(item.img, index)"
                            />
                          </swiper-slide>
                        </swiper>

                        <div v-else class="image-placeholder">
                          <span class="placeholder-icon">📸</span>
                          <span class="placeholder-text">暂无图片</span>
                        </div>
                      </div>
                    </div>

                    <!-- 检测信息 -->
                    <div class="device-info">
                      <div class="info-row">
                        <span class="info-label">异常粪便占比</span>
                        <span class="info-value">
                          {{
                            device.items[currentIndex[index]]
                                ? device.items[currentIndex[index]].value
                                : '--'
                          }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </dv-border-box-12>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { formatTime } from '@/utils/index'
import { WEEK } from '@/constant/index'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'

import useDraw from '@/utils/useDraw'

// 加载标识
const loading = ref(true)



// 时间内容
const timeInfo = reactive({
  setInterval: 0,
  dateDay: '',
  dateYear: '',
  dateWeek: ''
})

// 音频检测设备数据（4个设备）
const audioDevices = ref([
  {
    area: '1舍1列',
    audioUrl: '', // 音频文件URL，为空���显示占位符
    duration: '00:15',
    result: {
      type: '0',
    }
  },
  {
    area: '1舍2列',
    audioUrl: '', // 音频文件URL，为空���显示占位符
    duration: '00:15',
    result: {
      type: '0',
    }
  },
  {
    area: '1舍3列',
    audioUrl: '', // 音频文件URL，为空���显示占位符
    duration: '00:15',
    result: {
      type: '0',
    }
  },
  {
    area: '1舍4列',
    audioUrl: '', // 音频文件URL，为空���显示占位符
    duration: '00:15',
    result: {
      type: '0',
    }
  }
])

import defaultFecesImg1 from '@/assets/images/feces2.jpeg'
import defaultFecesImg2 from '@/assets/images/feces1.jpeg'
import defaultFecesImg3 from '@/assets/images/feces3.png'
import defaultFecesImg4 from '@/assets/images/feces4.png'
// 设备1
import f0_0 from '@/assets/images/frames0/frame_0000.jpg'
import f0_1 from '@/assets/images/frames0/frame_0001.jpg'
import f0_2 from '@/assets/images/frames0/frame_0002.jpg'
import f0_3 from '@/assets/images/frames0/frame_0003.jpg'
import f0_4 from '@/assets/images/frames0/frame_0004.jpg'
import f0_5 from '@/assets/images/frames0/frame_0005.jpg'

// 设备2
import f1_0 from '@/assets/images/frames1/frame_0001.jpg'
import f1_1 from '@/assets/images/frames1/frame_0002.jpg'
import f1_2 from '@/assets/images/frames1/frame_0003.jpg'
import f1_3 from '@/assets/images/frames1/frame_0004.jpg'
import f1_4 from '@/assets/images/frames1/frame_0005.jpg'
import f1_5 from '@/assets/images/frames1/frame_0006.jpg'


// 设备3
import f2_0 from '@/assets/images/frames2/frame_0000.jpg'
import f2_1 from '@/assets/images/frames2/frame_0002.jpg'
import f2_2 from '@/assets/images/frames2/frame_0003.jpg'
import f2_3 from '@/assets/images/frames2/frame_0004.jpg'
import f2_4 from '@/assets/images/frames2/frame_0005.jpg'
import f2_5 from '@/assets/images/frames2/frame_0006.jpg'

// 设备4
import f3_0 from '@/assets/images/frames3/frame_0001.jpg'
import f3_1 from '@/assets/images/frames3/frame_0002.jpg'
import f3_2 from '@/assets/images/frames3/frame_0003.jpg'
import f3_3 from '@/assets/images/frames3/frame_0004.jpg'
import f3_4 from '@/assets/images/frames3/frame_0005.jpg'
import f3_5 from '@/assets/images/frames3/frame_0006.jpg'
import SwiperCore from "swiper";


// 启用 autoplay 插件
// SwiperCore.use([Autoplay])

// 粪便检测设备数据（4个设备）
// 每个设备多张图片
// const fecesDevices = ref([
//   {
//     area: '1舍1层',
//     imageUrls: [
//       require('@/assets/images/frames0/frame_0000.jpg'),
//       require('@/assets/images/frames0/frame_0001.jpg'),
//       require('@/assets/images/frames0/frame_0002.jpg'),
//       require('@/assets/images/frames0/frame_0003.jpg'),
//       require('@/assets/images/frames0/frame_0004.jpg'),
//       require('@/assets/images/frames0/frame_0005.jpg'),
//     ],
//     result: { type: '12.2%' }
//   },
//   {
//     area: '1舍2层',
//     imageUrls: [
//       require('@/assets/images/frames1/frame_0001.jpg'),
//       require('@/assets/images/frames1/frame_0002.jpg'),
//       require('@/assets/images/frames1/frame_0003.jpg'),
//       require('@/assets/images/frames1/frame_0004.jpg'),
//       require('@/assets/images/frames1/frame_0005.jpg'),
//       require('@/assets/images/frames1/frame_0006.jpg'),
//       require('@/assets/images/frames1/frame_0007.jpg'),
//       require('@/assets/images/frames1/frame_0008.jpg'),
//       require('@/assets/images/frames1/frame_0009.jpg'),
//       require('@/assets/images/frames1/frame_0010.jpg'),
//     ],
//     result: { type: '5.7%' }
//   },
//   {
//     area: '1舍3层',
//     imageUrls: [
//       require('@/assets/images/frames2/frame_0000.jpg'),
//       require('@/assets/images/frames2/frame_0002.jpg'),
//       require('@/assets/images/frames2/frame_0003.jpg'),
//       require('@/assets/images/frames2/frame_0004.jpg'),
//       require('@/assets/images/frames2/frame_0005.jpg'),
//       require('@/assets/images/frames2/frame_0006.jpg'),
//       require('@/assets/images/frames2/frame_0007.jpg'),
//       require('@/assets/images/frames2/frame_0008.jpg'),
//       require('@/assets/images/frames2/frame_0009.jpg'),
//       require('@/assets/images/frames2/frame_0010.jpg'),
//       require('@/assets/images/frames2/frame_0011.jpg'),
//       require('@/assets/images/frames2/frame_0012.jpg'),
//       require('@/assets/images/frames2/frame_0013.jpg'),
//       require('@/assets/images/frames2/frame_0014.jpg'),
//       require('@/assets/images/frames2/frame_0015.jpg'),
//       require('@/assets/images/frames2/frame_0016.jpg'),
//     ],
//     result: { type: '10.4%' }
//   },
//   {
//     area: '1舍4层',
//     imageUrls: [
//       require('@/assets/images/frames3/frame_0000.jpg'),
//       require('@/assets/images/frames3/frame_0001.jpg'),
//       require('@/assets/images/frames3/frame_0002.jpg'),
//       require('@/assets/images/frames3/frame_0003.jpg'),
//       require('@/assets/images/frames3/frame_0004.jpg'),
//       require('@/assets/images/frames3/frame_0005.jpg'),
//       require('@/assets/images/frames3/frame_0006.jpg'),
//       require('@/assets/images/frames3/frame_0007.jpg'),
//       require('@/assets/images/frames3/frame_0008.jpg'),
//       require('@/assets/images/frames3/frame_0009.jpg'),
//     ],
//     result: { type: '25.3%' }
//   }
// ])
const fecesDevices = ref([
  {
    area: '1舍1层',
    items: [
      {
        img: f0_0,
        value: '5.7%'
      },
      {
        img: f0_1,
        value: '8.2%'
      },
      {
        img: f0_2,
        value: '6.1%'
      },
      {
        img: f0_3,
        value: '5.9%'
      },
      {
        img: f0_4,
        value: '12.1%'
      },
      {
        img: f0_5,
        value: '9.7%'
      }
    ]
  },
  {
    area: '1舍2层',
    items: [
      {
        img: f1_0,
        value: '12.2%'
      },
      {
        img: f1_1,
        value: '15.6%'
      },
      {
        img: f1_2,
        value: '10.3%'
      },
      {
        img: f1_3,
        value: '13.8%'
      },
      {
        img: f1_4,
        value: '15.9%'
      },
      {
        img: f1_5,
        value: '14.1%'
      }
    ]
  },
  {
    area: '1舍3层',
    items: [
      {
        img: f2_0,
        value: '10.4%'
      },
      {
        img: f2_1,
        value: '9.8%'
      },
      {
        img: f2_2,
        value: '11.5%'
      },
      {
        img: f2_3,
        value: '13.5%'
      },
      {
        img: f2_4,
        value: '12.6%'
      },
      {
        img: f2_5,
        value: '10.9%'
      }
    ]
  },
  {
    area: '1舍4层',
    items: [
      {
        img: f3_0,
        value: '25.3%'
      },
      {
        img: f3_1,
        value: '28.1%'
      },
      {
        img: f3_2,
        value: '21.4%'
      },
      {
        img: f3_3,
        value: '23.8%'
      },
      {
        img: f3_4,
        value: '24.1%'
      },
      {
        img: f3_5,
        value: '18.9%'
      }
    ]
  }
])
// 点击图片查看
// const handleImageClick = (imageUrl, index) => {
//   console.log(`查看设备${index + 1}大图: `, imageUrl)
//   // 可以在这里添加图片预览逻辑
// }

// 当前轮播到的张数
const currentIndex = ref(Array(fecesDevices.value.length).fill(0))


// 获取状态图标
const getStatusIcon = (status) => {
  const iconMap = {
    normal: '✅',
    warning: '⚠️',
    error: '❌'
  }
  return iconMap[status] || '❓'
}

// 点击图片放大查看
const handleImageClick = (imageUrl, index) => {
  console.log(`查看设备${index + 1}大图: `, imageUrl)
  // 可以在这里添加图片预览功能
}

// 获取音频数据
const getAudioData = async () => {
  try {
    // 替换为你的实际API调用
    // const response = await fetch('/api/audio/detection/all')
    // const data = await response.json()

    // 模拟数据
    // audioDevices.value = data
  } catch (error) {
    console.error('获取音频数据失败:', error)
  }
}

// 获取粪便检测数据
const getFecesData = async () => {
  try {
    // 替换为你的实际API调用
    // const response = await fetch('/api/feces/detection/all')
    // const data = await response.json()

    // 模拟数据
    // fecesDevices.value = data
  } catch (error) {
    console.error('获取粪便检测数据失败:', error)
  }
}

// 获取所有数据
const getAllData = async () => {
  await getAudioData()
  await getFecesData()
}

// 定时刷新数据
const refreshData = () => {
  setInterval(() => {
    getAllData()
  }, 30000) // 每30秒刷新一次
}

// 适配处理
const { appRef, calcRate, windowDraw, unWindowDraw } = useDraw()

onMounted(() => {
  cancelLoading()
  handleTime()
  windowDraw()
  calcRate()
  getAllData()
  refreshData()
})

onUnmounted(() => {
  unWindowDraw()
  clearInterval(timeInfo.setInterval)
})

const cancelLoading = () => {
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const handleTime = () => {
  timeInfo.setInterval = setInterval(() => {
    const date = new Date()
    timeInfo.dateDay = formatTime(date, 'HH:mm: ss')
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

.image-swiper {
  width: 100%;
  height: 100%;
}

.Big {
  background: linear-gradient(to bottom, #0a1628, #0d1e35);
  width: 100%;
  height:  100%;
  overflow: hidden;
}

.host-body {
  height: 100%;
  display:  flex;
  flex-direction:  column;
}

/* ========== 头部区域 ========== */
.header-section {
  display: grid;
  grid-template-columns: 300px 1fr 300px;
  align-items: center;
  padding: 15px 30px;
  gap: 30px;
  min-height: 90px;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.header-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 12px;
}

.title-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.dv-dec-8-left,
.dv-dec-8-right {
  width: 200px;
  height: 50px;
  flex-shrink: 0;
}

.titlecontent {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 0 20px;
}

.title-text {
  font-size:  32px;
  font-weight:  bold;
  color: #00d7e9;
  letter-spacing: 4px;
  text-shadow: 0 0 20px rgba(0, 215, 233, 0.6);
  white-space: nowrap;
}

.title-decoration {
  width: 250px;
  height: 18px;
}

.title-subtitle {
  font-size: 13px;
  color: #4a9eff;
  letter-spacing: 2px;
  opacity: 0.9;
  text-transform: uppercase;
  white-space: nowrap;
}

.button-link {
  padding: 10px 30px;
  background: linear-gradient(135deg, #00d7e9, #4a9eff);
  border:  none;
  border-radius:  6px;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 0 10px rgba(0, 215, 233, 0.3);
  letter-spacing: 1px;

  &:hover {
    box-shadow: 0 0 20px rgba(0, 215, 233, 0.6);
    transform: translateY(-2px);
    background: linear-gradient(135deg, #4a9eff, #00d7e9);
  }

  &:active {
    transform: translateY(0);
  }

  span {
    display: inline-block;
  }
}

/* ========== 主要内容区域 ========== */
.content-wrapper {
  flex: 1;
  display:  flex;
  flex-direction:  column;
  gap: 20px;
  padding: 0 30px 30px;
  overflow: hidden;
}

.detection-section {
  flex: 2;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.section-container {
  height: 100%;
  display:  flex;
  flex-direction:  column;
  padding: 20px;
}

/* ========== 区块头部 ========== */
.section-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 20px;
  margin-bottom: 15px;
  background: linear-gradient(135deg, rgba(0, 215, 233, 0.1), rgba(74, 158, 255, 0.1));
  border-radius: 8px;
  border: 1px solid rgba(0, 215, 233, 0.3);
  flex-shrink: 0;
}

.header-icon {
  font-size: 28px;
  filter: drop-shadow(0 0 10px rgba(0, 215, 233, 0.6));
}

.header-title {
  font-size:  18px;
  color: #00d7e9;
  font-weight: bold;
  letter-spacing: 3px;
  text-shadow: 0 0 15px rgba(0, 215, 233, 0.6);
}

.header-subtitle {
  font-size: 11px;
  color: #4a9eff;
  letter-spacing: 1px;
  opacity: 0.8;
  text-transform: uppercase;
  margin-left: auto;
}

/* ========== 设备网格布局 ========== */
.devices-grid {
  flex: 1;
  display:  grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  min-height: 0;
}

/* ========== 设备卡片 ========== */
.device-card {
  display: flex;
  flex-direction: column;
  background: rgba(10, 22, 40, 0.6);
  border-radius: 8px;
  border: 2px solid rgba(0, 215, 233, 0.2);
  overflow: hidden;
  transition: all 0.3s;

  &:hover {
    border-color: rgba(0, 215, 233, 0.5);
    box-shadow: 0 0 25px rgba(0, 215, 233, 0.3);
    transform: translateY(-3px);
  }

  &.status-error:hover {
    box-shadow: 0 0 25px rgba(255, 71, 87, 0.4);
  }

  &.status-warning:hover {
    box-shadow: 0 0 25px rgba(245, 166, 35, 0.4);
  }
}

/* ========== 设备头部 ========== */
.device-header {
  display:  flex;
  align-items:  center;
  gap: 10px;
  padding: 12px 15px;
  background: linear-gradient(135deg, rgba(0, 215, 233, 0.15), rgba(74, 158, 255, 0.1));
  border-bottom: 1px solid rgba(0, 215, 233, 0.3);
}

.device-number {
  font-size: 14px;
  font-weight: bold;
  color: #00d7e9;
  padding: 4px 10px;
  background: rgba(0, 215, 233, 0.2);
  border-radius: 4px;
  border: 1px solid #00d7e9;
}

.device-area {
  flex: 1;
  font-size: 13px;
  color: #4a9eff;
  font-weight:  bold;
  letter-spacing: 1px;
}

.device-status-badge {
  font-size: 20px;
  filter: drop-shadow(0 0 8px currentColor);
  animation: badgePulse 2s infinite;

  &.badge-error {
    animation:  badgePulseError 1.5s infinite;
  }
}

@keyframes badgePulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

@keyframes badgePulseError {
  0%, 100% {
    transform: scale(1);
    filter: drop-shadow(0 0 8px rgba(255, 71, 87, 0.8));
  }
  50% {
    transform: scale(1.15);
    filter: drop-shadow(0 0 15px rgba(255, 71, 87, 1));
  }
}

/* ========== 设备内容 ========== */
.device-content {
  flex: 1;
  display:  flex;
  flex-direction:  column;
  padding: 12px;
  gap: 10px;
  min-height: 0;
}

.content-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom:  1px solid rgba(0, 215, 233, 0.2);
}

.label-icon {
  font-size: 16px;
  filter: drop-shadow(0 0 6px rgba(0, 215, 233, 0.5));
}

.label-text {
  font-size: 13px;
  color: #4a9eff;
  font-weight: bold;
  letter-spacing: 1px;
}

/* ========== 音频播放器 ========== */
.audio-player-wrapper {
  flex: 1;
  display:  flex;
  align-items: center;
  justify-content: center;
  min-height: 150px;
}

.audio-player {
  width: 100%;
  height:  40px;
  outline: none;
  filter: hue-rotate(180deg) saturate(3);
}



.audio-placeholder,
.image-placeholder {
  width: 100%;
  height: 230px; /* 保证占满空白区域 */
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0,0,0,0.2);
  border-radius: 6px;
  //width: 100%;
  //height: 100%;
  //display: flex;
  //flex-direction: column;
  //align-items: center;
  //justify-content: center;
  //gap: 10px;
  //background: rgba(0, 0, 0, 0.3);
  //border-radius: 6px;
  //border: 2px dashed rgba(0, 215, 233, 0.2);
}

.audio-placeholder,
.placeholder-icon {
  font-size: 36px;
  opacity: 0.3;
  animation: pulse 2s infinite;
}


.audio-placeholder,
.placeholder-text {
  color: #4a9eff;
  font-size: 12px;
  letter-spacing: 1px;
  opacity: 0.6;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.5;
  }
}

/* ========== 检测图片 ========== */
.feces-frame {
  width: 100%;
  height: 250px; /* 可以根据实际调整 */
  overflow: hidden;
  border-radius: 6px;
  margin-top: 5px;
}

.image-swiper {
  width: 100%;
  height: 100%;
}

.detection-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px rgba(0, 215, 233, 0.4);
  }
}

/* ========== 设备信息 ========== */
.device-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: rgba(0, 215, 233, 0.05);
  border-top: 1px solid rgba(0, 215, 233, 0.2);
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  padding: 4px 0;

  &:not(:last-child) {
    border-bottom: 1px solid rgba(0, 215, 233, 0.1);
    padding-bottom: 6px;
  }
}

.info-label {
  color: #4a9eff;
  letter-spacing: 0.5px;
}

.info-value {
  color:  #00d7e9;
  font-weight: bold;

  &.highlight {
    font-size: 14px;
    text-shadow: 0 0 8px rgba(0, 215, 233, 0.6);
  }
}

/* ========== 设备底部 ========== */
.device-footer {
  padding: 10px 12px;
  background: rgba(0, 0, 0, 0.3);
  border-top: 1px solid rgba(0, 215, 233, 0.2);
}

.status-indicator {
  text-align: center;
  font-size: 13px;
  font-weight: bold;
  padding: 6px;
  border-radius: 4px;
  letter-spacing: 1px;

  &.status-normal {
    color: #00d97e;
    background: rgba(0, 217, 126, 0.1);
    border:  1px solid rgba(0, 217, 126, 0.3);
  }

  &.status-warning {
    color: #f5a623;
    background: rgba(245, 166, 35, 0.1);
    border: 1px solid rgba(245, 166, 35, 0.3);
  }

  &.status-error {
    color: #ff4757;
    background: rgba(255, 71, 87, 0.1);
    border: 1px solid rgba(255, 71, 87, 0.3);
    animation: errorBlink 2s infinite;
  }
}

@keyframes errorBlink {
  0%, 100% {
    box-shadow: 0 0 5px rgba(255, 71, 87, 0.3);
  }
  50% {
    box-shadow: 0 0 15px rgba(255, 71, 87, 0.6);
  }
}

/* ========== 响应式 ========== */
@media screen and (max-width: 1600px) {
  .devices-grid {
    gap: 12px;
  }

  .device-number {
    font-size: 12px;
    padding: 3px 8px;
  }

  .device-area {
    font-size: 12px;
  }
}

@media screen and (max-width: 1366px) {
  .header-section {
    grid-template-columns: 250px 1fr 250px;
    min-height: 80px;
    padding: 10px 20px;
  }

  .title-text {
    font-size: 28px;
  }

  .content-wrapper {
    padding: 0 20px 20px;
    gap: 15px;
  }

  .devices-grid {
    gap: 10px;
  }

  .header-title {
    font-size: 16px;
  }

  .device-header {
    padding: 10px 12px;
  }

  .device-content {
    padding: 10px;
  }
}
</style>