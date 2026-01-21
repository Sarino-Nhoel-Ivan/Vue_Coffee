<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero">
    <div class="hero__content">
      <p class="kicker">Neighborhood coffee, made with care</p>
      <h1 class="hero__title">Your daily cup, delivered in minutes.</h1>
      <p class="hero__subtitle">
        Pick a drink or beans, add to cart, and checkout anytime.
      </p>

      <div class="hero__actions">
        <RouterLink to="/products" class="btn btn--primary">Browse Products</RouterLink>
        <RouterLink to="/about" class="btn btn--ghost">Our Story</RouterLink>
      </div>
    </div>

    <div class="hero__card">
      <div class="stat">
        <div class="stat__num">6</div>
        <div class="stat__label">Signature items</div>
      </div>
      <div class="stat">
        <div class="stat__num">0%</div>
        <div class="stat__label">Complicated checkout</div>
      </div>
      <div class="stat">
        <div class="stat__num">1</div>
        <div class="stat__label">Cart that just works</div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="page__head">
      <div>
        <h2 class="section__title">Why Sarino?</h2>
        <p class="section__sub">Great beans, thoughtful drinks, and a checkout that never fights you.</p>
      </div>
    </div>

    <div class="grid grid--3 home-highlights">
      <div class="card">
        <p class="kicker">Craft</p>
        <h3 class="section__mini">Barista-built menu</h3>
        <p class="lead small">
          Tight selection of drinks and beans so every item tastes intentional.
        </p>
      </div>
      <div class="card">
        <p class="kicker">Speed</p>
        <h3 class="section__mini">Fast add-to-cart</h3>
        <p class="lead small">
          One click from Products drops items in your cart; adjust quantities instantly.
        </p>
      </div>
      <div class="card">
        <p class="kicker">Trust</p>
        <h3 class="section__mini">Cart that sticks</h3>
        <p class="lead small">
          Your cart persists locally, so you can pick up where you left off.
        </p>
      </div>
    </div>
  </section>
</template>

