using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for AnnotationToolTip.xaml
    /// </summary>
    public partial class AnnotationToolTip : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="AnnotationToolTip"/> class.
        /// </summary>
        public AnnotationToolTip()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (FastlineChart != null)
            {
                FastlineChart.Dispose();
                FastlineChart = null;
            }

            mainGrid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
