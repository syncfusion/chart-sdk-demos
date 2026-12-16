
using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for CustomTooltip.xaml
    /// </summary>
    public partial class CustomTooltip : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CustomTooltip"/> class.
        /// </summary>
        public CustomTooltip()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            sampleChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.indexmundi.com/g/g.aspx?v=72&c=gm&c=mx&l=en") { UseShellExecute = true });
        }
    } 
}
