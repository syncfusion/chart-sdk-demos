
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StackingBarChart3D.xaml
    /// </summary>
    public partial class StackingBarChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="StackingBarChart3D"/> class.
        /// </summary>
        public StackingBarChart3D()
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
