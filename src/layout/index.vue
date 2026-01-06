<template>
  <div :class="classObj" class="app-wrapper">
    <div v-if="device === 'mobile' && sidebar.opened" class="drawer-bg" @click="handleClickOutside" />

    <!-- <Sidebar class="sidebar-container" /> -->
    <div :class="{ hasTagsView: needTagsView }" class="main-container">
      <!-- <div :class="{ 'fixed-header': fixedHeader }">
        <breadcrumb id="breadcrumb-container" class="breadcrumb-container" />
      </div> -->
      <app-main />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { AppMain } from './components/index';

import useStore from '@/store';


const { app, setting } = useStore();

const sidebar = computed(() => app.sidebar);
const device = computed(() => app.device);
const needTagsView = computed(() => setting.tagsView);
const fixedHeader = computed(() => setting.fixedHeader);

const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === 'mobile',
}));


function handleClickOutside() {
  app.closeSideBar(false);
}
</script>

<style lang="scss" scoped>
@use '@/styles/mixin.scss';
@use '@/styles/variables.module.scss';

.app-wrapper {
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.sidebar-container {
  margin-top: 50px;
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100%);
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.mobile .fixed-header {
  width: 100%;
}
</style>
