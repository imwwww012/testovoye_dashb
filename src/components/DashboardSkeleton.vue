<script setup lang="ts">
import { NCard, NSkeleton } from 'naive-ui'
</script>

<template>
  <div class="skeleton-dashboard" aria-busy="true" aria-label="Загрузка данных дашборда">
    <NCard class="card scenario-card" :bordered="false">
      <div class="scenario__body">
        <div class="scenario__controls">
          <NSkeleton text style="width: 150px" />
          <NSkeleton style="width: 100%; height: 8px; margin-top: 18px" />
          <div class="skeleton-row">
            <NSkeleton round style="width: 150px; height: 30px" />
            <NSkeleton round style="width: 150px; height: 30px" />
          </div>
        </div>
        <div class="scenario__results">
          <NSkeleton style="width: 100%; height: 96px" />
          <NSkeleton style="width: 100%; height: 60px" />
        </div>
      </div>
    </NCard>

    <div class="kpi-row">
      <NCard v-for="index in 4" :key="index" class="card kpi-card" :bordered="false">
        <NSkeleton text style="width: 55%" />
        <NSkeleton style="width: 45%; height: 30px; margin-top: 10px" />
        <NSkeleton text style="width: 70%; margin-top: 10px" />
      </NCard>
    </div>

    <div class="grid">
      <NCard class="card grid-8" :bordered="false">
        <NSkeleton text style="width: 160px" />
        <NSkeleton style="width: 100%; height: 240px; margin-top: 16px" />
      </NCard>
      <NCard class="card grid-4" :bordered="false">
        <NSkeleton text style="width: 140px" />
        <NSkeleton circle style="width: 150px; height: 150px; margin: 18px auto" />
        <NSkeleton text :repeat="3" />
      </NCard>
      <NCard class="card grid-6" :bordered="false">
        <NSkeleton text style="width: 120px" />
        <NSkeleton style="width: 100%; height: 220px; margin-top: 16px" />
      </NCard>
      <NCard class="card grid-6" :bordered="false">
        <NSkeleton text style="width: 150px" />
        <NSkeleton style="width: 40%; height: 34px; margin-top: 14px" />
        <NSkeleton text :repeat="4" style="margin-top: 12px" />
      </NCard>
      <NCard class="card grid-12" :bordered="false">
        <NSkeleton text style="width: 160px" />
        <NSkeleton text :repeat="4" style="margin-top: 16px" />
      </NCard>
    </div>
  </div>
</template>
