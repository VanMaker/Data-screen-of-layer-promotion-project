import request from '@/utils/request'

// 查询异常粪便监测列表
export function listFeces(query) {
  return request({
    url: '/healthsystem/feces/list',
    method: 'get',
    params: query
  })
}

// 查询异常粪便监测详细
export function getFeces(id) {
  return request({
    url: '/healthsystem/feces/' + id,
    method: 'get'
  })
}

// 新增异常粪便监测
export function addFeces(data) {
  return request({
    url: '/healthsystem/feces',
    method: 'post',
    data: data
  })
}

// 修改异常粪便监测
export function updateFeces(data) {
  return request({
    url: '/healthsystem/feces',
    method: 'put',
    data: data
  })
}

// 删除异常粪便监测
export function delFeces(id) {
  return request({
    url: '/healthsystem/feces/' + id,
    method: 'delete'
  })
}
