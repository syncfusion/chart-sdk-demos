
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Diagnostics;
using System.Windows;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    public partial class DoughnutGrouping : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DoughnutGrouping"/> class.
        /// </summary>
        public DoughnutGrouping()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            chart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void groupTo_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            var index = groupTo.SelectedIndex;
            if (index != -1)
            {
                switch (index)
                {
                    case 0:
                        {
                            doughnutSeries.GroupTo = 5;
                            doughnutSeries.YBindingPath = "Value";
                            doughnutSeries.GroupMode = PieGroupMode.Value;
                            label.SegmentLabelFormat = "$#.##'T";
                            break;
                        }
                    case 1:
                        {
                            doughnutSeries.YBindingPath = "Size";
                            doughnutSeries.GroupTo = 10;
                            doughnutSeries.GroupMode = PieGroupMode.Percentage;
                            label.SegmentLabelFormat = "P0";
                            break;
                        }
                    case 2:
                        {
                            doughnutSeries.GroupTo = 90;
                            doughnutSeries.YBindingPath = "Value";
                            doughnutSeries.GroupMode = PieGroupMode.Angle;
                            label.SegmentLabelFormat = "$#.##'T";
                            break;
                        }
                }
            }
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.visualcapitalist.com/ranked-the-largest-bond-markets-in-the-world/") { UseShellExecute = true });
        }

    }
}
