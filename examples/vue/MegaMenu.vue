<template>
  <div ref="host"></div>
</template>

<script>
// dist/mega-menu.embed.js 放進專案後 import，或在 index.html 用 <script> 全域載入
import "../../dist/mega-menu.embed.js";

/**
 * Vue 3 嵌入：mounted 時 mount、unmounted 時 destroy。
 *   <MegaMenu src="/api/menu" @select="go" />
 *   go(detail) { this.$router.push(detail.item.url); }
 */
export default {
  name: "MegaMenu",
  props: {
    src: { type: String, default: "/api/menu" },
    title: { type: String, default: "模組" }
  },
  emits: ["select"],
  mounted() {
    this.menu = window.MegaMenu.mount(this.$refs.host, {
      src: this.src,
      title: this.title,
      onSelect: (detail) => {
        this.$emit("select", detail);
        return false; // 攔截預設導航，改由 Vue Router 處理
      }
    });
  },
  unmounted() {
    if (this.menu) this.menu.destroy();
  }
};
</script>
