<script setup>
import { onMounted } from "vue";
import AllocationDisplay from "./components/AllocationDisplay.vue";
import AmountInput from "./components/AmountInput.vue";
import ErrorMessage from "./components/ErrorMessage.vue";
import { useCrypto } from "./composables/useCrypto";

const { loading, error, amount, btcValue, ethValue, fetchRates } = useCrypto();

onMounted(fetchRates);
</script>

<template>
  <div class="container">
    <h1 class="title">Crypto Allocation Calculator</h1>

    <AmountInput v-model="amount" />

    <ErrorMessage :error="error" />
    <div class="display">
      <AllocationDisplay label="BTC" :value="btcValue" :loading="loading" />
      <AllocationDisplay label="ETH" :value="ethValue" :loading="loading" />
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 1.5rem;
  background-color: #f9fafb;
  padding: 2rem;
}
.title {
  font-size: 1.5rem;
  color: #007bff;
  margin-bottom: 2rem;
  text-align: center;
}
.display {
  display: flex;
  gap: 1.5rem;
  margin-top: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
