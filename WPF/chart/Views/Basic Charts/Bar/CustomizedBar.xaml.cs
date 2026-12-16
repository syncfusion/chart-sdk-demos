
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;

using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for BarChartDemo.xaml
    /// </summary>
    public partial class CustomizedBar : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CustomizedBar"/> class.
        /// </summary>
        public CustomizedBar()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            BarChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }    
}
