<template>
  <div class="bottomLeft">
    <div class="bg-color-black">
      <div style="display: flex; flex-direction: row; justify-content: space-around">
        <div class="card">
          <button class="card-button" @click="navigateToPage2(index + 1)">
            {{ pigName }}
          </button>
          <img
              class="card-image"
              src="@/assets/img_1.png"
              @click="navigateToPage2(index + 1)"
          />
<!--          <div class="card-body">-->
<!--            <div-->
<!--                v-for="(item, idx) in pigCounts"-->
<!--                :key="idx"-->
<!--                :class="item.styleClass"-->
<!--            >-->
<!--              <div class="card-header">-->
<!--                {{ item.title }}-->
<!--              </div>-->
<!--              <div class="s-card-body">-->
<!--                <div class="counter">-->
<!--                  {{ item.count }}-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--          </div>-->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

// 定义 props
const props = defineProps({
  pigCount: Number,
  pigName: String,
  pigletCount: Number,
  index: {
    type: [String, Number],
    required: true
  }
})
const route = useRoute()
const router = useRouter()

// 获取当前场号（比如 /chang1）
const farmId = route.path.match(/Chang(\d+)/)?.[1] || 1;
console.log(farmId)
const houseId = props.index + 1;
// 跳转函数
const navigateToPage2 = (houseId) => {
  router.push({
    name: 'page3',
    params: {
      farmId: farmId,
      houseId: houseId
    }
  })
}
// 根据 props 生成展示数据
const pigCounts = computed(() => [
  { title: '鸡舍存栏量', count: props.pigCount, styleClass: 's-card' },
  { title: '鸡舍产蛋量', count: props.pigletCount, styleClass: 's-card piglet' }
])
</script>

<style lang="scss" scoped>
$box-height: 340px;
$box-width: 100%;

.bottomLeft {
  padding: 2% 2%;
  height: $box-height;
  width: $box-width;
  border-radius: 5px;

  .bg-color-black {
    height: $box-height - 35px;
    border-radius: 10px;
  }

  .text {
    color: #c3cbde;
  }

  .chart-box {
    margin-top: 16px;
    width: 170px;
    height: 150px;

    .active-ring-name {
      padding-top: 10px;
    }
  }

  .title {
    font-size: 2.1em;
  }
  .card {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 100%;
    border-radius: 10px;
    overflow: hidden;
    margin: 1%;
    background: rgba(0, 20, 40, 0.6);
    border: 2px solid rgba(0, 120, 255, 0.2); /* ✅ 只保留最外层边框 */
    transition: transform 0.2s ease-in-out, box-shadow 0.3s ease;

    &:hover {
      transform: translateY(-3px) scale(1.01);
    }
  }

  /* 图片 */
  .card-image {
    width: 100%;
    height: 250px;
    object-fit: cover;
    display: block;
  }

  /* 卡片内部布局 */
  .card-body {
    flex: 1;
    padding: 12px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    box-sizing: border-box;
  }

  /* 按钮 - 去掉边框，留光效 */
  .card-button {
    display: block;
    width: 100%;
    padding: 12px;
    font-size: 1.3em;
    font-weight: bold;
    color: #ffffff;
    text-align: center;
    background: #041C16;
    border: 1px solid #2ECC71;
    border-radius: 6px;
    cursor: pointer;
    text-shadow: none;
    transition: all 0.3s ease;

    &:hover {
      color: #ffffff;
      background: #0a2a22;
      box-shadow: 0 0 12px rgba(46, 204, 113, 0.2);
    }
  }


  /* 子卡片 - 只保留背景+阴影 */
  .s-card {
    flex: 1 1 45%;
    min-width: 120px;
    max-width: 48%;
    border-radius: 10px;
    padding: 12px;
    background: #d9f7e2;
    border: 1px solid #9fe3b2;
    box-shadow: inset 0 0 10px rgba(76, 175, 80, 0.12);
    text-align: center;
    box-sizing: border-box;
  }

  /* 产蛋量卡片 */
  .piglet {
    background: #c8f2d3;
    border: 1px solid #9fe3b2;
    box-shadow: inset 0 0 12px rgba(76, 175, 80, 0.15);
  }


  /* 标题 */
  .card-header {
    font-size: 0.9em;
    font-weight: bold;
    color: #145c2b;
    padding-bottom: 6px;
  }

  /* 内容数字 */
  .s-card-body {
    font-size: 1em;
    font-weight: bold;
    color: #145c2b;
    text-shadow: none;
  }

  .counter {
    font-size: 1.8em;
    color: #145c2b;
  }

}
</style>
