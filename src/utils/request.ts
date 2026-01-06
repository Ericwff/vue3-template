import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { ElMessage } from 'element-plus';

// 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_MONITOR_API,
  timeout: 50000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' },
});

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (!config.headers) {
      throw new Error(
        `Expected 'config' and 'config.headers' not to be undefined`
      );
    }
    if (
      config.data &&
      !(config.data instanceof Array) &&
      typeof config.data === 'object' &&
      !(config.data instanceof FormData)
    ) {
      //将JSON数据排序后
      config.data = Object.keys(config.data)
        .sort()
        .reduce((obj: any, key: string) => {
          obj[key] = config.data[key];
          return obj;
        }, {});
      //将JSON数据转换为字符串
      config.data = JSON.stringify(config.data);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { success, message } = response.data;
    if (success) {
      return response.data;
    } 
    else {
      ElMessage({
        message: message || '系统出错',
        type: 'error',
      });
      return Promise.reject(response);
    }
  },
  (error) => {
    if (error.response.data) {
      const { message } = error.response.data;
        ElMessage({
          message: message || '系统出错',
          type: 'error',
        });
    }

    return Promise.reject(error.response);
  }
);

// 导出 axios 实例
export default service;
