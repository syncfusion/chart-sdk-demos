using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DateTimeAxisDemo.xaml
    /// </summary>
    public partial class DateTimeAxisDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DateTimeAxisDemo"/> class.
        /// </summary>
        public DateTimeAxisDemo()
        {
            InitializeComponent();

        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            Chart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://fred.stlouisfed.org/series/EXUSEU") { UseShellExecute = true });
        }
    }
}