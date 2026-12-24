using System;
using System.Collections.Generic;
using System.Web.UI;

namespace MegaMenuDemo
{
    public partial class MegaMenu : UserControl
    {
        /// <summary>
        /// 選單資料。預設在 Page_Load 從 SampleMenuProvider 載入；
        /// 也可以由頁面直接指定：MegaMenu1.Modules = 我的查詢結果;
        /// </summary>
        public List<MenuModule> Modules { get; set; } = new List<MenuModule>();

        protected void Page_Load(object sender, EventArgs e)
        {
            if (Modules.Count == 0)
            {
                // TODO: 換成依登入者權限過濾後的查詢，
                // 例如 SampleMenuProvider.GetModules(Session["UserId"] as string)
                Modules = SampleMenuProvider.GetModules();
            }
        }
    }
}
