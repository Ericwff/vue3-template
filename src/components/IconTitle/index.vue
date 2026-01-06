<template>
  <div class="flex items-center ml-0.32rem w-3.58rem">
    <el-image :src="iconUrl" class="switched-province-summary-title-icon mr-0.06rem"></el-image>
    <p class="switched-province-summary-title-text">{{titleText}}</p>
  </div>
</template>

<script lang="ts">
export default {
  name: 'IconTitle',
};
</script>

<script setup lang="ts">
defineProps({
  iconUrl: {
    require: true,
    type: String,
    default: () => '',
  },
  titleText: {
    require: true,
    type: String,
    default: () => '0',
  },
});
</script>

<style scoped>
.switched-province-summary-title-icon {
    width: 0.36rem;
    height: 0.36rem;
    /* // position: absolute;
    // left: 0;
    // top: -0.1rem; */
  }

  .switched-province-summary-title-text {
    /* height: 0.36rem; */
    font-size: 0.26rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    /* line-height: 0.36rem; */
  }

</style>