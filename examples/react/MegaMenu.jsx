import { useEffect, useRef } from "react";
// dist/mega-menu.embed.js 放進專案後 import，或在 index.html 用 <script> 全域載入
import "../../dist/mega-menu.embed.js";

/**
 * React 嵌入：mount 在 useEffect、destroy 在 cleanup，
 * onSelect 回傳 false 可攔截導航改走 React Router。
 *   <MegaMenu src="/api/menu" onSelect={(d) => { navigate(d.item.url); return false; }} />
 */
export default function MegaMenu({ src = "/api/menu", title = "模組", onSelect }) {
  const ref = useRef(null);

  useEffect(() => {
    const menu = window.MegaMenu.mount(ref.current, { src, title, onSelect });
    return () => menu.destroy();
  }, [src, title, onSelect]);

  return <div ref={ref} />;
}
