
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DataTableBindingDemo.xaml
    /// </summary>
    public partial class DataTableBindingDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DataTableBindingDemo"/> class.
        /// </summary>
        public DataTableBindingDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            BarChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
