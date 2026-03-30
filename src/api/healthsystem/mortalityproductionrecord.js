import request from '@/utils/request'

// 查询鸡舍死淘数据列表
export function listMortalityproductionrecord(query) {
  return request({
    url: '/healthsystem/mortalityproductionrecord/list',
    method: 'get',
    params: query
  })
}

// 查询鸡舍死淘数据详细
export function getMortalityproductionrecord(id) {
  return request({
    url: '/healthsystem/mortalityproductionrecord/' + id,
    method: 'get'
  })
}

// 新增鸡舍死淘数据
export function addMortalityproductionrecord(data) {
  return request({
    url: '/healthsystem/mortalityproductionrecord',
    method: 'post',
    data: data
  })
}

// 修改鸡舍死淘数据
export function updateMortalityproductionrecord(data) {
  return request({
    url: '/healthsystem/mortalityproductionrecord',
    method: 'put',
    data: data
  })
}

// 删除鸡舍死淘数据
export function delMortalityproductionrecord(id) {
  return request({
    url: '/healthsystem/mortalityproductionrecord/' + id,
    method: 'delete'
  })
}
