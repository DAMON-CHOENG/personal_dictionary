# 常见问题

## 「安卓」 选用 Kiwi 浏览器

Chrome、Edge 在安卓平台上均不支持插件，**Kiwi** 与 Chrome 同源，支持安装插件。

## Win 缺失内置 TTS

<WinMissTTS />

## Win Edge 浏览器 <kbd>F</kbd> 键无效

- 原因：选择文本出现“微型菜单”

- Edge 设置 -> 外观 -> 选择文本时的微型菜单 -> **关闭「选择文本时显示迷你菜单」**

  ![微型菜单](./screenshot/win-mini-menu.jpg#max-width-720px){data-zoomable}

## 单词等级（内）说明

查词的时候面板右上角显示的“（内）”是什么意思？

- 未被等级词库收录，但和等级词库中的单词存在关联关系（如词根或曲折变形关系）
- 推测为常用单词，故存储在浏览器插件内部，不经过服务端查询

## 普通文本如何使用

临时方法：可以复制文本到[语雀](https://www.yuque.com/dashboard)，预览后，开启插件。

## PDF 无法使用

如果 PDF 非文字版，而是图片影印版，则无法识别。

## 打开本地 Html 文件

保存的网页（或本地的网页文件），是否能正常使用插件？

1. **启用本地文件权限**

   - 权限设置：
     ![右键打开权限](./screenshot/faq/open-setting.png#max-width-250px){data-zoomable}
   - 授权本地文件：
     ![文件授权](./screenshot/faq/allow-file-access.png#max-width-640px){data-zoomable}

2. 页面保存时，建议选择 **「网页，全部」** 。注意：不能选择<del>「网页（单个文件）」</del>!

   **示例：**
   ![本地网页文件](./screenshot/faq/save-html.jpg#max-width-320px){data-zoomable}

3. 最后，用浏览器打开保存后的网页文件，再次开启插件。

<script setup>
  import WinMissTTS from './comp/WinMissTTS.vue';
</script>

<style module>
img[src*="#max-width-720px"] {
 max-width: 720px;
}
img[src*="#max-width-640px"] {
 max-width: 640px;
}
img[src*="#max-width-320px"] {
 max-width: 320px;
}
img[src*="#max-width-250px"] {
 max-width: 250px;
}
</style>
