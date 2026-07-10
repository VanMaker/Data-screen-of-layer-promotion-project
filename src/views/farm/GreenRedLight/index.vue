<template>
  <div class="bottomRight">
    <div class="bg-color-black">
      <!-- 标题栏 -->
      <div class="d-flex pt-2 pl-2">
        <i class="iconfont icon-chart-area" />
        <span class="fs-xl text mx-2 mt-1 title">鸡只健康得分</span>
      </div>

      <!-- 卡片区 -->
      <div class="button-grid">
        <div class="card-container">
          <div class="card-section">5 栋</div>

          <!-- 横向红绿灯 + 分数 -->
          <div class="traffic-light-horizontal">
            <div :class="['light', lightColor === 'red' ? 'red' : 'off']"></div>
            <div
                :class="['light', lightColor === 'yellow' ? 'yellow' : 'off']"
            ></div>
            <div
                :class="['light', lightColor === 'green' ? 'green' : 'off']"
            ></div>
          </div>
          <div class="score">{{ sowCompositeScore }}</div>

          <!-- 鼠标提示 -->
          <div
              class="info-trigger"
              @mouseover="showInfoBox"
              @mousemove="moveInfoBox"
              @mouseout="hideInfoBox"
          >
            {{ adviceText }}
          </div>
        </div>
        <div class="text-note">
          <strong>备注：</strong> 当得分低于80分时显示
          <span style="color: red">红灯</span>，得分介于 80 至 90 分时显示
          <span style="color: orange">黄灯</span>，而当得分处于 90 至 100
          分区间时显示 <span style="color: green">绿灯</span>。
        </div>
      </div>
    </div>

    <!-- 信息框 -->
    <div
        v-if="isInfoBoxVisible"
        class="info-box"
        :style="{ left: infoBoxPosition.x + 'px', top: infoBoxPosition.y + 'px' }"
    ></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, defineProps } from "vue";
import { useRoute } from "vue-router";

const props = defineProps({
  sowComposite: {
    type: Number,
    required: true, // 是否必传
    default: 95, // 可选，提供默认值
  },
});
const route = useRoute();
const index = computed(() => route.params.index);
const id = computed(() => route.params.id);
const isInfoBoxVisible = ref(false);
const infoBoxPosition = ref({ x: 800, y: 800 });
const showInfoBox = () => (isInfoBoxVisible.value = true);
const moveInfoBox = (e) =>
    (infoBoxPosition.value = { x: e.clientX + 10, y: e.clientY + 10 });
const hideInfoBox = () => (isInfoBoxVisible.value = false);
// 使用 computed 响应 prop
const sowCompositeScore = computed(() => props.sowComposite);

// 计算红绿灯状态
const lightColor = computed(() => {
  if (sowCompositeScore.value <= 2) return "red";
  if (sowCompositeScore.value <= 3) return "yellow";
  return "green";
});

//给出不同的建议
const adviceText = computed(() => {
  if (sowCompositeScore.value <= 2) return "必须淘汰";
  if (sowCompositeScore.value <= 3) return "建议淘汰";
  return "建议保留";
});
</script>

<style lang="scss" scoped>
$box-height: 200px;

.bottomRight {
  padding: 14px 16px;
  height: $box-height;
  border-radius: 5px;

  .bg-color-black {
    height: $box-height - 30px;
    border-radius: 12px;
    background: rgba(20, 25, 40, 0.65);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .text {
    color: #fff;
  }

  .title {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 1px;
  }
}

.button-grid {
  margin: 2% 1% 0;
}

.card-container {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  border-radius: 14px;
  width: 100%;
  padding: 10px;
  background: linear-gradient(
          145deg,
          rgba(80, 120, 200, 0.25),
          rgba(30, 60, 90, 0.25)
  );
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #fff;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s ease;
}

.card-container:hover {
  transform: translateY(-4px);
}

.card-section {
  padding: 6px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-weight: 500;
}

.score {
  font-size: 1.8em;
  font-weight: bold;
  color: #00f5ff;
  text-shadow: 0 0 8px rgba(0, 245, 255, 0.8);
  margin-left: 12px;
}

/* 横向红绿灯 */
.traffic-light-horizontal {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 14px;
  background: rgba(40, 40, 40, 0.9);
  border-radius: 16px;
  padding: 10px 16px;
  box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.05),
  0 0 12px rgba(0, 0, 0, 0.6);
}

.light {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  transition: all 0.3s ease;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.light.red {
  background: radial-gradient(circle at 30% 30%, #ff4444, #cc0000);
  box-shadow: 0 0 18px 4px rgba(255, 0, 0, 0.8);
}
.light.yellow {
  background: radial-gradient(circle at 30% 30%, #fff176, #fbc02d);
  box-shadow: 0 0 18px 4px rgba(255, 255, 0, 0.8);
}
.light.green {
  background: radial-gradient(circle at 30% 30%, #66ff66, #00cc44);
  box-shadow: 0 0 18px 4px rgba(0, 255, 0, 0.8);
}

/* 灭灯状态 */
.light.off {
  background: #444;
  box-shadow: inset 0 0 8px #111;
}

/* 信息提示框 */
.info-box {
  position: fixed;
  padding: 12px 18px;
  background: rgba(40, 50, 70, 0.95);
  color: #fff;
  border-radius: 10px;
  font-size: 14px;
  pointer-events: none;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
  transform: scale(1);
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.info-trigger {
  cursor: pointer;
  font-size: 15px;
  padding: 6px 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  transition: background 0.3s ease;
}
.info-trigger:hover {
  background: rgba(255, 255, 255, 0.18);
}

.text-note {
  font-size: 12px; /* 小字号 */
  color: #fff; /* 灰色文字 */
  font-style: italic; /* 斜体 */
  margin-top: 8px; /* 上边距 */
  line-height: 1.5; /* 行高 */
}
.text-note strong {
  font-weight: 600;
}
</style>
