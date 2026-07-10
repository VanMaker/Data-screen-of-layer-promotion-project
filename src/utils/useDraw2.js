import { ref } from 'vue'

export default function useDraw() {
    // * 指向最外层容器
    const appRef = ref()
    // * 定时函数
    const timer = ref(0)
    // * 默认缩放值
    const scale = {
        width: '1',
        height:  '1',
    }

    // * 获取屏幕实际分辨率
    const getScreenResolution = () => {
        return {
            width: window.screen.width * window.devicePixelRatio,
            height: window.screen. height * window.devicePixelRatio,
            dpr: window.devicePixelRatio // 设备像素比
        }
    }

    // * 设计稿尺寸（px）
    const baseWidth = 2600
    const baseHeight = 1080

    // * 需保持的比例（默认1.77778）
    const baseProportion = parseFloat((baseWidth / baseHeight).toFixed(5))

    const calcRate = () => {
        const screenInfo = getScreenResolution()

        // 使用实际可视区域的宽高
        const clientWidth = window.innerWidth
        const clientHeight = window.innerHeight

        // 当前宽高比
        const currentRate = parseFloat((clientWidth / clientHeight).toFixed(5))

        console.log('🖥️ 屏幕信息:', {
            物理分辨率: `${screenInfo.width}x${screenInfo.height}`,
            设备像素比: screenInfo. dpr,
            可视区域: `${clientWidth}x${clientHeight}`,
            当前比例: currentRate,
            设计比例: baseProportion
        })

        if (appRef.value) {
            if (currentRate > baseProportion) {
                // 表示更宽，以高度为基准
                scale.width = ((clientHeight * baseProportion) / baseWidth).toFixed(5)
                scale.height = (clientHeight / baseHeight).toFixed(5)
                appRef. value.style.transform = `scale(${scale.width}, ${scale.height}) translate(-50%, -50%)`
            } else {
                // 表示更高，以宽度为基准
                scale.height = ((clientWidth / baseProportion) / baseHeight).toFixed(5)
                scale.width = (clientWidth / baseWidth).toFixed(5)
                appRef.value.style.transform = `scale(${scale.width}, ${scale.height}) translate(-50%, -50%)`
            }

            console.log('📐 缩放比例:', scale)
        }
    }

    const resize = () => {
        clearTimeout(timer.value)
        timer.value = setTimeout(() => {
            calcRate()
        }, 200)
    }

    // 改变窗口大小重新绘制
    const windowDraw = () => {
        window.addEventListener('resize', resize)
        // 监听屏幕方向变化（移动端）
        window.addEventListener('orientationchange', resize)
    }

    // 移除监听
    const unWindowDraw = () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('orientationchange', resize)
    }

    return {
        appRef,
        calcRate,
        windowDraw,
        unWindowDraw,
        getScreenResolution // 导出以便调试
    }
}