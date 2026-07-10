<template>
  <div class="detection-page">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="card title-card">
          <h2>音频检测系统</h2>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="audio-section">
      <el-col :span="8" v-for="item in audioList" :key="item.id">
        <el-card class="card audio-card">
          <template #header>
            <div class="card-header">
              <h3>{{ item.title }}</h3>
              <el-tag v-if="item.status === 'completed'" type="success">检测完成</el-tag>
              <el-tag v-else-if="item.status === 'detecting'" type="warning">检测中</el-tag>
              <el-tag v-else type="info">未检测</el-tag>
            </div>
          </template>
          <div class="audio-container">
            <audio
                :ref="el => audioRefs[item.id] = el"
                :src="item.src"
                controls
                class="audio-player"
                @loadedmetadata="(e) => onAudioLoaded(item.id, e)"
                @error="(e) => onAudioError(item.id, e)"
            >
              您的浏览器不支持音频播放
            </audio>

            <div class="audio-info">
              <p><i class="el-icon-mic"></i> 音频路径: {{ item.src }}</p>
              <p v-if="item.duration"><i class="el-icon-time"></i> 时长: {{ item.duration }}秒</p>
            </div>

            <div class="result-box">
              <template v-if="item.status === 'idle'">
                <p>点击下方开始检测</p>
              </template>
              <template v-else-if="item.status === 'detecting'">
                <el-progress
                    type="circle"
                    :percentage="item.progress"
                    :width="120"
                    :stroke-width="8"
                    color="#E69D4F"
                />
                <p class="detecting-text">音频检测中...</p>
              </template>
              <template v-else>
                <p><i class="el-icon-volume-up"></i> 共检测到发声：{{ item.result.soundCount }} 次</p>
                <p><i class="el-icon-mic"></i> 咳嗽声：{{ item.result.coughCount }} 次</p>
                <p><i class="el-icon-headset"></i> 鸣叫声：{{ item.result.callCount }} 次</p>
              </template>
            </div>
          </div>

          <div class="control-buttons">
            <el-button
                type="primary"
                size="large"
                :loading="item.status === 'detecting'"
                :disabled="item.status === 'detecting'"
                @click="startDetection(item.id)"
                class="detect-button"
            >
              <i class="el-icon-video-play"></i>
              {{ item.status === 'detecting' ? '检测中...' : '开始检测' }}
            </el-button>

            <el-button
                type="success"
                size="large"
                :disabled="item.status !== 'completed'"
                @click="resetDetection(item.id)"
                class="reset-button"
            >
              <i class="el-icon-refresh"></i>
              重新检测
            </el-button>

            <el-button
                type="warning"
                size="large"
                :disabled="item.status !== 'completed'"
                @click="downloadResult(item.id)"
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
import { reactive } from 'vue';

const audioRefs = reactive({});

// 预设三段音频及检测结果（使用你提供的数值）
const audioList = reactive([
  {
    id: 'a1',
    title: 'voice1',
    src: '/voice/voice1.wav',
    status: 'idle',
    progress: 0,
    duration: 0,
    result: { soundCount: 90, coughCount: 11, callCount: 79 },
  },
  {
    id: 'a2',
    title: 'voice2',
    src: '/voice/voice2.wav',
    status: 'idle',
    progress: 0,
    duration: 0,
    result: { soundCount: 42, coughCount: 5, callCount: 37 },
  },
  {
    id: 'a3',
    title: 'voice3',
    src: '/voice/voice3.wav',
    status: 'idle',
    progress: 0,
    duration: 0,
    result: { soundCount: 56, coughCount: 14, callCount: 42 },
  },
]);

const onAudioLoaded = (id, event) => {
  const item = audioList.find(x => x.id === id);
  if (item) item.duration = Math.round(event.target.duration);
};

const onAudioError = (id, event) => {
  console.error(`音频加载失败: ${id}`, event);
};

const startDetection = (id) => {
  const item = audioList.find(x => x.id === id);
  if (!item) return;
  item.status = 'detecting';
  item.progress = 0;

  // 模拟检测进度
  const timer = setInterval(() => {
    if (item.progress < 100) {
      item.progress += 20;
    } else {
      clearInterval(timer);
      setTimeout(() => {
        item.status = 'completed';
        item.progress = 100;
        // 可在此触发自动播放（需用户交互后才可能允许）
        if (audioRefs[id]) {
          audioRefs[id].play().catch(err => {
            console.warn('自动播放被阻止，需手动点击播放：', err);
          });
        }
      }, 200);
    }
  }, 300);
};

const resetDetection = (id) => {
  const item = audioList.find(x => x.id === id);
  if (!item) return;
  item.status = 'idle';
  item.progress = 0;
};

const downloadResult = (id) => {
  const item = audioList.find(x => x.id === id);
  if (!item) return;
  // 简单做法：下载原音频；如需导出文本，可拼接 Blob
  const link = document.createElement('a');
  link.href = item.src;
  link.download = `${item.title}-detection.txt`;
  const blob = new Blob(
      [
        `${item.title} 检测结果==>共计检测发声【${item.result.soundCount}】声, 其中咳嗽声共【${item.result.coughCount}】声，鸣叫声共【${item.result.callCount}】声\n`,
      ],
      { type: 'text/plain;charset=utf-8' }
  );
  link.href = URL.createObjectURL(blob);
  link.click();
  URL.revokeObjectURL(link.href);
};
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

.audio-section {
  margin-top: 20px;
}

.audio-card {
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

.audio-container {
  position: relative;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.audio-player {
  width: 100%;
  background: #000;
  border-radius: 8px;
}

.placeholder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 200px;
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
  height: 200px;
  background: #001529;
  border-radius: 8px;
}

.detecting-text {
  margin-top: 30px;
  font-size: 20px;
  color: #E69D4F;
  font-weight: bold;
}

.audio-info {
  width: 100%;
  margin-top: 15px;
  padding: 15px;
  background: #023567;
  border-radius: 8px;
  border-left: 5px solid #48e1c6;
}

.audio-info p {
  margin: 8px 0;
  color: #ffffff;
  font-size: 14px;
}

.audio-info i {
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
