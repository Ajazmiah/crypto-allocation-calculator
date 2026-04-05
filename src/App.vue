<script setup>
import { ref, onMounted } from 'vue'

const btcRate = ref(0)
const ethRate = ref(0)

const fetchRates = async () => {
  try {
    const res = await fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD')
    if(!res.ok) {
     throw new Error(`Something went wrong ${res.status}`)
    }
    const data = await res.json()

    console.log(data.data.rates)

    btcRate.value = parseFloat(data.data.rates.BTC)
    ethRate.value = parseFloat(data.data.rates.ETH)
  } catch (err) {
    console.error(err.message)
  }
}

onMounted(() => {
  fetchRates()
})
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
</template>

<style scoped></style>
