<template>
  <div class="flex justify-between">
    <div class="flex items-end">
      <span class="label-item-content">{{ labelContent }}</span>
      <span class="label-item-unit">个</span>
    </div>
    <div class="flex items-end"><span class="label-item-name">{{ labelName }}</span></div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'TitleLabelReverseItem',
};
</script>

<script setup lang="ts">
defineProps({
  labelName: {
    require: true,
    type: String,
    default: () => '',
  },
  labelContent: {
    require: true,
    type: String,
    default: () => '',
  },
});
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
  /* background: linear-gradient(180deg,#ffffff, #66ffff 98%); */
  font-size: 0.36rem;
  font-family: DIN, DIN-Regular;
  font-weight: Regular;
  color: #66ffff;
  line-height: 0.44rem;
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
