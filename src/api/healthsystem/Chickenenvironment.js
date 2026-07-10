import request from '@/utils/request'

// 查询生产环境列表
export function listChickenenvironment(query) {
  return request({
    url: '/healthsystem/Chickenenvironment/list',
    method: 'get',
    params: query
  })
}

// 查询生产环境详细
export function getChickenenvironment(id) {
  return request({
    url: '/healthsystem/Chickenenvironment/' + id,
    method: 'get'
  })
}

// 新增生产环境
export function addChickenenvironment(data) {
  return request({
    url: '/healthsystem/Chickenenvironment',
    method: 'post',
    data: data
  })
}

// 修改生产环境
export function updateChickenenvironment(data) {
  return request({
    url: '/healthsystem/Chickenenvironment',
    method: 'put',
    data: data
  })
}

// 删除生产环境
export function delChickenenvironment(id) {
  return request({
    url: '/healthsystem/Chickenenvironment/' + id,
    method: 'delete'
  })
}
