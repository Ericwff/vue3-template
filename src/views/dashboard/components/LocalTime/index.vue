<template>
    <div class="flex flex-col mr-0.38rem">
        <p class="navbar-time mt-0.12rem">{{ time }}</p>
        <p class="navbar-date mt">{{ date }} {{ day }}</p>
    </div>
</template>
<script lang="ts" setup>
import { getCurrentTimeApi } from '@/api/dashboard';
import useStore from '@/store';
import 'dayjs/locale/zh-cn'; // 导入中文语言包
import { dayjs } from 'element-plus';
import { ref } from 'vue';
dayjs.locale('zh-cn'); // 设置为中文
const nowTime = ref(new Date().getTime());

const date = ref();
const time = ref();
const day = ref();
//服务器时间
const serverTime = ref(0);
// 本地时间和服务器时间差值
const timeDifference = ref(0);
const getTime = (nowTime: number) => {
    date.value = dayjs(nowTime).format('YYYY.MM.DD');
    time.value = dayjs(nowTime).format('HH:mm:ss');
    day.value = dayjs(nowTime).format('dddd');
};
getTime(nowTime.value);
setInterval(() => {
    nowTime.value = new Date().getTime();
    // 使用本地时间和服务器时间的差值来计算当前时间
    const adjustedTime = nowTime.value - timeDifference.value;
    getTime(adjustedTime);
}, 300);

const { dateTimeStore } = useStore();
const getServerTime = () => {
    getCurrentTimeApi().then((res: any) => {
        // {"success":true,"message":"success","data":{"current_time":"2025-06-13 14:05:18"}}
        if (res.success) {
            serverTime.value = new Date(res.data.current_time).getTime();
            nowTime.value = new Date().getTime();
            // 计算本地时间和服务器时间的差值
            timeDifference.value = nowTime.value - serverTime.value;
            // 更新store中的时间
            dateTimeStore.serverTime = serverTime.value;
        } else {
            console.error('获取服务器时间失败:', res.message);
        }
    }).catch(() => {
        console.error('获取服务器时间失败');
    });
}
getServerTime();
setInterval(() => {
    getServerTime();
}, 30 * 1000);
</script>
<style lang="scss" scoped>
.navbar-time {
    height: 0.4rem;
    font-size: 0.44rem;
    // font-family: DIN, DIN-Bold;
    font-weight: Bold;
    text-align: right;
    color: #66ffff;
    line-height: 0.4rem;
}

.navbar-date {
    height: 0.35rem;
    font-size: 0.24rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Regular;
    font-weight: Regular;
    text-align: right;
    color: #66ffff;
    line-height: 0.35rem;
}
</style>