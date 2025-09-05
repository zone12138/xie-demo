<script setup>
import { ElMenu, ElMenuItem } from 'element-plus'
</script>

<template>
  <div class="layout">
    <ElMenu mode="horizontal" default-active="1">
      <ElMenuItem>首页</ElMenuItem>
      <ElMenuItem>列表</ElMenuItem>
      <ElMenuItem>详情</ElMenuItem>
    </ElMenu>
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" class="content" />
      </keep-alive>
    </router-view>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}
.content {
  flex: 1;
  overflow: auto;
}
</style>
