<template>
    <div class="relative">
        <div class="turntable-small">
            <el-image class="simg1 img animation-clockwise" :src="simg1"></el-image>
            <el-image class="simg2 img animation-clockwise-reverse" :src="simg2"></el-image>
            <el-image class="simg3 img animation-clockwise" :src="simg3"></el-image>
            <el-image class="simg4 img animation-clockwise-reverse" :src="simg4"></el-image>
        </div>
        <div class="turntable">
            <el-image class="img1 img animation-clockwise" :src="img1"></el-image>
            <el-image class="img2 img animation-clockwise-reverse" :src="img2"></el-image>
            <el-image class="img3 img animation-clockwise" :src="img3"></el-image>
            <el-image class="img4 img animation-clockwise-reverse" :src="img4"></el-image>
            <el-image class="img5 img animation-clockwise" :src="img5"></el-image>
            <el-image class="img6 img animation-clockwise-reverse" :src="img6"></el-image>
            <el-image class="img7 img animation-clockwise" :src="img7"></el-image>
            <el-image class="img8 img animation-clockwise-reverse" :src="img8"></el-image>
            <el-image class="img9 img animation-clockwise" :src="img9"></el-image>
            <el-image class="img10 img animation-clockwise-reverse" :src="img10"></el-image>
            <el-image class="img11 img animation-clockwise" :src="img11"></el-image>
            <el-image class="img12 img animation-clockwise-reverse" :src="img12"></el-image>
            <el-image class="img13 img animation-clockwise" :src="img13"></el-image>
            <el-image class="img14 img animation-clockwise-reverse" :src="img14"></el-image>
            <el-image class="img15 img animation-clockwise" :src="img15"></el-image>
            <el-image class="img16 img animation-clockwise-reverse" :src="img16"></el-image>
        </div>
    </div>
</template>
<script lang="ts" setup>
import img1 from '@/assets/images/turntable/1.png';
import img2 from '@/assets/images/turntable/2.png';
import img3 from '@/assets/images/turntable/3.png';
import img4 from '@/assets/images/turntable/4.png';
import img5 from '@/assets/images/turntable/5.png';
import img6 from '@/assets/images/turntable/6.png';
import img7 from '@/assets/images/turntable/7.png';
import img8 from '@/assets/images/turntable/8.png';
import img9 from '@/assets/images/turntable/9.png';
import img10 from '@/assets/images/turntable/10.png';
import img11 from '@/assets/images/turntable/11.png';
import img12 from '@/assets/images/turntable/12.png';
import img13 from '@/assets/images/turntable/13.png';
import img14 from '@/assets/images/turntable/14.png';
import img15 from '@/assets/images/turntable/15.png';
import img16 from '@/assets/images/turntable/16.png';
import simg1 from '@/assets/images/small/1.png';
import simg2 from '@/assets/images/small/2.png';
import simg3 from '@/assets/images/small/3.png';
import simg4 from '@/assets/images/small/4.png';
</script>
<style lang="scss" scoped>
// 声明变量
$turntable-width: 15rem;
$turntable-height: 4rem;

// 顺时针旋转动画
@keyframes rotate {
    0% {
        transform: translate(-50%, -50%) scale(1, 0.2) rotate(0deg);
    }

    100% {
        transform: translate(-50%, -50%) scale(1, 0.2) rotate(360deg);
    }
}

//逆时针动画 
@keyframes rotate-reverse {
    0% {
        transform: translate(-50%, -50%) scale(1, 0.2) rotate(0deg);
    }

    100% {
        transform: translate(-50%, -50%) scale(1, 0.2) rotate(-360deg);
    }
}

.img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform-origin: center center;
    transform: scale(1, 0.2);
}

.animation-clockwise {
    animation: rotate 10s linear infinite;
}

.animation-clockwise-reverse {
    animation: rotate-reverse 10s linear infinite;
}

.container {
    position: relative;
    width: $turntable-width;
    height: $turntable-height;
    margin: 0 auto;
    border-radius: 50%;
    overflow: hidden;
}

.turntable-small {
    position: relative;
    width: $turntable-width;
    height: $turntable-height;
    margin: 0 auto;
    border-radius: 50%;
    overflow: hidden;
    opacity: 0.5;
}

.turntable {
    position: relative;
    width: $turntable-width;
    height: $turntable-height;
    margin: -2rem auto 0 auto;
    border-radius: 50%;
    overflow: hidden;
    opacity: 0.3;
}



.simg1 {
    width: $turntable-width*0.75;
    height: $turntable-width*0.75;

}

.simg2 {
    width: $turntable-width*0.655;
    height: $turntable-width*0.655;

}

.simg3 {
    width: $turntable-width*0.585;
    height: $turntable-width*0.585;

}

.simg4 {
    width: $turntable-width*0.525;
    height: $turntable-width*0.525;

}

.img1 {
    width: $turntable-width;
    height: $turntable-width;

}

.img2 {
    width: $turntable-width*0.85;
    height: $turntable-width*0.85;

}

.img3 {
    width: $turntable-width*0.725;
    height: $turntable-width*0.725;

}

.img4 {
    width: $turntable-width*0.7;
    height: $turntable-width*0.7;

}

.img5 {
    width: $turntable-width*0.7;
    height: $turntable-width*0.7;

}

.img6 {
    width: $turntable-width*0.525;
    height: $turntable-width*0.525;

}

.img7 {
    width: $turntable-width*0.5;
    height: $turntable-width*0.5;

}

.img8 {
    width: $turntable-width*0.4725;
    height: $turntable-width*0.4725;

}

.img9 {
    width: $turntable-width*0.4425;
    height: $turntable-width*0.4425;

}

.img10 {
    width: $turntable-width*0.375;
    height: $turntable-width*0.375;

}

.img11 {
    width: $turntable-width*0.3625;
    height: $turntable-width*0.3625;

}

.img12 {
    width: $turntable-width*0.348;
    height: $turntable-width*0.348;

}

.img13 {
    width: $turntable-width*0.2425;
    height: $turntable-width*0.2425;

}

.img14 {
    width: $turntable-width*0.2425;
    height: $turntable-width*0.2425;

}

.img15 {
    width: $turntable-width*0.12;
    height: $turntable-width*0.12;

}

.img16 {
    width: $turntable-width*0.17;
    height: $turntable-width*0.17;

}
</style>