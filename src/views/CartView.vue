<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
const lines = computed(() => cart.lines)

function money(n: number) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}
</script>

<template>
  <section class="page">
    <div class="page__head">
      <div>
        <h1>Your Cart</h1>
        <p class="lead">Review items, adjust quantities, and see your total.</p>
      </div>
      <button v-if="cart.totalItems > 0" class="btn btn--ghost" type="button" @click="cart.clear()">
        Clear cart
      </button>
    </div>

    <div v-if="cart.totalItems === 0" class="empty">
      <p>Your cart is empty.</p>
      <RouterLink to="/products" class="btn btn--primary">Go to products</RouterLink>
    </div>

    <div v-else class="cart">
      <div class="cart__lines">
        <div v-for="l in lines" :key="l.product.id" class="line">
          <img class="line__img" :src="l.product.image" :alt="l.product.name" loading="lazy" />
          <div class="line__main">
            <div class="line__name">{{ l.product.name }}</div>
            <div class="line__meta">
              <span class="muted">{{ money(l.product.price) }} each</span>
            </div>
            <div class="qty">
              <button class="qty__btn" type="button" @click="cart.dec(l.product.id)">−</button>
              <input
                class="qty__input"
                type="number"
                min="1"
                :value="l.qty"
                @input="cart.setQty(l.product.id, Number(($event.target as HTMLInputElement).value))"
              />
              <button class="qty__btn" type="button" @click="cart.add(l.product)">+</button>
            </div>
          </div>
          <div class="line__right">
            <div class="line__total">{{ money(l.qty * l.product.price) }}</div>
            <button class="link" type="button" @click="cart.remove(l.product.id)">Remove</button>
          </div>
        </div>
      </div>

      <aside class="summary">
        <h2>Summary</h2>
        <div class="summary__row">
          <span class="muted">Items</span>
          <span>{{ cart.totalItems }}</span>
        </div>
        <div class="summary__row">
          <span class="muted">Subtotal</span>
          <span class="summary__price">{{ money(cart.subtotal) }}</span>
        </div>
        <button class="btn btn--primary btn--full" type="button" disabled>
          Checkout (demo)
        </button>
        <p class="muted small">This is a demo cart; checkout is not implemented.</p>
      </aside>
    </div>
  </section>
</template>

