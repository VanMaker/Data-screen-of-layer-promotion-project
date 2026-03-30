import request from '@/utils/request'

// 查询音频监测列表
export function listVoice(query) {
  return request({
    url: '/healthsystem/Voice/list',
    method: 'get',
    params: query
  })
}

// 查询音频监测详细
export function getVoice(id) {
  return request({
    url: '/healthsystem/Voice/' + id,
    method: 'get'
  })
}

// 新增音频监测
export function addVoice(data) {
  return request({
    url: '/healthsystem/Voice',
    method: 'post',
    data: data
  })
}

// 修改音频监测
export function updateVoice(data) {
  return request({
    url: '/healthsystem/Voice',
    method: 'put',
    data: data
  })
}

// 删除音频监测
export function delVoice(id) {
  return request({
    url: '/healthsystem/Voice/' + id,
    method: 'delete'
  })
}
