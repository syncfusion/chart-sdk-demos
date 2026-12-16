
using System.Collections.Generic;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a box-and-whisker group with its sample values.</summary>
    public class BoxWhiskerChartModel
    {
        /// <summary>Gets or sets the group label.</summary>
        public string Levels { get; set; }

        /// <summary>Gets or sets the collection of numeric samples.</summary>
        public List<double> Energy { get; set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="BoxWhiskerChartModel"/> class.
        /// </summary>
        public BoxWhiskerChartModel(string department, List<double> employeeAges)
        {
            Levels = department;
            Energy = employeeAges;
        }
    }
}
