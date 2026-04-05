<template>
    <div class="allocation-display">
     <h3>{{ label }}</h3>
     <p>{{ value }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: Number,
});
</script>

<style scoped>
.allocation-display {
 
}
</style>
