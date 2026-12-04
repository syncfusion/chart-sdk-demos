namespace BI.PivotChart
{
    using Windows.Globalization;
    using Common;

    /// <summary>
    /// This class represent the KPI report 
    /// </summary>
    public sealed partial class KPI : SampleLayout
    {
        #region Private Members

        ViewModelKPI kpiViewModel = new ViewModelKPI();

        #endregion

        #region Constructor
        /// <summary>
        /// Initializes the new instance of <see cref="KPI">KPI></see>/>
        /// </summary>
        public KPI()
        {
            ApplicationLanguages.PrimaryLanguageOverride = "en-US";
            InitializeComponent();
            DataContext = this.kpiViewModel;
        }

        #endregion

        /// <summary>
        /// Performs application-defined tasks associated with freeing, releasing, or resetting unmanaged resources.
        /// </summary>
        public sealed override void Dispose()
        {
            this.PivotChart?.Dispose();
            this.PivotChart = null;
            this.kpiViewModel?.Dispose();
            this.DataContext = null;
            base.Dispose();
        }
    }
}