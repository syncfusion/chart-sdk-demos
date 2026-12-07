
using System;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a doughnut chart data item with optional icon or path.</summary>
    public class DoughnutChartModel
    {
        /// <summary>Gets or sets the category name.</summary>
        public string Name { get; set; }

        /// <summary>Gets or sets the numeric value.</summary>
        public double Value { get; set; }

        /// <summary>Gets or sets the image used for the segment.</summary>
        public Uri Image { get; set; }

        /// <summary>Gets or sets the vector path data used for the segment icon.</summary>
        public string PathData { get; set; }

        /// <summary>Initializes a new instance with a name and value.</summary>
        public DoughnutChartModel(string name, double value)
        {
            Name = name;
            Value = value;
        }

        /// <summary>Initializes a new instance with a name, value, and vector path.</summary>
        public DoughnutChartModel(string name, double value, string path)
        {
            Name = name;
            Value = value;
            PathData = path;
        }

        /// <summary>Initializes a new instance with a name, value, and image.</summary>
        public DoughnutChartModel(string name, double value, Uri image)
        {
            Name = name;
            Value = value;
            Image = image;
        }
    }
}
