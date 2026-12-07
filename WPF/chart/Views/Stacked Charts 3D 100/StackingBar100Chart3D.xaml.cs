
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StackingBar100Chart.xaml
    /// </summary>
    public partial class StackingBar100Chart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="StackingBar100Chart3D"/> class.
        /// </summary>
        public StackingBar100Chart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.sfChart != null)
            {
                this.sfChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
