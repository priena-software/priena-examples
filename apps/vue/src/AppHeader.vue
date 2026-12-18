<script lang="ts">
export type Theme = "light" | "dark";
</script>

<script setup lang="ts">
const theme = defineModel<Theme>("theme", { required: true });

const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
] as const;
</script>

<template>
  <header class="header">
    <span class="logo" role="img" aria-label="Priena" />
    <span class="framework">Vue</span>
    <div class="switch" role="group" aria-label="Theme">
      <button
        v-for="{ id, label } in THEMES"
        :key="id"
        type="button"
        :aria-pressed="theme === id"
        @click="theme = id"
      >
        {{ label }}
      </button>
    </div>
  </header>
</template>
