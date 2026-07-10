import request from '@/utils/request'

// 查询产蛋数数据列表
export function listStat(query) {
  return request({
    url: '/healthsystem/stat/list',
    method: 'get',
    params: query
  })
}

// 查询产蛋数数据详细
export function getStat(id) {
  return request({
    url: '/healthsystem/stat/' + id,
    method: 'get'
  })
}

// 新增产蛋数数据
export function addStat(data) {
  return request({
    url: '/healthsystem/stat',
    method: 'post',
    data: data
  })
}

// 修改产蛋数数据
export function updateStat(data) {
  return request({
    url: '/healthsystem/stat',
    method: 'put',
    data: data
  })
}

// 删除产蛋数数据
export function delStat(id) {
  return request({
    url: '/healthsystem/stat/' + id,
    method: 'delete'
  })
}
