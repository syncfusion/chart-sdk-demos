
using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for ScaleBreakDemo.xaml
    /// </summary>
    public partial class ScaleBreakDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ScaleBreakDemo"/> class.
        /// </summary>
        public ScaleBreakDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            ScaleChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.worlddata.info/highest-mountains.php") { UseShellExecute = true });
        }
    }
}
