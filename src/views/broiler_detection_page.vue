<template>
  <div class="detection-page">
    <!-- 页面标题 -->
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="card title-card" shadow="hover">
          <div class="title-wrap">
            <div>
              <p class="page-subtitle">Broiler Health Monitoring Interface</p>
              <h2>病弱死鸡智能识别与检测页面</h2>
            </div>
            <div class="title-tags">
              <el-tag effect="dark" type="danger">重点关注：死亡鸡</el-tag>
              <el-tag effect="plain" type="warning">病弱鸡识别</el-tag>
              <el-tag effect="plain" type="success">视频比对</el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 结果概览 -->
    <el-row :gutter="20" class="overview-section">
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="overview-card weak-card" shadow="hover">
          <p class="overview-label">疑似病弱鸡只</p>
          <h3>{{ detectionResults.weakCount }}</h3>
          <span>Weak broilers detected</span>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="overview-card dead-card" shadow="hover">
          <p class="overview-label">疑似死亡鸡只</p>
          <h3>{{ detectionResults.deadCount }}</h3>
          <span>Dead broilers detected</span>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="overview-card abnormal-card" shadow="hover">
          <p class="overview-label">异常片段数量</p>
          <h3>{{ detectionResults.abnormalSegments }}</h3>
          <span>Abnormal segments</span>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="overview-card confidence-card" shadow="hover">
          <p class="overview-label">平均识别置信度</p>
          <h3>{{ detectionResults.avgConfidence }}%</h3>
          <span>Average confidence</span>
        </el-card>
      </el-col>
    </el-row>

    <!-- 视频展示区域 -->
    <el-row :gutter="20" class="video-section">
      <!-- 原始视频 -->
      <el-col :span="12">
        <el-card class="card video-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <h3>肉鸡舍原始监控视频</h3>
              <el-tag type="info" effect="plain">待分析</el-tag>
            </div>
          </template>
          <div class="video-container">
            <video
              ref="originalVideo"
              :src="originalVideoPath"
              controls
              loop
              muted
              class="video-player"
              @loadedmetadata="onVideoLoaded"
              @play="syncDetectedVideo('play')"
              @pause="syncDetectedVideo('pause')"
              @seeked="syncDetectedVideo('seeked')"
            >
              您的浏览器不支持视频播放
            </video>
            <div class="video-info">
              <p><i class="el-icon-video-camera"></i> 视频路径：{{ originalVideoPath }}</p>
              <p v-if="videoInfo.duration">
                <i class="el-icon-time"></i> 视频时长：{{ videoInfo.duration }} 秒
              </p>
              <p><i class="el-icon-warning-outline"></i> 用于识别病弱鸡、伏卧异常鸡及死亡鸡目标</p>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 检测后视频 -->
      <el-col :span="12">
        <el-card class="card video-card result-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <h3>病弱死鸡识别结果视频</h3>
              <el-tag v-if="detectionStatus === 'completed'" type="success">识别完成</el-tag>
              <el-tag v-else-if="detectionStatus === 'detecting'" type="warning">识别中</el-tag>
              <el-tag v-else type="info">未开始</el-tag>
            </div>
          </template>
          <div class="video-container">
            <div v-if="detectionStatus === 'idle'" class="placeholder">
              <i class="el-icon-warning placeholder-icon"></i>
              <p>点击下方按钮开始识别病弱死鸡</p>
              <span>支持对病弱鸡、伏卧异常鸡和死亡鸡进行检测展示</span>
            </div>
            <div v-else-if="detectionStatus === 'detecting'" class="detecting-overlay">
              <el-progress
                type="circle"
                :percentage="detectionProgress"
                :width="120"
                :stroke-width="8"
                color="#ff8f6b"
              />
              <p class="detecting-text">病弱死鸡识别中...</p>
            </div>
            <video
              v-else
              ref="detectedVideo"
              :src="detectedVideoPath"
              controls
              loop
              muted
              class="video-player"
              @play="syncOriginalVideo('play')"
              @pause="syncOriginalVideo('pause')"
              @seeked="syncOriginalVideo('seeked')"
            >
              您的浏览器不支持视频播放
            </video>
            <div v-if="detectionStatus === 'completed'" class="video-info result-info">
              <p><i class="el-icon-video-camera"></i> 输出路径：{{ detectedVideoPath }}</p>
              <p><i class="el-icon-data-analysis"></i> 已完成病弱死鸡目标框绘制与异常片段标记</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 控制按钮区域 -->
    <el-row :gutter="20" class="control-section">
      <el-col :span="24">
        <el-card class="card control-card" shadow="hover">
          <div class="control-buttons">
            <el-button
              type="danger"
              size="large"
              :loading="detectionStatus === 'detecting'"
              :disabled="detectionStatus === 'detecting'"
              @click="startDetection"
              class="detect-button"
            >
              <i class="el-icon-video-play"></i>
              {{ detectionStatus === 'detecting' ? '识别中...' : '开始识别' }}
            </el-button>

            <el-button
              type="info"
              plain
              size="large"
              :disabled="detectionStatus !== 'completed'"
              @click="resetDetection"
              class="reset-button"
            >
              <i class="el-icon-refresh"></i>
              重新识别
            </el-button>

            <el-button
              type="warning"
              size="large"
              :disabled="detectionStatus !== 'completed'"
              @click="downloadResult"
              class="download-button"
            >
              <i class="el-icon-download"></i>
              导出结果
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, watchEffect } from 'vue';

// 视频路径
const originalVideoPath = ref('/video/broiler_source.mp4');
const detectedVideoPath = ref('/video/broiler_detected.mp4');

// 视频引用
const originalVideo = ref(null);
const detectedVideo = ref(null);

// 状态: idle, detecting, completed
const detectionStatus = ref('idle');
const detectionProgress = ref(0);

// 视频信息
const videoInfo = reactive({
  duration: 0,
});

// 检测结果概览
const detectionResults = reactive({
  weakCount: 0,
  deadCount: 0,
  abnormalSegments: 0,
  avgConfidence: 0,
});

// 同步锁，防止循环触发
let isSyncing = false;

const syncDetectedVideo = (action) => {
  if (isSyncing) return;

  const detected = detectedVideo.value;
  const original = originalVideo.value;

  if (!detected || !original) return;

  isSyncing = true;

  try {
    if (action === 'play') {
      detected.currentTime = original.currentTime;
      detected.play().catch((e) => console.error('检测视频播放失败:', e));
    } else if (action === 'pause') {
      detected.pause();
    } else if (action === 'seeked') {
      detected.currentTime = original.currentTime;
    }
  } finally {
    setTimeout(() => {
      isSyncing = false;
    }, 100);
  }
};

const syncOriginalVideo = (action) => {
  if (isSyncing) return;

  const original = originalVideo.value;
  const detected = detectedVideo.value;

  if (!original || !detected) return;

  isSyncing = true;

  try {
    if (action === 'play') {
      original.currentTime = detected.currentTime;
      original.play().catch((e) => console.error('原始视频播放失败:', e));
    } else if (action === 'pause') {
      original.pause();
    } else if (action === 'seeked') {
      original.currentTime = detected.currentTime;
    }
  } finally {
    setTimeout(() => {
      isSyncing = false;
    }, 100);
  }
};

const onVideoLoaded = (event) => {
  videoInfo.duration = Math.round(event.target.duration);
};

const startDetection = () => {
  detectionStatus.value = 'detecting';
  detectionProgress.value = 0;

  const progressInterval = setInterval(() => {
    if (detectionProgress.value < 100) {
      detectionProgress.value += 20;
    } else {
      clearInterval(progressInterval);

      setTimeout(() => {
        detectionStatus.value = 'completed';
        detectionResults.weakCount = Math.floor(Math.random() * 18) + 6;
        detectionResults.deadCount = Math.floor(Math.random() * 6) + 1;
        detectionResults.abnormalSegments = Math.floor(Math.random() * 10) + 3;
        detectionResults.avgConfidence = (Math.random() * 10 + 86).toFixed(1);
      }, 200);
    }
  }, 300);
};

const resetDetection = () => {
  if (originalVideo.value) originalVideo.value.pause();
  if (detectedVideo.value) detectedVideo.value.pause();

  detectionStatus.value = 'idle';
  detectionProgress.value = 0;
  detectionResults.weakCount = 0;
  detectionResults.deadCount = 0;
  detectionResults.abnormalSegments = 0;
  detectionResults.avgConfidence = 0;
};

const downloadResult = () => {
  const link = document.createElement('a');
  link.href = detectedVideoPath.value;
  link.download = 'broiler_health_detection_result.mp4';
  link.click();
};

watchEffect(() => {
  if (detectionStatus.value === 'completed') {
    setTimeout(() => {
      if (originalVideo.value && detectedVideo.value) {
        originalVideo.value.currentTime = 0;
        detectedVideo.value.currentTime = 0;

        originalVideo.value.play().catch((error) => {
          console.error('原始视频无法自动播放：', error);
        });
        detectedVideo.value.play().catch((error) => {
          console.error('检测后视频无法自动播放：', error);
        });
      }
    }, 100);
  }
});
</script>

<style scoped>
.detection-page {
  min-height: 100vh;
  padding: 24px;
  background:
    radial-gradient(circle at top left, rgba(255, 128, 92, 0.16), transparent 26%),
    radial-gradient(circle at top right, rgba(245, 197, 24, 0.10), transparent 24%),
    linear-gradient(135deg, #101a17 0%, #172420 45%, #101312 100%);
}

.card {
  margin-bottom: 20px;
  color: #f4f7f5;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(16, 27, 24, 0.82);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(10px);
}

.title-card {
  border-left: 6px solid #ff8f6b;
}

.title-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.page-subtitle {
  margin: 0 0 8px;
  color: #f7b267;
  font-size: 13px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.title-card h2 {
  margin: 0;
  color: #ffffff;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 1px;
}

.title-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.overview-section {
  margin-top: 10px;
}

.overview-card {
  position: relative;
  overflow: hidden;
  min-height: 132px;
  border-radius: 16px;
}

.overview-card::after {
  content: '';
  position: absolute;
  right: -20px;
  bottom: -20px;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
}

.overview-label {
  margin: 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: 14px;
}

.overview-card h3 {
  margin: 16px 0 8px;
  font-size: 34px;
  color: #ffffff;
}

.overview-card span {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.62);
}

.weak-card {
  background: linear-gradient(135deg, rgba(255, 159, 67, 0.35), rgba(78, 52, 46, 0.68));
}

.dead-card {
  background: linear-gradient(135deg, rgba(231, 76, 60, 0.36), rgba(85, 20, 20, 0.7));
}

.abnormal-card {
  background: linear-gradient(135deg, rgba(255, 196, 0, 0.26), rgba(90, 71, 20, 0.68));
}

.confidence-card {
  background: linear-gradient(135deg, rgba(78, 205, 196, 0.28), rgba(20, 77, 72, 0.68));
}

.video-section {
  margin-top: 8px;
}

.video-card {
  height: 100%;
  border-radius: 16px;
}

.result-card {
  border-left: 4px solid #ff8f6b;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  color: #f5c26b;
  font-size: 20px;
  font-weight: 600;
}

.video-container {
  position: relative;
  min-height: 420px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.video-player {
  width: 100%;
  max-height: 400px;
  background: #000;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.26);
}

.placeholder,
.detecting-overlay {
  width: 100%;
  height: 400px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background:
    linear-gradient(135deg, rgba(255, 143, 107, 0.10), rgba(255, 196, 0, 0.08)),
    rgba(7, 12, 10, 0.72);
}

.placeholder {
  border: 1.5px dashed rgba(255, 143, 107, 0.55);
}

.placeholder-icon {
  font-size: 78px;
  color: #ff8f6b;
  margin-bottom: 20px;
}

.placeholder p {
  margin: 0 0 8px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 600;
}

.placeholder span {
  color: rgba(255, 255, 255, 0.72);
  font-size: 14px;
}

.detecting-text {
  margin-top: 26px;
  color: #ffb26b;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.video-info {
  width: 100%;
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.result-info {
  border-left: 4px solid #ff8f6b;
}

.video-info p {
  margin: 8px 0;
  color: #ebf1ee;
  font-size: 14px;
}

.video-info i {
  margin-right: 8px;
  color: #ffb26b;
}

.control-section {
  margin-top: 8px;
}

.control-card {
  border-radius: 16px;
}

.control-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.detect-button,
.reset-button,
.download-button {
  min-width: 168px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
}

.detect-button {
  background: linear-gradient(135deg, #ff7a59, #d64541);
  border: none;
  box-shadow: 0 10px 22px rgba(214, 69, 65, 0.28);
}

.reset-button {
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ecf0f1;
  background: rgba(255, 255, 255, 0.05);
}

.download-button {
  background: linear-gradient(135deg, #f5b041, #d68910);
  border: none;
  color: #fff;
}

@media (max-width: 992px) {
  .video-container {
    min-height: 360px;
  }

  .placeholder,
  .detecting-overlay,
  .video-player {
    max-height: 340px;
    height: 340px;
  }
}

@media (max-width: 768px) {
  .detection-page {
    padding: 16px;
  }

  .title-card h2 {
    font-size: 24px;
  }

  .control-buttons {
    flex-direction: column;
  }

  .detect-button,
  .reset-button,
  .download-button {
    width: 100%;
  }
}
</style>
