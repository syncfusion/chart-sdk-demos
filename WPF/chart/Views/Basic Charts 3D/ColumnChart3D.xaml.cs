
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class ColumnChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ColumnChart3D"/> class.
        /// </summary>
        public ColumnChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.columnChart != null)
            {
                this.columnChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.fda.gov/food/food-labeling-nutrition/raw-fruits-poster-text-version-accessible-version") { UseShellExecute = true });
        }
    }
}
