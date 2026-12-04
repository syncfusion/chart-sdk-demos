
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class ScatterSeriesChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ScatterSeriesChart3D"/> class.
        /// </summary>
        public ScatterSeriesChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.scatterChart != null)
            {
                this.scatterChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
