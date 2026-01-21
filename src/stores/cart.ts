import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export type CartLine = {
  product: Product
  qty: number
}

type CartState = {
  lines: CartLine[]
}

const STORAGE_KEY = 'sarino_cart_v1'

function loadState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { lines: [] }
    const parsed = JSON.parse(raw) as CartState
    if (!parsed || !Array.isArray(parsed.lines)) return { lines: [] }
    return parsed
  } catch {
    return { lines: [] }
  }
}

export const useCartStore = defineStore('cart', () => {
  const state = ref<CartState>(loadState())

  const lines = computed(() => state.value.lines)
  const totalItems = computed(() => state.value.lines.reduce((sum, l) => sum + l.qty, 0))
  const subtotal = computed(() => state.value.lines.reduce((sum, l) => sum + l.qty * l.product.price, 0))

  function add(product: Product) {
    const existing = state.value.lines.find((l) => l.product.id === product.id)
    if (existing) existing.qty += 1
    else state.value.lines.push({ product, qty: 1 })
  }

  function remove(productId: string) {
    state.value.lines = state.value.lines.filter((l) => l.product.id !== productId)
  }

  function setQty(productId: string, qty: number) {
    const clamped = Math.max(1, Math.floor(qty))
    const line = state.value.lines.find((l) => l.product.id === productId)
    if (!line) return
    line.qty = clamped
  }

  function dec(productId: string) {
    const line = state.value.lines.find((l) => l.product.id === productId)
    if (!line) return
    line.qty -= 1
    if (line.qty <= 0) remove(productId)
  }

  function clear() {
    state.value.lines = []
  }

  watch(
    state,
    (s) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
    },
    { deep: true },
  )

  return { lines, totalItems, subtotal, add, remove, setQty, dec, clear }
})

