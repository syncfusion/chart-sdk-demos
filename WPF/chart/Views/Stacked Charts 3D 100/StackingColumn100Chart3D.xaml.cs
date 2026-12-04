
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;


namespace syncfusion.chartdemos.wpf
{

    /// <summary>
    /// Interaction logic for StackingColumn100Chart3D.xaml
    /// </summary>
    public partial class StackingColumn100Chart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="StackingColumn100Chart3D"/> class.
        /// </summary>
        public StackingColumn100Chart3D()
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

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.atlanticcouncil.org/wp-content/uploads/2020/09/CLOUD-MYTHS-REPORT.pdf") { UseShellExecute = true });
        }
    }
}
