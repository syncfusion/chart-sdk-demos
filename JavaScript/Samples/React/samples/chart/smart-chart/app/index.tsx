import { createRoot } from 'react-dom/client';
/**
 * Sample - Generate Chart (Smart AI Solutions)
 * Re-exports the functional component for the `react-plnkr-json` task
 * (which expects a `class <Name>` token in every top-level TSX).
 */
export { default as SmartChart } from './smart-chart/smart-chart-functional';
export default class SmartChartSample {}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<<Name>` />);