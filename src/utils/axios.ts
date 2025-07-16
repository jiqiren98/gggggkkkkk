import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig } from 'axios'

// 1. 定义响应数据的通用接口
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// 2. 创建 axios 实例
const service: AxiosInstance = axios.create({
  baseURL: 'http://localhost:3000', // 你的后端接口前缀
  timeout: 10000,
  withCredentials: false,
});

// 3. 请求拦截器（可选，按需加 token）
service.interceptors.request.use(
  (config) => {
    // 例如：登录接口不加 token
    if (
      config.url?.includes('/login') ||
      config.url?.includes('/loginpost')
    ) {
      return config;
    }
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = 'Bearer ' + token;
    return config;
  },
  (error) => Promise.reject(error)
);

// 4. 响应拦截器 —— 只返回 data 字段
service.interceptors.response.use(
  (response) => response.data, // 只返回 data
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 5. 通用请求方法，直接返回业务数据
export function request<T = any>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
  return service(config);
}

export default service;