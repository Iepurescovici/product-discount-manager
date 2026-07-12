<template>
  <div class="bg-white rounded-xl shadow p-6">

    <h2 class="text-2xl font-bold mb-6">
      Add Product
    </h2>

    <form
      @submit.prevent="save"
      class="grid grid-cols-5 gap-4 items-end"
    >

      <div>
        <label class="block mb-1">Name</label>
        <input
          v-model="product.name"
          class="w-full border rounded p-2"
        >
      </div>

      <div>
        <label class="block mb-1">SKU</label>
        <input
          v-model="product.sku"
          class="w-full border rounded p-2"
        >
      </div>

      <div>
        <label class="block mb-1">Price</label>
        <input
          type="number"
          v-model.number="product.basePrice"
          class="w-full border rounded p-2"
        >
      </div>

      <div>
        <label class="block mb-1">Category</label>
        <input
          v-model="product.category"
          class="w-full border rounded p-2"
        >
      </div>

      <button
        class="bg-blue-600 text-white rounded p-2 h-10"
      >
        Save
      </button>

    </form>

  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import api from "../services/api";

const emit = defineEmits(["saved"]);

const product = reactive({
  name: "",
  sku: "",
  basePrice: 0,
  category: ""
});

async function save() {

    console.log(product);

    try {

        const response = await api.post("/products", product);

        console.log(response.data);

        product.name = "";
        product.sku = "";
        product.basePrice = 0;
        product.category = "";

        emit("saved");

    } catch (error: any) {

        console.log(error.response?.data);

    }

}
</script>