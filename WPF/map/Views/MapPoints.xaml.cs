
using syncfusion.demoscommon.wpf;
using Syncfusion.SfSkinManager;
using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Linq;
using System.Text;
using System.Windows;
using System.Windows.Controls;

namespace syncfusion.mapdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MapPoints : DemoControl
    {
        public MapPoints()
        {
            InitializeComponent();
        }

        public MapPoints(string themename) : base(themename)
        {
            InitializeComponent();
        }

        protected override void Dispose(bool disposing)
        {
            if (maps != null)
            {
                maps.Dispose();
                maps = null;
            }

            base.Dispose(disposing);
        }
    }   
}
