import request from '@/utils/request'


// 查询指定鸡舍（houseId）的环境监测数据列表
export const TempList = (houseId) => {
    return request({
        url: '/environment/temperature',
        method: 'get',
        params: { houseId } // 这里 houseId 应该是个数字，比如 3
    })
}


// 查询指定鸡舍（houseId）的环境监测数据列表
export const HumiList = (houseId) => {
    return request({
        url: '/environment/humidity',
        method: 'get',
        params: { houseId } // 这里传入舍编号
    })
}

//查询指定鸡舍（houseId）的历史记录
export const HumiTempList = (houseId) => {
    return request({
        url: '/environment/historicalTemperatureAndHumidity',
        method: 'get',
        params: { houseId } // 这里传入舍编号
    })
}


// 查询饲料消耗数据
export const FeedList = (farmId) => {
    return request({
        url: '/environment/consumption/feed',
        method: 'get',
        params: { farmId } // 这里传入舍编号
    })
}

// 查询饮水消耗数据
export const DrinkList = (farmId) => {
    return request({
        url: '/environment/consumption/water',
        method: 'get',
        params: { farmId } // 这里传入农场编号
    })
}

//查询最新耗水量和耗料量
export const LatestConsumption = (farmId) => {
    return request({
        url: '/environment/consumption/latest',
        method: 'get',
        params: { farmId} // 这里传入农场编号
    })
}

// 查询最新异常音频数据
export const LatestAbnormalAudio = (houseId) => {
    return request({
        url: '/environment/abnormalAudio/latest',
        method: 'get',
        params: { houseId } // 这里传入舍编号
    })
}