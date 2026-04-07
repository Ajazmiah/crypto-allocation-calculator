// composables/useCrypto.js
import { ref, computed } from "vue";
import { useFetch } from "./useFetch";

export function useCrypto(crypto = ["BTC", "ETH"]) {
  const rates = ref({});
  const amount = ref(0);

  const CRYPTO_ALLOCATION = {
    BTC: 0.7,
    ETH: 0.3,
  };

  const { loading, error, data, fetchData } = useFetch(
    "https://api.coinbase.com/v2/exchange-rates?currency=USD"
  );

  const values = computed(() => {
    const result = {};

    for (const key of crypto) {
      const rate = Number(rates.value[key]);

      result[key] = !amount.value
        ? 0
        : +(amount.value * CRYPTO_ALLOCATION[key] * rate).toFixed(6);
    }

    console.log("result", result);

    return result;
  });

  const fetchRates = async () => {
    await fetchData();
    if (data.value) {
      rates.value = data.value.data.rates;
    }
  };

  return {
    loading,
    error,
    amount,
    values,
    fetchRates,
  };
}
