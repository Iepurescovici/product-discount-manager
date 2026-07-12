<template>

<div class="bg-white rounded-xl shadow p-6">

<h2 class="text-2xl font-bold mb-6">
Add Discount
</h2>

<form
class="grid grid-cols-4 gap-4"
@submit.prevent="save"
>

<input
v-model="discount.name"
placeholder="Name"
class="border rounded p-2"
/>

<select
v-model="discount.type"
class="border rounded p-2"
>

<option value="percentage">
Percentage
</option>

<option value="fixed_amount">
Fixed Amount
</option>

</select>

<input
type="number"
v-model.number="discount.value"
placeholder="Value"
class="border rounded p-2"
/>

<select
v-model="discount.appliesTo"
class="border rounded p-2"
>

<option value="all">
All
</option>

<option value="category">
Category
</option>

<option value="product">
Product
</option>

</select>

<input
v-model="discount.target"
placeholder="Target"
class="border rounded p-2"
/>

<input
type="number"
v-model.number="discount.priority"
placeholder="Priority"
class="border rounded p-2"
/>

<input
type="datetime-local"
v-model="discount.startsAt"
class="border rounded p-2"
/>

<input
type="datetime-local"
v-model="discount.endsAt"
class="border rounded p-2"
/>

<label class="flex items-center gap-2">

<input
type="checkbox"
v-model="discount.isActive"
/>

Active

</label>

<button
class="bg-green-600 text-white rounded p-2"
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

const discount = reactive({
    name:"",
    type:"percentage",
    value:0,
    appliesTo:"all",
    target:"",
    priority:1,
    startsAt:"",
    endsAt:"",
    isActive:true
});

async function save(){

await api.post("/discounts",discount);

emit("saved");

}

</script>