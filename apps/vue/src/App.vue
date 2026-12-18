<script setup lang="ts">
import { PrienaGrid } from "@priena/vue";
import { ref, watchEffect } from "vue";
import AppHeader, { type Theme } from "./AppHeader.vue";
import { SHEET_ACTIONS, SHEETS } from "./sheets";

const theme = ref<Theme>("light");

// The grid watches `data-theme` and repaints by itself.
watchEffect(() => {
  document.documentElement.dataset.theme = theme.value;
});
</script>

<template>
  <AppHeader v-model:theme="theme" />
  <main class="sheet">
    <PrienaGrid
      :default-sheets="SHEETS"
      :sheet-actions="SHEET_ACTIONS"
      :toolbar="true"
    />
  </main>
</template>
