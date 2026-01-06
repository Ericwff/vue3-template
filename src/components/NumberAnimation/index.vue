<template>
  <div class="number-digital">
    <div class="box-item">
      <li :class="{ 'number-item': !isNaN(item), 'mark-item': isNaN(item) }"
        :style="{ 'width': !isNaN(item) && isDecimalPointBefore(index) ? '0.26rem' : !isNaN(item) && !isDecimalPointBefore(index) ? '0.17rem' : '0.12rem' }"
        v-for="(item, index) in newOrderNum" :key="index">
        <span v-if="!isNaN(item)">
          <i :id="`${itemId}numberItem${index}`"
            :style="{ 'font-size': isDecimalPointBefore(index) ? '0.5rem' : '0.3rem', 'margin-top': isDecimalPointBefore(index) ? '' : '0.18rem' }">
            {{ orderNumTextArr[index] }}</i>
        </span>
        <div class="num-dot" v-else>{{ item }}</div>
      </li>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { formatterMoney } from '@/utils/moneyUtils';
import { ref, watch, onMounted, nextTick } from 'vue';
const props = defineProps({
  numm: {
    type: Number,
    required: true,
  },
  noneDivide: {
    type: Boolean,
    required: false,
    default: false
  },
  hasDecimals: {
    type: Boolean,
    required: false,
    default: false
  },
  itemId: { // 页面多处用到数字翻滚组件，需要区分
    require: true,
    type: String,
    default: () => '',
  },
});

// 处理数字
const newOrderNum = ref<Array<any>>([]);
const oldOrderNum = ref<Array<any>>([]);
// numm: 传入的数字  numLen: 默认显示几位数
const toOrderNum = (newNum: string | number, oldNum: string | number) => {
  newNum = formatterMoney(Number(newNum), props.hasDecimals ? 2 : 0);
  newOrderNum.value = newNum.split('') as unknown as number[];
  oldNum = formatterMoney(Number(oldNum), props.hasDecimals ? 2 : 0);
  oldOrderNum.value = oldNum.split('') as unknown as number[];
};

// 根据索引判断数字是否在小数点前
const isDecimalPointBefore = (index: number) => {
  return newOrderNum.value.indexOf('.') == -1 || index < newOrderNum.value.indexOf('.')
};

const getNewNums = (next: number) => {
  const newNums = [] as Array<any>;
  for (let i = Number(next); i < Number(next) + 10; i++) {
    const item = i > 9 ? (i - 10) : i
    newNums.push(item)
  }
  return newNums.join('');
}
const orderNumTextArr = ref<Array<any>>([]); // 存储每位数字要滚动的文本内容
const getOrderNumTextArr = (flag: string) => {
  orderNumTextArr.value = []; // 清空之前的内容
  if (flag == 'new') {
    newOrderNum.value.forEach((item) => {
      orderNumTextArr.value.push(getNewNums(item));
    });
  } else if (flag == 'old') {
    oldOrderNum.value.forEach((item) => {
      orderNumTextArr.value.push(getNewNums(item));
    });
  }
}

watch(
  () => props.numm,
  (newVal: any, oldVal: any) => {
    toOrderNum(newVal, oldVal);
    nextTick(() => {
      setNumberTransform();
    });
  },
  { immediate: true }
);

const calculateDistance = (current: string | number, next: string | number) => {
  // 转换为数字类型
  current = Number(current);
  next = Number(next);
  if (isNaN(current) || isNaN(next)) {
    return 0; // 如果不是数字，返回0
  }
  let diff = next - current
  if (next < current) {
    diff = 10 - current + next
  }
  return -diff
}

function setNumberTransform() {
  // 如果oldOrderNum.value的长度小于newOrderNum.value的长度，则前面补齐0
  if (oldOrderNum.value.length < newOrderNum.value.length) {
    const diff = newOrderNum.value.length - oldOrderNum.value.length;
    for (let i = 0; i < diff; i++) {
      oldOrderNum.value.unshift('0');
    }
    getOrderNumTextArr('old'); // 更新数组内容
  }
  setTimeout(() => {
    // for (let index = 0; index < newOrderNum.value.length; index++) {
    //   const ele: HTMLDivElement = document.getElementById(`${props.itemId}numberItem${index}`) as HTMLDivElement;
    //   let distance = calculateDistance(oldOrderNum.value[index], newOrderNum.value[index]);
    //   if (ele && distance) {
    //     ele.style.transform = `translate(-50%, ${distance * 10}%)`;
    //     ele.style.transition = 'transform 1s ease-in-out'; // 设置动画过渡效果
    //   }
    //   // 在这里执行动画结束后需要做的操作
    //   ele?.addEventListener('transitionend', () => {
    //     ele.style.transition = ''; // 清除动画
    //     ele.style.transform = `translate(-50%, 0)`; // 重置位置
    //     getOrderNumTextArr('new'); // 更新数组内容
    //   });
    // }

    // 批量操作优化版本
    const elements: HTMLDivElement[] = [];
    const transitions: (() => void)[] = [];

    // 批量收集需要操作的元素和计算
    for (let index = 0; index < newOrderNum.value.length; index++) {
      const ele = document.getElementById(`${props.itemId}numberItem${index}`) as HTMLDivElement;
      if (!ele) continue;

      const distance = calculateDistance(oldOrderNum.value[index], newOrderNum.value[index]);
      if (!distance) continue;

      elements.push(ele);
      transitions.push(() => {
        ele.style.transform = `translate(-50%, ${distance * 10}%)`;
        ele.style.transition = 'transform 1s ease-in-out';
      });
    }

    // 使用 requestAnimationFrame 批量执行样式修改
    requestAnimationFrame(() => {
      // 批量应用初始变换
      transitions.forEach(fn => fn());

      // 设置全局过渡结束监听器
      const handleTransitionEnd = (event: TransitionEvent) => {
        if (event.propertyName !== 'transform') return;

        const target = event.target as HTMLDivElement;
        if (!elements.includes(target)) return;

        // 清除动画并重置位置
        target.style.transition = '';
        target.style.transform = 'translate(-50%, 0)';

        // 从集合中移除已完成的元素
        elements.splice(elements.indexOf(target), 1);

        // 所有动画完成后执行回调
        if (elements.length === 0) {
          getOrderNumTextArr('new');
          document.removeEventListener('transitionend', handleTransitionEnd as any);
        }
      };

      // 添加全局事件监听
      document.addEventListener('transitionend', handleTransitionEnd as any);
    });
  }, 100);
}
toOrderNum(props.numm, props.numm);
getOrderNumTextArr('new');
onMounted(() => {
  setTimeout(() => {
    setNumberTransform();
  }, 200);
});
</script>
<style lang="scss" scoped>
.number-digital {
  .box-item {
    position: relative;
    font-size: 0.5rem;
    line-height: 0.56rem;
    text-align: center;
    list-style: none;
    color: #66FFFF;
    writing-mode: vertical-lr;
    text-orientation: upright;
    /*文字禁止编辑*/
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    -khtml-user-select: none;
    user-select: none;
  }

  /*滚动数字设置*/
  .number-item {
    position: relative;
    width: 0.25rem;
    font-size: 0.5rem;
    font-family: D-Bold;
    font-weight: bold;
    list-style: none;

    &>span {
      position: absolute;
      display: inline-block;
      width: 100%;
      height: 100%;
      writing-mode: vertical-rl;
      text-orientation: upright;
      overflow: hidden;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);

      &>i {
        font-style: normal;
        position: absolute;
        top: 0.08rem;
        left: 50%;
        transform: translate(-50%, 0);
        // transition: transform 1s ease-in-out;
        letter-spacing: 0.3rem;
      }
    }
  }

  .number-item:last-child {
    margin-right: 0;
  }

  .mark-item {
    width: 0.1rem;
    writing-mode: horizontal-tb;
  }

  .num-dot {
    display: inline-block;
    font-size: 0.5rem;
    font-family: D-Bold;
    font-weight: normal;
    text-align: center;
    writing-mode: horizontal-tb;
    margin-top: 0.1rem;
  }
}
</style>
