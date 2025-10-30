
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useBlockchain } from '@/xbts/composables/useBlockchain';
import { FetchChain, PrivateKey, key } from 'bitsharesjs';

const { connect, connectionStatus } = useBlockchain();

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as any | null,
    privateKey: null as string | null, // TODO: Handle this securely
    isAuthenticated: false,
  }),

  actions: {
    async login(accountName, passwordOrKey) {
      if (connectionStatus.value !== 'connected') {
        await connect();
      }

      if (connectionStatus.value !== 'connected') {
        return { success: false, message: 'Не удалось подключиться к сети Bitshares.' };
      }

      try {
        const account = await FetchChain('getAccount', accountName);
        if (!account) {
          return { success: false, message: 'Аккаунт не найден.' };
        }

        const activeAuth = account.get('active');
        if (!activeAuth) {
          return { success: false, message: 'Аккаунт не имеет активного разрешения.' };
        }
        const keyAuths = activeAuth.get('key_auths');
        if (!keyAuths || keyAuths.size === 0) {
          return { success: false, message: 'Активное разрешение аккаунта не содержит ключей.' };
        }
        const activeKey = keyAuths.get(0).get(0);
        let hasPermission = false;
        let pKey: PrivateKey | null = null;

        try {
          pKey = PrivateKey.fromWif(passwordOrKey);
          const publicKeyFromKey = pKey.toPublicKey().toString();
          if (publicKeyFromKey === activeKey) {
            hasPermission = true;
          }
        } catch (e) {
          const roles = ['active', 'owner', 'memo'];
          for (const role of roles) {
              const privateKeyFromPassword = key.get_brainPrivateKey(passwordOrKey, 1);
              const publicKeyFromPassword = privateKeyFromPassword.toPublicKey().toString();
              const accountRoleAuth = account.get(role);
              if (accountRoleAuth && accountRoleAuth.get('key_auths') && accountRoleAuth.get('key_auths').size > 0 && publicKeyFromPassword === accountRoleAuth.get('key_auths').get(0).get(0)) {
                  hasPermission = true;
                  pKey = privateKeyFromPassword;
                  break;
              }
          }
        }

        if (hasPermission && pKey) {
          const userData = account.toJS();
          localStorage.setItem('user', JSON.stringify(userData));
          this.user = userData;
          this.isAuthenticated = true;
          this.privateKey = pKey.toWif();
          console.log('Вход успешен для аккаунта:', accountName);
          return { success: true, message: 'Вход успешен!', account };
        } else {
          return { success: false, message: 'Неверный пароль или ключ.' };
        }
      } catch (error) {
        console.error('Ошибка входа:', error);
        return { success: false, message: 'Произошла ошибка при входе.' };
      }
    },

    async register(accountName, brainKey) {
      const faucetUrl = 'https://faucet.bitshares.eu/onboarding/api/v1/accounts';

      const ownerKey = key.get_brainPrivateKey(brainKey, 0).toPublicKey().toString();
      const activeKey = key.get_brainPrivateKey(brainKey, 1).toPublicKey().toString();

      const requestBody = {
        account: {
          name: accountName,
          owner_key: ownerKey,
          active_key: activeKey,
          memo_key: activeKey, // Often the same as active key
          refcode: null,
          referrer: null
        }
      };

      try {
        const response = await fetch(faucetUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody)
        });

        const result = await response.json();

        if (response.ok && result && !result.error) {
          return { success: true, message: 'Аккаунт успешно создан!' };
        } else {
          const errorMessage = result.error?.message || 'Неизвестная ошибка faucet API';
          console.error('Ошибка регистрации через faucet:', result);
          return { success: false, message: `Ошибка регистрации: ${errorMessage}` };
        }
      } catch (error) {
        console.error('Сетевая ошибка при регистрации:', error);
        return { success: false, message: 'Произошла сетевая ошибка при регистрации.' };
      }
    },

    logout() {
      localStorage.removeItem('user');
      this.user = null;
      this.isAuthenticated = false;
      this.privateKey = null;
    },

    checkUser() {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        this.user = JSON.parse(storedUser);
        this.isAuthenticated = true;
      }
    },
  },
});
