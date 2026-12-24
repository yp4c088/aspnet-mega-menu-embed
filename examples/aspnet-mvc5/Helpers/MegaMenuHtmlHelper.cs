using System.Web;
using System.Web.Mvc;

namespace YourApp.Helpers
{
    /// <summary>
    /// Razor 嵌入方式（ASP.NET MVC 5）：
    /// 1. dist/mega-menu.embed.js 放到 Scripts/
    /// 2. _Layout.cshtml 寫：
    ///      @using YourApp.Helpers
    ///      @Html.MegaMenu("/api/menu")
    /// </summary>
    public static class MegaMenuHtmlHelper
    {
        public static MvcHtmlString MegaMenu(
            this HtmlHelper html,
            string src = "/api/menu",
            string title = "模組",
            string scriptSrc = "~/Scripts/mega-menu.embed.js")
        {
            var div = new TagBuilder("div");
            div.Attributes["data-mega-menu"] = "";
            div.Attributes["data-src"] = src;
            div.Attributes["data-title"] = title;

            var script = "";
            if (!string.IsNullOrEmpty(scriptSrc))
            {
                var url = new UrlHelper(html.ViewContext.RequestContext).Content(scriptSrc);
                var tag = new TagBuilder("script");
                tag.Attributes["src"] = url;
                tag.Attributes["defer"] = "defer";
                script = tag.ToString(TagRenderMode.Normal);
            }

            return MvcHtmlString.Create(div.ToString(TagRenderMode.Normal) + script);
        }
    }
}
