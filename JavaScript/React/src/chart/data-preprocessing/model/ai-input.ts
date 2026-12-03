// filepath: src/ai-chart/model/ai-input.ts
// Data Preprocessing sample - AI input helpers.
// `ChartPoint` matches the dataset shape used by the E-Commerce
// Website Traffic chart (a time + visitors pair, with `visitors`
// possibly null when the value is missing). `fetchAI` is a thin
// wrapper that calls the shared serverAIRequest helper and shapes
// the response so the calling component can update the chart
// series directly.

import { serverAIRequest } from '../backend/ai-service';

export interface ChartPoint {
  time: Date;
  visitors: number | null;
  color?: string;
}

interface ChartStateSnapshot {
  primaryXAxis: unknown;
  primaryYAxis: unknown;
  legendSettings: unknown;
  chartArea: unknown;
  series: Array<{
    type: string;
    xName: string;
    yName: string;
    pointColorMapping?: string;
  }>;
  title: string;
  subTitle: string;
}

/**
 * Sends the prompt + chart state + raw data to the AI service and
 * returns the cleaned/normalized dataset. The shape mirrors what the
 * Angular ai-chart sample's AI helper produced.
 */
export const fetchAI = async (
  prompt: string,
  _chart: unknown,
  _state: ChartStateSnapshot,
  raw: ChartPoint[]
): Promise<any> => {
  try {
    const response = await serverAIRequest({
      messages: [
        { role: 'system', content: prompt },
        { role: 'user',   content: JSON.stringify(raw) }
      ]
    });
    return typeof response === 'string' ? JSON.parse(response) : response;
  } catch {
    // Fall back to a no-op response that the chart can render
    // without AI assistance.
    return { props: { series: [{ dataSource: raw }] } };
  }
};
