
import { ref } from 'vue';
import { Apis } from 'bitsharesjs-ws';
import { ChainStore, FetchChain } from 'bitsharesjs';
import { WS_NODE_LIST } from '@/xbts/api/nodes';

// Состояние для хранения статуса подключения и инстанса API
const connectionStatus = ref('disconnected');

export function useBlockchain() {

  // Функция для подключения к ноде
  const connect = async () => {
    if (connectionStatus.value === 'connected') return;
    connectionStatus.value = 'connecting';
    console.log('Попытка подключения к нодам Bitshares...');

    for (const node of WS_NODE_LIST) {
      if (node.url.includes('fake.automatic-selection.com')) continue;

      try {
        await Apis.instance(node.url, true).init_promise;
        await ChainStore.init();
        console.log(`Успешное подключение к ${node.url}`);
        connectionStatus.value = 'connected';
        return;
      } catch (error) {
        console.warn(`Не удалось подключиться к ${node.url}, пробую следующую...`);
        Apis.close();
      }
    }

    console.error('Не удалось подключиться ни к одной ноде Bitshares.');
    connectionStatus.value = 'error';
  };

  const getBalances = async (accountId) => {
    if (connectionStatus.value !== 'connected') {
      await connect();
    }
    if (connectionStatus.value !== 'connected') {
      return [];
    }

    try {
      const account = await FetchChain('getAccount', accountId);
      if (!account) return [];

      const rawBalances = account.get('balances');
      if (!rawBalances) return [];

      const balancePromises = Object.keys(rawBalances.toJS()).map(async (assetId) => {
        const balanceObjectId = rawBalances.get(assetId);
        const balanceObject = await FetchChain('getObject', balanceObjectId);
        return balanceObject;
      });

      const fetchedBalanceObjects = await Promise.all(balancePromises);

      const assets = await Promise.all(fetchedBalanceObjects.map(b => FetchChain('getAsset', b.get('asset_id'))));
      
      return fetchedBalanceObjects.map((balanceObject, index) => {
        const asset = assets[index];
        const amount = balanceObject.get('balance');
        const precision = Math.pow(10, asset.get('precision'));
        return {
          asset_id: asset.get('id'),
          symbol: asset.get('symbol'),
          amount: amount / precision,
        };
      });

    } catch (error) {
      console.error('Ошибка получения балансов:', error);
      return [];
    }
  };

  return {
    connectionStatus,
    connect,
    getBalances
  };
}
