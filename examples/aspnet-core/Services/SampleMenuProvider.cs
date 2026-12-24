using System.Collections.Generic;
using YourApp.Models;

namespace YourApp.Services
{
    /// <summary>
    /// 選單資料來源。正式上線時把 GetModules 換成資料庫查詢，
    /// 並且「在後端就依登入者權限過濾」——沒權限的程式不要回傳到前端，
    /// 只靠前端隱藏，使用者看原始碼就找得到網址。
    /// </summary>
    public static class SampleMenuProvider
    {
        // TODO: 改成 GetModules(string userId)，查 DB 並做權限過濾
        public static List<MenuModule> GetModules()
        {
            return new List<MenuModule>
            {
                Module("人事行政",
                    Group("員工資料", "員工基本資料", "組織與職位", "異動紀錄"),
                    Group("招募任用", "職缺管理", "面試排程", "報到作業"),
                    Group("教育訓練", "課程管理", "訓練紀錄", "證照到期提醒")),
                Module("薪資考勤",
                    Group("考勤", "班表維護", "請假申請", "加班申請", "異常出勤查詢"),
                    Group("薪資", "薪資計算", "薪資單查詢", "獎金作業"),
                    Group("保險", "勞健保加退保", "投保級距調整")),
                Module("財務會計",
                    Group("應收應付", "應收帳款", "應付帳款", "付款作業"),
                    Group("總帳", "傳票登錄", "月結作業", "財務報表"),
                    Group("預算", "預算編列", "預算執行查詢")),
                Module("採購資產",
                    Group("採購", "請購單", "採購單", "驗收作業"),
                    Group("資產", "財產登記", "盤點作業", "報廢申請")),
                Module("系統管理",
                    Group("權限", "使用者管理", "角色與權限", "選單維護"),
                    Group("稽核", "操作紀錄", "登入紀錄")),
            };
        }

        private static MenuModule Module(string name, params MenuGroup[] groups)
        {
            return new MenuModule { Name = name, Groups = new List<MenuGroup>(groups) };
        }

        private static MenuGroup Group(string title, params string[] programNames)
        {
            var group = new MenuGroup { Title = title };
            foreach (var programName in programNames)
            {
                // TODO: Url 改成該程式的實際路徑，例如 "~/Hr/Employee.aspx"
                group.Items.Add(new MenuItem { Name = programName, Url = "#" });
            }
            return group;
        }
    }
}
