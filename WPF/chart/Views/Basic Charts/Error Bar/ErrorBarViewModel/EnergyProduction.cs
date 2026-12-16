
namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents an energy production data point with an optional high value.</summary>
    public class EnergyProduction
    {
        /// <summary>Gets or sets the category or code.</summary>
        public string Name { get; set; }

        /// <summary>Gets or sets the measured value.</summary>
        public double Value { get; set; }

        /// <summary>Gets or sets the high/error value.</summary>
        public double High { get; set; }
    }
}
