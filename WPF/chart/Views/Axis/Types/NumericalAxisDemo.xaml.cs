

using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for NumericalAxisDemo.xaml
    /// </summary>
    public partial class NumericalAxisDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="NumericalAxisDemo"/> class.
        /// </summary>
        public NumericalAxisDemo()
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
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.google.com/search?q=india+vs+australia+odi+result+2019&oq=indian+vs+australia+odi+res&aqs=chrome.2.69i57j0l5.11336j1j4&sourceid=chrome&ie=UTF-8") { UseShellExecute = true });
        }
    }
}