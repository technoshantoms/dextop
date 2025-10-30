
<template>
  <div class="row m-0">
    <div class="col-12 p-0">
      <div class="login-card login-dark">
        <div>
          <div>
            <router-link to="/" class="logo">
              <img class="img-fluid for-light" :src="getImages('logo/logo.png')" alt="logo" />
              <img
                class="img-fluid for-dark m-auto"
                :src="getImages('logo/dark-logo.png')"
                alt="logo"
              />
            </router-link>
          </div>
          <LoginFormComponent />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { defineAsyncComponent } from 'vue';
import { getImages } from '@/composables/common/getImages';

const LoginFormComponent = defineAsyncComponent(() => import('@/xbts/components/LoginFormComponent.vue'));
</script>
