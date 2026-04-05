<script setup>
import { ref, onMounted, computed } from "vue";
import AllocationDisplay from "./components/AllocationDisplay.vue";
import { useFetch } from "./composables/useFetch.js";

const btcRate = ref(0);
const ethRate = ref(0);
const amount = ref(0);

const btcPercentage = 0.7;
const ethPercentage = 0.3;

const btcValue = computed(() => amount.value * btcPercentage * btcRate.value);
const ethValue = computed(() => amount.value * ethPercentage * ethRate.value);

const { data, error, loading, fetchData } = useFetch(
  "https://api.coinbase.com/v2/exchange-rates?currency=USD"
);

onMounted(async () => {
  await fetchData(); // fetch the rates

  if (data.value) {
    btcRate.value = parseFloat(data.value.data.rates.BTC);
    ethRate.value = parseFloat(data.value.data.rates.ETH);
  }
});
</script>

<template>
  <div class="container">
    <h1 class="title">Crypto Allocation Calculator</h1>
    <div id="input-container">
      <input
        id="amount"
        type="number"
        v-model.number="amount"
        placeholder="Enter USD amount"
      />
    </div>

    <div class="display">
      <AllocationDisplay :label="'BTC'" :value="btcValue" />
      <AllocationDisplay :label="'ETH'" :value="ethValue" />
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh; /* full viewport height */
  gap: 1.5rem; /* spacing between input and display */
  background-color: #f9fafb; /* light background */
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
</style>
