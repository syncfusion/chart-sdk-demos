

using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for CategoryAxisDemo.xaml
    /// </summary>
    public partial class CategoryAxisDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CategoryAxisDemo"/> class.
        /// </summary>
        public CategoryAxisDemo()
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
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://explodingtopics.com/blog/countries-internet-users") { UseShellExecute = true });
        }
    }
}