<template>
    <div class="bg">
        <!-- 添加svg图片 /assets/svg/china.svg -->
        <el-image class="w-full h-full" :src="ChinaMap" />
        <div class="bar-left-bottom">
            <!-- <div class="sale-text">电脑票当期销量（万元）</div> -->
            <el-image :src="BarImg" />
        </div>

        <template v-for="(province, index) in usedProvinceList" :key="index">
            <template v-if="province.province_code == '120000'">
                <div class="tianjin" @click="handleProvinceClick(province)"
                    :style="{ top: province.position?.top, left: province.position?.left, backgroundImage: getBgByProvince(province) }">
                    <div class="text-tianjin">{{ province.province_name }}<template
                            v-if="currentProvince.province_code == province.province_code">★</template>
                    </div>
                </div>
            </template>
            <template v-else>
                <div class="province" @click="handleProvinceClick(province)"
                    :style="{ top: province.position?.top, left: province.position?.left, backgroundImage: getBgByProvince(province) }">
                    <div class="text" :class="checkProvince(province)">{{ province.province_name }}<template
                            v-if="currentProvince.province_code == province.province_code">★</template>
                    </div>
                </div>
            </template>
        </template>
    </div>
</template>
<script lang="ts" setup>
import ChinaMap from '@/assets/images/china-map.png';
import LabelBlueImg from '@/assets/images/label-blue.png';
import LabelYellowImg from '@/assets/images/label-yellow.png';
import LabelGreenImg from '@/assets/images/label-green.png';
import LabelRedImg from '@/assets/images/label-red.png';
import LabelBlueTJImg from '@/assets/images/label-blue-tianjin.png';
import LabelYellowTJImg from '@/assets/images/label-yellow-tianjin.png';
import LabelGreenTJImg from '@/assets/images/label-green-tianjin.png';
import LabelRedTJImg from '@/assets/images/label-red-tianjin.png';
import BarImg from '@/assets/images/bar.png';
import { ref, watch } from 'vue';
const props = defineProps({
    provinceList: { // 中心访问就是所有切换省，省访问就是当前省数据
        require: true,
        type: Array,
        default: [] as any[]
    },
    switchedProvincesSales: { // 所有切换省份的销量数据
        require: true,
        type: Array,
        default: [] as any[]
    },
})
const emit = defineEmits(['selectedProvince']);
const provinceData = ref([
    { backgroundImage: '', province_name: '天津', province_code: 120000, position: { top: '3.16rem', left: '9.86rem' } },
    { backgroundImage: '', province_name: '北京', province_code: 110000, position: { top: '2.77rem', left: '9.47rem' } },
    { backgroundImage: '', province_name: '新疆', province_code: 650000, position: { top: '2.69rem', left: '3.08rem' } },
    { backgroundImage: '', province_name: '河北', province_code: 130000, position: { top: '3.63rem', left: '9.11rem' } },
    { backgroundImage: '', province_name: '山西', province_code: 140000, position: { top: '3.76rem', left: '8.39rem' } },
    { backgroundImage: '', province_name: '内蒙古', province_code: 150000, position: { top: '2.61rem', left: '8.2rem' } },
    { backgroundImage: '', province_name: '辽宁', province_code: 210000, position: { top: '2.59rem', left: '10.93rem' } },
    { backgroundImage: '', province_name: '吉林', province_code: 220000, position: { top: '2.09rem', left: '11.66rem' } },
    { backgroundImage: '', province_name: '黑龙江', province_code: 230000, position: { top: '1.09rem', left: '12.02rem' } },
    { backgroundImage: '', province_name: '上海', province_code: 310000, position: { top: '5.04rem', left: '10.57rem' } },
    { backgroundImage: '', province_name: '江苏', province_code: 320000, position: { top: '4.52rem', left: '10.12rem' } },
    { backgroundImage: '', province_name: '浙江', province_code: 330000, position: { top: '5.7rem', left: '10.31rem' } },
    { backgroundImage: '', province_name: '安徽', province_code: 340000, position: { top: '4.96rem', left: '9.7rem' } },
    { backgroundImage: '', province_name: '福建', province_code: '350000', position: { top: '6.36rem', left: '9.8rem' } },
    { backgroundImage: '', province_name: '江西', province_code: '360000', position: { top: '6.04rem', left: '9.42rem' } },
    { backgroundImage: '', province_name: '山东', province_code: '370000', position: { top: '3.85rem', left: '9.95rem' } },
    { backgroundImage: '', province_name: '河南', province_code: '410000', position: { top: '4.46rem', left: '8.88rem' } },
    { backgroundImage: '', province_name: '湖北', province_code: '420000', position: { top: '5.02rem', left: '8.46rem' } },
    { backgroundImage: '', province_name: '湖南', province_code: '430000', position: { top: '6.06rem', left: '8.46rem' } },
    { backgroundImage: '', province_name: '深圳', province_code: 830000, position: { top: '7.14rem', left: '9rem' } },
    { backgroundImage: '', province_name: '广东', province_code: '440000', position: { top: '7.21rem', left: '8.39rem' } },
    { backgroundImage: '', province_name: '广西', province_code: '450000', position: { top: '7.04rem', left: '7.74rem' } },
    { backgroundImage: '', province_name: '海南', province_code: '460000', position: { top: '7.95rem', left: '7.94rem' } },
    { backgroundImage: '', province_name: '重庆', province_code: '400000', position: { top: '5.45rem', left: '7.5rem' } },
    { backgroundImage: '', province_name: '四川', province_code: '510000', position: { top: '5.21rem', left: '6.36rem' } },
    { backgroundImage: '', province_name: '贵州', province_code: '520000', position: { top: '6.2rem', left: '7.2rem' } },
    { backgroundImage: '', province_name: '云南', province_code: '530000', position: { top: '6.74rem', left: '6.13rem' } },
    { backgroundImage: '', province_name: '西藏', province_code: 540000, position: { top: '4.87rem', left: '2.88rem' } },
    { backgroundImage: '', province_name: '陕西', province_code: 610000, position: { top: '4.5rem', left: '7.56rem' } },
    { backgroundImage: '', province_name: '甘肃', province_code: 620000, position: { top: '2.95rem', left: '5.27rem' } },
    { backgroundImage: '', province_name: '青海', province_code: 630000, position: { top: '4.07rem', left: '4.91rem' } },
    { backgroundImage: '', province_name: '宁夏', province_code: 640000, position: { top: '3.51rem', left: '7.09rem' } },
]);
const getBgByProvince = (province: any) => {

    if (province.province_code == '120000') { // 天津特殊处理
        if (province.num > 15000000) {
            province.backgroundImage = `url(${LabelRedTJImg})`;
        } else if (province.num > 8000000) {
            province.backgroundImage = `url(${LabelYellowTJImg})`;
        } else if (province.num > 0) {
            province.backgroundImage = `url(${LabelGreenTJImg})`;
        } else {
            province.backgroundImage = `url(${LabelBlueTJImg})`;
        }
    } else {
        if (province.num > 15000000) {
            province.backgroundImage = `url(${LabelRedImg})`;
        } else if (province.num > 8000000) {
            province.backgroundImage = `url(${LabelYellowImg})`;
        } else if (province.num > 0) {
            province.backgroundImage = `url(${LabelGreenImg})`;
        } else {
            province.backgroundImage = `url(${LabelBlueImg})`;
        }
    }
    return province.backgroundImage;
};


const currentProvince = ref({} as any);
const handleProvinceClick = (province: any) => {
    // if (province.province_code === currentProvince.value.province_code) {
    //     currentProvince.value = {}
    // } else {
    if (props.provinceList.length == 1) { // 省份不允许切换
        return;
    }
    currentProvince.value = province;
    emit('selectedProvince', province);
    // }
};
const clearCurrentProvince = () => {
    if (currentProvince.value.province_code) {
        currentProvince.value = {};
    }
}

const checkProvince = (province: any) => {
    // 当前省份是黑龙江和内蒙古返回text-long类名
    if (province.province_code == currentProvince.value.province_code && (currentProvince.value.province_code == '230000' || currentProvince.value.province_code == '150000')) {
        return 'text-long';
    }
    return '';
};
const usedProvinceList = ref([] as any[]);
watch(() => props.switchedProvincesSales, (newVal) => {
    if (newVal.length > 0) {
        // 取出position和backgroundImage
        usedProvinceList.value = newVal.map((province: any) => {
            const foundProvince = provinceData.value.find(p => p.province_code == province.province_code) as any;
            if (foundProvince) {
                return {
                    ...province,
                    num: province?.all_sales,
                    position: foundProvince.position
                };
            }
            return province;
        });
    }
}, { immediate: true });
// 暴露给父组件的方法
defineExpose({
    clearCurrentProvince
});
</script>
<style lang="scss" scoped>
.bg {
    width: 14.16rem;
    height: 9.7rem;
    position: relative;

    // 呼吸动画，上下浮动
    // animation: breathe 3s ease-in-out infinite;
    // @keyframes breathe {
    //     0%, 100% {
    //         transform: translateY(0);
    //     }
    //     50% {
    //         transform: translateY(-0.1rem);
    //     }
    // }
    .text {
        margin-top: 0.05rem;
        font-size: 0.2rem;
        color: #eff6ff;
        line-height: 0.22rem;
        text-align: center;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }

    // 添加32个省份的位置图片
    .province {
        position: absolute;
        top: 2.77rem;
        left: 9.47rem;
        width: 0.72rem;
        height: 0.72rem;
        background-size: cover;
        font-size: 0.2rem;
        color: #fff;
        text-align: center;
    }

    .province:hover {
        cursor: pointer;
        // 以底边中点向上放大
        transform: scale(1.2) translateY(-0.07rem);
        transition: transform 0.3s ease;
        background-color: rgba(255, 255, 255, 0.2);
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
    }

    .tianjin {
        position: absolute;
        top: 2.77rem;
        left: 9.47rem;
        width: 0.86rem;
        height: 0.64rem;
        background-size: cover;
        font-size: 0.2rem;
        color: #fff;
        text-align: center;
    }

    .tianjin:hover {
        cursor: pointer;
        // 以底边中点向上放大
        transform: scale(1.2) translateX(0.02rem) translateY(-0.07rem);
        transition: transform 0.3s ease;
        background-color: rgba(255, 255, 255, 0.2);
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
    }

    .text-tianjin {
        margin-top: 0.09rem;
        margin-left: 0.13rem;
        font-size: 0.2rem;
        color: #eff6ff;
        line-height: 0.22rem;
        text-align: center;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }

    .text-long {
        font-size: 0.17rem;
    }

    .bar-left-bottom {
        width: 1.94rem;
        height: 1.9rem;
        position: absolute;
        bottom: 0.7rem;
        left: 2rem;
        z-index: 1;

        .sale-text {
            font-size: 0.17rem;
            color: #fff;
            margin-bottom: 0.1rem;
            // font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
        }

        .sale-bar-img {
            width: 1.92rem;
            height: 1.51rem;
        }
    }
}
</style>