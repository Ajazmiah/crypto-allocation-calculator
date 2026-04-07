// composables/useCrypto.js
import { ref, computed } from "vue";
import { useFetch } from "./useFetch";

export function useCrypto() {
  const btcRate = ref(0);
  const ethRate = ref(0);
  const amount = ref(0);

  const BTC_PERCENTAGE = 0.7;
  const ETH_PERCENTAGE = 0.3;

  const btcValue = computed(() =>
    !amount.value || btcRate.value === 0
      ? 0
      : +(amount.value * BTC_PERCENTAGE * btcRate.value).toFixed(6)
  );
  
  const ethValue = computed(() =>
    !amount.value || ethRate.value === 0
      ? 0
      : +(amount.value * ETH_PERCENTAGE * ethRate.value).toFixed(6)
  );

  const { loading, error, data, fetchData } = useFetch(
    "https://api.coinbase.com/v2/exchange-rates?currency=USD"
  );

  const fetchRates = async () => {
    await fetchData();
    if (data.value) {
      btcRate.value = parseFloat(data.value.data.rates.BTC);
      ethRate.value = parseFloat(data.value.data.rates.ETH);
    }
  };

  return {
    loading,
    error,
    amount,
    btcValue,
    ethValue,
    fetchRates,
  };
}
