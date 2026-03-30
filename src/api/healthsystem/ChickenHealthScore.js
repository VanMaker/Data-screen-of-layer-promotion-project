import request from '@/utils/request'

// 查询健康得分列表
export function listChickenHealthScore(query) {
  return request({
    url: '/healthsystem/ChickenHealthScore/list',
    method: 'get',
    params: query
  })
}

// 查询健康得分详细
export function getChickenHealthScore(id) {
  return request({
    url: '/healthsystem/ChickenHealthScore/' + id,
    method: 'get'
  })
}

// 新增健康得分
export function addChickenHealthScore(data) {
  return request({
    url: '/healthsystem/ChickenHealthScore',
    method: 'post',
    data: data
  })
}

// 修改健康得分
export function updateChickenHealthScore(data) {
  return request({
    url: '/healthsystem/ChickenHealthScore',
    method: 'put',
    data: data
  })
}

// 删除健康得分
export function delChickenHealthScore(id) {
  return request({
    url: '/healthsystem/ChickenHealthScore/' + id,
    method: 'delete'
  })
}
