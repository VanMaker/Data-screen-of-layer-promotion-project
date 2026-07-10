import { defineComponent, watch, ref } from 'vue'
import * as echarts from 'echarts'
// 声明类型
const PropsType = {
  cdata: {
    type: Object,
    require: true
  }
} as const

// 定义主体
export default defineComponent({
  props: PropsType,
  setup(props) {
    // 定义 ref
    const chartRef = ref()
    // 配置项
    let options = {}
    // 监听
    watch(
        () => props.cdata,
        (val: any) => {
          options = {
            backgroundColor: 'rgba(3,18,69,0)',
            title: {
              text: '历史存栏量',
              textStyle: {
                align: 'left',
                color: '#fff',
                fontSize: 20,
              },
              top: '5%',
              left: 'center',
            },
            textStyle: {
              color: "#c0c3cd",
              fontSize: 14
            },
            toolbox: {
              show: false,
              feature: {
                saveAsImage: {
                  backgroundColor: "rgba(3,18,69,0)"
                },
                restore: {}
              },
              iconStyle: {
                borderColor: "rgba(192,195,205,0)"
              }
            },
            legend: {
              top: 10,
              itemWidth: 8,
              itemHeight: 8,
              icon: "circle",
              left: "center",
              padding: 0,
              textStyle: {
                color: "rgba(192,195,205,0)",
                fontSize: 14,
                padding: [2, 0, 0, 0]
              }
            },
            color: ["#00D7E9", "rgba(0, 215, 233, 0.9)","rgba(207,153,220,0.97)", "rgba(207,153,220,0.66)"],
            grid: {
              containLabel: true,
              left: 20,
              right: 20,
              bottom: 10,
              top: 80
            },
            xAxis: {
              nameTextStyle: {
                color: "#c0c3cd",
                padding: [0, 0, -10, 0],
                fontSize: 14
              },
              axisLabel: {
                color: "#c0c3cd",
                fontSize: 14,
                interval: 0
              },
              axisTick: {
                show: false,
                lineStyle: {
                  color: "#384267",
                  width: 1
                },
              },
              splitLine: {
                show: false
              },
              axisLine: {
                lineStyle: {
                  color: "#335971",
                },
                show: true
              },
              data: val.xdata[0],
              type: "category"
            },
            yAxis:[
              {
                nameTextStyle: {
                  color: "rgba(192,195,205,0)",
                  padding: [0, 0, -10, 0],
                  fontSize: 14
                },
                axisLabel: {
                  color: "rgba(192,195,205,0)",
                  fontSize: 14
                },
                axisTick: {
                  lineStyle: {
                    color: "rgba(102,128,146,0)",
                    width: 1
                  },
                  show: true
                },
                splitLine: {
                  show: true,
                  lineStyle: {
                    color: "rgba(51,89,113,0)",
                    // "type": "dashed"
                  }
                },
                axisLine: {
                  lineStyle: {
                    color: "rgba(0,0,0,0)",
                    width: 1,
                    // "type": "dashed"
                  },
                  show: true
                },
                name: "",
              }],
            series: [
              {
                data: val.ydata[0],
                type: "bar",
                barMaxWidth: "auto",
                barWidth: 30,
                itemStyle: {
                  color: {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    type: "linear",
                    colorStops: [{
                      offset: 0,
                      color: "#0D5EB1"
                    }, {
                      offset: 1,
                      color: "rgba(0,215,233,0.82)"
                    }]
                  }
                },
                label: {
                  show: true,
                  position: "top",
                  distance: 10,
                  color: "#fff"
                },
              }, {
                data: val.ydata[0],
                type: "pictorialBar",
                barMaxWidth: "20",
                symbol: "diamond",
                symbolOffset: ["-60%", "50%"],
                symbolSize: [30, 15],
                zlevel:2,
              },{
                data: val.ydata[0],
                type: "pictorialBar",
                barMaxWidth: "20",

                symbolPosition: "end",
                symbol: "diamond",
                symbolOffset: ["-60%", "-50%"],
                symbolSize: [30, 12],
                zlevel:2,
              },{
                data: val.ydata[1],
                type: "bar",
                barMaxWidth: "auto",
                barWidth: 30,
                itemStyle: {
                  color: {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    type: "linear",
                    colorStops: [{
                      offset: 0,
                      color: "rgba(241,171,224,0.67)"
                    }, {
                      offset: 1,
                      color: "rgba(250,217,217,0.76)"
                    }]
                  }
                },
                label: {
                  show: true,
                  position: "top",
                  distance: 10,
                  color: "#fff"
                },
              },{
                data: val.ydata[1],
                type: "pictorialBar",
                barMaxWidth: "20",

                symbolPosition: "end",
                symbol: "diamond",
                symbolOffset: ["60%", "-50%"],
                symbolSize: [30, 12],
                zlevel:2,
              },{
                data: val.ydata[1],
                type: "pictorialBar",
                barMaxWidth: "20",
                symbol: "diamond",
                symbolOffset: ["60%", "50%"],
                symbolSize: [30, 15],
                zlevel: 2,
              },
            ],
            tooltip: {
              show: true,
              formatter: '数据:{c0}'
            }
          }
          // 手动触发更新
          if (chartRef.value) {
            // 通过初始化参数打入数据
            chartRef.value.initChart(options)
          }
        },
        {
          immediate: true,
          deep: true
        }
    )
    const current = -1;


    return () => {
      const height = "330px"
      const width = "550px"

      return <div>
        <echart ref={chartRef} height={height} width={width} />
      </div>
    }
  }
})

