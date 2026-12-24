<%@ Control Language="C#" AutoEventWireup="true" CodeBehind="MegaMenu.ascx.cs" Inherits="MegaMenuDemo.MegaMenu" %>
<%-- 左側模組 Mega Menu（Web Forms UserControl）
     使用前在頁面或 Master Page 引用：
       <link href="~/Content/mega-menu.css" rel="stylesheet" runat="server" />
       <script src="~/Scripts/mega-menu.js" defer></script>
     資料來源：MegaMenu.ascx.cs 的 Modules 屬性，預設讀 SampleMenuProvider。 --%>
<nav class="mm" data-mm aria-label="主選單">
    <div class="mm-left">
        <h2>模組</h2>
        <div class="mm-mods" role="tablist" aria-orientation="vertical">
            <% for (int i = 0; i < Modules.Count; i++) { %>
            <button type="button" role="tab" data-mm-tab
                    id="mm-tab-<%= i %>" aria-controls="mm-panel-<%= i %>"
                    aria-selected="<%= i == 0 ? "true" : "false" %>"
                    tabindex="<%= i == 0 ? "0" : "-1" %>"
                    class="mm-mod<%= i == 0 ? " mm-active" : "" %>">
                <span><%= Server.HtmlEncode(Modules[i].Name) %></span>
                <span class="mm-count"><%= Modules[i].ProgramCount %></span>
            </button>
            <% } %>
        </div>
        <div class="mm-all"><a href="#">全部程式 →</a></div>
    </div>

    <div class="mm-right">
        <% for (int i = 0; i < Modules.Count; i++) { %>
        <section class="mm-panel" data-mm-panel role="tabpanel"
                 id="mm-panel-<%= i %>" aria-labelledby="mm-tab-<%= i %>"
                 <%= i == 0 ? "" : "hidden" %>>
            <h3><%= Server.HtmlEncode(Modules[i].Name) %></h3>
            <div class="mm-cols">
                <% foreach (var group in Modules[i].Groups) { %>
                <div class="mm-cat">
                    <h4><%= Server.HtmlEncode(group.Title) %></h4>
                    <% foreach (var item in group.Items) { %>
                    <a href="<%= ResolveUrl(item.Url) %>"><%= Server.HtmlEncode(item.Name) %></a>
                    <% } %>
                </div>
                <% } %>
            </div>
        </section>
        <% } %>
    </div>
</nav>
<noscript>
    <style>.mm-panel[hidden]{display:block}</style>
</noscript>
