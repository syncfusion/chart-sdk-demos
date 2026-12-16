
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for PyramidChartDemo.xaml
    /// </summary>
    public partial class PyramidMode : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="PyramidMode"/> class.
        /// </summary>
        public PyramidMode()
        {
            InitializeComponent();
            comboBox.SelectedIndex = 0;
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            PyramidChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void groupTo_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            var index = comboBox.SelectedIndex;
            if (index != -1)
            {
                switch (index)
                {
                    case 0:
                        {
                            pyramidSeries.PyramidMode = ChartPyramidMode.Linear;
                            break;
                        }
                    case 1:
                        {
                            pyramidSeries.PyramidMode = ChartPyramidMode.Surface;
                            break;
                        }
                }
            }
        }
    }
}
