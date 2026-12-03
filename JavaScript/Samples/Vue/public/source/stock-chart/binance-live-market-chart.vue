<template>
  <div class="control-section">
    <div class="binance-live-stock-page">
      <header class="app-header">
        <div class="app-header-content">
          <h1 class="app-title">BTCUSDT Live Cryptocurrency Chart</h1>
          <span class="app-subtitle">
            Syncfusion EJ2 StockChart &middot;
            Binance one-minute candles with live WebSocket updates
          </span>
        </div>
        <span
          id="connection-status"
          class="connection-status connecting"
          role="status"
          aria-live="polite"
        >
          Connecting to Binance
        </span>
      </header>

      <section
        class="info-panel"
        aria-label="Current BTCUSDT candlestick values"
      >
        <div class="info-cell">
          <span class="info-label">Open</span>
          <span
            id="open-value"
            class="info-value"
            aria-label="Current candle open value"
          >&mdash;</span>
        </div>
        <div class="info-cell">
          <span class="info-label">High</span>
          <span
            id="high-value"
            class="info-value"
            aria-label="Current candle high value"
          >&mdash;</span>
        </div>
        <div class="info-cell">
          <span class="info-label">Low</span>
          <span
            id="low-value"
            class="info-value"
            aria-label="Current candle low value"
          >&mdash;</span>
        </div>
        <div class="info-cell">
          <span class="info-label">Close</span>
          <span
            id="close-value"
            class="info-value"
            aria-label="Current candle close value"
          >&mdash;</span>
        </div>
        <div class="info-cell">
          <span class="info-label">Volume</span>
          <span
            id="volume-value"
            class="info-value"
            aria-label="Current candle volume"
          >&mdash;</span>
        </div>
      </section>

      <section class="chart-shell" aria-label="BTCUSDT live market chart">
        <div class="chart-container">
          <!--
            v-if ensures the StockChart only mounts AFTER historical
            data is loaded. This mirrors the TS pattern where the
            chart is created inside the .then() of the REST call.
            Mounting with data already present keeps the
            LastValueLabel and full candle history intact.
          -->
          <ejs-stockchart
            v-if="seriesData.length > 0"
            ref="stockChart"
            id="binanceLiveMarketChart"
            :primaryXAxis="primaryXAxis"
            :primaryYAxis="primaryYAxis"
            :chartArea="chartArea"
            :crosshair="crosshair"
            :tooltip="tooltip"
            :title="title"
            :seriesType="seriesType"
            :indicatorType="indicatorType"
            :trendlineType="trendlineType"
            :periods="periods"
            :enableCustomRange="enableCustomRange"
            :load="load"
            :theme="theme"
          >
            <e-stockchart-series-collection>
              <e-stockchart-series
                :dataSource="seriesData"
                type="Candle"
                xName="x"
                open="open"
                high="high"
                low="low"
                close="close"
                volume="volume"
                :name="symbol"
                :bullFillColor="bullFillColor"
                :bearFillColor="bearFillColor"
                :enableSolidCandles="true"
                :border="border"
                :lastValueLabel="lastValueLabel"
              ></e-stockchart-series>
            </e-stockchart-series-collection>
          </ejs-stockchart>
        </div>

        <div class="status-row" aria-live="polite">
          <span class="info-label">Candle time</span>
          <span id="candle-time" class="status-value">&mdash;</span>
          <span class="status-divider" aria-hidden="true">|</span>
          <span class="info-label">Last candle status</span>
          <span id="candle-status" class="status-value">Waiting for market data</span>
        </div>
      </section>
    </div>

    <div id="action-description">
      <p>
        This
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.syncfusion.com/vue-components/vue-stock-chart"
          aria-label="Open the Syncfusion Vue Stock Chart product page"
        >
          Vue Stock Chart
        </a>
        example displays a real-time
        <strong>BTCUSDT cryptocurrency candlestick chart</strong> using live
        Binance market data. The chart loads the previous hour of one-minute
        candles from the Binance public REST API and updates the active candle
        using aggregate trades from the
        <code>btcusdt@aggTrade</code> WebSocket stream.
      </p>
    </div>
    <div id="description">
      <p>This real-time cryptocurrency chart uses two Binance data sources:</p>

      <ul>
        <li>
          <strong>Historical data through REST:</strong>
          The Binance Kline endpoint loads the previous hour of one-minute
          BTCUSDT candles and initializes the Stock Chart before the live
          WebSocket connection begins.
          <div class="binance-code-example">
            <code>GET https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&amp;interval=1m&amp;startTime=...&amp;endTime=...&amp;limit=1000</code>
          </div>
        </li>
        <li>
          <strong>Live data through WebSocket:</strong>
          The Binance aggregate-trade stream supplies real-time BTCUSDT
          trades. Each incoming trade is assigned to the corresponding UTC
          minute.
          <div class="binance-code-example">
            <code>wss://stream.binance.com:9443/ws/btcusdt@aggTrade</code>
          </div>
          <ul>
            <li>
              A trade belonging to the current minute updates the active
              candlestick using
              <code>series.setData(candle, 300)</code>.
            </li>
            <li>
              A trade belonging to the next minute appends a new
              candlestick using
              <code>series.addPoint(candle, 300)</code>.
            </li>
          </ul>
        </li>
      </ul>

      <p>
        The Stock Chart period selector provides
        <code>15 Min</code>, <code>30 Min</code>, and <code>1 Hr</code>
        options. These options allow users to inspect the live cryptocurrency
        data at different time ranges without making another REST request.
        The same one-minute candlestick series is used for every period, while
        only the visible chart range changes.
      </p>

      <p>
        The information panel displays the current open, high, low, close,
        and volume values. The candle time and update status below the chart
        are refreshed whenever a Binance trade updates the active candle or
        creates a new candle.
      </p>

      <p>
        The connection-status indicator represents the Binance WebSocket
        lifecycle. The status changes while the sample is connecting,
        connected, reconnecting, or unavailable. If the connection closes
        unexpectedly, the sample attempts to reconnect after a short delay.
      </p>

      <br />

      <p style="font-weight: 500"><b>Injecting Module</b></p>
      <p>
        The stock chart component features are segregated into individual feature-wise modules. To use date-time axis and
        candlestick, inject the
        <code>DateTime</code> and <code>CandleSeries</code> module using <code> provide: { stockchart: [ DateTime, CandleSeries] },</code> method.
      </p>
      <p>
        To display the latest market value on the chart axis, inject the <code>LastValueLabel</code> module using
        <code> provide: { stockchart: [ LastValueLabel] },</code> method. To enable the export menu, inject the
        <code>Export</code> module using <code> provide: { stockchart: [ Export] },</code> method. To enable the chart
        crosshair, inject the <code>Crosshair</code> module using
        <code> provide: { stockchart: [ Crosshair] },</code> method.
      </p>
      <p>
        More information about configuring the Stock Chart component is
        available in the
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://ej2.syncfusion.com/vue/documentation/stock-chart/getting-started"
          aria-label="Navigate to the Vue Stock Chart getting started documentation"
        >
          Stock Chart documentation
        </a>.
      </p>
    </div>
  </div>
</template>

<style scoped>
.binance-live-stock-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.binance-live-stock-page *,
.binance-live-stock-page *::before,
.binance-live-stock-page *::after {
  box-sizing: border-box;
}

/* Header */
.binance-live-stock-page .app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 2px;
  flex-wrap: wrap;
}

.binance-live-stock-page .app-header-content {
  min-width: 0;
}

.binance-live-stock-page .app-title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.35;
}

.binance-live-stock-page .app-subtitle {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  line-height: 1.5;
}

/* Connection status pill */
.binance-live-stock-page .connection-status {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 30px;
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
}

.binance-live-stock-page .connection-status::before {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  content: "";
  opacity: 0.75;
}

.binance-live-stock-page .connection-status.connecting {
  color: #92400e;
}

.binance-live-stock-page .connection-status.connected {
}

.binance-live-stock-page .connection-status.reconnecting {
  color: #1e40af;
}

.binance-live-stock-page .connection-status.error {
  color: #991b1b;
}

/* OHLCV information panel */
.binance-live-stock-page .info-panel {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.binance-live-stock-page .info-cell {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  padding: 2px 0;
}

.binance-live-stock-page .info-label {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.5px;
  line-height: 1.4;
  text-transform: uppercase;
}

.binance-live-stock-page .info-value {
  overflow: hidden;
  font-size: 18px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Chart section */
.binance-live-stock-page .chart-shell {
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
  border: 1px solid #dcdcdc;
}

.binance-live-stock-page .chart-container {
  width: 100%;
  min-height: 500px;
  padding: 0 10px;
}

#binanceLiveMarketChart {
  width: 100%;
  min-height: 500px;
}

/* Status row below chart */
.binance-live-stock-page .status-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 8px 12px;
  border-top: 1px solid #e5e7eb;
  font-size: 12px;
  line-height: 1.4;
  flex-wrap: wrap;
}

.binance-live-stock-page .status-value {
  font-weight: 500;
}

.binance-live-stock-page .status-divider {
  color: #d1d5db;
}

/* Description code blocks */
#description .binance-code-example {
  overflow-x: auto;
  margin: 8px 0 12px;
  padding: 10px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

#description .binance-code-example code {
  font-size: 13px;
  white-space: nowrap;
}

/* Tablet */
@media (max-width: 900px) {
  .binance-live-stock-page .info-panel {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Mobile */
@media (max-width: 720px) {
  .binance-live-stock-page .app-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .binance-live-stock-page .app-title {
    font-size: 20px;
  }

  .binance-live-stock-page .info-panel {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 12px 16px;
  }

  .binance-live-stock-page .info-value {
    font-size: 16px;
  }

  .binance-live-stock-page .chart-container,
  #binanceLiveMarketChart {
    min-height: 440px;
  }
}

@media (max-width: 420px) {
  .binance-live-stock-page .info-panel {
    grid-template-columns: 1fr;
  }

  .binance-live-stock-page .status-divider {
    display: none;
  }

  .binance-live-stock-page .status-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 3px;
  }
}
</style>

<script>
import {
  StockChartComponent,
  StockChartSeriesCollectionDirective,
  StockChartSeriesDirective,
  DateTime,
  Export,
  Crosshair,
  CandleSeries,
  LastValueLabel
} from "@syncfusion/ej2-vue-charts";
import { loadStockChartTheme } from "./theme-color";

/*
 * =====================================================
 * SHAPE DESCRIPTIONS (documentation only)
 * =====================================================
 *
 *   CandleData       { x: Date, open, high, low, close, volume }
 *   TradeData        { tradeId, timestamp, price, quantity }
 *   BinanceKlineRow  [openTime, open, high, low, close, volume, ...]
 *   AggTradeMessage  { e: 'aggTrade', a, T, p, q }
 */

/*
 * =====================================================
 * CONFIGURATION
 * =====================================================
 */

const SYMBOL = "BTCUSDT";
const HISTORICAL_INTERVAL = "1m";
const CANDLE_INTERVAL_MS = 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;
const MAX_CANDLES = 60;
const REST_URL = "https://data-api.binance.vision/api/v3/klines";
const SOCKET_URL =
  "wss://stream.binance.com:9443/ws/" +
  SYMBOL.toLowerCase() +
  "@aggTrade";
const UPDATE_ANIMATION_DURATION = 300;
const ADD_ANIMATION_DURATION = 300;
const RECONNECT_DELAY_MS = 3000;

/*
 * =====================================================
 * HTML ELEMENT IDS
 * =====================================================
 */

const ELEMENT_IDS = {
  connectionStatus: "connection-status",
  candleStatus: "candle-status",
  candleTime: "candle-time",
  openValue: "open-value",
  highValue: "high-value",
  lowValue: "low-value",
  closeValue: "close-value",
  volumeValue: "volume-value"
};

const CHART_CONTAINER_ID = "binanceLiveMarketChart";

/*
 * =====================================================
 * DISPLAY HELPERS
 * =====================================================
 */

function setElementValue(elementId, value) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = value;
  }
}

function updateConnectionStatus(message, statusClass) {
  const el = document.getElementById(ELEMENT_IDS.connectionStatus);
  if (!el) {
    return;
  }
  el.textContent = message;
  el.className = "connection-status " + statusClass;
}

function updateMarketValues(candle, status) {
  if (!candle) {
    return;
  }
  setElementValue(ELEMENT_IDS.candleTime, candle.x.toLocaleString());
  setElementValue(ELEMENT_IDS.openValue, candle.open.toFixed(2));
  setElementValue(ELEMENT_IDS.highValue, candle.high.toFixed(2));
  setElementValue(ELEMENT_IDS.lowValue, candle.low.toFixed(2));
  setElementValue(ELEMENT_IDS.closeValue, candle.close.toFixed(2));
  setElementValue(ELEMENT_IDS.volumeValue, candle.volume.toFixed(8));
  setElementValue(ELEMENT_IDS.candleStatus, status);
}

/*
 * =====================================================
 * CANDLE HELPERS
 * =====================================================
 */

/**
 * Bucket a millisecond timestamp to the start of its UTC minute.
 */
function getCandleStart(timestamp) {
  return Math.floor(timestamp / CANDLE_INTERVAL_MS) * CANDLE_INTERVAL_MS;
}

/**
 * First trade received in a new UTC minute.
 * The first trade price becomes open, high, low and close.
 */
function createCandleFromTrade(trade) {
  const candleStart = getCandleStart(trade.timestamp);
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
function updateCandleFromTrade(currentCandle, trade) {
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
function mapHistoricalKline(kline) {
  return {
    x: new Date(Number(kline[0])),
    open: Number(kline[1]),
    high: Number(kline[2]),
    low: Number(kline[3]),
    close: Number(kline[4]),
    volume: Number(kline[5])
  };
}

function isValidCandle(candle) {
  return (
    !!candle &&
    candle.x instanceof Date &&
    !isNaN(candle.x.getTime()) &&
    isFinite(candle.open) &&
    isFinite(candle.high) &&
    isFinite(candle.low) &&
    isFinite(candle.close) &&
    isFinite(candle.volume)
  );
}

function removeDuplicateCandles(candles) {
  const map = {};
  candles.forEach((c) => {
    map[c.x.getTime()] = c;
  });
  return Object.keys(map)
    .map((k) => map[k])
    .sort((a, b) => a.x.getTime() - b.x.getTime());
}

/**
 * Keep only the latest one hour.
 * Evicts candles older than (latest - ONE_HOUR_MS) and
 * caps the array at MAX_CANDLES entries.
 */
function trimOldCandles(candles) {
  if (!candles.length) {
    return;
  }
  const latestTime = candles[candles.length - 1].x.getTime();
  const minimumTime = latestTime - ONE_HOUR_MS;
  while (candles.length && candles[0].x.getTime() < minimumTime) {
    candles.shift();
  }
  while (candles.length > MAX_CANDLES) {
    candles.shift();
  }
}

/*
 * =====================================================
 * HISTORICAL DATA
 * =====================================================
 */

function loadHistoricalData() {
  const endTime = Date.now();
  const startTime = endTime - ONE_HOUR_MS;

  const url =
    REST_URL +
    "?symbol=" +
    encodeURIComponent(SYMBOL) +
    "&interval=" +
    encodeURIComponent(HISTORICAL_INTERVAL) +
    "&startTime=" +
    startTime +
    "&endTime=" +
    endTime +
    "&limit=1000";

  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          "Historical request failed: " +
            response.status +
            " " +
            response.statusText
        );
      }
      return response.json();
    })
    .then((result) => {
      if (!Array.isArray(result)) {
        throw new Error("Unexpected historical response.");
      }

      let data = result
        .map(mapHistoricalKline)
        .filter(isValidCandle)
        .filter((candle) => {
          const time = candle.x.getTime();
          return time >= startTime && time <= endTime;
        });

      data = removeDuplicateCandles(data);
      trimOldCandles(data);

      if (!data.length) {
        throw new Error("No historical data was returned.");
      }

      return data;
    });
}

/*
 * =====================================================
 * WEBSOCKET
 * =====================================================
 */

class BinanceTradeStream {
  constructor(onTrade) {
    this.onTrade = onTrade;
    this.socket = null;
    this.reconnectTimer = null;
    this.isClosing = false;
    this.lastProcessedTradeId = null;
  }

  start() {
    if (this.isClosing) {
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

    this.socket.onopen = () => {
      updateConnectionStatus(
        "Connected: " + SYMBOL + " live trades",
        "connected"
      );
    };

    this.socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.e !== "aggTrade") {
          return;
        }
        const trade = {
          tradeId: Number(message.a),
          timestamp: Number(message.T),
          price: Number(message.p),
          quantity: Number(message.q)
        };
        if (trade.tradeId === this.lastProcessedTradeId) {
          return;
        }
        this.lastProcessedTradeId = trade.tradeId;
        this.onTrade(trade);
      } catch (error) {
        console.error("Unable to process WebSocket data:", error);
      }
    };

    this.socket.onerror = (event) => {
      console.error("Binance WebSocket error:", event);
      updateConnectionStatus("Binance WebSocket error", "error");
    };

    this.socket.onclose = () => {
      this.socket = null;
      if (this.isClosing) {
        return;
      }
      updateConnectionStatus("Connection closed. Reconnecting...", "error");
      if (this.reconnectTimer !== null) {
        window.clearTimeout(this.reconnectTimer);
      }
      this.reconnectTimer = window.setTimeout(
        () => this.start(),
        RECONNECT_DELAY_MS
      );
    };
  }

  stop() {
    this.isClosing = true;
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

export default {
  name: "BinanceLiveMarketChart",
  components: {
    "ejs-stockchart": StockChartComponent,
    "e-stockchart-series-collection": StockChartSeriesCollectionDirective,
    "e-stockchart-series": StockChartSeriesDirective
  },
  provide: {
    stockChart: [DateTime, Export, Crosshair, CandleSeries, LastValueLabel]
  },
  data() {
    return {
      symbol: SYMBOL,
      // Reactive state used by the chart and the WebSocket loop.
      // Starts empty; populated synchronously after the REST fetch
      // resolves. The StockChart is gated by v-if="seriesData.length"
      // so it only mounts with data already present, preserving the
      // LastValueLabel and the full candle history.
      seriesData: [],
      // Owns the long-lived WebSocket connection.
      tradeStream: null,
      // Guards timers/listeners when the sample is being torn down.
      isPageClosing: false,
      theme: loadStockChartTheme(),
      title: "Bitcoin / USDT - Live Market Chart",
      primaryXAxis: {
        valueType: "DateTime",
        lineStyle: { color: "transparent" },
        labelFormat: "HH:mm",
        majorGridLines: { width: 0 },
        crosshairTooltip: { enable: false }
      },
      primaryYAxis: {
        labelPosition: "Outside",
        majorGridLines: { width: 0.5 },
        lineStyle: { color: "transparent" },
        majorTickLines: { color: "transparent", height: 0 },
        crosshairTooltip: { enable: false }
      },
      chartArea: { border: { width: 0 } },
      crosshair: { enable: false },
      tooltip: { enable: false, shared: false },
      seriesType: [],
      indicatorType: [],
      trendlineType: [],
      periods: [
        { text: "15 Min", interval: 15, intervalType: "Minutes", selected: true },
        { text: "30 Min", interval: 30, intervalType: "Minutes" },
        { text: "1 Hr", interval: 60, intervalType: "Minutes" }
      ],
      enableCustomRange: false,
      bullFillColor: "#26a69a",
      bearFillColor: "#ef5350",
      border: { width: 1, color: "Black" },
      lastValueLabel: {
        enable: true,
        background: "#FF7F7F",
        dashArray: "3,2",
        lineWidth: 0.5,
        font: { color: "#ffffff", size: "11px" }
      }
    };
  },
  created() {
    this.tradeStream = new BinanceTradeStream((trade) =>
      this.processLiveTrade(trade)
    );
  },
  mounted() {
    loadHistoricalData()
      .then((data) => {
        // Append in place so the v-if flips exactly once and the
        // StockChart mounts with data already populated.
        for (let i = 0; i < data.length; i++) {
          this.seriesData.push(data[i]);
        }
        this.tradeStream.start();
        const lastCandle = data[data.length - 1];
        if (lastCandle) {
          updateMarketValues(lastCandle, "Historical candle loaded");
        }
      })
      .catch((error) => {
        console.error("Initialization failed:", error);
        updateConnectionStatus(
          error instanceof Error ? error.message : "Initialization failed",
          "error"
        );
      });

    window.addEventListener("beforeunload", this.handleBeforeUnload);
  },
  beforeUnmount() {
    this.handleBeforeUnload();
    window.removeEventListener("beforeunload", this.handleBeforeUnload);
  },
  methods: {
    /**
     * Resolve the underlying Candle series that supports
     * setData / addPoint on the Vue StockChart instance.
     */
    getCandleSeries() {
      const ref = this.$refs && this.$refs.stockChart;
      if (!ref) {
        return null;
      }
      const instances = ref.ej2Instances;
      const chart = instances
        ? (Array.isArray(instances) ? instances[0] : instances)
        : ref;
      if (!chart) {
        return null;
      }
      if (chart.series && chart.series.length) {
        return chart.series[0];
      }
      if (chart.chart && chart.chart.series && chart.chart.series.length) {
        return chart.chart.series[0];
      }
      return null;
    },

    /**
     * Same x value (in-progress candle):
     * use setData to replace the active candle in place.
     */
    updateCurrentPoint(candle) {
      const series = this.getCandleSeries();
      if (!series) {
        return;
      }
      if (typeof series.setData === "function") {
        series.setData(candle, UPDATE_ANIMATION_DURATION);
      }
    },

    /**
     * New x value (first trade of a new minute):
     * use addPoint to append a new candle.
     */
    addNewPoint(candle) {
      const series = this.getCandleSeries();
      if (!series) {
        return;
      }
      if (typeof series.addPoint === "function") {
        series.addPoint(candle, ADD_ANIMATION_DURATION);
      }
    },

    processLiveTrade(trade) {
      if (
        !trade ||
        !isFinite(trade.timestamp) ||
        !isFinite(trade.price) ||
        !isFinite(trade.quantity)
      ) {
        return;
      }
      if (this.isPageClosing) {
        return;
      }

      // Make sure the chart instance is still mounted.
      if (!document.getElementById(CHART_CONTAINER_ID)) {
        return;
      }

      const incomingCandleTime = getCandleStart(trade.timestamp);

      if (!this.seriesData.length) {
        const firstCandle = createCandleFromTrade(trade);
        this.seriesData.push(firstCandle);
        this.addNewPoint(firstCandle);
        updateMarketValues(firstCandle, "New candle");
        return;
      }

      const lastIndex = this.seriesData.length - 1;
      const lastCandle = this.seriesData[lastIndex];
      const lastCandleTime = lastCandle.x.getTime();

      if (incomingCandleTime === lastCandleTime) {
        const updatedCandle = updateCandleFromTrade(lastCandle, trade);
        // Vue 3 reactivity tracks array index assignment.
        this.seriesData[lastIndex] = updatedCandle;
        this.updateCurrentPoint(updatedCandle);
        updateMarketValues(updatedCandle, "Live candle updated");
        return;
      }

      if (incomingCandleTime > lastCandleTime) {
        const newCandle = createCandleFromTrade(trade);
        this.seriesData.push(newCandle);
        trimOldCandles(this.seriesData);
        this.addNewPoint(newCandle);
        updateMarketValues(newCandle, "New live candle");
        return;
      }

      // Older trade ignored.
    },

    load(args) {
      loadStockChartTheme(args);
    },

    handleBeforeUnload() {
      this.isPageClosing = true;
      if (this.tradeStream) {
        this.tradeStream.stop();
      }
    }
  }
};
</script>
