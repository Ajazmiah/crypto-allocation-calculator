import { ref } from "vue";

export function useFetch(url) {
  const data = ref(null);
  const error = ref(null);
  const loading = ref(false);

  const fetchData = async () => {
    loading.value = true;
    error.value = null;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const resData = await res.json();
      data.value = resData;
    } catch (err) {
      if (err instanceof TypeError) {
        error.value = "unable to fetch the rates! Please try again later.";
      } else {
        error.value = err.message;
      }
    } finally {
      loading.value = false;
    }
  };

  return { data, error, loading, fetchData };
}
