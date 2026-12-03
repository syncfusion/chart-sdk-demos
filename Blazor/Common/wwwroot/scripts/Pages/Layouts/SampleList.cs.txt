using System.Collections.Generic;
namespace BlazorDemos
{
    internal partial class SampleConfig
    {
         public List<Sample> DashboardLayout { get; set; } = new List<Sample>{
            new Sample
            {
                Name = "Overview",
                Category = "Dashboard Layout",
                Directory = "Layouts/DashboardLayout",
                Type = SampleType.None,
                Url = "dashboard-layout/overview",
                FileName = "Overview.razor",
                MetaTitle = "Blazor Dashboard Layout - Overview | Layouts Demos | Syncfusion",
                HeaderText = "Blazor Dashboard Layout Example - Overview",
                MetaDescription = "See how the Syncfusion Blazor Dashboard Layout creates flexible panel-based layouts for arranging, resizing, and organizing content in a responsive grid system",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-dashboard"
            },
            new Sample
            {
                Name = "Default Functionalities",
                Category = "Dashboard Layout",
                Directory = "Layouts/DashboardLayout",
                Url = "dashboard-layout/default",
                MetaTitle = "Blazor Dashboard Layout - Default | Layouts Demos | Syncfusion",
                FileName = "Default.razor",
                HeaderText = "Blazor Dashboard Layout Example - Default Functionalities",
                MetaDescription = "See how the Syncfusion Blazor Dashboard Layout implements panels with drag-and-drop, resizing, and responsive behavior for creating interactive dashboards",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-dashboard"
            },
            new Sample
            {
                Name = "Predefined Layouts",
                Category = "Dashboard Layout",
                Directory = "Layouts/DashboardLayout",
                Type = SampleType.None,
                Url = "dashboard-layout/predefined-layouts",
                FileName = "PredefinedLayouts.razor",
                MetaTitle = "Blazor Dashboard Layout - Predefined Layouts Examples | Syncfusion",
                HeaderText = "Blazor Dashboard Layout Example - Predefined Templates",
                MetaDescription = "See how the Syncfusion Blazor Dashboard Layout applies ready to use templates to customize panel arrangements for common dashboard scenarios efficiently."
            },
            new Sample
            {
                Name = "API",
                Category = "Dashboard Layout",
                Directory = "Layouts/DashboardLayout",
                Url = "dashboard-layout/api",
                FileName = "API.razor",
                MetaTitle = "Blazor Dashboard Layout Examples - API | Layouts Demos | Syncfusion",
                HeaderText = "Blazor Dashboard Layout Example - API Usage",
                MetaDescription = "See how the Syncfusion Blazor Dashboard Layout controls panels programmatically to add, remove, resize, and rearrange panels using code-based operations."
            },
            new Sample
            {
                Name = "Editable Dashboard",
                Category = "Dashboard Layout",
                Directory = "Layouts/DashboardLayout",
                Url = "dashboard-layout/editable-dashboard-layout",
                FileName = "EditableDashboardLayout.razor",
                MetaTitle = "Blazor Dashboard Layout - Editable Dashboard Examples | Syncfusion",
                HeaderText = "Blazor Dashboard Layout Example - Editable Dashboard",
                MetaDescription = "See how the Syncfusion Blazor Dashboard Layout provides a customizable interface with dynamic panel management to add and configure panels at runtime.",
            },
        };

    }
}
