
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MVVMBindingDemo.xaml
    /// </summary>
    public partial class MVVMBindingDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MVVMBindingDemo"/> class.
        /// </summary>
        public MVVMBindingDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            columnChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
