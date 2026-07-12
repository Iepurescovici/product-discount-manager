<template>

<div class="bg-white rounded-xl shadow p-6">

<h2 class="text-2xl font-bold mb-6">
Discounts
</h2>

<table class="w-full">

<thead class="bg-green-600 text-white">

<tr>

<th class="p-3 text-left">Name</th>

<th class="p-3 text-left">Type</th>

<th class="p-3 text-left">Value</th>

<th class="p-3 text-left">Priority</th>

</tr>

</thead>

<tbody>

<tr
v-for="discount in discounts"
:key="discount._id"
class="border-b hover:bg-gray-100"
>

<td class="p-3">{{ discount.name }}</td>

<td class="p-3">{{ discount.type }}</td>

<td class="p-3">{{ discount.value }}</td>

<td class="p-3">{{ discount.priority }}</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup lang="ts">

import { ref,onMounted, defineExpose  } from "vue";
import api from "../services/api";

const discounts = ref<any[]>([]);

async function loadDiscounts(){

const response = await api.get("/discounts");

discounts.value = response.data;

}

defineExpose({
    loadDiscounts
});

onMounted(loadDiscounts);

</script>