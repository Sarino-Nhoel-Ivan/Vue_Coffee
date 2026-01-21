<script setup lang="ts">
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

function money(n: number) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}
</script>

<template>
  <section class="page">
    <div class="page__head">
      <div>
        <h1>Products</h1>
        <p class="lead">Drinks, cold brew, and beans — add your favorites to the cart.</p>
      </div>
    </div>

    <div class="grid grid--3">
      <article v-for="p in products" :key="p.id" class="product">
        <img class="product__img" :src="p.image" :alt="p.name" loading="lazy" />
        <div class="product__body">
          <div class="product__top">
            <h3 class="product__name">{{ p.name }}</h3>
            <div class="product__price">{{ money(p.price) }}</div>
          </div>
          <p class="product__desc">{{ p.description }}</p>
          <button class="btn btn--primary btn--full" type="button" @click="cart.add(p)">
            Add to cart
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

