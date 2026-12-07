
namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a data item for line charts with optional country series.</summary>
    public class LineChartModel
    {
        /// <summary>Gets or sets the category label (e.g., year).</summary>
        public string Name { get; set; }

        /// <summary>Gets or sets the primary value.</summary>
        public double Value { get; set; }

        /// <summary>Gets or sets the Singapore series value.</summary>
        public double Singapore { get; set; }

        /// <summary>Gets or sets the Saudi Arabia series value.</summary>
        public double SaudiArabia { get; set; }

        /// <summary>Gets or sets the Spain series value.</summary>
        public double Spain { get; set; }
    }
}
