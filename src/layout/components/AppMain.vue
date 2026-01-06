<template>
  <section class="app-main">
    <router-view v-slot="{ Component }">
      <keep-alive :max="20">
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </section>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import useStore from '@/store';
import { useRoute } from 'vue-router';

const { tagsView } = useStore();

const cachedViews = computed(() => tagsView.cachedViews);
const route = useRoute();
watch(
  route,
  () => {
    if (route.name) {
      tagsView.addCachedView(route);
    }
  },
  {
    //初始化立即执行
    immediate: true,
  }
);

</script>

<style lang="scss" scoped>
.app-main {
  /* 50= navbar  50  */
  max-height: calc(100vh - 120px);
  width: 100%;
  position: relative;
  overflow-y: auto;
  padding: 20px;
}

.fixed-header+.app-main {
  padding-top: 50px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    max-height: calc(100vh - 120px);
  }

  .fixed-header+.app-main {
    padding-top: 84px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}
</style>
