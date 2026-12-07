
using System;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a dated data point used for range navigator zooming.</summary>
    public class StockZoomingModel
    {
        /// <summary>Gets or sets the data point date.</summary>
        public DateTime Date { get; set; }

        /// <summary>Gets or sets the Y-value associated with the date.</summary>
        public double YValue { get; set; }
    }
}
