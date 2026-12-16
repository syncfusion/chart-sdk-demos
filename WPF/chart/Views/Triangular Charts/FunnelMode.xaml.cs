
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FunnelChartDemo.xaml
    /// </summary>
    public partial class FunnelMode : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FunnelMode"/> class.
        /// </summary>
        public FunnelMode()
        {
            InitializeComponent();
            comboBox.SelectedIndex = 1;
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FunnelChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void selectionChanged(object sender, SelectionChangedEventArgs e)
        {
            var index = comboBox.SelectedIndex;
            if (index != -1)
            {
                switch (index)
                {
                    case 0:
                        {
                            funnelSeries.FunnelMode = ChartFunnelMode.ValueIsWidth;
                            FunnelChart.Width = 700;
                            break;
                        }
                    case 1:
                        {
                            funnelSeries.FunnelMode = ChartFunnelMode.ValueIsHeight;
                            break;
                        }
                }
            }
        }
    }
}
