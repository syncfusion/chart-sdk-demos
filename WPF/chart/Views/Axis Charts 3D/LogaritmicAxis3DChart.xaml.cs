
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class LogaritmicAxis3DChart : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="LogaritmicAxis3DChart"/> class.
        /// </summary>
        public LogaritmicAxis3DChart()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.areaChart != null)
            {
                this.areaChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
