using System.Collections.Generic;
using System.Linq;

namespace YourApp.Models
{
    /// <summary>模組（左側主選單一項）</summary>
    public class MenuModule
    {
        public string Name { get; set; }
        public List<MenuGroup> Groups { get; set; } = new List<MenuGroup>();

        /// <summary>左側顯示的程式數量，自動計算</summary>
        public int ProgramCount
        {
            get { return Groups.Sum(g => g.Items.Count); }
        }
    }

    /// <summary>分類（右側一欄的標題）</summary>
    public class MenuGroup
    {
        public string Title { get; set; }
        public List<MenuItem> Items { get; set; } = new List<MenuItem>();
    }

    /// <summary>程式（右側一個連結）</summary>
    public class MenuItem
    {
        public string Name { get; set; }
        public string Url { get; set; }
    }
}
