
using syncfusion.demoscommon.wpf;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class TimeSpanAxis3DChart : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="TimeSpanAxis3DChart"/> class.
        /// </summary>
        public TimeSpanAxis3DChart()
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
    }
}
