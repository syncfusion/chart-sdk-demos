
using System;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for SerializedChartContainer.xaml
    /// </summary>
    public partial class SerializedChartContainer : UserControl , IDisposable
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SerializedChartContainer"/> class.
        /// </summary>
        public SerializedChartContainer()
        {
            InitializeComponent();
        }

        /// <summary>Releases resources used by the current instance.</summary>
        public void Dispose()
        {
            chart.Dispose();
        }
    }
}
