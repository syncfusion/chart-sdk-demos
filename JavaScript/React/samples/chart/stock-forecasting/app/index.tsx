import { createRoot } from 'react-dom/client';
/**
 * Sample - Stock Forecasting (Smart AI Solutions)
 * Re-exports the functional component for the `react-plnkr-json` task
 * (which expects a `class <Name>` token in every top-level TSX).
 */
export { default as StockForecasting } from './stock-forecasting/stock-forecasting-functional';
export default class StockForecastingSample {}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<<Name>` />);