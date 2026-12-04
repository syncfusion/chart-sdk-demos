
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for PieChart3D.xaml
    /// </summary>
    public partial class PieChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="PieChart3D"/> class.
        /// </summary>
        public PieChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.PieChart != null)
            {
                this.PieChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
