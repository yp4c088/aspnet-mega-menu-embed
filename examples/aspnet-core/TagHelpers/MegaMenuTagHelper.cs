using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace YourApp.TagHelpers
{
    /// <summary>
    /// Razor 嵌入方式（ASP.NET Core）：
    /// 1. dist/mega-menu.embed.js 放到 wwwroot/lib/mega-menu/
    /// 2. _ViewImports.cshtml 加一行：@addTagHelper *, YourApp
    /// 3. 任何 .cshtml（通常是 _Layout.cshtml）寫：
    ///      <mega-menu src="/api/menu" title="模組"></mega-menu>
    ///    就會 render 成掛載 div + script，選單資料由 /api/menu 提供。
    /// </summary>
    [HtmlTargetElement("mega-menu")]
    public class MegaMenuTagHelper : TagHelper
    {
        /// <summary>選單 JSON API 位址，後端需依登入者權限過濾後回傳</summary>
        public string Src { get; set; } = "/api/menu";

        public string Title { get; set; } = "模組";

        public string AllUrl { get; set; } = "";

        public int HoverDelay { get; set; } = 150;

        /// <summary>embed JS 路徑；若 _Layout 已引用，設成空字串避免重複</summary>
        public string ScriptSrc { get; set; } = "/lib/mega-menu/mega-menu.embed.js";

        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            output.TagName = "div";
            output.TagMode = TagMode.StartTagAndEndTag;
            output.Attributes.SetAttribute("data-mega-menu", "");
            output.Attributes.SetAttribute("data-src", Src);
            output.Attributes.SetAttribute("data-title", Title);
            output.Attributes.SetAttribute("data-hover-delay", HoverDelay.ToString());
            if (!string.IsNullOrEmpty(AllUrl))
            {
                output.Attributes.SetAttribute("data-all-url", AllUrl);
            }

            if (!string.IsNullOrEmpty(ScriptSrc))
            {
                var src = HtmlEncoder.Default.Encode(ScriptSrc);
                output.PostElement.AppendHtml($"<script src=\"{src}\" defer></script>");
            }
        }
    }
}
