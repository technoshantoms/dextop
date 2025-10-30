// Типизация для объекта ноды
interface NodeLocation {
  translate: string
}

interface Node {
  url: string
  location: string | NodeLocation
  region?: string
  country?: string
  operator?: string
  contact?: string
}

// Список нод, взятый из старого проекта
export const WS_NODE_LIST: Node[] = [
  {
    url: 'ws://192.168.31.56:8090',
    location: 'Locally Main',
  },
  {
    url: 'wss://dex.iobanker.com/ws',
    region: 'Western Europe',
    country: 'Germany',
    location: 'Frankfurt',
    operator: 'Witness: iobanker-core',
    contact: 'email:admin@iobanker.com',
  },
  {
    url: 'wss://public.xbts.io/ws',
    region: 'Western Europe',
    country: 'Germany',
    location: 'Nuremberg',
    operator: 'Witness: xbtsio-wallet',
    contact: 'telegram: xbtsio',
  },
  {
    url: 'wss://cloud.xbts.io/ws',
    region: 'Northern America',
    country: 'U.S.A.',
    location: 'VG, Ashburn',
    operator: 'Witness: xbtsio-wallet',
    contact: 'telegram: xbtsio',
  },
  {
    url: 'wss://node.xbts.io/ws',
    region: 'Western Europe',
    country: 'Germany',
    location: 'Falkenstein',
    operator: 'Witness: xbtsio-wallet',
    contact: 'telegram: xbtsio',
  },
]
