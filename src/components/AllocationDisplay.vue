<template>
    <div class="allocation-display">
     <h3>{{ label }}</h3>
     <p>{{ loading ? 'Loading...' : value }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: Number,
  loading: Boolean
});
</script>

<style scoped>
.allocation-display {
  background: #fff;
  border-radius: 12px;
  padding: 1rem 1.5rem;
  text-align: center;
  min-width: 120px;
  box-shadow: 0 4px 10px gray;
}
</style>
