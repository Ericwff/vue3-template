/**
 * window.localStorage 浏览器永久缓存
 */
export const localStorage = {
  // 设置永久缓存
  set(key: string, val: any) {
    window.localStorage.setItem(key, JSON.stringify(val));
  },
  // 获取永久缓存
  get(key: string) {
    const json: any = window.localStorage.getItem(key);
    return JSON.parse(json);
  },
  // 移除永久缓存
  remove(key: string) {
    window.localStorage.removeItem(key);
  },
  // 移除全部永久缓存
  clear() {
    window.localStorage.clear();
  },
};

/**
 * window.sessionStorage 浏览器临时缓存
 */
export const sessionStorage = {
  // 设置临时缓存
  set(key: string, val: any) {
    window.sessionStorage.setItem(key, JSON.stringify(val));
  },
  // 获取临时缓存
  get(key: string) {
    const json: any = window.sessionStorage.getItem(key);
    return JSON.parse(json);
  },
  // 移除临时缓存
  remove(key: string) {
    window.sessionStorage.removeItem(key);
  },
  // 移除全部临时缓存
  clear() {
    window.sessionStorage.clear();
  },
};

/**
 *  cookie 操作
 *
 */
export const cookie = {
  // 设置cookie
  set(key: string, val: any, expires: number) {
    const date = new Date();
    date.setTime(date.getTime() + expires * 24 * 60 * 60 * 1000);
    document.cookie = `${key}=${val};expires=${date.toUTCString()}`;
  },
  //cookie存储到二级域名下，path为根目录
  setCookieToSecondDomain(key: string, val: any, expires: number) {
    const date = new Date();
    date.setTime(date.getTime() + expires * 24 * 60 * 60 * 1000);
    //如果为localhost，则不设置cookie的domain
    const domain = window.location.hostname;
    if (domain === 'localhost') {
      document.cookie = `${key}=${val};expires=${date.toUTCString()};path=/`;
    } else {
      const data = `${key}=${val};expires=${date.toUTCString()};domain=${window.location.hostname
        .split('.')
        .slice(-3)
        .join('.')};path=/`;
      document.cookie = data;
    }
  },
  //移除二级域名下的cookie
  removeCookieFromSecondDomain(key: string) {
    const date = new Date();
    date.setTime(date.getTime() - 10000);
    //localhost需要额外处理
    if (window.location.hostname == 'localhost') {
      document.cookie = `${key}=;expires=${date.toUTCString()};domain=${
        window.location.hostname
      };path=/`;
    } else {
      const data = `${key}=;expires=${date.toUTCString()};domain=${window.location.hostname
        .split('.')
        .slice(-3)
        .join('.')};path=/`;
      document.cookie = data;
    }
  },
  // 获取二级域名根目录下的cookie
  getCookieFromSecondDomain(key: string) {
    const arr = document.cookie.split('; ');
    for (let i = 0; i < arr.length; i++) {
      const arr2 = arr[i].split('=');
      if (arr2[0] === key) {
        return arr2[1];
      }
    }
    return '';
  },

  saveToken(token: string) {
    //cookie存储到当前域名下
    // cookie.set('token', token, 7);
    cookie.setCookieToSecondDomain('token', token, 7);
    sessionStorage.set('token', token);
  },
  clearToken() {
    //移除当前域名下的token
    // cookie.remove('token');
    cookie.removeCookieFromSecondDomain('token');
    sessionStorage.remove('token');
  },
  getToken() {
    //获取当前域名下的token
    // if (window.location.hostname == 'localhost') {
    //   return cookie.getCookieFromSecondDomain('token');
    // }else{
      return sessionStorage.get('token');
    // }
  },
  // 获取cookie
  get(key: string) {
    const arr = document.cookie.match(new RegExp(`(^| )${key}=([^;]*)(;|$)`));
    if (arr != null) {
      return unescape(arr[2]);
    }
    return null;
  },
  // 移除cookie
  remove(key: string) {
    const date = new Date();
    date.setTime(date.getTime() - 1);
    const val = this.get(key);
    if (val != null) {
      document.cookie = `${key}=${val};expires=${date.toUTCString()}`;
    }
  },
};
