import { createApp } from 'vue';
import App from './App.vue';
import router from '@/router';

import { createPinia } from 'pinia';

import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css';
import '@/permission';

import 'default-passive-events';
import 'virtual:windi.css';
// 引入svg注册脚本
import 'virtual:svg-icons-register';

// 国际化
import i18n from '@/lang/index';

// 自定义样式
import '@/styles/index.scss';
import '@/styles/animate.min.css';
import '@/styles/font.scss';
import Vue3Lottie from 'vue3-lottie'
import Particles from "vue3-particles";

const app = createApp(App);

// 注册全局组件
app
  .use(createPinia())
  .use(Particles)
  .use(router)
  .use(ElementPlus)
  .use(i18n)
  .use(Vue3Lottie)
  .mount('#app');
