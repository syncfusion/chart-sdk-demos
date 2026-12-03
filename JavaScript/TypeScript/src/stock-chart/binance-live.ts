
import { loadCultureFiles } from '../common/culture-loader';
import {
    StockChart,
    DateTime,
    Export,
    Crosshair,
    CandleSeries,
    LastValueLabel,
    IStockChartEventArgs
} from '@syncfusion/ej2-charts';
import { loadStockChartTheme } from './theme-color';

StockChart.Inject(DateTime, Export, Crosshair, CandleSeries, LastValueLabel);

/*
 * =====================================================
 * TYPES
 * =====================================================
 *
 * Strongly typed interfaces used throughout the sample.
 * `any` is intentionally avoided so every value flowing
 * into the Syncfusion StockChart is checked at compile time.
 */

/**
 * One OHLCV candle produced either by the historical
 * Binance /klines call or aggregated from live trades.
 */
interface CandleData {
    x: Date;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}

/**
 * One normalized Binance aggregate trade coming from the
 * `btcusdt@aggTrade` WebSocket stream.
 */
interface TradeData {
    tradeId: number;
    timestamp: number;
    price: number;
    quantity: number;
}

/**
 * A single row returned by the Binance /klines REST API.
 *
 *     [
 *         [openTime, open, high, low, close, volume, closeTime, ...]
 *     ]
 *
 * Only the indices we actually read are typed; the rest
 * is left as a tuple of unknown values.
 */
type BinanceKlineRow = [number, string, string, string, string, string, ...unknown[]];

/**
 * `a` => aggregate trade id
 * `T` => trade timestamp (ms)
 * `p` => price
 * `q` => quantity
 * `e` => event type (must equal "aggTrade")
 */
interface BinanceAggTradeMessage {
    e: string;
    a: number;
    T: number;
    p: string;
    q: string;
}

/*
 * =====================================================
 * CONFIGURATION
 * =====================================================
 */

const SYMBOL: string = 'BTCUSDT';

/*
 * Historical data uses one-minute candles.
 * Each trade between 10:30:00.000 and 10:30:59.999
 * belongs to the candle whose x = 10:30:00.000.
 */
const HISTORICAL_INTERVAL: string = '1m';

/*
 * Width of a one-minute candle in milliseconds.
 */
const CANDLE_INTERVAL_MS: number = 60 * 1000;

/*
 * One hour in milliseconds - the rolling window length
 * applied after every new live minute.
 */
const ONE_HOUR_MS: number = 60 * 60 * 1000;

/*
 * One hour contains 60 one-minute candles.
 */
const MAX_CANDLES: number = 60;

/*
 * Binance public REST URL.
 */
const REST_URL: string = 'https://data-api.binance.vision/api/v3/klines';

/*
 * Binance aggregate-trade WebSocket.
 * Multiple trades may arrive during the same minute.
 */
const SOCKET_URL: string =
    'wss://stream.binance.com:9443/ws/' +
    SYMBOL.toLowerCase() +
    '@aggTrade';

/*
 * Animation duration (ms) for setData - applied to the
 * current, in-progress candle.
 */
const UPDATE_ANIMATION_DURATION: number = 300;

/*
 * Animation duration (ms) for addPoint - applied to a
 * freshly minted one-minute candle.
 */
const ADD_ANIMATION_DURATION: number = 300;

/*
 * Reconnect delay (ms) when the WebSocket drops.
 */
const RECONNECT_DELAY_MS: number = 3000;

/*
 * =====================================================
 * APPLICATION STATE
 * =====================================================
 */

let stockData: CandleData[] = [];
let stockChart: StockChart | null = null;

let socket: WebSocket | null = null;
let reconnectTimer: number | null = null;
let isPageClosing: boolean = false;

/*
 * Used to ignore duplicate aggregate trade messages
 * (Binance may re-deliver the latest trade after a
 * brief disconnect).
 */
let lastProcessedTradeId: number | null = null;

/*
 * =====================================================
 * HTML ELEMENT IDS
 * =====================================================
 *
 * Lookups happen inside each helper, not at module-load
 * time. The sample browser can inject the control section
 * after the TS module is evaluated, so a reference captured
 * at module load would point to a detached node and the
 * update would silently no-op.
 */

const ELEMENT_IDS = {
    connectionStatus: 'connection-status',
    candleStatus: 'candle-status',
    candleTime: 'candle-time',
    openValue: 'open-value',
    highValue: 'high-value',
    lowValue: 'low-value',
    closeValue: 'close-value',
    volumeValue: 'volume-value'
} as const;

/*
 * =====================================================
 * DISPLAY HELPERS
 * =====================================================
 */

function setElementValue(elementId: string, value: string): void {
    const el: HTMLElement | null = document.getElementById(elementId);
    if (el) {
        el.textContent = value;
    }
}

function updateConnectionStatus(message: string, statusClass: string): void {
    const el: HTMLElement | null = document.getElementById(ELEMENT_IDS.connectionStatus);
    if (!el) {
        return;
    }
    el.textContent = message;
    el.className = 'connection-status ' + statusClass;
}

function updateMarketValues(candle: CandleData | null, status: string): void {
    if (!candle) {
        return;
    }
    setElementValue(
        ELEMENT_IDS.candleTime,
        candle.x.toLocaleString()
    );
    setElementValue(
        ELEMENT_IDS.openValue,
        candle.open.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.highValue,
        candle.high.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.lowValue,
        candle.low.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.closeValue,
        candle.close.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.volumeValue,
        candle.volume.toFixed(8)
    );
    setElementValue(
        ELEMENT_IDS.candleStatus,
        status
    );
}

/*
 * =====================================================
 * CANDLE HELPERS
 * =====================================================
 */

/**
 * Bucket a millisecond timestamp to the start of its UTC minute.
 *
 * Examples:
 *  10:30:05 -> 10:30:00
 *  10:30:17 -> 10:30:00
 *  10:30:42 -> 10:30:00
 *  10:30:59 -> 10:30:00
 *  10:31:00 -> 10:31:00
 */
function getCandleStart(timestamp: number): number {
    return Math.floor(timestamp / CANDLE_INTERVAL_MS) * CANDLE_INTERVAL_MS;
}

/**
 * First trade received in a new UTC minute.
 * The first trade price becomes open, high, low and close.
 */
function createCandleFromTrade(trade: TradeData): CandleData {
    const candleStart: number = getCandleStart(trade.timestamp);
    return {
        x: new Date(candleStart),
        open: trade.price,
        high: trade.price,
        low: trade.price,
        close: trade.price,
        volume: trade.quantity
    };
}

/**
 * Another trade inside the same UTC minute.
 * Open is preserved, close becomes the latest price, and
 * high / low are extended only when the new price is more
 * extreme than the current values.
 */
function updateCandleFromTrade(currentCandle: CandleData, trade: TradeData): CandleData {
    return {
        x: currentCandle.x,
        open: currentCandle.open,
        high: Math.max(currentCandle.high, trade.price),
        low: Math.min(currentCandle.low, trade.price),
        close: trade.price,
        volume: currentCandle.volume + trade.quantity
    };
}

/**
 * Map one Binance historical kline row to CandleData.
 */
function mapHistoricalKline(kline: BinanceKlineRow): CandleData {
    return {
        x: new Date(Number(kline[0])),
        open: Number(kline[1]),
        high: Number(kline[2]),
        low: Number(kline[3]),
        close: Number(kline[4]),
        volume: Number(kline[5])
    };
}

function isValidCandle(candle: CandleData | null | undefined): candle is CandleData {
    return !!candle &&
        candle.x instanceof Date &&
        !isNaN(candle.x.getTime()) &&
        isFinite(candle.open) &&
        isFinite(candle.high) &&
        isFinite(candle.low) &&
        isFinite(candle.close) &&
        isFinite(candle.volume);
}

function removeDuplicateCandles(candles: CandleData[]): CandleData[] {
    const map: { [ms: string]: CandleData } = {};
    candles.forEach((c: CandleData): void => {
        map[c.x.getTime()] = c;
    });
    return Object.keys(map)
        .map((k: string): CandleData => map[k])
        .sort((a: CandleData, b: CandleData): number => a.x.getTime() - b.x.getTime());
}

/*
 * =====================================================
 * HISTORICAL DATA
 * =====================================================
 */

/**
 * Loads the previous one hour of historical one-minute candles.
 * Returns a promise so initialization can chain the chart
 * creation step after the data is in place.
 */
function loadHistoricalData(): Promise<void> {
    const endTime: number = Date.now();
    const startTime: number = endTime - ONE_HOUR_MS;

    const url: string =
        REST_URL +
        '?symbol=' + encodeURIComponent(SYMBOL) +
        '&interval=' + encodeURIComponent(HISTORICAL_INTERVAL) +
        '&startTime=' + startTime +
        '&endTime=' + endTime +
        '&limit=1000';

    updateConnectionStatus(
        'Loading previous one-hour data...',
        'connecting'
    );
    console.log('Historical URL:', url);

    return fetch(url)
        .then((response: Response): Promise<BinanceKlineRow[]> => {
            if (!response.ok) {
                throw new Error(
                    'Historical request failed: ' +
                    response.status + ' ' + response.statusText
                );
            }
            return response.json() as Promise<BinanceKlineRow[]>;
        })
        .then((result: BinanceKlineRow[]): void => {
            if (!Array.isArray(result)) {
                throw new Error('Unexpected historical response.');
            }

            stockData = result
                .map(mapHistoricalKline)
                .filter(isValidCandle)
                .filter((candle: CandleData): boolean => {
                    const time: number = candle.x.getTime();
                    return time >= startTime && time <= endTime;
                });

            stockData = removeDuplicateCandles(stockData);

            /*
             * Keep up to 60 one-minute candles.
             */
            stockData = stockData.slice(-MAX_CANDLES);

            if (!stockData.length) {
                throw new Error('No historical data was returned.');
            }

            updateMarketValues(
                stockData[stockData.length - 1],
                'Historical candle loaded'
            );
            console.log('Historical candle count:', stockData.length);
        });
}

/*
 * =====================================================
 * STOCK CHART
 * =====================================================
 */

function createStockChart(): void {
    stockChart = new StockChart({
        chartArea: { border: { width: 0 } },
        title: 'Bitcoin / USDT - Live Market Chart',
        primaryXAxis: {
            valueType: 'DateTime',
            lineStyle: { color: 'transparent' },
            labelFormat: 'HH:mm',
            majorGridLines: { width: 0 },
            crosshairTooltip: { enable: false }
        },
        primaryYAxis: {
            labelPosition: 'Outside',
            majorGridLines: { width: 0.5 },
            lineStyle: { color: 'transparent' },
            majorTickLines: { color: 'transparent', height: 0 },
            crosshairTooltip: { enable: false }
        },
        crosshair: { enable: false },
        tooltip: { enable: false, shared: false },
        theme: 'Bootstrap5',
        series: [
            {
                dataSource: stockData.slice(),
                type: 'Candle',
                xName: 'x',
                open: 'open',
                high: 'high',
                low: 'low',
                close: 'close',
                volume: 'volume',
                name: SYMBOL,
                bullFillColor: '#26a69a',
                bearFillColor: '#ef5350',
                enableSolidCandles: true,
                border: { width: 1, color: 'Black' },
                lastValueLabel: {
                    enable: true,
                    background: 'Black',
                    dashArray: '3,2',
                    lineWidth: 0.5,
                    font: { size: '10px' }
                }
            }
        ],
        /*
         * Hide unrelated selector items.
         */
        seriesType: [],
        indicatorType: [],
        trendlineType: [],
        /*
         * All buttons use the same one-minute candle data.
         * Only the visible range changes.
         */
        periods: [
            { text: '15 Min', interval: 15, intervalType: 'Minutes', selected: true },
            { text: '30 Min', interval: 30, intervalType: 'Minutes' },
            { text: '1 Hr',   interval: 60, intervalType: 'Minutes' }
        ],
        enableCustomRange: false,
        load: (args: IStockChartEventArgs): void => {
          
        }
    });
    stockChart.appendTo('#stockChart');
}

/*
 * =====================================================
 * SERIES LOOKUP
 * =====================================================
 *
 * setData and addPoint live on the underlying Candle
 * series. Tries the StockChart series first, then falls
 * back to the internal Chart series for older builds.
 */
function getCandleSeries(): CandleSeries | null {
    if (
        stockChart &&
        (stockChart as any).series &&
        (stockChart as any).series.length
    ) {
        return (stockChart as any).series[0] as CandleSeries;
    }
    if (
        stockChart &&
        (stockChart as any).chart &&
        (stockChart as any).chart.series &&
        (stockChart as any).chart.series.length
    ) {
        return (stockChart as any).chart.series[0] as CandleSeries;
    }
    return null;
}

/*
 * =====================================================
 * SYNCSFUSION DATA UPDATES
 * =====================================================
 */

/*
 * Same x value (in-progress candle):
 * use setData to replace the active candle in place.
 *
 * setData() is the right call here because the candle
 * timestamp already exists and only OHLC values change.
 */
function updateCurrentPoint(candle: CandleData): void {
    const series: CandleSeries | null = getCandleSeries();
    if (!series) {
        console.warn('Candle series is not ready.');
        return;
    }
    (series as any).setData(candle, UPDATE_ANIMATION_DURATION);
}

/*
 * New x value (first trade of a new minute):
 * use addPoint to append a new candle.
 *
 * addPoint() is the right call here because a new
 * candle needs to be appended to the series.
 */
function addNewPoint(candle: CandleData): void {
    const series: CandleSeries | null = getCandleSeries();
    if (!series) {
        console.warn('Candle series is not ready.');
        return;
    }
    (series as any).addPoint(candle, ADD_ANIMATION_DURATION);
}

/**
 * Keep only the latest one hour.
 * Evicts candles older than (latest - ONE_HOUR_MS) and
 * caps the array at MAX_CANDLES entries.
 */
function trimOldCandles(): void {
    if (!stockData.length) {
        return;
    }
    const latestTime: number = stockData[stockData.length - 1].x.getTime();
    const minimumTime: number = latestTime - ONE_HOUR_MS;
    while (stockData.length && stockData[0].x.getTime() < minimumTime) {
        stockData.shift();
    }
    while (stockData.length > MAX_CANDLES) {
        stockData.shift();
    }
}

/*
 * =====================================================
 * LIVE TRADE PROCESSING
 * =====================================================
 */

function processLiveTrade(trade: TradeData): void {
    if (
        !trade ||
        !isFinite(trade.timestamp) ||
        !isFinite(trade.price) ||
        !isFinite(trade.quantity)
    ) {
        console.warn('Invalid trade:', trade);
        return;
    }

    /*
     * Ignore an exact duplicate aggregate trade message.
     */
    if (trade.tradeId === lastProcessedTradeId) {
        return;
    }
    lastProcessedTradeId = trade.tradeId;

    /*
     * Convert the exact trade timestamp into the opening
     * timestamp of the corresponding minute.
     */
    const incomingCandleTime: number = getCandleStart(trade.timestamp);

    /*
     * When no data exists yet, create the first point.
     */
    if (!stockData.length) {
        const firstCandle: CandleData = createCandleFromTrade(trade);
        stockData.push(firstCandle);
        addNewPoint(firstCandle);
        updateMarketValues(firstCandle, 'New candle');
        return;
    }

    const lastIndex: number = stockData.length - 1;
    const lastCandle: CandleData = stockData[lastIndex];
    const lastCandleTime: number = lastCandle.x.getTime();

    /*
     * -------------------------------------------------
     * SAME MINUTE
     * -------------------------------------------------
     *
     * Last candle x = 10:30:00
     * Trade time     = 10:30:42
     * Trade bucket   = 10:30:00
     *
     * Therefore: setData() is used because the candle
     * timestamp already exists and only OHLC values
     * are changing.
     */
    if (incomingCandleTime === lastCandleTime) {
        const updatedCandle: CandleData = updateCandleFromTrade(lastCandle, trade);
        stockData[lastIndex] = updatedCandle;
        updateCurrentPoint(updatedCandle);
        updateMarketValues(updatedCandle, 'Live candle updated');
        console.log('Same minute, setData:', {
            tradeTime: new Date(trade.timestamp),
            candle: updatedCandle
        });
        return;
    }

    /*
     * -------------------------------------------------
     * NEW MINUTE
     * -------------------------------------------------
     *
     * Last candle x = 10:30:00
     * Trade time     = 10:31:00
     * Trade bucket   = 10:31:00
     *
     * Therefore: addPoint() is used because a new candle
     * needs to be appended to the series.
     */
    if (incomingCandleTime > lastCandleTime) {
        const newCandle: CandleData = createCandleFromTrade(trade);
        stockData.push(newCandle);
        addNewPoint(newCandle);
        trimOldCandles();
        updateMarketValues(newCandle, 'New live candle');
        console.log('New minute, addPoint:', {
            tradeTime: new Date(trade.timestamp),
            candle: newCandle
        });
        return;
    }

    /* Older trade ignored. */
    console.log('Older trade ignored:', new Date(trade.timestamp));
}

/*
 * =====================================================
 * WEBSOCKET
 * =====================================================
 */

function connectWebSocket(): void {
    if (isPageClosing) {
        return;
    }
    if (
        socket &&
        (socket.readyState === WebSocket.OPEN ||
         socket.readyState === WebSocket.CONNECTING)
    ) {
        return;
    }

    updateConnectionStatus(
        'Connecting to Binance live trades...',
        'connecting'
    );
    console.log('WebSocket URL:', SOCKET_URL);

    socket = new WebSocket(SOCKET_URL);

    socket.onopen = (): void => {
        updateConnectionStatus(
            'Connected: ' + SYMBOL + ' live trades',
            'connected'
        );
        console.log('Binance aggregate-trade WebSocket connected.');
    };

    socket.onmessage = (event: MessageEvent): void => {
        try {
            const message: BinanceAggTradeMessage = JSON.parse(event.data) as BinanceAggTradeMessage;
            if (message.e !== 'aggTrade') {
                return;
            }
            /*
             * Binance field mapping:
             *  a = aggregate trade ID
             *  T = trade timestamp
             *  p = trade price
             *  q = trade quantity
             */
            const trade: TradeData = {
                tradeId: Number(message.a),
                timestamp: Number(message.T),
                price: Number(message.p),
                quantity: Number(message.q)
            };
            processLiveTrade(trade);
        } catch (error) {
            console.error('Unable to process WebSocket data:', error);
        }
    };

    socket.onerror = (event: Event): void => {
        console.error('Binance WebSocket error:', event);
        updateConnectionStatus(
            'Binance WebSocket error',
            'error'
        );
    };

    socket.onclose = (): void => {
        socket = null;
        if (isPageClosing) {
            return;
        }
        updateConnectionStatus(
            'Connection closed. Reconnecting...',
            'error'
        );
        if (reconnectTimer !== null) {
            window.clearTimeout(reconnectTimer);
        }
        reconnectTimer = window.setTimeout(connectWebSocket, RECONNECT_DELAY_MS);
    };
}

/*
 * =====================================================
 * INITIALIZATION
 * =====================================================
 */

function initialize(): void {
    loadHistoricalData()
        .then((): void => {
            /*
             * Historical data must be loaded before
             * creating the StockChart - the series is
             * bound to that array.
             */
            createStockChart();

            connectWebSocket();
        })
        .catch((error: unknown): void => {
            console.error('Initialization failed:', error);
            updateConnectionStatus(
                error instanceof Error ? error.message : 'Initialization failed',
                'error'
            );
        });
}

/*
 * =====================================================
 * CLEANUP
 * =====================================================
 */

window.addEventListener('beforeunload', (): void => {
    isPageClosing = true;
    if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
    if (socket) {
        socket.onclose = null;
        socket.close();
        socket = null;
    }
});

/*
 * =====================================================
 * SAMPLE ENTRY
 * =====================================================
 */

(window as any).default = (): void => {
    loadCultureFiles();
    initialize();
};

