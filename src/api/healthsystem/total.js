import {service,service1} from '@/utils/service.js'

// total.js - 修改所有 API 函数

// ✅ 推荐：使用对象参数（更灵活，易扩展）
export const infomationHealth = ({ farmId, houseId }) => {
    return service1({
        url:  '/CHD/healthsystem/7Infomation',
        method: 'get',
        params: { farmId, houseId }
    })
}


export const HealthScore = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD//healthsystem/7HealthScore',
        method: 'get',
        params: { farmId, houseId }
    })
}

export const getHealthVoiceApi = ({ farmId, houseId }) => {
    return service1({
        url: 'CHD/healthsystem/7VoiceScore',
        method: 'get',
        params: { farmId, houseId }
    })
}

export const getHealthFenbian = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD/healthsystem/7Fenbian',
        method: 'get',
        params: { farmId, houseId }
    })
}

export const BehaviorHealth = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD/healthsystem/7Behavior',
        method: 'get',
        params: { farmId, houseId }
    })

} 

export const TotalHealth = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD/healthsystem/7TotalScore',
        method: 'get',
        params: { farmId, houseId }
    })
}

export const getEnvironmentApi = ({ farmId, houseId }) => {
    return service1({
        url:  '/CHD/healthsystem/7env',
        method: 'get',
        params: { farmId, houseId }
    })
}

export const eggHealth = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD/healthsystem/7Production',
        method: 'get',
        params: { farmId, houseId }
    })
}

export const FeedHealth = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD/healthsystem/7Feed',
        method: 'get',
        params: { farmId, houseId }
    })
}

//获取四个指标的数据
export const ZhibiaoHealth = ({ farmId, houseId }) => {
    return service1({
        url: '/CHD/healthsystem/4Zhibiao',
        method: 'get',
        params: { farmId, houseId }
    })
}


//获取机器人的数据信息
export const RobotInfo = (shed) => {
    return service({
        url:'/transfer/photos/list',
        method:'get',
        params:{shed}
    })
}

//获取张口模型的接口
export const ModelZhangkou = (shed)=>{
    return service1({
        url:'/CHD/photos/om',
        method:'get',
        params:{shed}
    })
}

//获取产蛋模型的接口
export const ModelEgg = (shed)=>{
    return service1({
        url:'/CHD/photos/egg',
        method:'get',
        params:{shed}
    })
}

//获取打堆模型的接口
export const ClusterHealth = (shed)=>{
    return service1({
        url:'/CHD/photos/cluster',
        method:'get',
        params:{shed}
    })
}

//获取鸡冠模型的接口
export const CombinedHealth = (shed)=>{
    return service1({
        url:'/CHD/photos/comb',
        method:'get',
        params:{shed}
    })
}