<template>
  <div class="text-center">
    <div class="items-end h-0.42rem">
      <span
        :style="{ color: labelContentFontColor, fontSize: labelContentFontSize, fontFamily: labelContentFontFamily }">
        {{ String(labelContent)?.split('.')[0] + (String(labelContent)?.split('.')[1] ? '.' : '') }}
      </span>
      <span
        :style="{ color: labelContentFontColor, fontSize: getDecimalsFontSize(labelContentFontSize), fontFamily: labelContentFontFamily }">
        {{ String(labelContent)?.split('.')[1] }}
      </span>
      <span class="item-unit ml-0.12rem" :style="{ color: unitFontColor }">{{ unit }}</span>
    </div>
    <el-image :src="dataDivider" class="data-divider"></el-image>
    <div class="mt-0.06rem"><span class="label-item-name" :style="{ fontSize: labelNameFontSize }">{{ labelName
        }}</span></div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'NationDataBottomLabelItem',
};
</script>

<script setup lang="ts">
import { ref } from 'vue';
import dataDivider from '@/assets/img/dashboard/data_divider.png';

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
    // require: true,
    // type: String,
    // default: () => '0',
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
const getDecimalsFontSize = (fontSize: string) => {
  return Number(fontSize.replace('rem', '')) * 0.6 + 'rem';
};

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
  text-align: left;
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

.data-divider {
  width: 3rem;
  height: 0.01rem;
}
</style>
