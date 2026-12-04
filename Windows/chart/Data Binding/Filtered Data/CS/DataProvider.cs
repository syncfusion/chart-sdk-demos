using System;
using System.Windows.Forms;

namespace Syncfusion.Windows.Forms.Chart.Samples
{
	/// <summary>
	/// This class replaces data provider (behaves like external data source).
	/// </summary>
	public class DataProvider
	{
		public Timer timer1 = new Timer();
			
		public DataProvider()
		{
			this.timer1.Enabled = false;
			this.timer1.Interval = 800;
		}
	}
}