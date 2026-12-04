
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.HeatMap;
using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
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

namespace syncfusion.heatmapdemos.wpf
{
    /// <summary>
    /// Interaction logic for Legend.xaml
    /// </summary>
    public partial class LegendDemo : DemoControl
    {
        public LegendDemo()
        {
            InitializeComponent();
        }
        public LegendDemo(string themename) : base(themename)
        {
            InitializeComponent();
        }
    }
}
