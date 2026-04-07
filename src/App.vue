<script setup>
import { onMounted, computed } from "vue";
import AllocationDisplay from "./components/AllocationDisplay.vue";
import AmountInput from "./components/AmountInput.vue";
import ErrorMessage from "./components/ErrorMessage.vue";
import { useCrypto } from "./composables/useCrypto";

// const { loading, error, amount, btcValue, ethValue, fetchRates } = useCrypto();
const {loading, error ,userUsdInput, values,fetchRates } = useCrypto();

console.log("VALUES", values)

const btcValue = computed(() => values.value.BTC);
const ethValue = computed(() => values.value.ETH);

onMounted(fetchRates);
</script>

<template>
  <div class="container">
    <h1 class="title">Asset Allocation Calculator</h1>

    <AmountInput v-model="userUsdInput" />

    <ErrorMessage :error="error" />
    <div class="display">
      <AllocationDisplay label="70% BTC allocation" :value="btcValue" :loading="loading" />
      <AllocationDisplay label="30% ETH allocation" :value="ethValue" :loading="loading" />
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
