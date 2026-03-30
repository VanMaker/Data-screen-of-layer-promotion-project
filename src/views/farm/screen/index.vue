<template>
  <div class="Big">
    <div id="index" ref="appRef">
      <div class="bg">
        <dv-loading v-if="loading">Loading...</dv-loading>
        <div v-else class="host-body">
          <!--        第一行-->
          <div class="d-flex jc-center">
            <dv-decoration-10 class="dv-dec-10"/>
            <div class="d-flex jc-center">
              <dv-decoration-8 class="dv-dec-8"/>
              <div class="title">
                <span class="title-text">笼养蛋鸡智能监控平台</span>
              </div>
              <dv-decoration-8
                  class="dv-dec-8"
                  :reverse="true"/>
            </div>
            <div style="display: flex;flex-direction: column;align-items: end;justify-content:space-between;width: 33%">
              <dv-decoration-10 class="dv-dec-10-s"/>
            </div>
          </div>

          <div class="body-box">
            <!--  上半部分-->
            <div class="content-box">
              <!-- 左边 -->
              <div class="box-inner3">
                <dv-border-box-12>
                  <!-- 月度结算-->
                  <PageLeft1 />
                </dv-border-box-12>
              </div>
              <!-- 中间 -->
              <div class="boxcenter-inner">
                <!--图片展示-->
                <center/>
              </div>
              <!-- 右边-->
              <div class="box-inner3">
                <dv-border-box-13>
                  <!--   分娩公告-->
                  <!-- 新增：风险提示业务公告 -->
                  <div class="notice-container">
                    <div class="notice-top">
                      <div class="notice-title-row">
                        <svg class="notice-leaf" viewBox="0 0 24 24" aria-hidden>
                          <path fill="currentColor" d="M12 2C8 2 4 4 2 8c2 4 6 6 10 6s8-2 10-6c-2-4-6-6-10-6z"/>
                        </svg>
                        <h4>风险提示</h4>
                      </div>
                      <div class="notice-controls">
                        <button v-if="notices.length" class="mark-all" @click="ackAll">全部标记已读</button>
                        <button v-else class="mark-all empty" disabled>暂无公告</button>
                      </div>
                    </div>

<!--                    <ul class="notice-list" v-if="notices.length">-->
<!--                      <li v-for="notice in notices" :key="notice.id" :class="['notice-item', notice.levelClass]">-->
<!--                        <div class="notice-row">-->
<!--                          <div class="notice-left">-->
<!--                            <div class="icon-wrap" :title="notice.level">-->
<!--                              <span class="notice-icon" v-if="notice.levelClass === 'high'">⚠️</span>-->
<!--                              <span class="notice-icon" v-else-if="notice.levelClass === 'middle'">🔔</span>-->
<!--                              <span class="notice-icon" v-else>ℹ️</span>-->
<!--                            </div>-->
<!--                          </div>-->

<!--                          <div class="notice-main">-->
<!--                            <div class="meta-line">-->
<!--                              <div class="notice-main-title">-->
<!--                                {{ notice.title }}-->
<!--                                <span class="pill" :class="notice.levelClass">{{ notice.level }}</span>-->
<!--                              </div>-->
<!--                              <div class="notice-time">{{ notice.time }}</div>-->
<!--                            </div>-->

<!--                            <div class="notice-message">{{ notice.message }}</div>-->

<!--                            <div class="notice-actions">-->
<!--                              <button class="detail-btn" @click="showDetail(notice)">详情</button>-->
<!--                              <button class="ack-btn" @click="ack(notice.id)">确认</button>-->
<!--                            </div>-->
<!--                          </div>-->
<!--                        </div>-->
<!--                      </li>-->
<!--                    </ul>-->

                    <div  class="no-notice">当前没有未读公告。</div>
                  </div>
                </dv-border-box-13>
              </div>
            </div>
            <!--          下半部分-->
            <div class="content-bot">

              <div class="content-bot-title BigTitle">
                <dv-decoration-6 style="width:300px;height:30px;" />
                <h3>鸡舍情况</h3>
                <dv-decoration-6 style="width:300px;height:30px;" />
              </div>
              <dv-border-box-10>
                <div class="content-bottom" >
                  <bottom
                      v-for="(sty, index) in pigsties"
                      :index="index"
                      :houseIndex="index"
                      :pigletCount="sty.pigletcount"
                      :pigName="sty.name" />
                </div>
              </dv-border-box-10>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup>
import {
  ref,
  reactive,
  onMounted,
  onUnmounted,
} from 'vue'
import useDraw from '@/utils/useDraw.js'
import PageLeft1 from "@/views/farm/page1_Left/index.vue"
import center from "@/views/farm/center/index.vue"
import bottom from "@/views/farm/bottom/index.vue"
import {moduleInfo} from "@/constant/index.js";
import {useRoute} from "vue-router";
// * 加载标识
const loading = ref(true);
// * 时间内容
const timeInfo = reactive({
  setInterval: 0,
  dateDay: '',
  dateYear: '',
  dateWeek: ''
})
// * 适配处理
const {appRef, calcRate, windowDraw, unWindowDraw} = useDraw()
const route = useRoute()
//进行场号的提取和设置
// 从路由路径提取场号，比如 /chang1 -> 1
const farmNumber = Number(route.path.replace('/chang', ''))


// 生命周期
onMounted(() => {
  cancelLoading()
  handleTime()
  // todo 屏幕适应
  windowDraw()
  calcRate()
})

onUnmounted(() => {
  unWindowDraw()
})

// methods
// todo 处理 loading 展示
const cancelLoading = () => {
  setTimeout(() => {
    loading.value = false
  }, 500)
}

// todo 处理时间监听
const handleTime = () => {

}

const  pigsties =reactive( [
  { name: '鸡舍01', pigcount: 4.3, pigletcount:264 },
  { name: '鸡舍02', pigcount: 2.6, pigletcount:280 },
  { name: '鸡舍03', pigcount: 2.9, pigletcount:256 },
  { name: '鸡舍04', pigcount: 3.0, pigletcount:311 }
])

// --- 新增风险提示公告相关数据与方法 ---
// 我为每条公告增加了 levelClass (high/middle/low) 用于样式定位，同时保留中文的 level 用于展示
const notices = reactive([
  {
    id: 1,
    title: '风险提示：孵化温度异常',
    level: '高', // 中文显示等级
    levelClass: 'high', // 用于 class / 样式判断
    message: '检测到鸡舍 A 区恒温设备温度波动超出安全阈值，请立即检查恒温设备并确认孵化环境。',
    time: new Date().toLocaleString(),
  },
  {
    id: 2,
    title: '提醒：饲料补给延迟',
    level: '中',
    levelClass: 'middle',
    message: '部分鸡舍预计今日饲料补给将延迟 2 小时，请安排人员跟进并监控饲料储备。',
    time: new Date().toLocaleString(),
  }
])

/**
 * 标记单条公告已读（从列表移除）
 * @param id
 */
function ack(id){
  const idx = notices.findIndex(n => n.id === id)
  if (idx !== -1) {
    notices.splice(idx, 1)
  }
}

/**
 * 全部标记已读
 */
function ackAll(){
  notices.splice(0, notices.length)
}

/**
 * 展示详情（现在是占位函数，可扩展为弹窗或路由跳转）
 */
function showDetail(notice){
  // 简单示例：弹出浏览器原生提示（可替换为模态框组件）
  alert(`${notice.title}\n\n${notice.message}\n\n时间：${notice.time}`)
}
</script>

<style lang="scss" scoped>
@import "@/assets/scss/index";
@import "@/assets/scss/style";

/* 整体背景调整 */
.Big{
  background-color: #020308;
  width: 100%;
  height: 100%;
  color: #eaf1ff;
  font-family: "Helvetica Neue", "PingFang SC", "Microsoft Yahei", Arial, sans-serif;
}

/* 标题区微调 */
.title-text {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.6);
}

/* 内容区间距 */
.body-box {
  padding: 18px 28px;
}

/* 右侧公告容器样式 */
.notice-container{
  padding: 14px;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(4,12,24,0.6);
  color: #eaf1ff;
  border: 1px solid rgba(255,255,255,0.04);
}

/* 顶部行 */
.notice-top{
  display:flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.notice-title-row {
  display:flex;
  align-items:center;
  gap:10px;
}
.notice-leaf {
  width:20px;
  height:20px;
  color: #7ad0ff;
  opacity: 0.95;
}
.notice-top h4{
  margin:0;
  font-size: 15px;
  color: #dff4ff;
  font-weight:700;
}

/* 控制按钮 */
.notice-controls {
  display:flex;
  gap:8px;
}
.mark-all{
  background: linear-gradient(90deg,#2b6cff,#1aa0ff);
  color:#fff;
  border: none;
  padding:6px 12px;
  border-radius:6px;
  cursor:pointer;
  font-weight:600;
  box-shadow: 0 6px 14px rgba(26,160,255,0.12);
  transition: transform .14s ease, box-shadow .14s ease, opacity .14s;
}
.mark-all:hover{ transform: translateY(-2px); box-shadow: 0 10px 20px rgba(26,160,255,0.16); }
.mark-all.empty{
  background: rgba(255,255,255,0.04);
  color: #9fb7d0;
  cursor: default;
  box-shadow:none;
}

/* 列表滚动区 */
.notice-list{
  list-style:none;
  margin:0;
  padding:0;
  max-height: 280px;
  overflow:auto;
  display:flex;
  flex-direction:column;
  gap:10px;
}

/* 自定义滚动条 */
.notice-list::-webkit-scrollbar { height:8px; width:8px; }
.notice-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius:6px; }
.notice-list::-webkit-scrollbar-track { background: transparent; }

/* 每条公告卡片 */
.notice-item{
  background: rgba(255,255,255,0.02);
  padding:12px;
  border-radius:8px;
  display:block;
  transition: transform .15s ease, box-shadow .15s ease, background .15s;
  border-left: 4px solid transparent;
  overflow: hidden;
}
.notice-item:hover{
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(2,8,22,0.6);
  background: rgba(255,255,255,0.028);
}

/* 内部行布局 */
.notice-row{
  display:flex;
  gap:12px;
}
.notice-left{
  width:52px;
  display:flex;
  align-items:flex-start;
  justify-content:center;
}
.icon-wrap{
  width:44px;
  height:44px;
  border-radius:8px;
  display:flex;
  align-items:center;
  justify-content:center;
  background: rgba(255,255,255,0.02);
  box-shadow: inset 0 -6px 12px rgba(0,0,0,0.12);
  font-size:20px;
}
.notice-main{
  flex:1;
  display:flex;
  flex-direction:column;
  gap:8px;
}
.meta-line{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}
.notice-main-title{
  font-weight:700;
  color:#fff;
  font-size:14px;
  display:flex;
  align-items:center;
  gap:8px;
}
.notice-time{
  color:#9fb7d0;
  font-size:12px;
  white-space:nowrap;
}

/* message */
.notice-message{
  color:#d9ebff;
  font-size:13px;
  line-height:1.4;
  opacity:0.95;
}

/* 操作按钮 */
.notice-actions{
  display:flex;
  gap:8px;
  justify-content:flex-end;
  margin-top:2px;
}
.detail-btn{
  background: rgba(255,255,255,0.04);
  color:#dff4ff;
  border:1px solid rgba(255,255,255,0.04);
  padding:6px 10px;
  border-radius:6px;
  cursor:pointer;
  transition: background .12s ease, transform .12s;
}
.detail-btn:hover{ transform: translateY(-2px); background: rgba(255,255,255,0.06); }

.ack-btn{
  background: linear-gradient(90deg,#ff7a6b,#ff5252);
  color:#fff;
  border:none;
  padding:6px 10px;
  border-radius:6px;
  cursor:pointer;
  font-weight:700;
  transition: transform .12s, box-shadow .12s;
}
.ack-btn:hover{ transform: translateY(-2px); box-shadow: 0 10px 18px rgba(255,82,82,0.14); }

/* 等级颜色 Pill */
.pill{
  display:inline-block;
  margin-left:8px;
  padding:2px 8px;
  font-size:12px;
  border-radius:12px;
  color:#06121a;
  font-weight:700;
}
.pill.high{ background: linear-gradient(90deg,#ffd9d9,#ffbdbd); color:#431212; }
.pill.middle{ background: linear-gradient(90deg,#fff0d1,#ffd8a8); color:#453214; }
.pill.low{ background: linear-gradient(90deg,#dfffe6,#bfffd1); color:#083216; }

/* 左侧边框颜色与高风险闪烁提示 */
.notice-item.high{ border-left-color: #ff5252; }
.notice-item.middle{ border-left-color: #ffa502; }
.notice-item.low{ border-left-color: #2ed573; }

/* 高风险微动画吸引注意力 */
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(255,82,82,0.12); }
  70% { box-shadow: 0 0 0 8px rgba(255,82,82,0); }
  100% { box-shadow: 0 0 0 0 rgba(255,82,82,0); }
}
.notice-item.high .icon-wrap{ animation: pulse 2.2s infinite; border-radius:10px; }

/* 无公告占位 */
.no-notice{
  color: #9fb7d0;
  padding: 18px 0;
  text-align:center;
  background: rgba(255,255,255,0.01);
  border-radius:6px;
  font-size:13px;
}

/* 调整鸡舍标题行 */
.BigTitle {
  margin-top: 7px;
  margin-bottom:7px;
  display:flex;
  align-items:center;
  gap: 10px;
  justify-content:center;
}
.BigTitle h3{
  margin:0;
  color:#eaf1ff;
  font-weight:700;
  font-size:16px;
}
</style>