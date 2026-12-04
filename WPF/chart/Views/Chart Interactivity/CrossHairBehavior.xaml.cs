
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for CrossHairBehavior.xaml
    /// </summary>
    public partial class CrossHairBehavior : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CrossHairBehavior"/> class.
        /// </summary>
        public CrossHairBehavior()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            BehaviorChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}