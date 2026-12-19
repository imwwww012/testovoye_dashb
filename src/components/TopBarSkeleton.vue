<script setup lang="ts">
import { NSkeleton } from 'naive-ui'
</script>

<template>
  <header class="topbar">
    <div class="topbar__inner">
      <NSkeleton text style="width: 170px; height: 22px" />
      <div class="topbar__metrics">
        <NSkeleton round style="width: 76px; height: 24px" />
        <NSkeleton text style="width: 90px; height: 18px" />
        <NSkeleton text style="width: 110px; height: 18px" />
        <NSkeleton text style="width: 170px; height: 18px" />
      </div>
      <NSkeleton round style="width: 190px; height: 34px" />
    </div>
  </header>
</template>
