import request from '@/utils/request'

// 查询鸡舍存栏信息列表
export function listChickenhouseinfo(query) {
  return request({
    url: '/healthsystem/chickenhouseinfo/list',
    method: 'get',
    params: query
  })
}

// 查询鸡舍存栏信息详细
export function getChickenhouseinfo(id) {
  return request({
    url: '/healthsystem/chickenhouseinfo/' + id,
    method: 'get'
  })
}

// 新增鸡舍存栏信息
export function addChickenhouseinfo(data) {
  return request({
    url: '/healthsystem/chickenhouseinfo',
    method: 'post',
    data: data
  })
}

// 修改鸡舍存栏信息
export function updateChickenhouseinfo(data) {
  return request({
    url: '/healthsystem/chickenhouseinfo',
    method: 'put',
    data: data
  })
}

// 删除鸡舍存栏信息
export function delChickenhouseinfo(id) {
  return request({
    url: '/healthsystem/chickenhouseinfo/' + id,
    method: 'delete'
  })
}
