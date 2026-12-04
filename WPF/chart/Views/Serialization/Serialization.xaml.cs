
using syncfusion.demoscommon.wpf;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for Serialization.xaml
    /// </summary>
    public partial class Serialization : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="Serialization"/> class.
        /// </summary>
        public Serialization()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            parentGrid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
