
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Diagnostics;
using System.Windows;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for BoxAndWhiskerChartDemo.xaml
    /// </summary>
    public partial class BoxAndWhiskerChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="BoxAndWhiskerChartDemo"/> class.
        /// </summary>
        public BoxAndWhiskerChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            boxWhiskerChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.itl.nist.gov/div898/handbook/datasets/SPLETT2.DAT") { UseShellExecute = true });
        }

        private void Mode_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            var index = groupTo.SelectedIndex;
            if (index != -1)
            {
                switch (index)
                {
                    case 0:
                        {
                            boxSeries.BoxPlotMode = BoxPlotMode.Exclusive;
                            break;
                        }
                    case 1:
                        {
                            boxSeries.BoxPlotMode = BoxPlotMode.Inclusive;
                            break;
                        }
                    case 2:
                        {
                            boxSeries.BoxPlotMode = BoxPlotMode.Normal;
                            break;
                        }
                }
            }
        }
    }
}

