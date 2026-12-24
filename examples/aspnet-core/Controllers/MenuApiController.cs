using Microsoft.AspNetCore.Mvc;
using YourApp.Services;

namespace YourApp.Controllers
{
    /// <summary>
    /// 選單資料 API：GET /api/menu
    /// 回傳 JSON 契約見 docs/json-contract.md。
    /// TODO 正式上線：
    ///   1. 加上 [Authorize]（範例先註解，方便本機直接試）
    ///   2. GetModules 改查資料庫，並依 User.Identity 過濾權限——
    ///      沒權限的程式不要回傳，只靠前端隱藏看原始碼就找得到網址。
    /// </summary>
    // [Authorize]
    [ApiController]
    [Route("api/menu")]
    public class MenuApiController : ControllerBase
    {
        [HttpGet]
        public IActionResult Get()
        {
            var modules = SampleMenuProvider.GetModules();
            return Ok(modules); // ASP.NET Core 預設輸出 camelCase，embed JS 兩種都吃
        }
    }
}
