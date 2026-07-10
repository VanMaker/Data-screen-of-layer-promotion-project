import request from '@/utils/request'

// 查询健康监测列表
export function listHealth(query) {
  return request({
    url: '/healthsystem/Health/list',
    method: 'get',
    params: query
  })
}

// 查询健康监测详细
export function getHealth(id) {
  return request({
    url: '/healthsystem/Health/' + id,
    method: 'get'
  })
}

// 新增健康监测
export function addHealth(data) {
  return request({
    url: '/healthsystem/Health',
    method: 'post',
    data: data
  })
}

// 修改健康监测
export function updateHealth(data) {
  return request({
    url: '/healthsystem/Health',
    method: 'put',
    data: data
  })
}

// 删除健康监测
export function delHealth(id) {
  return request({
    url: '/healthsystem/Health/' + id,
    method: 'delete'
  })
}
