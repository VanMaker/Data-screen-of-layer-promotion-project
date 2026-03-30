import {reactive} from 'vue';
import img3 from "../assets/img_3.png"
import img4 from "../assets/images/img.png"
// 星期
export const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
// 获取今天的日期
const today = new Date();

// 创建存储日期的数组
export const defaultx = [];

// 生成最近七天的日期数组
for (let i = 7; i >= 1; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    // 格式化日期为 MM/DD 格式
    const formattedDate = ((date.getMonth() + 1) + '').padStart(2, '0') + '/' + (date.getDate() + '').padStart(2, '0');
    defaultx.push(formattedDate);
}

function generateRandomArray(num, min, max) {
    let arr = [];
    for (let i = 0; i < num; i++) {
        let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
        arr.push(randomNum);
    }
    return arr;
}

export const feed = generateRandomArray(7, 1500, 1600);
export const drink = generateRandomArray(7, 1500, 1600);
// 主题名称与副标题名称
export const title = '笼养蛋鸡智能管理系统平台'

//主页选项
export const options = reactive([
    { id: 1, label: '图画展示', image: img4 }
]);

export const moduleInfo = [
    // 标题模块
    {
        name: '鸡舍情况',
        icon: 'icon-chart-bar',
    },
    {
        name: '月度结算',
        icon: 'icon-chart-line',
    },
    {
        name: '产品销售渠道分析',
        icon: 'icon-align-left',
    },
    {
        name: '任务完成排行榜',
        icon: 'icon-zhibiao2',
    },
    // 底部两个模块
    {
        name: '数据统计图',
        icon: 'icon-vector',
    },
    {
        name: '工单修复以及满意度统计图',
        icon: 'icon-fenxi7',
    },
]
