import request from '@/utils/request'

// 查询生产报表列表
export function listChickenProduction(query) {
  return request({
    url: '/healthsystem/ChickenProduction/list',
    method: 'get',
    params: query
  })
}

// 查询生产报表详细
export function getChickenProduction(id) {
  return request({
    url: '/healthsystem/ChickenProduction/' + id,
    method: 'get'
  })
}

// 新增生产报表
export function addChickenProduction(data) {
  return request({
    url: '/healthsystem/ChickenProduction',
    method: 'post',
    data: data
  })
}

// 修改生产报表
export function updateChickenProduction(data) {
  return request({
    url: '/healthsystem/ChickenProduction',
    method: 'put',
    data: data
  })
}

// 删除生产报表
export function delChickenProduction(id) {
  return request({
    url: '/healthsystem/ChickenProduction/' + id,
    method: 'delete'
  })
}
