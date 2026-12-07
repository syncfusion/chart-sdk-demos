
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class CustomizedColumn : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CustomizedColumn"/> class.
        /// </summary>
        public CustomizedColumn()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            SfChart1.Dispose();
            grid.Children.Clear(); 
            base.Dispose(disposing);
        }
    }
}
