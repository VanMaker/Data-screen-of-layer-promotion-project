<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { ElMessage } from 'element-plus';

const CAMERA_IDS = [0, 4, 8];
const ROBOT_PATH = '/robot';
const SEGMENT_DURATION = 6;
const REFRESH_INTERVAL = 3000;  // ✅ 改为 3 秒（更快响应新视频）

const currentTime = ref('');

const cameras = reactive({});
CAMERA_IDS.forEach(id => {
  cameras[id] = {
    id,
    segments: [],
    currentIndex: 0,
    isPlaying: false,
    isLoading: false,
    isSearching: false,
    searchProgress: 0,
    searchStatus: '准备搜索...',
    activePlayer: 'primary',
    firstVideoTime: null,
    lastTimestamp: null,
    videoRefs: { primary: null, secondary: null },
    refreshTimer: null,
    lastSegmentCount: 0  // ✅ 新增：记录上次的视频数量
  };
});

const totalSegments = computed(() => CAMERA_IDS.reduce((sum, id) => sum + cameras[id].segments.length, 0));
const totalDuration = computed(() => totalSegments.value * SEGMENT_DURATION);
const playingCount = computed(() => CAMERA_IDS.filter(id => cameras[id].isPlaying).length);
const isAllPlaying = computed(() => CAMERA_IDS.every(id => cameras[id].isPlaying && cameras[id].segments.length > 0));
const isAnyPlaying = computed(() => CAMERA_IDS.some(id => cameras[id].isPlaying));

const updateCurrentTime = () => {
  currentTime.value = new Date().toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
};

const setVideoRef = (cameraId, player, el) => {
  if (el) cameras[cameraId].videoRefs[player] = el;
};

const robotStart = () => {
  startAllCameras();
  ElMessage({
    message: '🚀 机器人启动成功！',
    type: 'success',
    duration: 2000
  });
};

const parseFilenameToTimestamp = (filename) => {
  const match = filename.match(/(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})/);
  if (!match) return null;
  const [, y, M, d, h, min, s] = match;
  return new Date(+y, +M - 1, +d, +h, +min, +s);
};

const getStatusType = () => 'success';

const getStatusText = (id) => {
  const c = cameras[id];
  if (c.isSearching) return '搜索中';
  if (c.isPlaying) return '播放中';
  if (c.segments.length > 0) return '就绪';
  return '未找到';
};

/**
 * ✅ 扫描视频文件（支持静默刷新）
 */
const scanAllVideoFiles = async (cameraId, silent = false) => {
  const camera = cameras[cameraId];

  if (!silent) {
    camera.isSearching = true;
    camera.searchProgress = 0;
    camera.searchStatus = '正在加载 JSON 文件...';
  }

  try {
    const res = await fetch(`/robot/video_${cameraId}.json?t=${Date.now()}`);
    if (!res.ok) throw new Error(`未找到 JSON (HTTP ${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) throw new Error('JSON 文件为空或格式错误');

    const segments = data.map(item => {
      const filename = typeof item === 'string' ? item : item.filename;
      const timestamp = item.timestamp ? new Date(item.timestamp) : parseFilenameToTimestamp(filename);
      if (!timestamp) return null;
      return { filename, path: `${ROBOT_PATH}/${filename}`, timestamp };
    }).filter(Boolean).sort((a, b) => a.timestamp - b.timestamp);

    if (!silent) {
      camera.isSearching = false;
      camera.searchProgress = 100;
      camera.searchStatus = '加载完成';
    }

    if (silent) {
      console.log(`🔄 摄像头${cameraId} 静默刷新: 原${camera.segments.length}个 -> 新${segments.length}个`);
    }

    return segments;
  } catch (e) {
    if (!silent) {
      camera.isSearching = false;
      camera.searchStatus = `错误: ${e.message}`;
    }
    console.error(`❌ 摄像头${cameraId} 扫描失败:`, e);
    return [];
  }
};

/**
 * ✅ 刷新视频列表（智能检测新视频并立即预缓存）
 */
const refreshVideoList = async (cameraId) => {
  const camera = cameras[cameraId];
  const oldSegmentsCount = camera.segments.length;
  const currentFilename = camera.segments[camera.currentIndex]?.filename;

  const newSegments = await scanAllVideoFiles(cameraId, true);

  if (newSegments.length === 0) {
    console.warn(`⚠️ 摄像头${cameraId} 刷新失败，保持原列表`);
    return;
  }

  // ✅ 检测到新视频
  if (newSegments.length > oldSegmentsCount) {
    const newCount = newSegments.length - oldSegmentsCount;
    console.log(`🎉 摄像头${cameraId} 发现 ${newCount} 个新视频`);

    // 更新列表
    camera.segments = newSegments;

    // 如果正在播放，保持当前索引
    if (camera.isPlaying && currentFilename) {
      const newIndex = newSegments.findIndex(seg => seg.filename === currentFilename);
      if (newIndex !== -1) {
        camera.currentIndex = newIndex;
      }
    }

    // ✅ 关键优化：立即预缓存新视频
    if (camera.isPlaying) {
      const nextIndex = camera.currentIndex + 1;
      const nextPlayer = camera.activePlayer === 'primary' ? 'secondary' : 'primary';
      const nextVideo = camera.videoRefs[nextPlayer];

      if (nextIndex < camera.segments.length && nextVideo) {
        const nextSeg = camera.segments[nextIndex];

        // 检查是否是新视频（避免重复加载）
        if (!nextVideo.src.includes(nextSeg.filename)) {
          console.log(`🔥 摄像头${cameraId} 立即预缓存新视频: ${nextSeg.filename}`);
          nextVideo.src = nextSeg.path;
          nextVideo.muted = true;
          nextVideo.preload = 'auto';
          nextVideo.load();
        }
      }
    }

    // 如果播放完了，自动继续
    if (!camera.isPlaying && camera.currentIndex === oldSegmentsCount - 1) {
      console.log(`🚀 摄像头${cameraId} 检测到新视频，自动继续播放`);
      playSegment(cameraId, oldSegmentsCount);
    }
  } else if (newSegments.length < oldSegmentsCount) {
    console.warn(`⚠️ 摄像头${cameraId} 视频数量减少: ${oldSegmentsCount} -> ${newSegments.length}`);
    camera.segments = newSegments;
  }
};

/**
 * ✅ 启动定时刷新（3秒一次）
 */
const startAutoRefresh = (cameraId) => {
  const camera = cameras[cameraId];

  if (camera.refreshTimer) {
    clearInterval(camera.refreshTimer);
  }

  camera.refreshTimer = setInterval(() => {
    refreshVideoList(cameraId);
  }, REFRESH_INTERVAL);

  console.log(`⏱️ 摄像头${cameraId} 自动刷新已启动 (每${REFRESH_INTERVAL/1000}秒)`);
};

const stopAutoRefresh = (cameraId) => {
  const camera = cameras[cameraId];

  if (camera.refreshTimer) {
    clearInterval(camera.refreshTimer);
    camera.refreshTimer = null;
  }
};

/**
 * ✅ 初始化摄像头（从最后一个视频开始）
 */
const initializeCamera = async (id) => {
  const segs = await scanAllVideoFiles(id, false);
  if (!segs.length) {
    console.warn(`⚠️ 摄像头${id} 暂无视频`);
    return;
  }

  cameras[id].segments = segs;
  cameras[id].firstVideoTime = segs[0].timestamp;
  cameras[id].lastTimestamp = segs.at(-1).timestamp;

  // ✅ 从最后一个视频开始（实时性优先）
  const latestIndex = segs.length - 1;
  cameras[id].currentIndex = latestIndex;
  cameras[id].lastSegmentCount = segs.length;

  console.log(`📹 摄像头${id} 初始化完成`);
  console.log(`   总视频数: ${segs.length}`);
  console.log(`   起始索引: ${latestIndex} (最后一个)`);
  console.log(`   起始文件: ${segs[latestIndex].filename}`);

  // 启动自动刷新
  startAutoRefresh(id);
};

/**
 * ✅ 播放单个视频片段（优化版）
 */
const playSegment = async (cameraId, index) => {
  const c = cameras[cameraId];
  if (!c.segments.length) return;
  if (index < 0 || index >= c.segments.length) return;

  c.currentIndex = index;
  c.isLoading = true;

  const seg = c.segments[index];
  const currentPlayer = c.activePlayer;
  const currentVideo = c.videoRefs[currentPlayer];
  const nextPlayer = currentPlayer === 'primary' ? 'secondary' : 'primary';
  const nextVideo = c.videoRefs[nextPlayer];

  console.log(`▶️ 摄像头${cameraId} [${currentPlayer}] 播放 ${index + 1}/${c.segments.length}: ${seg.filename}`);

  try {
    // 加载当前视频
    if (currentVideo.src !== seg.path) {
      currentVideo.src = seg.path;
    }
    currentVideo.muted = true;
    currentVideo.preload = 'auto';

    if (currentVideo.readyState < 3) {
      currentVideo.load();
    }

    // 等待视频准备就绪
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        currentVideo.removeEventListener('canplay', onCanPlay);
        currentVideo.removeEventListener('loadeddata', onLoadedData);
        currentVideo.removeEventListener('error', onError);
        reject(new Error('加载超时'));
      }, 8000);  // 8秒超时

      const onCanPlay = () => {
        clearTimeout(timeout);
        currentVideo.removeEventListener('canplay', onCanPlay);
        currentVideo.removeEventListener('loadeddata', onLoadedData);
        currentVideo.removeEventListener('error', onError);
        resolve();
      };

      const onLoadedData = () => {
        clearTimeout(timeout);
        currentVideo.removeEventListener('canplay', onCanPlay);
        currentVideo.removeEventListener('loadeddata', onLoadedData);
        currentVideo.removeEventListener('error', onError);
        resolve();
      };

      const onError = (e) => {
        clearTimeout(timeout);
        currentVideo.removeEventListener('canplay', onCanPlay);
        currentVideo.removeEventListener('loadeddata', onLoadedData);
        currentVideo.removeEventListener('error', onError);
        reject(e);
      };

      if (currentVideo.readyState >= 3) {
        clearTimeout(timeout);
        resolve();
      } else {
        currentVideo.addEventListener('canplay', onCanPlay, { once: true });
        currentVideo.addEventListener('loadeddata', onLoadedData, { once: true });
        currentVideo.addEventListener('error', onError, { once: true });
      }
    });

    // 播放视频
    await currentVideo.play();
    c.isPlaying = true;
    c.isLoading = false;

    console.log(`✅ 摄像头${cameraId} 播放成功`);

    // ✅ 立即预加载下一个视频
    const nextIndex = index + 1;
    if (nextIndex < c.segments.length) {
      const nextSeg = c.segments[nextIndex];
      console.log(`🔮 摄像头${cameraId} [${nextPlayer}] 预加载: ${nextSeg.filename}`);

      nextVideo.src = nextSeg.path;
      nextVideo.muted = true;
      nextVideo.preload = 'auto';
      nextVideo.load();
    }

    // ✅ 设置视频结束事件
    currentVideo.onended = async () => {
      console.log(`⏹ 摄像头${cameraId} 视频结束`);

      const actualNextIndex = c.currentIndex + 1;

      // 情况1: 列表中还有视频
      if (actualNextIndex < c.segments.length) {
        try {
          console.log(`🔄 摄像头${cameraId} 切换到 [${nextPlayer}]`);
          c.activePlayer = nextPlayer;
          c.currentIndex = actualNextIndex;

          await nextVideo.play();
          c.isPlaying = true;

          console.log(`✅ 摄像头${cameraId} 切换成功`);

          // 预加载下下个视频
          const nextNextIndex = actualNextIndex + 1;
          if (nextNextIndex < c.segments.length) {
            const nextNextSeg = c.segments[nextNextIndex];
            console.log(`🔮 摄像头${cameraId} [${currentPlayer}] 预加载: ${nextNextSeg.filename}`);

            currentVideo.src = nextNextSeg.path;
            currentVideo.muted = true;
            currentVideo.preload = 'auto';
            currentVideo.load();
          }

          // 递归设置
          nextVideo.onended = currentVideo.onended;

        } catch (err) {
          console.error(`❌ 摄像头${cameraId} 切换失败:`, err);
          c.isPlaying = false;
        }
      }
      // 情况2: 播放到最后，等待新视频
      else {
        console.log(`⏸️ 摄像头${cameraId} 已播放完所有视频`);
        c.isPlaying = false;

        // ✅ 立即刷新并等待新视频
        console.log(`🔍 摄像头${cameraId} 开始等待新视频...`);

        const waitForNewVideo = async () => {
          await refreshVideoList(cameraId);

          if (c.segments.length > actualNextIndex) {
            console.log(`🎉 摄像头${cameraId} 发现新视频，立即播放！`);
            playSegment(cameraId, actualNextIndex);
          } else {
            // 500ms 后再次检查
            setTimeout(waitForNewVideo, 500);
          }
        };

        await waitForNewVideo();
      }
    };

  } catch (error) {
    console.error(`❌ 摄像头${cameraId} 播放失败:`, error);
    c.isLoading = false;
    c.isPlaying = false;

    // 播放失败，跳过到下一个
    if (index + 1 < c.segments.length) {
      ElMessage.warning(`视频播放失败，跳过到下一个`);
      setTimeout(() => playSegment(cameraId, index + 1), 500);
    }
  }
};

const handleVideoEnded = () => {};

const handleVideoError = (id) => {
  cameras[id].isLoading = false;
  cameras[id].isPlaying = false;
};

/**
 * ✅ 播放摄像头（从最后一个视频开始）
 */
const playCamera = async (id) => {
  const camera = cameras[id];

  if (!camera.segments.length) {
    return ElMessage.warning(`摄像头${id}暂无视频`);
  }

  console.log(`🎬 摄像头${id} 从最后一个视频开始播放`);
  await playSegment(id, camera.currentIndex);
};

const pauseCamera = (id) => {
  ['primary', 'secondary'].forEach(player => {
    const video = cameras[id].videoRefs[player];
    if (video) {
      video.pause();
      video.onended = null;
    }
  });
  cameras[id].isPlaying = false;
};

const startAllCameras = () => {
  CAMERA_IDS.forEach(playCamera);
  ElMessage.success('🎬 从最新视频开始播放');
};

const stopAllCameras = () => {
  CAMERA_IDS.forEach(pauseCamera);
  ElMessage.info('全部停止');
};

const forceRescan = async () => {
  ElMessage.info('正在重新扫描...');
  CAMERA_IDS.forEach(id => {
    pauseCamera(id);
    stopAutoRefresh(id);
    Object.assign(cameras[id], {
      segments: [],
      currentIndex: 0,
      lastTimestamp: null,
      firstVideoTime: null,
      lastSegmentCount: 0
    });
  });
  await Promise.all(CAMERA_IDS.map(initializeCamera));
};

let timer;

onMounted(async () => {
  console.log(`🚀 系统启动 - 当前时间: ${new Date().toISOString()}`);
  console.log(`⏱️ 自动刷新间隔: ${REFRESH_INTERVAL/1000}秒`);
  console.log(`📹 视频时长: ${SEGMENT_DURATION}秒`);
  console.log(`✅ 播放模式: 从最后一个视频开始，实时追踪新视频`);

  updateCurrentTime();
  timer = setInterval(updateCurrentTime, 1000);

  // 初始化所有摄像头
  await Promise.all(CAMERA_IDS.map(initializeCamera));

  console.log('✅ 初始化完成');
});

onUnmounted(() => {
  console.log('🛑 系统关闭');

  if (timer) clearInterval(timer);

  CAMERA_IDS.forEach(id => {
    stopAutoRefresh(id);
    pauseCamera(id);
    Object.values(cameras[id].videoRefs).forEach(v => {
      if (v) {
        v.pause();
        v.src = '';
        v.onended = null;
      }
    });
  });
});
</script>

<template>
  <!-- 模板部分保持不变 -->
  <div class="robot-monitor-page">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="card title-card">
          <h2>🤖 机器人监控系统</h2>
          <div class="system-status">
            <span class="time-display">{{ currentTime }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="robot-control-section">
      <el-col :span="24">
        <h1>机器人控制</h1>
        <el-card class="card robot-control-card">
          <div class="robot-controls">
            <el-button
                type="success"
                size="large"
                @click="robotStart"
                class="robot-btn"
            >
              🚀 启动自动巡检
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="control-section">
      <el-col :span="24">
        <h1>实时画面</h1>
        <el-card class="card control-card">
          <div class="global-controls">
            <el-button
                type="primary"
                size="large"
                @click="startAllCameras"
                :disabled="isAllPlaying"
                class="control-button start-button"
            >
              <i class="el-icon-video-play"></i>
              全部播放
            </el-button>
            <el-button
                type="danger"
                size="large"
                @click="stopAllCameras"
                :disabled="!isAnyPlaying"
                class="control-button stop-button"
            >
              <i class="el-icon-video-pause"></i>
              全部停止
            </el-button>

            <el-button
                type="info"
                size="large"
                @click="forceRescan"
                class="control-button scan-button"
            >
              <i class="el-icon-refresh-right"></i>
              重新扫描
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="cameras-section">
      <el-col
          :span="8"
          v-for="cameraId in CAMERA_IDS"
          :key="cameraId"
      >
        <el-card class="card camera-card">
          <template #header>
            <div class="camera-header">
              <div class="camera-title">
                <i class="el-icon-video-camera-solid"></i>
                <span>摄像头 #{{ cameraId }}</span>
              </div>
              <el-tag
                  :type="getStatusType(cameraId)"
                  effect="dark"
                  size="small"
                  type="success"
              >
                {{ getStatusText(cameraId) }}
              </el-tag>
            </div>
          </template>

          <div class="video-wrapper">
            <video
                :ref="el => setVideoRef(cameraId, 'primary', el)"
                class="video-player"
                :class="{ active: cameras[cameraId].activePlayer === 'primary' }"
                @ended="() => handleVideoEnded(cameraId)"
                @error="() => handleVideoError(cameraId)"
                muted
                playsinline
                preload="auto"
            >
              您的浏览器不支持视频播放
            </video>

            <video
                :ref="el => setVideoRef(cameraId, 'secondary', el)"
                class="video-player"
                :class="{ active: cameras[cameraId].activePlayer === 'secondary' }"
                @ended="() => handleVideoEnded(cameraId)"
                @error="() => handleVideoError(cameraId)"
                muted
                playsinline
                preload="auto"
            >
            </video>

            <div v-if="cameras[cameraId].isSearching" class="video-placeholder">
              <el-progress
                  type="circle"
                  :percentage="cameras[cameraId].searchProgress"
                  :width="100"
                  color="#48e1c6"
              ></el-progress>
              <p class="placeholder-hint">{{ cameras[cameraId].searchStatus }}</p>
            </div>

            <div v-else-if="!cameras[cameraId].isPlaying && cameras[cameraId].segments.length === 0" class="video-placeholder">
              <i class="el-icon-video-camera placeholder-icon"></i>
              <p>未找到视频文件</p>
              <p class="placeholder-hint">已自动扫描</p>
            </div>

            <div v-else-if="!cameras[cameraId].isPlaying" class="video-placeholder">
              <i class="el-icon-video-camera placeholder-icon"></i>
              <p>点击播放按钮开始</p>
            </div>

            <div v-if="cameras[cameraId].isLoading" class="loading-overlay">
              <el-progress
                  type="circle"
                  :percentage="50"
                  :width="80"
                  color="#48e1c6"
                  :indeterminate="true"
              ></el-progress>
              <p class="loading-text">加载中...</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
/* 样式保持不变 */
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
  margin: 0 0 15px 0;
  color: #48e1c6;
  font-size: 32px;
  font-weight: bold;
  text-shadow: 0 0 10px rgba(72, 225, 198, 0.5);
}

.system-status {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.time-display {
  font-size: 18px;
  color: #1c84c6;
  font-family: 'Courier New', monospace;
  font-weight: bold;
}

.control-section {
  margin-top: 20px;
}

.global-controls {
  display: flex;
  gap: 8%;
  flex-wrap: wrap;
  padding-left: 8%;
}

.control-button {
  min-width: 140px;
  height: 45px;
  font-size: 15px;
  font-weight: bold;
  border-radius: 8px;
  border: none;
  transition: all 0.3s ease;
}

.start-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stop-button {
  background: linear-gradient(135deg, #f56565 0%, #c53030 100%);
}

.scan-button {
  background: linear-gradient(135deg, #1c84c6 0%, #0e5a8a 100%);
}

.control-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(72, 225, 198, 0.4);
}

.cameras-section {
}

.camera-card {
  height: 100%;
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

.camera-title i {
  font-size: 22px;
}

.video-wrapper {
  position: relative;
  min-height: 300px;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.video-player {
  width: 100%;
  height: auto;
  background: #000;
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 0.1s ease;
}

.video-player.active {
  opacity: 1;
  z-index: 1;
}

.video-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #001529;
  border: 2px dashed #1c84c6;
  z-index: 0;
}

.placeholder-icon {
  font-size: 60px;
  color: #1c84c6;
  margin-bottom: 15px;
}

.video-placeholder p {
  color: #1c84c6;
  font-size: 16px;
  margin: 5px 0;
}

.placeholder-hint {
  color: #48e1c6;
  font-size: 14px;
  opacity: 0.7;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(0, 21, 41, 0.9);
  z-index: 10;
}

.loading-text {
  margin-top: 20px;
  color: #48e1c6;
  font-size: 16px;
  font-weight: bold;
}

.robot-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8%;
}

.robot-btn {
  flex: 1;
  text-align: center;
  height: 50px;
  font-size: 18px;
  font-weight: bold;
  border-radius: 10px;
}

.robot-control-card {
  border: 3px solid #1c84c6;
  padding-left: 5%;
  padding-right: 5%;
}

h1 {
  font-size: 1.2em;
  font-weight: 800;
  color: #3ee6b5;
  text-align: left;
  margin-bottom: 20px;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-shadow: 0 0 15px rgba(62, 230, 181, 0.6),
  0 0 30px rgba(62, 230, 181, 0.3);
  position: relative;
}

h1::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 3%;
  transform: translateX(-50%);
  width: 120px;
  height: 4px;
  background: linear-gradient(90deg, transparent, #3ee6b5, transparent);
  border-radius: 2px;
  opacity: 0.9;
}
</style>