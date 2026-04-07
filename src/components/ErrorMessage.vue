<template>
  <div v-if="error" class="error-message">
    {{ error }}
  </div>
</template>

<script setup>
defineProps({
  error: {
    type: String,
    default: null
  }
});
</script>

<style scoped>
.error-message {
  color: red;
  font-weight: bold;
  margin: 1rem 0;
  text-align: center;
}
</style>