import request from '@/utils/request'

// 查询行为报表列表
export function listChickenBehaivor(query) {
  return request({
    url: '/healthsystem/ChickenBehaivor/list',
    method: 'get',
    params: query
  })
}

// 查询行为报表详细
export function getChickenBehaivor(id) {
  return request({
    url: '/healthsystem/ChickenBehaivor/' + id,
    method: 'get'
  })
}

// 新增行为报表
export function addChickenBehaivor(data) {
  return request({
    url: '/healthsystem/ChickenBehaivor',
    method: 'post',
    data: data
  })
}

// 修改行为报表
export function updateChickenBehaivor(data) {
  return request({
    url: '/healthsystem/ChickenBehaivor',
    method: 'put',
    data: data
  })
}

// 删除行为报表
export function delChickenBehaivor(id) {
  return request({
    url: '/healthsystem/ChickenBehaivor/' + id,
    method: 'delete'
  })
}
