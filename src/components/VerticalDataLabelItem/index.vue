<template>
  <div class="text-center">
    <div><span class="label-item-name" :style="{ fontSize: labelNameFontSize }">{{ labelName }}</span></div>
    <span :style="{ color: labelContentFontColor, fontSize: labelContentFontSize, fontFamily: labelContentFontFamily }">
      {{ labelContent }}
      <!-- <count-to :start-val="startVal" :end-val="labelContent" :duration="500"></count-to> -->
    </span>
    <span class="item-unit ml-0.02rem" :style="{ color: unitFontColor }">{{ unit }}</span>
  </div>
</template>

<script lang="ts">
export default {
  name: 'VerticalDataLabelItem',
};
</script>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
  labelName: {
    require: true,
    type: String,
    default: () => '',
  },
  labelNameFontSize: {
    require: false,
    type: String,
    default: () => '0.24rem',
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
const startVal = ref(0);
watch(
  () => props.labelContent,
  (newVal: any, oldVal: any) => {
    startVal.value = oldVal;
  },
  { immediate: true }
);
</script>

<style scoped>
.label-item-name {
  height: 0.26rem;
  font-size: 0.24rem;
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
  height: 0.37rem;
  font-size: 0.24rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Medium;
  font-weight: Medium;
  text-align: right;
  color: #66ffff;
  line-height: 0.37rem;
}
</style>
