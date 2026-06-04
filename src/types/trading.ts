export interface MarketSymbol {
  symbol: string
  name:   string
  type:   'forex' | 'commodity' | 'crypto' | 'index'
}

export interface PriceData {
  symbol:        string
  price:         number
  change:        number
  changePercent: number
  direction:     'up' | 'down' | 'flat'
}

export interface OHLCV {
  time:   number
  open:   number
  high:   number
  low:    number
  close:  number
  volume: number
}

export interface OrderBook {
  bids: Array<{ price: number; size: number }>
  asks: Array<{ price: number; size: number }>
}

export interface Trade {
  id:        string
  symbol:    string
  side:      'buy' | 'sell'
  price:     number
  quantity:  number
  timestamp: string
}

export interface Order {
  id:          string
  symbol:      string
  side:        'buy' | 'sell'
  type:        'market' | 'limit' | 'stop'
  price?:      number
  stopPrice?:  number
  quantity:    number
  status:      'pending' | 'filled' | 'cancelled' | 'partial'
  createdAt:   string
}

export interface Position {
  symbol:        string
  side:          'long' | 'short'
  quantity:      number
  entryPrice:    number
  currentPrice:  number
  unrealizedPnl: number
  openedAt:      string
}

export interface Portfolio {
  totalValue:   number
  cashBalance:  number
  positions:    Position[]
  dailyPnl:     number
  totalPnl:     number
}

export interface TickerItem {
  symbol:        string
  price:         number
  change:        number
  changePercent: number
  direction:     'up' | 'down' | 'flat'
}

export type IframeMessageType =
  | 'PRICE_UPDATE'
  | 'ORDER_PLACED'
  | 'CHART_READY'
  | 'WIDGET_LOADED'
  | string

export interface IframeMessage {
  type:    IframeMessageType
  payload: unknown
}
