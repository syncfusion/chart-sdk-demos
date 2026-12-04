
using System;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DeserializedChartContainer.xaml
    /// </summary>
    public partial class DeserializedChartContainer : UserControl , IDisposable
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DeserializedChartContainer"/> class.
        /// </summary>
        public DeserializedChartContainer()
        {
            InitializeComponent();
        }

        /// <summary>Releases resources used by the current instance.</summary>
        public void Dispose()
        {
            deserializedChart.Dispose();
        }
    }
}
