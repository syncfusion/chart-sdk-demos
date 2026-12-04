
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for AreaSeriesChart3DDemo.xaml
    /// </summary>
    public partial class AreaSeriesChart3DDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="AreaSeriesChart3DDemo"/> class.
        /// </summary>
        public AreaSeriesChart3DDemo()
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
