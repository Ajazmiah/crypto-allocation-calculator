<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  modelValue: Number,
});

const emit = defineEmits(["update:modelValue"]);

const updateValue = (event) => {
  emit("update:modelValue", event.target.valueAsNumber || 0);
};
</script>

<template>
  <form class="input-container" @submit.prevent>
    <label for="amount" class="amount-label">USD Amount</label>
    <input
      id="amountInput"
      type="number"
      :value="modelValue"
      @input="updateValue"
    />
  </form>
</template>

<style scoped>
.input-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.amount-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
}

#amountInput {
  width: 100%;
  max-width: 300px;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 2px solid gray;
  border-radius: 0.5rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
</style>
