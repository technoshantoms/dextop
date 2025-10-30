<template>
  <div class="loader-wrapper" v-if="showLoader">
    <div class="loader"></div>
  </div>
  <RouterView />
</template>
<script setup lang="ts">
import { ref, watch, onUnmounted, onMounted } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import { useProducts } from '@/store/products'
import { useBlockchain } from '@/xbts/composables/useBlockchain';
import { storeToRefs } from 'pinia'

const { connect } = useBlockchain();

const showLoader = ref<boolean>(false)
const router = useRouter()
let timeoutId: number | undefined
const store = useProducts()
const { productItem } = storeToRefs(store)
const { upload } = store

function saveCartToLocalStorage() {
  const cartData = JSON.stringify(productItem.value.cart || [])
  localStorage.setItem('cart', cartData)
}

onMounted(() => {
  connect(); // <--- Вот здесь мы инициируем подключение
  const storedCart = localStorage.getItem('cart')
  const cartData = storedCart ? JSON.parse(storedCart) : []
  upload(cartData)
  window.addEventListener('beforeunload', saveCartToLocalStorage)
})

onUnmounted(() => {
  if (timeoutId) clearTimeout(timeoutId)
  window.removeEventListener('beforeunload', saveCartToLocalStorage)
})

watch(
  () => router,
  () => {
    showLoader.value = true
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = window.setTimeout(() => {
      showLoader.value = false
    }, 2000)
  },
  { deep: true }
)
</script>
