<template>
  <div class="flex items-baseline w-3.58rem pl-0.24rem pr-0.24rem" :class="justifyPosition">
    <div class="flex items-baseline"><span class="label-item-name"
        :class="justifyPosition == 'justify-end' ? 'mr-0.08rem' : ''">{{
          labelName }}</span></div>
    <div class="flex items-baseline">
      <span
        :style="{ color: labelContentFontColor, fontSize: getFontSize(labelContent, labelContentFontSize), fontFamily: labelContentFontFamily }">
        {{ labelContent?.split('.')[0] + (labelContent?.split('.')[1] ? '.' : '') }}
      </span>
      <span
        :style="{ color: labelContentFontColor, fontSize: getDecimalsFontSize(labelContent, labelContentFontSize), fontFamily: labelContentFontFamily }">
        {{ labelContent?.split('.')[1] }}
      </span>
      <span class="item-unit ml-0.04rem" :style="{ color: unitFontColor }">{{ unit }}</span>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'DataLabelItem',
};
</script>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
  justifyPosition: {
    require: false,
    type: String,
    default: () => 'justify-between',
  },
  labelName: {
    require: true,
    type: String,
    default: () => '',
  },
  labelContent: {
    require: true,
    type: String,
    default: () => '0',
  },
  labelContentFontFamily: {
    require: false,
    type: String,
    default: () => 'D-Bold',
  },
  labelContentFontSize: {
    require: false,
    type: String,
    default: () => '0.36rem',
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
});
const startVal = ref(0 as number);
watch(
  () => props.labelContent,
  (newVal: any, oldVal: any) => {
    startVal.value = oldVal;
  },
  { immediate: true }
);
const getFontSize = (labelContent: number | string, fontSize: string) => {
  if (String(labelContent).length > 8) {
    return '0.36rem';
  } else {
    return fontSize;
  }
};
const getDecimalsFontSize = (labelContent: number | string, fontSize: string) => {
  if (String(labelContent).length > 8) {
    return (0.36 * 0.6) + 'rem';
  } else {
    return Number(fontSize.replace('rem', '')) * 0.6 + 'rem';
  }
};
</script>

<style scoped>
.label-item-name {
  /* width: 0.52rem; */
  /* height: 0.36rem; */
  font-size: 0.24rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Medium;
  font-weight: Medium;
  text-align: left;
  color: #ffffff;
  /* line-height: 0.36rem; */
  white-space: nowrap;
}

.label-item-content {
  font-family: D, D-Bold;
  font-weight: Bold;
  text-align: right;
  color: #66ffff;
  /* line-height: 0.54rem; */
  height: 0.36rem;
}

.item-unit {
  /* height: 0.36rem; */
  font-size: 0.24rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Medium;
  font-weight: Medium;
  text-align: right;
  /* line-height: 0.36rem; */
}
</style>
