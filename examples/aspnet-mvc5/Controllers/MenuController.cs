using System.Web.Mvc;
using YourApp.Services;

namespace YourApp.Controllers
{
    /// <summary>
    /// 選單資料 API（MVC 5 版）：GET /Menu/GetMenu
    /// TODO 正式上線：加上 [Authorize]，GetModules 改查 DB 並依登入者權限過濾。
    /// MVC 5 Json 預設輸出 PascalCase，embed JS 兩種命名都吃，不用另外轉。
    /// </summary>
    // [Authorize]
    public class MenuController : Controller
    {
        [HttpGet]
        public JsonResult GetMenu()
        {
            return Json(SampleMenuProvider.GetModules(), JsonRequestBehavior.AllowGet);
        }
    }
}
