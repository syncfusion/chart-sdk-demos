
import { serverAIRequest } from '../backend/ai-service';
import { generateChartSchema } from './sf-ai-schema';

export type AxisType = 'category' | 'numerical' | 'datetime' | 'logarithmic';
export type SeriesType = 'line' | 'column' | 'spline' | 'area' | 'pie' | 'doughnut';

export interface ChartDataPoint { xvalue: string | number | Date; yvalue: number; }
export interface SeriesConfig {
  type: SeriesType; name: string; dataSource: ChartDataPoint[];
  tooltip?: boolean; fill?: string; width?: number;
  marker?: { visible?: boolean; width?: number; height?: number };
  visible?: boolean;
}

// Local ChartConfig interface (was previously imported as a default from
// `../frontend/smart-chart-functional`, which made it a self-reference and
// a value, not a type - the build error said:
//   'ChartConfig' refers to a value, but is being used as a type here.
export interface ChartConfig {
  chartType: 'cartesian' | 'circular';
  title: string;
  showLegend: boolean;
  sideBySidePlacement?: boolean;
  series: any[];
  xAxis?: any[];
  yAxis?: any[];
}


export async function fetchAIForAssistViewPayload(text: string | undefined): Promise<any> {
  // Even when the prompt doesn't contain a chart keyword we
  // still produce a Sample Column chart so the user always
  // sees something render. `isChartRequest` is kept as a
  // helper for the `Text` lead-in only.
  const isChart = isChartRequest(text);
  const cfg = await fetchAIConfig(text);
  (cfg.series || []).forEach(s => (s.visible = true));
  const leadIn = isChart
    ? getRandomLeadIn()
    : "Here's a sample chart - include the keyword 'chart' (or 'graph', 'plot', 'pie', 'line', etc.) to describe the kind of visualisation you want.";
  return { Text: leadIn, CHART: true, ChartConfig: cfg };
}
// src/app/ai-smartChart/model/ai-input.ts
function buildChartSystemPrompt(): string {
  return `
You are a data visualization assistant.
Return ONLY JSON with this envelope and field names:
- Must include "props" and "properties".
- "properties" MUST include "series": array of series objects.
- Do NOT return "properties.data".
        ### Supported Chart Types
        - **Chart Type**: Only 'cartesian' or 'circular'
        - **Series Types**: Line, Column, Spline, Area, Pie, Doughnut
Shape:
{
  "props": {
    "chartType": "cartesian | circular",
    "title": "<Chart Title>",
    "showLegend": true,
    "sideBySidePlacement": true | false,
    "xAxis": [ { "type": "category | numerical | datetime | logarithmic", "title": "xvalue", "labelRotation": 0 } ],
    "yAxis": [ { "type": "numerical | logarithmic", "title": "yvalue", "min": 0 } ]
  },
  "properties": {
    "series": [
      {
        "type": "line | column | spline | area | pie | doughnut",
        "name": "<Series Name>",
        "dataSource": [   { "xvalue": "North", "yvalue": 100 },
                { "xvalue": "South", "yvalue": 80 },
                { "xvalue": "East", "yvalue": 60 },
                { "xvalue": "West", "yvalue": 90 } ],
        "tooltip": true | false
      }
    ]
  }
}
Rules:
- Infer chartType from keywords.
- Title: Derive a meaningful title from the user input.
- For cartesian charts, include xAxis and yAxis.
- Use xvalue/yvalue pairs in dataSource.
- Default showLegend to true.
- Data Source: Always include 'xvalue' and 'yvalue' pairs.
- Return ONLY JSON, no code fences.
`.trim();
}
function isChartRequest(text?: string): boolean {
  if (!text) return false;
  const t = text.toLowerCase();
  const keywords = [
            "chart", "graph", "plot", "visualize", "visualization", "data",
            "statistics", "bar", "pie", "line", "area", "column", "doughnut", "comparison", "track", "compare", "display"
  ];
  return keywords.some(k => t.includes(k));
}
// src/app/ai-smartChart/model/ai-input.ts
async function fetchAIConfig(text: string | undefined): Promise<ChartConfig> {
  if (!text) return generateDefaultChartConfig('');

  const schema = generateChartSchema('chart');
const systemPrompt = buildChartSystemPrompt();
  let raw: string | undefined;
  try {
    raw = await serverAIRequest({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: text }
      ],
      schema
    });
  } catch {
    raw = undefined;
  }

  if (!raw) return generateDefaultChartConfig(text);

  // Extract JSON from possibly fenced text
  const extractJson = (s: string): string | undefined => {
    const fenceJson = s.match(/```json\s*([\s\S]*?)```/i)?.[1]?.trim();
    if (fenceJson) return fenceJson;
    const fenceAny = s.match(/```\s*([\s\S]*?)```/i)?.[1]?.trim();
    if (fenceAny) return fenceAny;
    const first = s.indexOf('{');
    const last = s.lastIndexOf('}');
    if (first !== -1 && last !== -1 && last > first) return s.slice(first, last + 1).trim();
    return undefined;
  };

  const jsonStr = extractJson(raw);
  if (!jsonStr) return generateDefaultChartConfig(text);

  let data: any;
  try {
    data = JSON.parse(jsonStr);
  } catch {
    return generateDefaultChartConfig(text);
  }

  // Pull both envelopes if present
  const props = data?.props ?? {};
  const properties = data?.properties ?? {};
  // Also support older shapes
  const pFallback =
    data?.props?.properties ??
    data?.properties ??
    data?.props ??
    data;

  let series: any[] = Array.isArray(pFallback?.series) ? pFallback.series : [];

  if (!series.length) return generateDefaultChartConfig(text);

  const seriesTypes = new Set(series.map((s: any) => String(s?.type ?? '').toLowerCase()));
  let chartType: 'cartesian' | 'circular' | undefined =
    pFallback?.chartType && (pFallback.chartType === 'cartesian' || pFallback.chartType === 'circular')
      ? pFallback.chartType
      : undefined;

  if (!chartType) {
    // `seriesTypes` is a `Set<string>`; spread iteration isn't supported
    // under the project's `target: es5` tsconfig, so use `Array.from`.
    const anyCircular = Array.from(seriesTypes).some(t => t === 'pie' || t === 'doughnut' || t === 'donut');
    chartType = anyCircular ? 'circular' : 'cartesian';
  }

  const cfg: ChartConfig = {
    chartType,
    title: props?.title ?? pFallback?.title ?? 'Chart',
    showLegend: (typeof props?.legend === 'boolean' ? props.legend : undefined) ??
                (pFallback?.showLegend !== undefined ? !!pFallback.showLegend : true),
    sideBySidePlacement: !!pFallback?.sideBySidePlacement,
    series
  };

  if (chartType === 'cartesian') {
    const xTitle = props?.xAxis[0].title;
    const yTitle = props?.yAxis[0].title;
    cfg.xAxis = Array.isArray(pFallback?.xAxis) && pFallback.xAxis.length
      ? pFallback.xAxis
      : [{ type: 'category', title: xTitle, labelRotation: 0 }];
    cfg.yAxis = Array.isArray(pFallback?.yAxis) && pFallback.yAxis.length
      ? pFallback.yAxis
      : [{ type: 'numerical', title: yTitle, min: 0 }];
  }

  return cfg;
}

function getRandomLeadIn(): string {
  const lines = [
        "Here's the chart based on your request:",
        "Your data visualization is ready:",
        "Generated chart as per your input:",
        "This chart illustrates the information you asked for:",
        "Here's what your data looks like in chart form:",
        "Hope this chart helps you see the trends clearly!",
        "Transformed your idea into a visual story:",
        "Turning numbers into visuals—here's your chart!"
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}

function generateDefaultChartConfig(text: string | undefined): ChartConfig {
  const lower = (text || '').toLowerCase();

  if (lower.includes('pie') || lower.includes('doughnut')) {
    return { chartType: 'circular', title: 'Sample Pie Chart', showLegend: true, series: [{
      type: 'pie', name: 'Market Share', tooltip: true,
      dataSource: [{ xvalue: 'A', yvalue: 40 }, { xvalue: 'B', yvalue: 30 }, { xvalue: 'C', yvalue: 20 }, { xvalue: 'D', yvalue: 10 }]
    }] };
  }
  if (lower.includes('line') || lower.includes('trend')) {
    return { chartType: 'cartesian', title: 'Sample Line Chart', showLegend: true,
      xAxis: [{ type: 'category', title: 'Time Period' }], yAxis: [{ type: 'numerical', title: 'Values' }],
      series: [{ type: 'line', name: 'Trend Data', tooltip: true,
        dataSource: [{ xvalue: 'Q1', yvalue: 21 }, { xvalue: 'Q2', yvalue: 24 }, { xvalue: 'Q3', yvalue: 36 }, { xvalue: 'Q4', yvalue: 38 }] }] };
  }
  if (lower.includes('area')) {
    return { chartType: 'cartesian', title: 'Sample Area Chart', showLegend: true,
      xAxis: [{ type: 'category', title: 'Months' }], yAxis: [{ type: 'numerical', title: 'Revenue' }],
      series: [{ type: 'area', name: 'Revenue', tooltip: true,
        dataSource: [{ xvalue: 'Jan', yvalue: 10 }, { xvalue: 'Feb', yvalue: 20 }, { xvalue: 'Mar', yvalue: 30 }, { xvalue: 'Apr', yvalue: 40 }, { xvalue: 'May', yvalue: 50 }, { xvalue: 'Jun', yvalue: 60 }] }] };
  }
  return { chartType: 'cartesian', title: 'Sample Column Chart', showLegend: true, sideBySidePlacement: true,
    xAxis: [{ type: 'category', title: 'Categories' }], yAxis: [{ type: 'numerical', title: 'Values' }],
    series: [{ type: 'column', name: 'Sales Data', tooltip: true,
      dataSource: [{ xvalue: 'Jan', yvalue: 35 }, { xvalue: 'Feb', yvalue: 28 }, { xvalue: 'Mar', yvalue: 34 }],
    }]
  };
}
