<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import axios from 'axios'

// 后端地址
const STREAM_BASE_URL = "http://192.168.22.125:5000"

// 自动获取摄像头列表
const cameraIds = ref([])
const currentTime = ref('')

// 更新时间
const updateTime = () => {
  currentTime.value = new Date().toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  })
}

let timer = null

const fetchCameras = async () => {
  try {
    const res = await axios.get(`${STREAM_BASE_URL}/cameras`)
    cameraIds.value = res.data.available_cameras
  } catch (error) {
    console.error("获取摄像头列表失败:", error)
  }
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
  fetchCameras()
  console.log('🚀 实时监控页面加载完成')
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="robot-monitor-page">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="card title-card">
          <h2>🤖 实时监控系统</h2>
          <div class="system-status">
            <span class="time-display">{{ currentTime }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="cameras-section">
      <el-col
          v-for="cameraId in cameraIds"
          :key="cameraId"
          :span="8"
      >
        <el-card class="card camera-card">
          <template #header>
            <div class="camera-header">
              <div class="camera-title">
                <i class="el-icon-video-camera-solid"></i>
                <span>摄像头 #{{ cameraId }}</span>
              </div>
              <el-tag type="success" effect="dark" size="small">实时中</el-tag>
            </div>
          </template>

          <div class="video-wrapper">
            <img
                :src="`${STREAM_BASE_URL}/video/${cameraId}`"
                class="video-stream"
                alt="camera stream"
            />
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.robot-monitor-page {
  min-height: 100vh;
  background: #001529;
  padding: 20px;
}

.card {
  background: #002140;
  color: #ffffff;
  border: 3px solid #000000;
  margin-bottom: 20px;
}

.title-card h2 {
  text-align: center;
  color: #48e1c6;
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 10px;
  text-shadow: 0 0 10px rgba(72, 225, 198, 0.5);
}

.system-status {
  display: flex;
  justify-content: center;
  align-items: center;
}

.time-display {
  font-size: 18px;
  color: #1c84c6;
  font-family: 'Courier New', monospace;
  font-weight: bold;
}

.camera-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.camera-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #48e1c6;
}

.video-wrapper {
  position: relative;
  min-height: 300px;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.video-stream {
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 8px;
}
</style>
