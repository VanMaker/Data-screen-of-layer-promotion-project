<template>
  <div class="parent-container">
    <!-- 第一行 -->
    <div class="row first-row">
      <!-- 左侧设备在线卡片 -->
      <div class="device-card">
        <h3>设备在线</h3>
        <ul>
          <li
              v-for="device in devices"
              :key="device.id"
              @click="selectDevice(device.id)"
              :class="{ active: selectedDevice === device.id }"
          >
            <span :class="{ online: device.isOnline, offline: !device.isOnline }"></span>
            {{ device.name }}
            <small>({{ device.isOnline ? '在线' : '离线' }})</small>
          </li>
        </ul>
      </div>
      <!-- 右侧动态显示的图表 -->
      <div class="chart-container">
        <VoiceDetectionChart v-if="selectedDevice" :deviceId="selectedDevice" />
        <p v-else>请选择设备以查看相关图表</p>
      </div>
    </div>

    <!-- 第二行 -->
    <div class="row second-row">
      <div class="empty-card">
        <p>这是一个空白卡片，可以添加内容</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VoiceDetectionChart from './components/VoiceChart.vue'

// 模拟的设备数据
const devices = ref([
  { id: '01', name: '设备 1', isOnline: true },
  { id: '02', name: '设备 2', isOnline: true },
])


// 当前选中的设备
const selectedDevice = ref(null)

// 选择设备
const selectDevice = (deviceId) => {
  selectedDevice.value = deviceId
  console.log(`选中设备 ID: ${deviceId}`)
}
</script>

<style scoped>
.parent-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  min-height: 100vh;
  background-color: #f9f9f9;
  padding: 20px;
  box-sizing: border-box;
}

.row {
  display: flex;
  flex-direction: row;
  gap: 20px;
  width: 100%;
}

.first-row {
  flex: 2;
}

.second-row {
  flex: 1;
}

.device-card {
  flex: 1;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.device-card h3 {
  margin: 0 0 10px 0;
  font-size: 18px;
  font-weight: bold;
}

.device-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.device-card li {
  display: flex;
  align-items: center;
  padding: 10px;
  border: 1px solid #eee;
  border-radius: 4px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.device-card li:hover {
  background-color: #f5f5f5;
}

.device-card li.active {
  background-color: #4caf50;
  color: #fff;
  border-color: #4caf50;
}

.device-card span {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 8px;
  border-radius: 50%;
}

.device-card span.online {
  background-color: #4caf50;
}

.device-card span.offline {
  background-color: #f44336;
}

.chart-container {
  flex: 3;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  align-items: center;
}

.empty-card {
  flex: 1;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #888;
}
</style>