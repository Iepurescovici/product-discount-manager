<template>
<div class="bg-white rounded-xl shadow p-6">

<h2 class="text-2xl font-bold mb-6">
Products
</h2>

<table class="w-full">

<thead class="bg-blue-600 text-white">

<tr>
<th class="text-left p-3">Name</th>
<th class="text-left p-3">SKU</th>
<th class="text-left p-3">Category</th>
<th class="text-right p-3">Price</th>
</tr>

</thead>

<tbody>

<tr
v-for="item in products"
:key="item.product._id"
class="border-b hover:bg-gray-100"
>

<td class="p-3">
{{ item.product.name }}
</td>

<td class="p-3">
{{ item.product.sku }}
</td>

<td class="p-3">
{{ item.product.category }}
</td>

<td class="text-right p-3">

<template v-if="item.price.appliedDiscount">

<span class="line-through text-gray-500 mr-2">
{{ item.price.originalPrice }}
</span>

<span class="text-green-600 font-bold">
{{ item.price.finalPrice }}
</span>

</template>

<template v-else>

{{ item.price.finalPrice }}

</template>

</td>

</tr>

</tbody>

</table>

</div>
</template>

<script setup lang="ts">
import { ref, onMounted, defineExpose } from "vue";
import api from "../services/api";

const products = ref<any[]>([]);

async function loadProducts() {
    const response = await api.get("/products");
    products.value = response.data;
}

defineExpose({
    loadProducts
});

onMounted(loadProducts);
</script>