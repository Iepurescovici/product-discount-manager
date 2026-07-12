<script setup lang="ts">
import { ref } from "vue";

import ProductForm from "./components/ProductForm.vue";
import ProductTable from "./components/ProductTable.vue";
import DiscountForm from "./components/DiscountForm.vue";
import DiscountTable from "./components/DiscountTable.vue";

const productTable = ref();
const discountTable = ref();

function refreshProducts() {
    productTable.value.loadProducts();
}

function refreshDiscounts() {
    discountTable.value.loadDiscounts();
}
</script>

<template>

<div class="max-w-6xl mx-auto p-8">

<h1 class="text-5xl font-bold text-center mb-8">
Product Discount Manager
</h1>

<ProductForm @saved="refreshProducts"/>

<div class="my-8"/>

<ProductTable ref="productTable"/>

<div class="my-8"/>

<DiscountForm @saved="refreshDiscounts"/>

<div class="my-8"/>

<DiscountTable ref="discountTable"/>

</div>

</template>