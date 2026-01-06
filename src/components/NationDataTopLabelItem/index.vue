<template>
  <div class="mb-0.1rem text-center">
    <div class="flex items-end justify-center">
      <span
        :style="{ color: labelContentFontColor, fontSize: labelContentFontSize, fontFamily: labelContentFontFamily }">
        <!-- {{ labelContent }} -->
        <!-- <count-to :start-val="startVal" :end-val="labelContent" :duration="500" :decimals="hasDecimals ? 2 : 0"></count-to> -->
        <number-animation :numm="labelContent" :hasDecimals="hasDecimals" :itemId="itemId"></number-animation>
      </span>
      <span class="item-unit ml-0.02rem" :style="{ color: unitFontColor }">{{ unit }}</span>
    </div>
    <div>
      <span class="label-item-name" :style="{ fontSize: labelNameFontSize }">{{ labelName }}</span>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'NationDataTopLabelItem',
};
</script>

<script setup lang="ts">
import { ref, watch } from 'vue';
import NumberAnimation from '@/components/NumberAnimation/index.vue';

const props = defineProps({
  labelName: {
    require: true,
    type: String,
    default: () => '',
  },
  labelNameFontSize: {
    require: false,
    type: String,
    default: () => '0.26rem',
  },
  labelContent: {
    require: true,
    type: Number,
    default: () => 0,
  },
  labelContentFontFamily: {
    require: false,
    type: String,
    default: () => 'D-Bold',
  },
  labelContentFontSize: {
    require: false,
    type: String,
    default: () => '',
  },
  labelContentFontColor: {
    require: false,
    type: String,
    default: () => '#66FFFF',
  },
  unit: {
    require: false,
    type: String,
    default: () => '元',
  },
  unitFontColor: {
    require: false,
    type: String,
    default: () => '#66FFFF',
  },
  hasDecimals: {
    require: false,
    type: Boolean,
    default: () => false,
  },
  itemId: {
    require: true,
    type: String,
    default: () => '',
  },
});
// const startVal = ref(0);
// watch(
//   () => props.labelContent,
//   (newVal: any, oldVal: any) => {
//     startVal.value = oldVal;
//   },
//   { immediate: true }
// );

const decimalsLength = ref(0); // 小数点后位数
// 判断labelContent是否为整数
const getDecimalsLength = (value: number) => {
  if (props.hasDecimals) {
    decimalsLength.value = 2;
  } else {
    if (value.toString().indexOf('.') === -1) { // 如果没有小数点，说明是整数
      decimalsLength.value = 0;
    } else {
      decimalsLength.value = 2;
    }
  }
  return decimalsLength.value;
};
</script>

<style scoped>
.label-item-name {
  /* width: 0.52rem; */
  height: 0.26rem;
  font-size: 0.26rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Medium;
  font-weight: Medium;
  color: #ffffff;
  line-height: 0.26rem;
}

.label-item-content {
  font-family: D, D-Bold;
  font-weight: Bold;
  text-align: right;
  color: #66ffff;
  line-height: 0.4rem;
}

.item-unit {
  height: 0.5rem;
  font-size: 0.28rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Medium;
  font-weight: Medium;
  text-align: right;
  color: #66ffff;
  line-height: 0.5rem;
}
</style>
