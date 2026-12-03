import * as React from 'react';
import { useRef, useState, useCallback } from 'react';

import {
  AIAssistViewComponent,
} from '@syncfusion/ej2-react-interactive-chat';

import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  LineSeries,
  ColumnSeries,
  SplineSeries,
  AreaSeries,
  Legend,
  Tooltip,
  Category,
  DateTime,
  Logarithmic,
} from '@syncfusion/ej2-react-charts';

import {
  AccumulationChartComponent,
  AccumulationSeriesCollectionDirective,
  AccumulationSeriesDirective,
  PieSeries,
  AccumulationLegend,
  AccumulationTooltip,
} from '@syncfusion/ej2-react-charts';

import { fetchAIForAssistViewPayload } from './model/ai-input';
import { executeChartAction } from './model/chartAction';
import './smart-chart.css';

// ---- Local types (mirror the Angular ChartConfig) ----
type AxisType = 'category' | 'numerical' | 'datetime' | 'logarithmic';

interface ChartConfig {
  chartType: 'cartesian' | 'circular';
  title?: string;
  showLegend?: boolean;
  sideBySidePlacement?: boolean;
  xAxis?: { type: AxisType; title?: string; labelRotation?: number; min?: number; max?: number }[];
  yAxis?: { type: AxisType; title?: string; min?: number; max?: number; labelRotation?: number }[];
  series: any[];
}

interface HistoryEntry {
  title: string;
  date: Date;
  payload?: any;
}

const PALETTE = [
  '#1089E9', '#08CDAA', '#F58400', '#9656FF', '#F9C200',
  '#F954A3', '#05BB3D', '#06B1E2', '#FF4E4E'
];

const SmartChart = (): React.ReactElement => {
  const aiAssistRef = useRef<AIAssistViewComponent | null>(null);
  const cartesianRef = useRef<ChartComponent | null>(null);
  const accumulationRef = useRef<AccumulationChartComponent | null>(null);

  const [showHistory, setShowHistory] = useState(false);
  const [showAssist, setShowAssist] = useState(true);
  const [histories, setHistories] = useState<HistoryEntry[]>([]);
  const [currentHistory, setCurrentHistory] = useState<HistoryEntry | null>(null);
  const [promptSuggestions, setPromptSuggestions] = useState<string[]>([
    'Visualize profit trends over time',
    'Display regional sales comparison',
    'Track monthly website traffic',
  ]);

  // ---- Axis mapping helpers ----
  const mapAxisType = (type: string): 'Category' | 'Double' | 'DateTime' | 'Logarithmic' => {
    switch ((type ?? 'category').toLowerCase()) {
      case 'category':    return 'Category';
      case 'numerical':   return 'Double';
      case 'datetime':    return 'DateTime';
      case 'logarithmic': return 'Logarithmic';
      default:            return 'Category';
    }
  };

  const getPrimaryXAxis = (cfg: any) => {
    const axis = (cfg?.xAxis ?? [])[0] ?? {
      type: 'category',
      labelRotation: 0,
      majorGridLines: { width: 0 },
      majorTickLines: { width: 0 },
      lineStyle: { width: 0 },
    };
    return {
      title: axis.title ?? 'X Axis',
      valueType: mapAxisType(axis.type),
      labelRotation: axis.labelRotation ?? 0,
      majorGridLines: axis.majorGridLines ?? { width: 0 },
      majorTickLines: axis.majorTickLines ?? { width: 0 },
      lineStyle: axis.lineStyle ?? { width: 0 },
    };
  };

  const getPrimaryYAxis = (cfg: any) => {
    const axis = (cfg?.yAxis ?? [])[0] ?? {
      majorGridLines: { width: 0 },
      majorTickLines: { width: 0 },
      lineStyle: { width: 0 },
    };
    return {
      title: axis.title ?? 'Y Axis',
      valueType: mapAxisType(axis.type),
      minimum: typeof axis.min === 'number' ? axis.min : null,
      maximum: typeof axis.max === 'number' ? axis.max : null,
      majorTickLines: axis.majorTickLines ?? { width: 0 },
      lineStyle: axis.lineStyle ?? { width: 0 },
    };
  };

  const mapSeriesType = (type: 'line' | 'column' | 'spline' | 'area' | string): any => {
    switch ((type ?? 'column').toLowerCase()) {
      case 'line':   return 'Line';
      case 'column': return 'Column';
      case 'spline': return 'Spline';
      case 'area':   return 'Area';
      default:       return 'Column';
    }
  };

  const mapAccumulationType = (type: 'pie' | 'doughnut' | string): any => {
    switch ((type ?? 'pie').toLowerCase()) {
      case 'doughnut': return 'Doughnut';
      default:          return 'Pie';
    }
  };

  const getSeriesFill = (s: any, cfg?: any): string => {
    if (s?.fill) return s.fill;
    const idx = (cfg?.series || []).findIndex((x: any) => x === s);
    return PALETTE[(idx >= 0 ? idx : 0) % PALETTE.length];
  };

  // ---- Post-load handlers (mirrors the Angular (load) hooks) ----
  const onCartesianLoaded = useCallback((evt: any, item: any) => {
    const chart: any = cartesianRef.current;
    const resp = item?.response;
    if (!chart || !resp || resp.Applied) return;
    executeChartAction(
      { ChartConfig: { series: resp.DeferredSeries } },
      chart
    );
    resp.Applied = true;
  }, []);

  const onAccumulationLoaded = useCallback((evt: any, item: any) => {
    const chart: any = accumulationRef.current;
    const resp = item?.response;
    if (!chart || !resp || resp.Applied) return;
    executeChartAction(
      { ChartConfig: { series: resp.DeferredSeries } },
      chart
    );
    resp.Applied = true;
  }, []);

  // ---- Toolbar / chat handlers ----
  const startNewChat = useCallback(() => {
    setPromptSuggestions([
      'Visualize profit trends over time',
      'Display regional sales comparison',
      'Track monthly website traffic',
    ]);
    setShowAssist(false);
    setTimeout(() => {
      setShowAssist(true);
    }, 0);
  }, []);

  const toggleHistory = useCallback(() => {
    setShowHistory((s) => !s);
  }, []);

  const onToolbarItemClicked = useCallback((args: any) => {
    const icon = args?.item?.iconCss ?? '';
    if (icon.includes('e-menu')) toggleHistory();
    else if (icon.includes('e-edit-notes')) startNewChat();
  }, [toggleHistory, startNewChat]);

  const toolbarSettings = {
    items: [
      { iconCss: 'e-icons e-menu',        align: 'Right' as const, cssClass: 'custom-btn', tooltip: 'Menu'     },
      { iconCss: 'e-icons e-edit-notes',  align: 'Right' as const, cssClass: 'custom-btn', tooltip: 'New Chat' },
    ],
    itemClicked: onToolbarItemClicked,
  };

  const responseToolbarSettings = {
    items: [
      { iconCss: 'e-icons e-assist-like',    align: 'Right' as const, tooltip: 'Like'    },
      { iconCss: 'e-icons e-assist-dislike', align: 'Right' as const, tooltip: 'Dislike' },
    ],
  };

  // ---- Prompt handler (the (promptRequest) event) ----
  const onPromptRequest = useCallback(async (args: any) => {
    const payloadObj = await fetchAIForAssistViewPayload(args.prompt);
    aiAssistRef.current?.addPromptResponse({ response: payloadObj });
    const title =
      payloadObj?.ChartConfig?.title ||
      String(args.prompt || '').trim() ||
      'Untitled';
    setHistories((prev) => [
      { title, date: new Date(), payload: payloadObj },
      ...prev,
    ]);
  }, []);

  // ---- History handlers ----
  const openHistory = useCallback((h: HistoryEntry) => {
    setCurrentHistory(h);
    setShowAssist(false);
    setTimeout(() => {
      setShowAssist(true);
      setTimeout(() => {
        aiAssistRef.current?.addPromptResponse({ response: h.payload });
      }, 0);
    }, 0);
  }, []);

  const deleteHistory = useCallback((h: HistoryEntry, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistories((prev) => prev.filter((x) => x !== h));
  }, []);

  // ---- bannerTemplate ----
  const bannerTemplate = () => (
    <div className="banner-content">
      <div className="e-icons e-assistview-icon" />
      <h3>How can I help you today?</h3>
      <i>To get started, provide input or choose a suggestion.</i>
    </div>
  );

  // ---- responseItemTemplate ----
  // Mirrors the Angular `responseItemTmpl` ng-template.
  const responseItemTemplate = (props: any) => {
    const item = props;
    const response = item?.response;
    if (!response?.CHART) {
      return (
        <div className="text-response">
          {response?.Text ||
            "Include the keyword 'chart' or any other term commonly associated with data visualization in the prompt."}
        </div>
      );
    }
    const cfg: ChartConfig = response.ChartConfig;
    return (
      <>
        <div className="chart-text">
          {response?.Text || "Here's the chart based on your request:"}
        </div>
        <div className="chart-container">
          {cfg?.chartType === 'cartesian' ? (
            <ChartComponent
              ref={(instance: ChartComponent | null) => {
                cartesianRef.current = instance;
              }}
              title={cfg?.title || 'Chart'}
              chartArea={{ border: { width: 0.5 } }}
              primaryXAxis={getPrimaryXAxis(cfg)}
              primaryYAxis={getPrimaryYAxis(cfg)}
              tooltip={{ enable: true }}
              legendSettings={{
                visible: cfg?.showLegend !== false,
                position: 'Bottom',
              }}
              loaded={(e: any) => onCartesianLoaded(e, item)}
            >
              <Inject
                services={[
                  LineSeries, ColumnSeries, SplineSeries, AreaSeries,
                  Legend, Tooltip, Category, DateTime, Logarithmic,
                ]}
              />
              <SeriesCollectionDirective>
                {(cfg?.series || []).map((s: any, i: number) => (
                  <SeriesDirective
                    key={i}
                    type={mapSeriesType(s.type)}
                    name={s.name}
                    dataSource={s.dataSource || []}
                    xName="xvalue"
                    yName="yvalue"
                    fill={getSeriesFill(s, cfg)}
                    width={s.width}
                    marker={{ visible: true, height: 7, width: 7, shape: 'Circle', isFilled: true }}
                  />
                ))}
              </SeriesCollectionDirective>
            </ChartComponent>
          ) : (
            <AccumulationChartComponent
              ref={(instance: AccumulationChartComponent | null) => {
                accumulationRef.current = instance;
              }}
              title={cfg?.title || 'Chart'}
              tooltip={{ enable: true }}
              legendSettings={{
                visible: cfg?.showLegend !== false,
                position: 'Bottom',
              }}
              loaded={(e: any) => onAccumulationLoaded(e, item)}
            >
              <Inject
                services={[PieSeries, AccumulationLegend, AccumulationTooltip]}
              />
              <AccumulationSeriesCollectionDirective>
                {(cfg?.series || []).map((s: any, i: number) => (
                  <AccumulationSeriesDirective
                    key={i}
                    type={mapAccumulationType(s.type)}
                    name={s.name}
                    dataSource={s.dataSource || []}
                    xName="xvalue"
                    yName="yvalue"
                    innerRadius={
                      (s.type || '').toLowerCase() === 'doughnut' ? '70%' : '0%'
                    }
                  />
                ))}
              </AccumulationSeriesCollectionDirective>
            </AccumulationChartComponent>
          )}
        </div>
      </>
    );
  };

  // ---- Render ----
  return (
      <div className='control-pane'>
        <div className='control-section'>
            <div className="smart-chart-layout">
              {/* Left: AssistView + chart templates */}
              <div className="assistview-pane">
                {showAssist && (
                  <div className="default-aiassistview">
                    <AIAssistViewComponent
                      id="aiAssistView"
                      ref={aiAssistRef}
                      showHeader={true}
                      width="100%"
                      height="100%"
                      toolbarSettings={toolbarSettings}
                      promptSuggestions={promptSuggestions}
                      responseToolbarSettings={responseToolbarSettings}
                      bannerTemplate={bannerTemplate}
                      responseItemTemplate={responseItemTemplate}
                      promptRequest={onPromptRequest}
                    />
                  </div>
                )}
              </div>

              {/* Right: history pane (toggled by the Menu button) */}
              {showHistory && (
                <div className="history-pane">
                  <div className="history-header">
                    <h3>Chat History</h3>
                    <button
                      className="icon-btn"
                      onClick={toggleHistory}
                      title="Close"
                      aria-label="Close"
                    >
                      <span className="e-icons e-close" />
                    </button>
                  </div>
                  <div className="history-scroll">
                    {histories.map((h) => (
                      <div
                        key={h.title + String(h.date)}
                        className={
                          'history-item' +
                          (currentHistory === h ? ' active' : '')
                        }
                        onClick={() => openHistory(h)}
                      >
                        <div className="history-text">
                          <div className="history-title">{h.title}</div>
                          <div className="history-date">
                            {h.date.toLocaleDateString('en-US', {
                              month: 'short',
                              day: '2-digit',
                              year: 'numeric',
                            })}
                          </div>
                        </div>
                        <button
                          className="icon-btn danger"
                          title="Delete"
                          onClick={(e) => deleteHistory(h, e)}
                          aria-label="Delete"
                        >
                          <span className="e-icons e-trash" />
                        </button>
                      </div>
                    ))}
                    {histories.length === 0 && (
                      <div className="empty">No history yet.</div>
                    )}
                  </div>
                </div>
              )}
            </div>
        </div>
        <div id="action-description">
              <p>
                This sample demonstrates the Syncfusion <strong>AI Assist</strong>
                component for the chart control. Type a natural-language prompt
                containing the keyword <em>chart</em> (or <em>graph</em>,
                <em>plot</em>, <em>pie</em>, <em>line</em>, <em>column</em>,
                <em>area</em>, etc.) and the assistant will return a chart
                configuration that the right-hand panel renders immediately.
              </p>
            </div>
            <div id="description">
              <p>
                The <strong>AI Assist</strong> panel accepts free-form user
                prompts and returns a structured <code>ChartConfig</code> payload
                describing the chart type, axes, series, and data points. The
                right-hand chart pane dynamically switches between a
                <code>ChartComponent</code> (cartesian) and an
                <code>AccumulationChartComponent</code> (pie / doughnut) based on
                the <code>chartType</code> field. The history pane keeps a
                scrollable list of past prompts so they can be re-opened.
              </p>
              <p>
                <strong>Injecting Module</strong>
              </p>
              <p>
                Chart features are split into per-module services. To render
                cartesian series inject <code>LineSeries</code>,
                <code>ColumnSeries</code>, <code>SplineSeries</code>,
                <code>AreaSeries</code>, <code>Category</code>,
                <code>DateTime</code>, and <code>Logarithmic</code> as needed.
                For pie / doughnut series inject
                <code>PieSeries</code>, <code>AccumulationLegend</code>, and
                <code>AccumulationTooltip</code>.
              </p>
              <p>
                More information on the AI Assist control is available in the
                <a target="_blank"
                  href="https://ej2.syncfusion.com/react/documentation/ai-assistview/getting-started/"
                  aria-label="Navigate to the documentation for AI AssistView in React">
                  documentation section.
                </a>
              </p>

            </div> 
    </div>
  );
};

export default SmartChart;
