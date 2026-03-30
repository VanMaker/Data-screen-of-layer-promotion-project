import request from '@/utils/request'

// 查询环境数据列表
export function listSensordata(query) {
  return request({
    url: '/healthsystem/sensordata/list',
    method: 'get',
    params: query
  })
}

// 查询环境数据详细
export function getSensordata(id) {
  return request({
    url: '/healthsystem/sensordata/' + id,
    method: 'get'
  })
}

// 新增环境数据
export function addSensordata(data) {
  return request({
    url: '/healthsystem/sensordata',
    method: 'post',
    data: data
  })
}

// 修改环境数据
export function updateSensordata(data) {
  return request({
    url: '/healthsystem/sensordata',
    method: 'put',
    data: data
  })
}

// 删除环境数据
export function delSensordata(id) {
  return request({
    url: '/healthsystem/sensordata/' + id,
    method: 'delete'
  })
}
