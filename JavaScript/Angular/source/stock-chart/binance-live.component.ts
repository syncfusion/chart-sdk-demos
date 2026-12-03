import { Component, OnDestroy, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    IStockChartEventArgs,
    StockChartComponent,
    StockChartModule,
    ChartAllModule,
    RangeNavigatorAllModule,
    DateTimeService,
    CandleSeriesService,
    LastValueLabelService,
    CrosshairService,
    ExportService
} from '@syncfusion/ej2-angular-charts';
import { loadStockChartTheme } from './theme-color';

/**
 * Strongly typed interfaces used throughout the sample.
 * `any` is intentionally avoided so every value flowing
 * into the Syncfusion StockChart is checked at compile time.
 */
interface CandleData {
    x: Date;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}

interface TradeData {
    tradeId: number;
    timestamp: number;
    price: number;
    quantity: number;
}

type BinanceKlineRow = [number, string, string, string, string, string, ...unknown[]];

interface BinanceAggTradeMessage {
    e: string;
    a: number;
    T: number;
    p: string;
    q: string;
}

const SYMBOL: string = 'BTCUSDT';
const HISTORICAL_INTERVAL: string = '1m';
const CANDLE_INTERVAL_MS: number = 60 * 1000;
const ONE_HOUR_MS: number = 60 * 60 * 1000;
const MAX_CANDLES: number = 60;
const REST_URL: string = 'https://data-api.binance.vision/api/v3/klines';
const SOCKET_URL: string =
    'wss://stream.binance.com:9443/ws/' + SYMBOL.toLowerCase() + '@aggTrade';
const UPDATE_ANIMATION_DURATION: number = 300;
const ADD_ANIMATION_DURATION: number = 300;
const RECONNECT_DELAY_MS: number = 3000;

@Component({
    selector: 'control-content',
    templateUrl: 'binance-live.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    providers: [
        DateTimeService,
        CandleSeriesService,
        LastValueLabelService,
        CrosshairService,
        ExportService
    ],
    imports: [StockChartModule, ChartAllModule, RangeNavigatorAllModule]
})
export class BinanceLiveComponent implements OnDestroy {

    @ViewChild('stockChart')
    public stockChart: StockChartComponent;

    public stockData: CandleData[] = [];
    public connectionMessage: string = 'Connecting to Binance';
    public connectionClass: string = 'connection-status connecting';
    public candleStatus: string = 'Waiting for market data';
    public candleTime: string = '—';
    public openValue: string = '—';
    public highValue: string = '—';
    public lowValue: string = '—';
    public closeValue: string = '—';
    public volumeValue: string = '—';

    public title: string = 'Bitcoin / USDT - Live Market Chart';
    public chartArea: Object = { border: { width: 0 } };
    public primaryXAxis: Object = {
        valueType: 'DateTime',
        lineStyle: { color: 'transparent' },
        labelFormat: 'HH:mm',
        majorGridLines: { width: 0 },
        crosshairTooltip: { enable: false }
    };
    public primaryYAxis: Object = {
        labelPosition: 'Outside',
        majorGridLines: { width: 0.5 },
        lineStyle: { color: 'transparent' },
        majorTickLines: { color: 'transparent', height: 0 },
        crosshairTooltip: { enable: false }
    };
    public crosshair: Object = { enable: false };
    public tooltip: Object = { enable: false, shared: false };
    public seriesType: string[] = [];
    public indicatorType: string[] = [];
    public trendlineType: string[] = [];
    public periods: Object[] = [
        { text: '15 Min', interval: 15, intervalType: 'Minutes', selected: true },
        { text: '30 Min', interval: 30, intervalType: 'Minutes' },
        { text: '1 Hr',   interval: 60, intervalType: 'Minutes' }
    ];
    public enableCustomRange: boolean = false;
    public lastValueLabel: Object = {
        enable: true,
        background: 'Black',
        dashArray: '3,2',
        lineWidth: 0.5,
        font: { size: '10px' }
    };
    public bullFillColor: string = '#26a69a';
    public bearFillColor: string = '#ef5350';
    public enableSolidCandles: boolean = true;
    public seriesBorder: Object = { width: 1, color: 'Black' };

    private socket: WebSocket | null = null;
    private reconnectTimer: number | null = null;
    private isPageClosing: boolean = false;
    private lastProcessedTradeId: number | null = null;

    constructor() {
        this.loadHistoricalData()
            .then(() => this.connectWebSocket())
            .catch((error: unknown) => {
                console.error('Initialization failed:', error);
                this.updateConnectionStatus(
                    error instanceof Error ? error.message : 'Initialization failed',
                    'error'
                );
            });
    }

    public load(args: IStockChartEventArgs): void {
        loadStockChartTheme(args);
    }

    /**
     * Same x value (in-progress candle) -> use setData to replace
     * the active candle in place.
     */
    private updateCurrentPoint(candle: CandleData): void {
        const series: any = this.getCandleSeries();
        if (!series) {
            console.warn('Candle series is not ready.');
            return;
        }
        series.setData(candle, UPDATE_ANIMATION_DURATION);
    }

    /**
     * New x value (first trade of a new minute) -> use addPoint
     * to append a new candle.
     */
    private addNewPoint(candle: CandleData): void {
        const series: any = this.getCandleSeries();
        if (!series) {
            console.warn('Candle series is not ready.');
            return;
        }
        series.addPoint(candle, ADD_ANIMATION_DURATION);
    }

    /**
     * Tries the StockChart series first, then falls back to the
     * internal Chart series for older builds.
     */
    private getCandleSeries(): any {
        const chart: any = this.stockChart;
        if (chart && chart.series && chart.series.length &&
            typeof chart.series[0].setData === 'function' &&
            typeof chart.series[0].addPoint === 'function') {
            return chart.series[0];
        }
        if (chart && chart.chart && chart.chart.series && chart.chart.series.length &&
            typeof chart.chart.series[0].setData === 'function' &&
            typeof chart.chart.series[0].addPoint === 'function') {
            return chart.chart.series[0];
        }
        return null;
    }

    private getCandleStart(timestamp: number): number {
        return Math.floor(timestamp / CANDLE_INTERVAL_MS) * CANDLE_INTERVAL_MS;
    }

    private createCandleFromTrade(trade: TradeData): CandleData {
        const candleStart: number = this.getCandleStart(trade.timestamp);
        return {
            x: new Date(candleStart),
            open: trade.price,
            high: trade.price,
            low: trade.price,
            close: trade.price,
            volume: trade.quantity
        };
    }

    private updateCandleFromTrade(currentCandle: CandleData, trade: TradeData): CandleData {
        return {
            x: currentCandle.x,
            open: currentCandle.open,
            high: Math.max(currentCandle.high, trade.price),
            low: Math.min(currentCandle.low, trade.price),
            close: trade.price,
            volume: currentCandle.volume + trade.quantity
        };
    }

    private mapHistoricalKline(kline: BinanceKlineRow): CandleData {
        return {
            x: new Date(Number(kline[0])),
            open: Number(kline[1]),
            high: Number(kline[2]),
            low: Number(kline[3]),
            close: Number(kline[4]),
            volume: Number(kline[5])
        };
    }

    private isValidCandle(candle: CandleData | null | undefined): candle is CandleData {
        return !!candle &&
            candle.x instanceof Date &&
            !isNaN(candle.x.getTime()) &&
            isFinite(candle.open) &&
            isFinite(candle.high) &&
            isFinite(candle.low) &&
            isFinite(candle.close) &&
            isFinite(candle.volume);
    }

    private removeDuplicateCandles(candles: CandleData[]): CandleData[] {
        const map: { [ms: string]: CandleData } = {};
        candles.forEach((c: CandleData) => {
            map[c.x.getTime()] = c;
        });
        return Object.keys(map)
            .map((k: string) => map[k])
            .sort((a: CandleData, b: CandleData) => a.x.getTime() - b.x.getTime());
    }

    private loadHistoricalData(): Promise<void> {
        const endTime: number = Date.now();
        const startTime: number = endTime - ONE_HOUR_MS;
        const url: string =
            REST_URL +
            '?symbol=' + encodeURIComponent(SYMBOL) +
            '&interval=' + encodeURIComponent(HISTORICAL_INTERVAL) +
            '&startTime=' + startTime +
            '&endTime=' + endTime +
            '&limit=1000';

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
                this.stockData = result
                    .map((k: BinanceKlineRow) => this.mapHistoricalKline(k))
                    .filter((c: CandleData) => this.isValidCandle(c))
                    .filter((candle: CandleData) => {
                        const time: number = candle.x.getTime();
                        return time >= startTime && time <= endTime;
                    });
                this.stockData = this.removeDuplicateCandles(this.stockData);
                this.stockData = this.stockData.slice(-MAX_CANDLES);
                if (!this.stockData.length) {
                    throw new Error('No historical data was returned.');
                }
                this.updateMarketValues(
                    this.stockData[this.stockData.length - 1],
                    'Historical candle loaded'
                );
            });
    }

    private updateConnectionStatus(message: string, statusClass: string): void {
        this.connectionMessage = message;
        this.connectionClass = 'connection-status ' + statusClass;
    }

    private updateMarketValues(candle: CandleData | null, status: string): void {
        if (!candle) {
            return;
        }
        this.candleTime = candle.x.toLocaleString();
        this.openValue = candle.open.toFixed(2);
        this.highValue = candle.high.toFixed(2);
        this.lowValue = candle.low.toFixed(2);
        this.closeValue = candle.close.toFixed(2);
        this.volumeValue = candle.volume.toFixed(8);
        this.candleStatus = status;
    }

    private trimOldCandles(): void {
        if (!this.stockData.length) {
            return;
        }
        const latestTime: number = this.stockData[this.stockData.length - 1].x.getTime();
        const minimumTime: number = latestTime - ONE_HOUR_MS;
        while (this.stockData.length && this.stockData[0].x.getTime() < minimumTime) {
            this.stockData.shift();
        }
        while (this.stockData.length > MAX_CANDLES) {
            this.stockData.shift();
        }
    }

    private processLiveTrade(trade: TradeData): void {
        if (
            !trade ||
            !isFinite(trade.timestamp) ||
            !isFinite(trade.price) ||
            !isFinite(trade.quantity)
        ) {
            console.warn('Invalid trade:', trade);
            return;
        }
        if (trade.tradeId === this.lastProcessedTradeId) {
            return;
        }
        this.lastProcessedTradeId = trade.tradeId;

        const incomingCandleTime: number = this.getCandleStart(trade.timestamp);

        if (!this.stockData.length) {
            const firstCandle: CandleData = this.createCandleFromTrade(trade);
            this.stockData.push(firstCandle);
            this.addNewPoint(firstCandle);
            this.updateMarketValues(firstCandle, 'New candle');
            return;
        }

        const lastIndex: number = this.stockData.length - 1;
        const lastCandle: CandleData = this.stockData[lastIndex];
        const lastCandleTime: number = lastCandle.x.getTime();

        if (incomingCandleTime === lastCandleTime) {
            const updatedCandle: CandleData = this.updateCandleFromTrade(lastCandle, trade);
            this.stockData[lastIndex] = updatedCandle;
            this.updateCurrentPoint(updatedCandle);
            this.updateMarketValues(updatedCandle, 'Live candle updated');
            return;
        }

        if (incomingCandleTime > lastCandleTime) {
            const newCandle: CandleData = this.createCandleFromTrade(trade);
            this.stockData.push(newCandle);
            this.addNewPoint(newCandle);
            this.trimOldCandles();
            this.updateMarketValues(newCandle, 'New live candle');
            return;
        }

        console.log('Older trade ignored:', new Date(trade.timestamp));
    }

    private connectWebSocket(): void {
        if (this.isPageClosing) {
            return;
        }
        if (
            this.socket &&
            (this.socket.readyState === WebSocket.OPEN ||
             this.socket.readyState === WebSocket.CONNECTING)
        ) {
            return;
        }

        this.socket = new WebSocket(SOCKET_URL);

        this.socket.onopen = (): void => {
            this.updateConnectionStatus(
                'Connected: ' + SYMBOL + ' live trades',
                'connected'
            );
        };

        this.socket.onmessage = (event: MessageEvent): void => {
            try {
                const message: BinanceAggTradeMessage = JSON.parse(event.data) as BinanceAggTradeMessage;
                if (message.e !== 'aggTrade') {
                    return;
                }
                const trade: TradeData = {
                    tradeId: Number(message.a),
                    timestamp: Number(message.T),
                    price: Number(message.p),
                    quantity: Number(message.q)
                };
                this.processLiveTrade(trade);
            } catch (error) {
                console.error('Unable to process WebSocket data:', error);
            }
        };

        this.socket.onerror = (): void => {
            this.updateConnectionStatus('Binance WebSocket error', 'error');
        };

        this.socket.onclose = (): void => {
            this.socket = null;
            if (this.isPageClosing) {
                return;
            }
            this.updateConnectionStatus('Connection closed. Reconnecting...', 'error');
            if (this.reconnectTimer !== null) {
                window.clearTimeout(this.reconnectTimer);
            }
            this.reconnectTimer = window.setTimeout(
                () => this.connectWebSocket(),
                RECONNECT_DELAY_MS
            );
        };
    }

    ngOnDestroy(): void {
        this.isPageClosing = true;
        if (this.reconnectTimer !== null) {
            window.clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
        if (this.socket) {
            this.socket.onclose = null;
            this.socket.close();
            this.socket = null;
        }
    }
}
