import request from '@/utils/request'
//查询数据曲线图
export function getAudioData(query) {
  return request({
    url: '/healthsystem/Videodetection/getVideodetection',
    method: 'get',
    params: query
  })
}