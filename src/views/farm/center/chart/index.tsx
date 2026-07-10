import {defineComponent, reactive, onMounted, onUnmounted} from 'vue'
import Draw from './draw'
import request from "@/components/request";
import moment from "moment/moment";

export default defineComponent({
  components: {
    Draw
  },
  props: {
    index: {
      type: [String, Number],
      required: true
    }
  },
  setup(props) {
    const defaultx = [[], []];
    const defaulty = [[28, 28, 28, 28, 28, 28, 28],[480, 478, 475, 470, 469, 464, 463]];

    const cdata = reactive({
      xdata: [...defaultx],  // 初始默认日期
      ydata: [...defaulty]  // 初始默认数据
    });

    // 方法来更新数据
    const setData = async () => {
      try {
        // 发起请求获取数据
        const response = await request.get(`/hissowpig/getSowNum?index=${props.index}`);
        const data = response.data;
        const response2 = await request.get(`/hissowpig/getPiglet?index=1`);
        const data2 = response2.data;

        // 重置数据数组
        cdata.xdata = [[], []];
        cdata.ydata = [[], []]; // 确保ydata有两个子数组
        if(props.index == 1){
          cdata.ydata[1] = [263,263,264,262,264,263,264];
        }
        if(props.index == 2){
          cdata.ydata[1] = [280,278,280,280,279,278,280];
        }
        if(props.index == 3){
          cdata.ydata[1] = [254,255,254,256,256,256,256];
        }
        if(props.index == 4){
          cdata.ydata[1] = [311,310,309,309,310,311,311];
        }

        const  pigsties =reactive( [
          { name: '猪舍01', pigcount: 24, pigletcount:264 },
          { name: '猪舍02', pigcount: 26, pigletcount:280 },
          { name: '猪舍03', pigcount: 23, pigletcount:256 },
          { name: '猪舍04', pigcount: 29, pigletcount:311 }
        ])
        // 定义一个函数来处理数据
        function processData(sourceData, arrayIndex) {
          if (Object.keys(sourceData).length > 0) {
            // 获取所有日期并进行排序
            const dates = Object.keys(sourceData).sort((a, b) => Date.parse(a) - Date.parse(b));
            for (const date of dates) {
              const temperature = sourceData[date];
              // 跳过 null 值
              if (temperature === null) {
                continue;
              }
              // 正确地格式化日期
              const formattedDate = moment(date).format('MM-DD');
              // 推送格式化后的日期到数组
              cdata.xdata[arrayIndex].push(formattedDate);
              // 将温度转换为数字，并推送到数组，确保转换是安全的
              const tempNumber = Number(temperature);

              if (!isNaN(tempNumber)) { // 检查转换后的温度是否是有效数字
                  cdata.ydata[arrayIndex].push(tempNumber);
              } else {
                console.error('Invalid temperature value:', temperature);
              }
            }
          }
        }

        processData(data, 0);
        // processData(data2, 1);

        if (cdata.xdata.length === 0) { // 检查是否有数据被添加
          // 使用默认数据
          cdata.xdata = [...defaultx];
          cdata.ydata = [...defaulty];
        }
      } catch (error) {
        console.log('Failed to fetch data:', error);
        // 获取数据失败时使用默认数据
        cdata.xdata = [...defaultx];
        cdata.ydata = [...defaulty];
      }
    }

    // 定时函数
    // let intervalInstance = null;

    onMounted(() => {
      setData(); // 初次加载时获取数据
      // intervalInstance = setInterval(setData, 600000); // 每2秒更新一次数据
    });

    onUnmounted(() => {
      // if (intervalInstance) {
      //   clearInterval(intervalInstance); // 清除定时器
      // }
    });
    return () => {
      return <div>
        <Draw cdata={cdata} />
      </div>
    }
  }
})
