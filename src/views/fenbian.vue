<template>
  <div class="detection-page">
    <!-- 页面标题 -->
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="card title-card">
          <h2>粪便模型检测系统</h2>
        </el-card>
      </el-col>
    </el-row>

    <!-- 视频展示区域 -->
    <el-row :gutter="20" class="video-section">
      <!-- 原始视频 -->
      <el-col :span="12">
        <el-card class="card video-card">
          <template #header>
            <div class="card-header">
              <h3>原始视频</h3>
              <el-tag type="info">待检测</el-tag>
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
              <p><i class="el-icon-video-camera"></i> 视频路径: {{ originalVideoPath }}</p>
              <p v-if="videoInfo.duration">
                <i class="el-icon-time"></i> 时长: {{ videoInfo.duration }}秒
              </p>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 检测后视频 -->
      <el-col :span="12">
        <el-card class="card video-card">
          <template #header>
            <div class="card-header">
              <h3>检测结果</h3>
              <el-tag v-if="detectionStatus === 'completed'" type="success">检测完成</el-tag>
              <el-tag v-else-if="detectionStatus === 'detecting'" type="warning">检测中</el-tag>
              <el-tag v-else type="info">未检测</el-tag>
            </div>
          </template>
          <div class="video-container">
            <div v-if="detectionStatus === 'idle'" class="placeholder">
              <i class="el-icon-video-camera-solid placeholder-icon"></i>
              <p>点击下方按钮开始检测</p>
            </div>
            <div v-else-if="detectionStatus === 'detecting'" class="detecting-overlay">
              <el-progress
                  type="circle"
                  :percentage="detectionProgress"
                  :width="120"
                  :stroke-width="8"
                  color="#E69D4F"
              ></el-progress>
              <p class="detecting-text">模型检测中...</p>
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
            <div v-if="detectionStatus === 'completed'" class="video-info">
              <p>
                <i class="el-icon-video-camera"></i> 输出路径: {{ detectedVideoPath }}
              </p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 控制按钮区域 -->
    <el-row :gutter="20" class="control-section">
      <el-col :span="24">
        <el-card class="card control-card">
          <div class="control-buttons">
            <el-button
                type="primary"
                size="large"
                :loading="detectionStatus === 'detecting'"
                :disabled="detectionStatus === 'detecting'"
                @click="startDetection"
                class="detect-button"
            >
              <i class="el-icon-video-play"></i>
              {{ detectionStatus === 'detecting' ? '检测中...' : '开始检测' }}
            </el-button>

            <el-button
                type="success"
                size="large"
                :disabled="detectionStatus !== 'completed'"
                @click="resetDetection"
                class="reset-button"
            >
              <i class="el-icon-refresh"></i>
              重新检测
            </el-button>

            <el-button
                type="warning"
                size="large"
                :disabled="detectionStatus !== 'completed'"
                @click="downloadResult"
                class="download-button"
            >
              <i class="el-icon-download"></i>
              下载结果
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
const originalVideoPath = ref("/video/fenbian.mp4");
const detectedVideoPath = ref("/video/fenbian2.mp4");

// 视频引用
const originalVideo = ref(null);
const detectedVideo = ref(null);

// 检测状态: idle, detecting, completed
const detectionStatus = ref("idle");
const detectionProgress = ref(0);

// 视频信息
const videoInfo = reactive({
  duration: 0,
});

// 检测进度和结果
const detectionResults = reactive({
  frames: 0,
  objectCount: 0,
  processingTime: 0,
});

// 同步锁，防止循环触发
let isSyncing = false;

// 视频同步播放函数
const syncDetectedVideo = (action) => {
  if (isSyncing) return; // 防止循环触发

  const detected = detectedVideo.value;
  const original = originalVideo.value;

  if (!detected || !original) return;

  isSyncing = true;

  try {
    if (action === "play") {
      detected.currentTime = original.currentTime;
      detected.play().catch(e => console.error("检测视频播放失败:", e));
    } else if (action === "pause") {
      detected.pause();
    } else if (action === "seeked") {
      detected.currentTime = original.currentTime;
    }
  } finally {
    setTimeout(() => {
      isSyncing = false;
    }, 100);
  }
};

const syncOriginalVideo = (action) => {
  if (isSyncing) return; // 防止循环触发

  const original = originalVideo.value;
  const detected = detectedVideo.value;

  if (!original || !detected) return;

  isSyncing = true;

  try {
    if (action === "play") {
      original.currentTime = detected.currentTime;
      original.play().catch(e => console.error("原始视频播放失败:", e));
    } else if (action === "pause") {
      original.pause();
    } else if (action === "seeked") {
      original.currentTime = detected.currentTime;
    }
  } finally {
    setTimeout(() => {
      isSyncing = false;
    }, 100);
  }
};

// 视频加载完成
const onVideoLoaded = (event) => {
  videoInfo.duration = Math.round(event.target.duration);
};

// 开始检测
const startDetection = () => {
  detectionStatus.value = "detecting";
  detectionProgress.value = 0;

  // 模拟检测进度
  const progressInterval = setInterval(() => {
    if (detectionProgress.value < 100) {
      detectionProgress.value += 20;
    } else {
      clearInterval(progressInterval);

      setTimeout(() => {
        detectionStatus.value = "completed";
        detectionResults.frames = Math.floor(videoInfo.duration * 30);
        detectionResults.objectCount = Math.floor(Math.random() * 50) + 10;
        detectionResults.processingTime = (videoInfo.duration * 0.8).toFixed(2);
      }, 200);
    }
  }, 300);
};

// 重置检测
const resetDetection = () => {
  // 先暂停视频
  if (originalVideo.value) originalVideo.value.pause();
  if (detectedVideo.value) detectedVideo.value.pause();

  detectionStatus.value = "idle";
  detectionProgress.value = 0;
  detectionResults.frames = 0;
  detectionResults.objectCount = 0;
  detectionResults.processingTime = 0;
};

// 下载结果
const downloadResult = () => {
  const link = document.createElement('a');
  link.href = detectedVideoPath.value;
  link.download = 'detection_result.mp4';
  link.click();
};

// 监听检测状态变化，完成后自动播放视频
watchEffect(() => {
  if (detectionStatus.value === "completed") {
    // 使用 nextTick 确保 DOM 已更新
    setTimeout(() => {
      if (originalVideo.value && detectedVideo.value) {
        originalVideo.value.currentTime = 0;
        detectedVideo.value.currentTime = 0;

        // 自动播放两个视频
        originalVideo.value.play().catch((error) => {
          console.error("原始视频无法自动播放：", error);
        });
        detectedVideo.value.play().catch((error) => {
          console.error("检测后视频无法自动播放：", error);
        });
      }
    }, 100);
  }
});
</script>

<style scoped>
/* 保持原有样式不变 */
.detection-page {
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
  margin: 15px 0;
  color: #48e1c6;
  font-size: 28px;
  font-weight: bold;
}

.video-section {
  margin-top: 20px;
}

.video-card {
  height: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  color: #1c84c6;
  font-size: 20px;
}

.video-container {
  position: relative;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.video-player {
  width: 100%;
  max-height: 400px;
  background: #000;
  border-radius: 8px;
}

.placeholder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 400px;
  background: #001529;
  border-radius: 8px;
  border: 2px dashed #1c84c6;
}

.placeholder-icon {
  font-size: 80px;
  color: #1c84c6;
  margin-bottom: 20px;
}

.placeholder p {
  color: #1c84c6;
  font-size: 18px;
}

.detecting-overlay {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 400px;
  background: #001529;
  border-radius: 8px;
}

.detecting-text {
  margin-top: 30px;
  font-size: 20px;
  color: #E69D4F;
  font-weight: bold;
}

.video-info {
  width: 100%;
  margin-top: 15px;
  padding: 15px;
  background: #023567;
  border-radius: 8px;
  border-left: 5px solid #48e1c6;
}

.video-info p {
  margin: 8px 0;
  color: #ffffff;
  font-size: 14px;
}

.video-info i {
  margin-right: 8px;
  color: #48e1c6;
}

.control-section {
  margin-top: 20px;
}

.control-card {
  padding: 10px 0;
}

.control-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.detect-button,
.reset-button,
.download-button {
  min-width: 150px;
  height: 50px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 8px;
}

.detect-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.reset-button {
  background: linear-gradient(135deg, #91CC75 0%, #5dade2 100%);
  border: none;
}

.download-button {
  background: linear-gradient(135deg, #E69D4F 0%, #f39c12 100%);
  border: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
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