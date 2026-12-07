using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DateTimeCategoryAxis.xaml
    /// </summary>
    public partial class DateTimeCategoryAxis : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DateTimeCategoryAxis"/> class.
        /// </summary>
        public DateTimeCategoryAxis()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            Chart.Dispose();
            base.Dispose(disposing);
        }
    }
}