
using System;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a stock price data point for trendline calculation.</summary>
    public class TrendlineModel
    {
        /// <summary>Gets or sets the date of the data point.</summary>
        public DateTime Date { get; set; }

        /// <summary>Gets or sets the stock value at the specified date.</summary>
        public double Value { get; set; }
    }
}
