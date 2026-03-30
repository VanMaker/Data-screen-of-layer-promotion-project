// utils/request.js
import axios from 'axios';
import { getToken } from '@/utils/auth'

// ========== 原有的 service（保持不变） ==========
const service = axios.create({
    baseURL: 'http://121.199.0.105:10031', // 公共前缀
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// 请求拦截器
service. interceptors.request.use(
    config => {
        config.headers['Authorization'] = 'Bearer ' + getToken()
        return config;
    },
    error => Promise.reject(error)
);

// 响应拦截器
service.interceptors.response. use(
    response => response. data,
    error => {
        console.error('响应错误：', error);
        return Promise. reject(error);
    }
);

// ========== 原有的 service（保持不变） ==========
const service1 = axios.create({
    baseURL: '/other-api', // 公共前缀
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// 请求拦截器
service1. interceptors.request.use(
    config => {
        config.headers['Authorization'] = 'Bearer ' + getToken()
        return config;
    },
    error => Promise.reject(error)
);

// 响应拦截器
service1.interceptors.response. use(
    response => response. data,
    error => {
        console.error('响应错误：', error);
        return Promise. reject(error);
    }
);


export { service,service1};