<template>
  <div class="flex justify-between">
    <div class="flex items-end"><span class="label-item-name">{{ labelName }}</span></div>
    <div class="flex items-end">
      <span class="label-item-content ml-0.16rem mr-0.06rem">{{ labelContent }}</span>
      <!-- <span class="label-item-content ml-0.16rem mr-0.06rem">
        <count-to :start-val="startVal" :end-val="labelContent" :duration="500"></count-to>
      </span> -->
      <span class="label-item-unit">个</span>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'TitleLabelReverseItem',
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
  labelContent: {
    require: true,
    type: String,
    default: () => '0',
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
  height: 0.37rem;
  font-size: 0.26rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Regular;
  font-weight: Regular;
  color: #47b9c0;
  line-height: 0.37rem;
}

.label-item-content {
  height: 0.44rem;
  font-size: 0.36rem;
  font-family: DIN, DIN-Regular;
  font-weight: Regular;
  color: #66ffff;
  line-height: 0.44rem;
  background: -webkit-linear-gradient(#ffffff, #66ffff 98%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.label-item-unit {
  height: 0.37rem;
  font-size: 0.26rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Medium;
  font-weight: Medium;
  color: #47b9c0;
  line-height: 0.37rem;
}
</style>
