<script setup>
import { onMounted } from "vue";
import AllocationDisplay from "./components/AllocationDisplay.vue";
import ErrorMessage from './components/ErrorMessage.vue'
import { useCrypto } from "./composables/useCrypto";


const { loading, error, amount, btcValue, ethValue, fetchRates } = useCrypto();

onMounted(fetchRates);
</script>

<template>
  <div class="container">
    <h1 class="title">Crypto Allocation Calculator</h1>

    <form class="input-container" @submit.prevent>
      <label for="amount" class="sr-only">USD Amount</label>
      <input
        id="amount"
        type="number"
        v-model.number="amount"
        placeholder="Enter USD amount"
      />
    </form>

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
  padding: 1rem;
}
.title {
  font-size: 1.5rem;
  color: #007bff;
  margin-bottom: 2rem;
  text-align: center;
}
#input-container {
  width: 100%;
  justify-content: center;
  display: flex;
}
#amount {
  width: 100%;
  max-width: 300px;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 2px solid gray;
  border-radius: 0.5rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.display {
  display: flex;
  gap: 1.5rem;
  margin-top: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
}
</style>
