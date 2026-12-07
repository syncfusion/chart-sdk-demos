
using System;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a date/value pair for fast line charts.</summary>
    public class FastLineChartModel
    {
        /// <summary>Gets or sets the data point date.</summary>
        public DateTime Date { get; set; }

        /// <summary>Gets or sets the numeric value.</summary>
        public double Value { get; set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="FastLineChartModel"/> class.
        /// </summary>
        /// <param name="date">Represents the date.</param>
        /// <param name="value">Represents the value.</param>
        public FastLineChartModel(DateTime date, double value)
        {
            Date = date;
            Value = value;
        }
    }
}
