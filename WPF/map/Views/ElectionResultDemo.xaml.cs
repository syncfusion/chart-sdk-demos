
using syncfusion.demoscommon.wpf;
using Syncfusion.SfSkinManager;
using Syncfusion.UI.Xaml.Maps;
using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;

namespace syncfusion.mapdemos.wpf
{
    /// <summary>
    /// Interaction logic for ElectionResultDemo.xaml
    /// </summary>
    public partial class ElectionResultDemo : DemoControl
    {
        #region Constructor

        public ElectionResultDemo()
        {
            InitializeComponent();
        }

        public ElectionResultDemo(string themename) : base(themename)
        {
            InitializeComponent();
        }
        #endregion

        protected override void Dispose(bool disposing)
        {
            if (map != null)
            {
                map.Dispose();
                map = null;
            }

            base.Dispose(disposing);
        }
    }   
}
