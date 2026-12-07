
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DoughnutChart3D.xaml
    /// </summary>
    public partial class DoughnutChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DoughnutChart3D"/> class.
        /// </summary>
        public DoughnutChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.DoughnutChart != null)
            {
                this.DoughnutChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
