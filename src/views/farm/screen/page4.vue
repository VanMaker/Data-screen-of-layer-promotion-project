<template>
  <div class="Big">
    <div id="index" ref="appRef">
      <div class="bgscore">
        <dv-loading v-if="loading">Loading...</dv-loading>
        <div v-else class="host-body">
          <!-- 第一行 - 标题区域 -->
          <div class="header-section">
            <!-- 左侧装饰 -->
            <div class="header-left">
              <!--              <dv-decoration-10 class="dv-dec-10" : color="['#00d7e9']" />-->
            </div>

            <!-- 中间标题 -->
            <div class="title-wrapper">
              <dv-decoration-8 class="dv-dec-8-left" :color="['#00d7e9', '#4a9eff']" />
              <div class="titlecontent">
                <div class="title-text">机器人巡检界面</div>
                <dv-decoration-5 class="title-decoration" :color="['#4a9eff']" />
                <div class="title-subtitle">Robot Inspection Interface</div>
              </div>
              <dv-decoration-8 class="dv-dec-8-right" :reverse="true" :color="['#00d7e9', '#4a9eff']" />
            </div>

            <!-- 右侧按钮 -->
            <div class="header-right">
              <!--              <dv-decoration-10 class="dv-dec-10" :color="['#00d7e9']" />-->
              <button class="button-link" @click="goBack()">
                <span>← 返回</span>
              </button>
            </div>
          </div>

          <!-- 第二行 - 笼位信息区域 -->
          <div class="info-section">
            <dv-border-box-8 :reverse="true" :color="['#00d7e9', '#4a9eff']">
              <div class="info-container">
                <!-- 位置信息 -->
                <div class="location-info">
                  <div class="info-header">
                    <!--                    <dv-decoration-3 style="width: 500px; height: 30px;" :color="['#00d7e9']" />-->
                    <span class="header-title">当前位置</span>
                  </div>
                  <div class="location-items">
                    <div class="location-item">
                      <div class="location-icon">📍</div>
                      <div class="location-detail">
                        <span class="location-label">列和行信息</span>
                        <span class="location-value">第{{ locationData.column }}列 第{{ locationData.row }}行</span>
                      </div>
                    </div>
                    <div class="location-item">
                      <div class="location-icon">🏠</div>
                      <div class="location-detail">
                        <span class="location-label">舍</span>
                        <span class="location-value">{{ locationData.house }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </dv-border-box-8>
          </div>

          <!-- 第三行 - 摄像头区域 (2行2列) -->
          <div class="camera-section">
            <dv-border-box-12>
              <div class="camera-grid">
                <!-- 摄像头1 - 左上 -->
                <div class="camera-box">
                  <div class="camera-header">
                    <span class="camera-number">01</span>
                    <span class="camera-name">第1层摄像头</span>
                    <div class="camera-status" :class="cameraData.camera1.status">
                      <span class="status-dot"></span>
                      <span>{{ cameraData.camera1.status === 'online' ? '在线' : '离线' }}</span>
                    </div>
                  </div>
                  <div class="camera-display">
                    <img
                        v-if="cameraData.camera1.image"
                        :src="cameraData.camera1.image"
                        alt="Camera 1"
                        class="camera-image"
                        @error="handleImageError($event, 'camera1')"
                    />
                    <div v-else class="camera-placeholder">
                      <div class="placeholder-icon">📷</div>
                      <span>暂无图像</span>
                    </div>
                  </div>
                </div>

                <!-- 摄像头2 - 右上 -->
                <div class="camera-box">
                  <div class="camera-header">
                    <span class="camera-number">02</span>
                    <span class="camera-name">第2层摄像头</span>
                    <div class="camera-status" :class="cameraData.camera2.status">
                      <span class="status-dot"></span>
                      <span>{{ cameraData.camera2.status === 'online' ? '在线' : '离线' }}</span>
                    </div>
                  </div>
                  <div class="camera-display">
                    <img
                        v-if="cameraData.camera2.image"
                        :src="cameraData.camera2.image"
                        alt="Camera 2"
                        class="camera-image"
                        @error="handleImageError($event, 'camera2')"
                    />
                    <div v-else class="camera-placeholder">
                      <div class="placeholder-icon">📷</div>
                      <span>暂无图像</span>
                    </div>
                  </div>
                </div>

                <!-- 摄像头3 - 左下 -->
                <div class="camera-box">
                  <div class="camera-header">
                    <span class="camera-number">03</span>
                    <span class="camera-name">第3层摄像头</span>
                    <div class="camera-status" :class="cameraData.camera3.status">
                      <span class="status-dot"></span>
                      <span>{{ cameraData.camera3.status === 'online' ? '在线' : '离线' }}</span>
                    </div>
                  </div>
                  <div class="camera-display">
                    <img
                        v-if="cameraData.camera3.image"
                        :src="cameraData.camera3.image"
                        alt="Camera 3"
                        class="camera-image"
                        @error="handleImageError($event, 'camera3')"
                    />
                    <div v-else class="camera-placeholder">
                      <div class="placeholder-icon">📷</div>
                      <span>暂无图像</span>
                    </div>
                  </div>
                </div>

                <!-- 摄像头4 - 右下 -->
                <div class="camera-box">
                  <div class="camera-header">
                    <span class="camera-number">04</span>
                    <span class="camera-name">第4层摄像头</span>
                    <div class="camera-status" :class="cameraData.camera4.status">
                      <span class="status-dot"></span>
                      <span>{{ cameraData.camera4.status === 'online' ? '在线' : '离线' }}</span>
                    </div>
                  </div>
                  <div class="camera-display">
                    <img
                        v-if="cameraData.camera4.image"
                        :src="cameraData.camera4.image"
                        alt="Camera 4"
                        class="camera-image"
                        @error="handleImageError($event, 'camera4')"
                    />
                    <div v-else class="camera-placeholder">
                      <div class="placeholder-icon">📷</div>
                      <span>暂无图像</span>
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
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { formatTime } from '@/utils/index'
import { WEEK } from '@/constant/index'
import useDraw from '@/utils/useDraw'
import { RobotInfo } from "@/api/healthsystem/total.js"

// 基础URL
const BASE_IMAGE_URL = 'http://121.199.0.105:10031/transfer'


// 预设的图片URL数组（用于 layer=1）
const layer1ImageUrls = [
  '/photos/image?id=8576',
  '/photos/image?id=8577',
  '/photos/image?id=8578',
  '/photos/image?id=8576',
  '/photos/image?id=8591',
  '/photos/image?id=8592',
  '/photos/image?id=8590',
  '/photos/image?id=9941',
  '/photos/image?id=9942',
  '/photos/image?id=9943'
]

// 当前使用的数组索引
let currentLayer1Index = 0

// 配置
const config = {
  refreshInterval:  3000 // 3秒刷新一次
}

const loading = ref(true)
const houseId = ref(1)
let refreshTimer = null

// 摄像头数据
const cameraData = reactive({
  camera1: { image: '', status: 'offline', layer: 1, loading: false, imageUrl: '' },
  camera2: { image: '', status: 'offline', layer: 2, loading: false, imageUrl: '' },
  camera3: { image: '', status: 'offline', layer: 3, loading: false, imageUrl: '' },
  camera4: { image:  '', status: 'offline', layer: 4, loading: false, imageUrl: '' }
})

// 位置数据
const locationData = reactive({
  column: '-',
  row: '-',
  house: '-号舍',
  cage: '第-行'
})

// 时间内容
const timeInfo = reactive({
  setInterval:  0,
  dateDay:  '',
  dateYear: '',
  dateWeek: ''
})

// 存储上一次 layer=2 的 imageUrl
let previousLayer2ImageUrl = null

// 更新 layer=1 的图片
const updateLayer1Image = () => {
  if (layer1ImageUrls.length > 0) {
    const finalImageUrl = layer1ImageUrls[currentLayer1Index]
    const fullImageUrl = `${BASE_IMAGE_URL}${finalImageUrl}`

    cameraData.camera1.image = fullImageUrl
    cameraData.camera1.status = 'online'
    cameraData.camera1.imageUrl = finalImageUrl
    cameraData.camera1.timestamp = new Date().toISOString()

    // 更新索引，循环使用
    currentLayer1Index = (currentLayer1Index + 1) % layer1ImageUrls.length

    console.log(`📸 Layer 1 更新: ${fullImageUrl}, 下一个索引: ${currentLayer1Index}`)
  }
}

// 处理图像数据
const processImageData = (data) => {
  console.log('📸 处理图像数据:', data)

  if (!data || !Array.isArray(data)) {
    console.warn('⚠️ 无效的数据格式')
    return
  }

  // 重置除 camera1 外的其他摄像头状态
  Object.keys(cameraData).forEach(key => {
    if (key !== 'camera1') {
      cameraData[key].image = ''
      cameraData[key].status = 'offline'
    }
  })

  // 标记是否有 layer=1 的数据
  let hasLayer1 = false
  // 存储当前 layer=2 的 imageUrl
  let currentLayer2ImageUrl = null

  // 按 layer 分组处理数据
  data.forEach(item => {
    const { layer, imageUrl, shed, col, row_num, ts } = item

    // 更新位置信息（使用第一条数据）
    if (data.indexOf(item) === 0) {
      locationData.column = col || '-'
      locationData. row = row_num || '-'
      locationData.house = `${shed}号舍` || '-号舍'
    }

    if (layer === 1) {
      hasLayer1 = true
      // layer=1 使用预设图片，不处理接口返回的数据
      return
    }

    // 捕获 layer=2 的 imageUrl
    if (layer === 2) {
      currentLayer2ImageUrl = imageUrl
    }

    // 其他 layer 正常从接口获取
    const fullImageUrl = imageUrl ?  `${BASE_IMAGE_URL}${imageUrl}` : ''
    console.log(`Layer ${layer}: ${fullImageUrl}`)

    // 根据 layer 更新对应的摄像头
    const cameraKey = `camera${layer}`
    if (cameraData[cameraKey]) {
      cameraData[cameraKey]. image = fullImageUrl
      cameraData[cameraKey].status = fullImageUrl ?  'online' : 'offline'
      cameraData[cameraKey].imageUrl = imageUrl
      cameraData[cameraKey].timestamp = ts
    }
  })

  // 判断是否需要更新 layer=1 的图片
  let shouldUpdateLayer1 = false

  if (hasLayer1) {
    // 如果是第一次请求（previousLayer2ImageUrl 为 null），需要更新
    if (previousLayer2ImageUrl === null) {
      shouldUpdateLayer1 = true
      console.log('🔄 首次加载，更新 Layer 1')
    }
    // 如果 layer=2 的 imageUrl 发生变化，需要更新
    else if (currentLayer2ImageUrl !== previousLayer2ImageUrl) {
      shouldUpdateLayer1 = true
      console.log(`🔄 Layer 2 更新了 (${previousLayer2ImageUrl} → ${currentLayer2ImageUrl})，更新 Layer 1`)
    }
    // 如果 layer=2 的 imageUrl 没变，不更新
    else {
      console.log('⏸️ Layer 2 未更新，Layer 1 保持不变')
    }
  }

  // 更新 layer=1
  if (shouldUpdateLayer1) {
    updateLayer1Image()
  }

  // 保存当前 layer=2 的 imageUrl，供下次对比
  if (currentLayer2ImageUrl !== null) {
    previousLayer2ImageUrl = currentLayer2ImageUrl
  }

  console.log('✅ 摄像头数据更新完成:', cameraData)
}
// 图片加载错误处理
const handleImageError = (event, cameraKey) => {
  console.error(`❌ ${cameraKey} 图片加载失败:`, cameraData[cameraKey]. image)
  cameraData[cameraKey].status = 'offline'
  event.target.style.display = 'none'
}

// 获取机器人数据
const getdata = async () => {
  try {
    console.log('🔄 获取机器人数据.. .')
    const res = await RobotInfo(1)
    console.log(res)

    if (res) {
      processImageData(res)
    } else {
      console.warn('⚠️ 没有返回数据')
      // 即使没有数据，也更新 layer=1
      updateLayer1Image()
    }
  } catch (error) {
    console.error('❌ 获取数据失败:', error)
    // 出错时也更新 layer=1
    updateLayer1Image()
  }
}

// 启动自动刷新
const startAutoRefresh = () => {
  if (refreshTimer) {
    clearInterval(refreshTimer)
  }
  refreshTimer = setInterval(() => {
    console.log('⏰ 自动刷新触发')
    getdata()
  }, config.refreshInterval)
}

// 停止自动刷新
const stopAutoRefresh = () => {
  if (refreshTimer) {
    clearInterval(refreshTimer)
    refreshTimer = null
  }
}

// 取消加载
const cancelLoading = () => {
  setTimeout(() => {
    loading.value = false
  }, 500)
}

// 处理时间
const handleTime = () => {
  timeInfo.setInterval = setInterval(() => {
    const date = new Date()
    timeInfo.dateDay = formatTime(date, 'HH: mm: ss')
    timeInfo.dateYear = formatTime(date, 'yyyy-MM-dd')
    timeInfo.dateWeek = WEEK[date.getDay()]
  }, 100)
}

// 返回
const goBack = () => {
  window.history.back()
}

// 适配处理
const { appRef, calcRate, windowDraw, unWindowDraw } = useDraw()

onMounted(async () => {
  console.log('🚀 组件挂载')

  cancelLoading()
  handleTime()
  windowDraw()
  calcRate()

  // 初始化 layer=1 的图片
  updateLayer1Image()

  // 获取其他层的数据
  getdata()

  // 启动自动刷新
  startAutoRefresh()
})

onUnmounted(() => {
  console.log('💀 组件卸载')

  unWindowDraw()
  clearInterval(timeInfo.setInterval)
  stopAutoRefresh()
})
</script>
<style lang="scss" scoped>
@import '@/assets/scss/index.scss';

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
  padding: 10px 30px; // 减少顶部padding
  gap: 30px;
  min-height: 70px; // 减少高度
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

.dv-dec-10 {
  width: 300px;
  height: 8px;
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
  font-size:  28px; // 稍微减小
  font-weight: bold;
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
  font-size: 12px; // 稍微减小
  color: #4a9eff;
  letter-spacing: 2px;
  opacity: 0.9;
  text-transform: uppercase;
  white-space: nowrap;
}

.button-link {
  padding: 8px 25px; // 减少padding
  background: linear-gradient(135deg, #00d7e9, #4a9eff);
  border: none;
  border-radius: 6px;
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

/* ========== 笼位信息区域 ========== */
.info-section {
  padding: 0 30px 10px; // 减少底部padding
  flex-shrink: 0;
  height: 200px; // 减少高度
}

.info-container {
  padding: 15px 30px; // 减少padding
  height: 100%;
  display:  flex;
  flex-direction:  column;
  gap: 10px;
}

.info-header {
  position: relative;
  text-align: center;
  height: 20px;

  .header-title {
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 14px; // 减小字体
    color: #00d7e9;
    font-weight: bold;
    letter-spacing: 3px;
    background: linear-gradient(to bottom, #0a1628, #0d1e35);
    padding: 0 20px;
    white-space: nowrap;
    z-index: 2;
  }
}

/* 笼位信息横向一行布局 */
.location-items {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 80px; // 减少间距
  flex:  1;
  padding: 0 30px;
}

.location-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px; // 减少padding
  background: linear-gradient(135deg, rgba(0, 215, 233, 0.05), rgba(74, 158, 255, 0.05));
  border-radius: 8px;
  border: 1px solid rgba(0, 215, 233, 0.25);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top:  50%;
    transform: translateY(-50%);
    width: 3px;
    height: 60%;
    background: linear-gradient(to bottom, transparent, #00d7e9, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }

  &:hover {
    background: linear-gradient(135deg, rgba(0, 215, 233, 0.15), rgba(74, 158, 255, 0.1));
    border-color: #00d7e9;
    box-shadow: 0 0 25px rgba(0, 215, 233, 0.4);
    transform: scale(1.05);

    &::before {
      opacity: 1;
    }

    .location-icon {
      transform: scale(1.1);
    }
  }
}

.location-icon {
  font-size: 24px; // 减小图标
  line-height: 1;
  transition: transform 0.3s;
  filter: drop-shadow(0 0 8px rgba(0, 215, 233, 0.6));
}

.location-detail {
  display: flex;
  align-items: center;
  gap: 10px;
}

.location-label {
  font-size: 13px; // 减小字体
  color: #4a9eff;
  letter-spacing: 1px;
  font-weight: 500;
  min-width: 30px;

  &::after {
    content: ': ';
    margin-left: 2px;
  }
}

.location-value {
  font-size: 20px; // 减小字体
  color: #00d7e9;
  font-weight: bold;
  text-shadow: 0 0 15px rgba(0, 215, 233, 0.6);
  letter-spacing: 2px;
}

/* ========== 摄像头区域 ========== */
.camera-section {
  flex:  1;
  padding: 0 30px 20px; // 减少底部padding
  min-height: 0;
  overflow: hidden;
}

.camera-grid {
  padding: 15px; // 减少padding
  height: 100%;
  display:  grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 15px; // 减少间距
}

.camera-box {
  display: flex;
  flex-direction: column;
  border: 2px solid rgba(0, 215, 233, 0.3);
  border-radius: 8px;
  overflow: hidden;
  background: rgba(10, 22, 40, 0.6);
  transition: all 0.3s;
  min-height: 0;

  &:hover {
    border-color: #00d7e9;
    box-shadow:  0 0 20px rgba(0, 215, 233, 0.3);
    transform: scale(1.02);
    z-index: 10; // 提升层级，避免被遮挡
  }
}

.camera-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px; // 减少padding
  background: rgba(0, 215, 233, 0.1);
  border-bottom: 1px solid rgba(0, 215, 233, 0.3);
  flex-shrink: 0;
}

.camera-number {
  font-size: 14px; // 减小字体
  font-weight: bold;
  color: #00d7e9;
  background: rgba(0, 215, 233, 0.2);
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid #00d7e9;
}

.camera-name {
  flex:  1;
  font-size: 13px; // 减小字体
  color: #4a9eff;
  letter-spacing: 1px;
  font-weight: bold;
}

.camera-status {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 4px;
  font-size: 11px; // 减小字体

  &.online {
    color: #00d7e9;
    border:  1px solid rgba(0, 215, 233, 0.3);
  }

  &.offline {
    color: #ff4757;
    border: 1px solid rgba(255, 71, 87, 0.3);
  }
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius:  50%;

  .online & {
    background: #00d7e9;
    box-shadow: 0 0 10px #00d7e9;
    animation: blink 2s infinite;
  }

  .offline & {
    background: #ff4757;
  }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.camera-display {
  flex: 1;
  position: relative;
  min-height: 0;
  background: rgba(10, 22, 40, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 5px; // 减少padding，让图片更大
}

.camera-image {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain; // 完整显示图片
  border-radius: 4px;

  // 针对640×480的图片，优先按宽度适配
  // 如果容器宽度允许，图片会以实际尺寸或等比缩放显示
}

.camera-placeholder {
  width: 100%;
  height:  100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background: rgba(10, 22, 40, 0.9);
}

.placeholder-icon {
  font-size: 64px;
  opacity: 0.3;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 0.5; }
}

.camera-placeholder span {
  color: #4a9eff;
  font-size: 14px;
  letter-spacing: 1px;
  opacity: 0.7;
}

/* ========== 响应式 ========== */
@media screen and (max-width: 1920px) {
  .camera-grid {
    gap: 12px;
    padding: 12px;
  }

  .camera-display {
    padding: 4px;
  }
}

@media screen and (max-width: 1600px) {
  .header-section {
    padding: 8px 25px;
    min-height: 65px;
  }

  .title-text {
    font-size: 26px;
  }

  .info-section {
    height: 90px;
  }

  .location-items {
    gap: 60px;
    padding: 0 20px;
  }

  .location-item {
    gap: 8px;
    padding: 6px 15px;
  }

  .location-icon {
    font-size: 22px;
  }

  .location-value {
    font-size: 18px;
  }

  .location-label {
    font-size: 12px;
  }

  .camera-grid {
    gap: 10px;
    padding: 10px;
  }

  .camera-display {
    padding: 3px;
  }
}

@media screen and (max-width: 1366px) {
  .header-section {
    grid-template-columns: 250px 1fr 250px;
    min-height: 60px;
    padding: 8px 20px;
  }

  .title-text {
    font-size: 24px;
  }

  .title-subtitle {
    font-size: 11px;
  }

  .info-section {
    height: 85px;
    padding: 0 20px 8px;
  }

  .location-items {
    gap: 50px;
    padding: 0 15px;
  }

  .location-item {
    gap: 8px;
    padding: 6px 12px;
  }

  .location-icon {
    font-size: 20px;
  }

  .location-value {
    font-size: 16px;
  }

  .location-label {
    font-size: 11px;
  }

  .camera-grid {
    gap: 8px;
    padding: 8px;
  }

  .camera-display {
    padding: 2px;
  }

  .camera-header {
    padding: 6px 10px;
  }
}

/* 特殊优化：确保640×480图片完整显示 */
@media screen and (min-width: 1920px) {
  .camera-image {
    // 在大屏幕上，可以设置最大宽度，让图片不会过大
    max-width: 640px;
    max-height:  480px;
  }
}
</style>