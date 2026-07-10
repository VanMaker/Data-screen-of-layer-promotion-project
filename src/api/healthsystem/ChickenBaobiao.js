import request from '@/utils/request'

// 查询鸡舍报表列表
export function listChickenBaobiao(query) {
  return request({
    url: '/healthsystem/ChickenBaobiao/list',
    method: 'get',
    params: query
  })
}

// 查询鸡舍报表详细
export function getChickenBaobiao(days) {
  return request({
    url: 'http://localhost:8080/healthsystem/ChickenBaobiao/' + days,
    method: 'get'
  })
}

// 新增鸡舍报表
export function addChickenBaobiao(data) {
  return request({
    url: '/healthsystem/ChickenBaobiao',
    method: 'post',
    data: data
  })
}

// 修改鸡舍报表
export function updateChickenBaobiao(data) {
  return request({
    url: '/healthsystem/ChickenBaobiao',
    method: 'put',
    data: data
  })
}

// 删除鸡舍报表
export function delChickenBaobiao(days) {
  return request({
    url: '/healthsystem/ChickenBaobiao/' + days,
    method: 'delete'
  })
}
