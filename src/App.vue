<script setup>
import { ref, onMounted, computed } from "vue";
import AllocationDisplay from "./components/AllocationDisplay.vue";

const btcRate = ref(0);
const ethRate = ref(0);
const amount = ref(0);

const btcValue = computed(() => amount.value / btcRate.value);
const ethValue = computed(() => amount.value / ethRate.value);

const fetchRates = async () => {
  try {
    const res = await fetch(
      "https://api.coinbase.com/v2/exchange-rates?currency=USD"
    );
    if (!res.ok) {
      throw new Error(`Something went wrong ${res.status}`);
    }
    const data = await res.json();

    console.log(data.data.rates);

    btcRate.value = parseFloat(data.data.rates.BTC);
    ethRate.value = parseFloat(data.data.rates.ETH);
  } catch (err) {
    console.error(err.message);
  }
};

onMounted(() => {
  fetchRates();
});
</script>

<template>
  <div>
    <input
      type="number"
      v-model.number="amount"
      placeholder="Enter USD amount"
    />
  </div>

  <div>
    <AllocationDisplay  />
  </div>
</template>

<style scoped></style>
