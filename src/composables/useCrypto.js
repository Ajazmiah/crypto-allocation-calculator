// composables/useCrypto.js
import { ref, computed } from "vue";
import { useFetch } from "./useFetch";

/**
 * @param {Array<string>} crypto - Array of crypto symbols to track (default: ["BTC", "ETH"])
 */
export function useCrypto(crypto = ["BTC", "ETH"]) {
  const API_URL = "https://api.coinbase.com/v2/exchange-rates?currency=USD"
  const rates = ref({});
  const userUsdInput = ref(0);

  // Allocation percentages for each crypto (can be extended for more cryptos)
  const CRYPTO_ALLOCATION = {
    BTC: 0.7,
    ETH: 0.3,
  };

  const { loading, error, data, fetchData } = useFetch(API_URL);

    /**
   * Computed object with calculated crypto amounts based on current amount and allocation
   * Example output: { BTC: 2.02, ETH: 34.26 }
   */
  const values = computed(() => {
    const result = {};

    for (const key of crypto) {
      const rate = Number(rates.value[key]);
      
      result[key] = !userUsdInput.value ? 0
        : +(userUsdInput.value * CRYPTO_ALLOCATION[key] * rate).toFixed(6);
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
    userUsdInput,
    values,
    fetchRates,
  };
}
