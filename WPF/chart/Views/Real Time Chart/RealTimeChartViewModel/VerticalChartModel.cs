
using System;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a single data point with time and velocity.</summary>
    public class VerticalChartModel
    {
        /// <summary>Gets or sets the timestamp of the data point.</summary>
        public DateTime Time { get; set; }

        /// <summary>Gets or sets the velocity value.</summary>
        public double Velocity { get; set; }
    }
}
