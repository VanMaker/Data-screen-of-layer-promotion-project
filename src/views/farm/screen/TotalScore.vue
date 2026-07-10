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
              <!-- <dv-decoration-10 class="dv-dec-10" : color="['#00d7e9']" />-->
            </div>

            <!-- 中间标题 -->
            <div class="title-wrapper">
              <dv-decoration-8 class="dv-dec-8-left" :color="['#00d7e9', '#4a9eff']" />
              <div class="titlecontent">
                <div class="title-text">健康总得分界面</div>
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

          <!-- 笼位展示区域 -->
          <div class="cage-section">
            <dv-border-box-13 class="cage-container">
              <div class="cage-header">
                <div class="header-title">笼位监控 - 第{{ currentPage }}列</div>
                <div class="cage-legend">
                  <div class="legend-item">
                    <div class="legend-box normal"></div>
                    <span>正常</span>
                  </div>
                  <div class="legend-item">
                    <div class="legend-box warning"></div>
                    <span>预警</span>
                  </div>
                  <div class="legend-item">
                    <div class="legend-box error"></div>
                    <span>异常</span>
                  </div>
                </div>
              </div>

              <!-- 笼位网格区域 - 分为4个大区块 -->
              <div class="cage-grid-wrapper">
                <!-- 第1大行:  1-33笼，4层 (132个笼位) -->
                <div class="cage-block">
                  <div class="block-label">第1-33笼</div>
                  <div class="cage-grid">
                    <div
                        v-for="cage in getBlockCages(0, 132)"
                        :key="cage.id"
                        :class="['cage-item', `status-${cage.status}`]"
                        :title="`笼位: ${cage.name} - 笼${cage.column} 层${cage.row} - 状态: ${getStatusText(cage.status)}`"
                        @click="handleCageClick(cage)"
                    >
                      <div class="cage-number">{{ cage.displayNumber }}</div>
                    </div>
                  </div>
                </div>

                <!-- 第2大行: 34-66笼，4层 (132个笼位) -->
                <div class="cage-block">
                  <div class="block-label">第34-66笼</div>
                  <div class="cage-grid">
                    <div
                        v-for="cage in getBlockCages(132, 264)"
                        :key="cage.id"
                        :class="['cage-item', `status-${cage.status}`]"
                        :title="`笼位: ${cage.name} - 笼${cage.column} 层${cage.row} - 状态: ${getStatusText(cage.status)}`"
                        @click="handleCageClick(cage)"
                    >
                      <div class="cage-number">{{ cage.displayNumber }}</div>
                    </div>
                  </div>
                </div>

                <!-- 第3大行: 67-99笼，4层 (132个笼位) -->
                <div class="cage-block">
                  <div class="block-label">第67-99笼</div>
                  <div class="cage-grid">
                    <div
                        v-for="cage in getBlockCages(264, 396)"
                        :key="cage.id"
                        :class="['cage-item', `status-${cage.status}`]"
                        :title="`笼位: ${cage.name} - 笼${cage.column} 层${cage.row} - 状态: ${getStatusText(cage. status)}`"
                        @click="handleCageClick(cage)"
                    >
                      <div class="cage-number">{{ cage.displayNumber }}</div>
                    </div>
                  </div>
                </div>

                <!-- 第4大行: 100-132笼，4层 (132个笼位) -->
                <div class="cage-block">
                  <div class="block-label">第100-132笼</div>
                  <div class="cage-grid">
                    <div
                        v-for="cage in getBlockCages(396, 528)"
                        :key="cage.id"
                        :class="['cage-item', `status-${cage.status}`]"
                        :title="`笼位: ${cage.name} - 笼${cage.column} 层${cage.row} - 状态: ${getStatusText(cage.status)}`"
                        @click="handleCageClick(cage)"
                    >
                      <div class="cage-number">{{ cage.displayNumber }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 分页控制 -->
              <div class="pagination-controls">
                <button
                    class="page-btn"
                    :disabled="currentPage === 1"
                    @click="goToPage(1)"
                >
                  首页
                </button>
                <button
                    class="page-btn"
                    :disabled="currentPage === 1"
                    @click="prevPage"
                >
                  上一页
                </button>

                <div class="page-numbers">
                  <button
                      v-for="page in visiblePages"
                      :key="page"
                      :class="['page-number', { active: page === currentPage }]"
                      @click="goToPage(page)"
                  >
                    {{ page }}
                  </button>
                </div>

                <button
                    class="page-btn"
                    :disabled="currentPage === totalPages"
                    @click="nextPage"
                >
                  下一页
                </button>
                <button
                    class="page-btn"
                    :disabled="currentPage === totalPages"
                    @click="goToPage(totalPages)"
                >
                  末页
                </button>

                <div class="page-info">
                  共 {{ totalCages }} 个笼位
                </div>
              </div>
            </dv-border-box-13>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'
import { formatTime } from '@/utils/index'
import { WEEK } from '@/constant/index'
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

const houseId = ref('1')

// 笼位数据配置
const CAGES_PER_PAGE = 528 // 每页528个笼位
const ROWS_PER_BLOCK = 4 // 每个区块4层
const COLS_PER_BLOCK = 33 // 每个区块33笼
const BLOCKS_PER_PAGE = 4 // 每页4个区块
const CAGES_PER_BLOCK = 132 // 每个区块132个笼位 (33×4)
const totalCages = 5280 // 总共2640个笼位（5页×528）
const totalPages = 10 // 总页数
const currentPage = ref(1) // 当前页码

// 笼位状态：normal-绿色正常，warning-黄色预警，error-红色异常
const cageStatuses = ['normal', 'warning', 'error']

// 生成所有笼位数据
const allCages = ref([])

// 初始化笼位数据
const initializeCages = () => {
  allCages.value = Array.from({ length: totalCages }, (_, index) => {
    // 计算当前笼位所在页
    const page = Math.floor(index / CAGES_PER_PAGE) + 1
    // 计算页内索引
    const indexInPage = index % CAGES_PER_PAGE
    // 计算是第几个区块（0-3）
    const blockIndex = Math.floor(indexInPage / CAGES_PER_BLOCK)
    // 计算区块内索引
    const indexInBlock = indexInPage % CAGES_PER_BLOCK
    // 计算笼（0-32）
    const colInBlock = indexInBlock % COLS_PER_BLOCK
    // 实际笼号（1-132）
    const actualCol = blockIndex * COLS_PER_BLOCK + colInBlock + 1
    // 计算层（1-4）
    const row = Math.floor(indexInBlock / COLS_PER_BLOCK) + 1

    // 随机分配状态（可以根据实际需求从后端获取）
    const randomStatus = cageStatuses[Math.floor(Math.random() * cageStatuses.length)]

    return {
      id: index + 1,
      name: `${page}页-${actualCol}笼-${row}层`,
      displayNumber: index + 1,
      page: page,
      column: actualCol,
      row: row,
      blockIndex: blockIndex + 1, // 1-4
      status: randomStatus,
      // 可以添加更多属性
      temperature: 20 + Math.random() * 10,
      humidity: 40 + Math.random() * 20,
    }
  })
}

// 计算当前页显示的笼位
const currentPageCages = computed(() => {
  const startIndex = (currentPage. value - 1) * CAGES_PER_PAGE
  const endIndex = startIndex + CAGES_PER_PAGE
  return allCages.value. slice(startIndex, endIndex)
})

// 获取指定区块的笼位数据
const getBlockCages = (start, end) => {
  return currentPageCages.value.slice(start, end)
}

// 计算可见的页码
const visiblePages = computed(() => {
  const pages = []
  // 5页全部显示
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i)
  }
  return pages
})

// 获取状态文本
const getStatusText = (status) => {
  const statusMap = {
    normal: '正常',
    warning: '预警',
    error: '异常'
  }
  return statusMap[status] || '未知'
}

// 点击笼位事件
const handleCageClick = (cage) => {
  console.log('点击笼位:', cage)
  // 可以在这里添加弹窗显示详细信息等功能
}

// 翻页方法
const nextPage = () => {
  if (currentPage.value < totalPages) {
    currentPage.value++
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages) {
    currentPage.value = page
  }
}

// 模拟实时更新笼位状态
const updateCageStatus = () => {
  setInterval(() => {
    // 随机更新几个笼位的状态
    const randomCount = Math.floor(Math.random() * 5) + 1
    for (let i = 0; i < randomCount; i++) {
      const randomIndex = Math.floor(Math.random() * totalCages)
      const randomStatus = cageStatuses[Math.floor(Math.random() * cageStatuses.length)]
      allCages.value[randomIndex]. status = randomStatus
    }
  }, 5000) // 每5秒更新一次
}

// 适配处理
const { appRef, calcRate, windowDraw, unWindowDraw } = useDraw()

onMounted(() => {
  initializeCages()
  cancelLoading()
  handleTime()
  windowDraw()
  calcRate()
  updateCageStatus()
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

.Big {
  background: linear-gradient(to bottom, #0a1628, #0d1e35);
  width: 100%;
  height:  100%;
  overflow: hidden;
}

.host-body {
  height: 100%;
  display:  flex;
  flex-direction: column;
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
  font-size: 32px;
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
  font-weight:  bold;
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

/* ========== 笼位展示区域 ========== */
.cage-section {
  flex: 1;
  padding: 0 30px 30px;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.cage-container {
  height: 100%;
  display:  flex;
  flex-direction:  column;
  padding: 20px;
}

.cage-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  margin-bottom: 15px;
  background: rgba(0, 215, 233, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(0, 215, 233, 0.3);
  flex-shrink: 0;
}

.header-title {
  font-size: 18px;
  color: #00d7e9;
  font-weight: bold;
  letter-spacing: 2px;
  text-shadow:  0 0 10px rgba(0, 215, 233, 0.5);
}

.cage-legend {
  display: flex;
  gap: 25px;
  align-items: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap:  8px;
  font-size:  13px;
  color: #4a9eff;
  letter-spacing: 1px;
}

.legend-box {
  width: 20px;
  height: 20px;
  border-radius:  4px;
  border: 2px solid rgba(255, 255, 255, 0.3);

  &.normal {
    background: #00d97e;
    box-shadow: 0 0 10px rgba(0, 217, 126, 0.6);
  }

  &.warning {
    background: #f5a623;
    box-shadow: 0 0 10px rgba(245, 166, 35, 0.6);
  }

  &.error {
    background: #ff4757;
    box-shadow: 0 0 10px rgba(255, 71, 87, 0.6);
  }
}

/* 笼位网格区域 - 4个大区块 */
.cage-grid-wrapper {
  flex: 1;
  display:  flex;
  flex-direction: column;
  gap: 12px;
  overflow:  hidden;
  padding: 10px;
  background: rgba(10, 22, 40, 0.4);
  border-radius: 8px;
  border: 1px solid rgba(0, 215, 233, 0.2);
}

.cage-block {
  flex: 1;
  display:  flex;
  flex-direction:  column;
  gap: 6px;
  min-height:20px;
}

.block-label {
  font-size: 12px;
  color: #00d7e9;
  font-weight: bold;
  letter-spacing: 1px;
  text-align: center;
  padding: 6px;
  background: rgba(0, 215, 233, 0.1);
  border-radius: 4px;
  border: 1px solid rgba(0, 215, 233, 0.3);
  text-shadow: 0 0 8px rgba(0, 215, 233, 0.5);
  flex-shrink: 0;
}

.cage-grid {
  flex: 1;
  display:  grid;
  grid-template-columns: repeat(33, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 2px;
  min-height: 0;
}

.cage-item {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left:  0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover {
    transform: scale(1.8);
    z-index: 10;

    &::before {
      opacity: 1;
    }

    .cage-number {
      opacity: 1;
      font-size: 9px;
    }
  }

  &.status-normal {
    background:  #00d97e;
    box-shadow: inset 0 0 2px rgba(0, 217, 126, 0.8);
    height: 36px;

    &:hover {
      box-shadow: 0 0 15px rgba(0, 217, 126, 0.8);
    }
  }

  &.status-warning {
    background: #f5a623;
    box-shadow: inset 0 0 2px rgba(245, 166, 35, 0.8);

    &:hover {
      box-shadow: 0 0 15px rgba(245, 166, 35, 0.8);
    }
  }

  &.status-error {
    background: #ff4757;
    box-shadow: inset 0 0 2px rgba(255, 71, 87, 0.8);
    animation: errorBlink 2s infinite;

    &:hover {
      box-shadow: 0 0 15px rgba(255, 71, 87, 0.8);
    }
  }
}

.cage-number {
  font-size: 0;
  color: #fff;
  font-weight: bold;
  opacity: 0;
  transition:  all 0.2s;
  text-shadow: 0 0 5px rgba(0, 0, 0, 0.8);
  z-index: 1;
}

@keyframes errorBlink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
}

/* 分页控制 */
.pagination-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  margin-top: 12px;
  background: rgba(0, 215, 233, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(0, 215, 233, 0.3);
  flex-shrink: 0;
}

.page-btn {
  padding: 8px 16px;
  background: linear-gradient(135deg, rgba(0, 215, 233, 0.2), rgba(74, 158, 255, 0.2));
  border: 1px solid rgba(0, 215, 233, 0.4);
  border-radius: 5px;
  color: #00d7e9;
  font-size: 13px;
  font-weight:  bold;
  cursor: pointer;
  transition: all 0.3s;
  letter-spacing: 1px;

  &:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(0, 215, 233, 0.4), rgba(74, 158, 255, 0.4));
  box-shadow: 0 0 15px rgba(0, 215, 233, 0.4);
  transform: translateY(-2px);
}

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
}

.page-numbers {
  display: flex;
  gap: 5px;
}

.page-number {
  min-width: 35px;
  padding: 8px 10px;
  background: rgba(74, 158, 255, 0.1);
  border: 1px solid rgba(74, 158, 255, 0.3);
  border-radius: 5px;
  color: #4a9eff;
  font-size: 13px;
  font-weight:  bold;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(74, 158, 255, 0.2);
    border-color: #4a9eff;
  }

  &.active {
    background: linear-gradient(135deg, #00d7e9, #4a9eff);
    border-color: #00d7e9;
    color: #fff;
    box-shadow: 0 0 15px rgba(0, 215, 233, 0.6);
  }
}

.page-info {
  margin-left: 15px;
  padding: 8px 15px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 5px;
  color: #4a9eff;
  font-size: 13px;
  letter-spacing: 1px;
}

/* ========== 响应式 ========== */
@media screen and (max-width: 1600px) {
  .cage-grid {
    gap: 2px;
  }

  .cage-item {
    border-radius: 2px;
  }

  .cage-grid-wrapper {
    gap: 10px;
  }

  .cage-block {
    gap: 5px;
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

  .cage-section {
    padding: 0 20px 20px;
  }

  .cage-header {
    padding: 12px 15px;
  }

  .header-title {
    font-size: 16px;
  }

  .pagination-controls {
    padding: 10px 15px;
  }

  .cage-grid {
    gap: 1px;
  }

  .cage-grid-wrapper {
    gap: 8px;
  }
}
</style>