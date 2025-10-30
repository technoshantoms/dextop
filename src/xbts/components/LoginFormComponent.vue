
<template>
  <div class="login-main">
    <form class="theme-form" novalidate @submit.prevent="onLoginSubmit">
      <h2 class="text-center">Вход в аккаунт</h2>
      <p class="text-center">Введите имя аккаунта и пароль/ключ</p>
      
      <div class="form-group">
        <label class="col-form-label">Имя аккаунта</label>
        <input
          class="form-control"
          type="text"
          v-model="accountName"
          placeholder="your-account-name"
          required
          :disabled="loading"
        />
      </div>

      <div class="form-group">
        <label class="col-form-label">Пароль или приватный ключ</label>
        <div class="form-input position-relative">
          <input
            class="form-control"
            :type="passwordFieldType"
            v-model="passwordOrKey"
            required
            placeholder="*********"
            :disabled="loading" />
          <div class="show-hide">
            <span :class="passwordFieldType == 'password' ? 'show' : ''" @click="showPassword"> </span>
          </div>
        </div>
      </div>

      <div class="form-group mb-0">
        <div class="text-end mt-3">
          <button class="btn btn-primary btn-block w-100 text-white" type="submit" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            {{ loading ? 'Проверка...' : 'Войти' }}
          </button>
        </div>
      </div>

      <p class="mt-4 mb-0 text-center">
        Еще нет аккаунта?
        <router-link to="/auth/register" class="ms-2">Создать аккаунт</router-link>
      </p>
    </form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth';

const accountName = ref('');
const passwordOrKey = ref('');
const passwordFieldType = ref('password');
const loading = ref(false);
const router = useRouter();

const authStore = useAuthStore();

const onLoginSubmit = async () => {
  if (!accountName.value || !passwordOrKey.value) {
    alert('Пожалуйста, введите имя аккаунта и пароль/ключ.');
    return;
  }

  loading.value = true;
  const result = await authStore.login(accountName.value, passwordOrKey.value);
  loading.value = false;

  if (result.success) {
    router.push('/xbts/portfolio');
  } else {
    alert(`Ошибка входа: ${result.message}`);
  }
};

const showPassword = () => {
  passwordFieldType.value = passwordFieldType.value === 'password' ? 'text' : 'password';
};
</script>
