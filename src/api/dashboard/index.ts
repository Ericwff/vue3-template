import request from '@/utils/request';
import { AxiosPromise } from 'axios';

/**
 * 查询异常票列表
 * @param data 
 * @returns 
 */
export function getTradeDataApi(provinceCode): AxiosPromise<any> {
  return request({
    url: '/api/v1/dashboard',
    method: 'get',
    params: {
      provinceCode
    }
  });
}

// /api/v1/current_time
// {"success":true,"message":"success","data":{"current_time":"2025-06-13 14:05:18"}}

/**
 * 获取服务器时间
 * @returns 
 */
export function getCurrentTimeApi(): AxiosPromise<any> {
  return request({
    url: '/api/v1/current_time',
    method: 'get'
  });
}