
using syncfusion.demoscommon.wpf;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StackingColumn100Chart3D.xaml
    /// </summary>
    public partial class ClusterStakingColumn3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ClusterStakingColumn3D"/> class.
        /// </summary>
        public ClusterStakingColumn3D()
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
