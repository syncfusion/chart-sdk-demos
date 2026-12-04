
using syncfusion.demoscommon.wpf;
using Syncfusion.SfSkinManager;
using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Linq;
using System.Text;
using System.Windows;


namespace syncfusion.mapdemos.wpf
{
    /// <summary>
    /// Interaction logic for MultiLayer.xaml
    /// </summary>
    public partial class MultiLayer : DemoControl
    {
        public MultiLayer()
        {
            InitializeComponent();
        }

        public MultiLayer(string themename) : base(themename)
        {
            InitializeComponent();
        }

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
