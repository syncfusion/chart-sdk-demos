
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for SelectionBehavior.xaml
    /// </summary>
    public partial class DataPointSelection : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DataPointSelection"/> class.
        /// </summary>
        public DataPointSelection()
        {
            InitializeComponent();                
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            chart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
