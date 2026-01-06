<!-- 渠道额度管理 -->
<template>
    <router-view v-slot="{ Component }">
        <keep-alive :include="includeList">
            <component :is="Component" />
        </keep-alive>
    </router-view>
</template>
<script  lang="ts">
export default { name: 'main-router' };
</script>
<script setup lang="ts">import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
const includeList = ref([] as Array<any>)
const route = useRoute();
watch(() => route, (newVal, oldVal) => {
    if (newVal.meta.keepAlive && includeList.value.indexOf(newVal.name) === -1) {
        includeList.value.push(newVal.name);
    }
}, { deep: true }) // 开启深度监听
</script>

<style scoped lang="scss">
</style>
