
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MultiLevelLabelsDemo.xaml
    /// </summary>
    public partial class MultiLevelLabelsDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MultiLevelLabelsDemo"/> class.
        /// </summary>
        public MultiLevelLabelsDemo()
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

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://en.climate-data.org/oceania/australia/new-south-wales/sydney-24/") { UseShellExecute = true });
        }
    }
}
