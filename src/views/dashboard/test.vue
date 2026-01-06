<template>
  <!-- <Turntable /> -->
  <!-- <el-input type="text" id="myInput"/> -->
  <el-input ref="inputValueRef" v-model="inputValue" placeholder="Please input" id="myInput" />
  <el-button class="mt-2" type="primary" @click="clickLoading">ElLoading</el-button>
</template>
<script lang="ts" setup>
import Turntable from '@/views/dashboard/components/Turntable/index.vue';
import { ElLoading } from 'element-plus';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

const inputValueRef = ref<HTMLElement | null>(null);
const inputValue = ref<string>('');
onMounted(() => {
  // nextTick(() => {
  // inputValueRef.value?.focus(); // 聚焦输入框
  // window.addEventListener('keydown', handleKeyDown);
  // })

  test1();
});
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
const handleKeyDown = (event: any) => {

  inputValue.value += event.key; // 更新输入框的值
  // 删除键被按下
  // if (event.key === 'Backspace') {
  //   // 执行相应的操作
  //   console.log('Backspace key pressed');
  // }
}

const test1 = () => {
  let arr = [1, 2, 3, 4, 5];
  // for(let item in arr) {
  //   console.log(item);
  //   if(item == '2') {
  //     break;
  //   }
  // }
  // arr.some((item) => {
  //   console.log(item);
  //   if (item === 2) {
  //     return true;
  //   }
  // });
  try {
    arr.forEach(function (element) {
      console.log(element);
      if (element === 2) {
        throw new Error('跳出循环');
      }
      // 其他操作
    });
  } catch (error) {
    // 错误处理
  }

};

const svg = `
        <path class="path" d="
          M 30 15
          L 28 17
          M 25.61 25.61
          A 15 15, 0, 0, 1, 15 30
          A 15 15, 0, 1, 1, 27.99 7.5
          L 15 15
        " style="stroke-width: 4px; fill: rgba(0, 0, 0, 0)"/>
      `
const clickLoading = () => {
  
  const loading = ElLoading.service({
    lock: false,
    text: "Loading...",
    background: "rgba(0, 0, 0, 0.7)",
    spinner: svg,
  });
  
  setTimeout(() => {
    loading.close()
  }, 2000)
};

</script>
<style lang="scss" scoped></style>