import request from '@/utils/request'

// 查询鸡舍异常音频监测记录列表
export function listSoundabnormalrecord(query) {
  return request({
    url: '/healthsystem/soundabnormalrecord/list',
    method: 'get',
    params: query
  })
}

// 查询鸡舍异常音频监测记录详细
export function getSoundabnormalrecord(id) {
  return request({
    url: '/healthsystem/soundabnormalrecord/' + id,
    method: 'get'
  })
}

// 新增鸡舍异常音频监测记录
export function addSoundabnormalrecord(data) {
  return request({
    url: '/healthsystem/soundabnormalrecord',
    method: 'post',
    data: data
  })
}

// 修改鸡舍异常音频监测记录
export function updateSoundabnormalrecord(data) {
  return request({
    url: '/healthsystem/soundabnormalrecord',
    method: 'put',
    data: data
  })
}

// 删除鸡舍异常音频监测记录
export function delSoundabnormalrecord(id) {
  return request({
    url: '/healthsystem/soundabnormalrecord/' + id,
    method: 'delete'
  })
}
