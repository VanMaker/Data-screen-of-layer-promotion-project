<template>
  <div class="center">
    <dv-border-box-13 style="margin-left: 2px;">
      <div class="center2_top">
        <!-- 卡片 1 -->
        <div class="widget">
          <div class="widget-header">
            <span class="widget-icon">🐔</span>
            <span class="widget-title">蛋鸡存栏量</span>
          </div>
          <div class="widget-body">
            <span class="widget-number">23</span>
            <span class="widget-unit">只</span>
          </div>
        </div>

        <!-- 卡片 2 -->
        <div class="widget">
          <div class="widget-header">
            <span class="widget-icon">🥚</span>
            <span class="widget-title">蛋鸡实时产蛋量</span>
          </div>
          <div class="widget-body">
            <span class="widget-number piglet">78</span>
            <span class="widget-unit piglet">只</span>
          </div>
        </div>

        <!-- 卡片 3 -->
        <div class="widget">
          <div class="widget-header">
            <span class="widget-icon">☠️</span>
            <span class="widget-title">死鸡个数</span>
          </div>
          <div class="widget-body">
            <span class="widget-number">0</span>
            <span class="widget-unit">只</span>
          </div>
        </div>

        <!-- 卡片 4 -->
        <div class="widget">
          <div class="widget-header">
            <span class="widget-icon">⭐</span>
            <span class="widget-title">鸡群等级评分</span>
          </div>
          <div class="widget-body">
            <span class="widget-number">A</span>
          </div>
        </div>

        <!-- 卡片 5：异常粪便个数 -->
        <div class="widget">
          <div class="widget-header">
            <span class="widget-icon">💩</span>
            <span class="widget-title">异常粪便个数</span>
          </div>
          <div class="widget-body">
            <span class="widget-number">2</span>
            <span class="widget-unit">个</span>
          </div>
        </div>

        <!-- 卡片 6：异常声音监测 -->
        <div class="widget">
          <div class="widget-header">
            <span class="widget-icon">🔊</span>
            <span class="widget-title">异常声音次数</span>
          </div>
          <div class="widget-body">
            <span class="widget-number">1</span>
            <span class="widget-unit">次</span>
          </div>
        </div>
      </div>
    </dv-border-box-13>

    <dv-decoration-3 style="width:100%;height:30px;margin-top: 2%;margin-bottom: 3%;" />
  </div>
</template>

<style lang="scss" scoped>
.center {
  display: flex;
  flex-direction: column;

  .center2_top {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* 两列 */
    gap: 30px; /* 卡片间距更大 */
    width: 100%;
    padding: 20px 40px; /* 给左右加大空隙 */
    box-sizing: border-box;
  }

  .widget {
    background: rgba(20, 30, 50, 0.5);
    color: #58a6ff;
    border-radius: 12px;
    padding: 1.5rem;
    min-height: 160px; /* 统一高度 */
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(88, 166, 255, 0.2);
    transition: all 0.3s ease;
  }

  .widget:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 18px rgba(88, 166, 255, 0.35);
  }

  .widget-header {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
  }

  .widget-icon {
    font-size: 1.2rem;
  }

  .widget-title {
    margin-left: 0.6rem;
    font-size: 1rem;
    font-weight: 600;
  }

  .widget-body {
    display: flex;
    align-items: baseline;
    margin-top: 8px;
  }

  .widget-number {
    font-size: 2.8rem;
    margin-right: 0.4rem;
    font-weight: bold;
  }

  .widget-unit {
    font-size: 1.3rem;
    opacity: 0.85;
  }

  .piglet {
    color: rgba(207, 153, 220, 0.9);
  }
}
</style>
