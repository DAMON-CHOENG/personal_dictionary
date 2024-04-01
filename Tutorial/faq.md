# 常见问题 FAQ

## 普通文本（如 txt 文件）如何使用

临时方法：可以复制文本到[语雀](https://www.yuque.com/dashboard)，预览后，开启插件。

## 安卓 为什么选择 Kiwi 浏览器

Chrome、Edge 在安卓平台上均不支持插件，**Kiwi**与 Edge、Chrome 同源，支持安装插件。

## Win 缺失内置 TTS

<WinMissTTS />

## Win Edge 浏览器 <kbd>F</kbd> 键无效

- 原因：选择文本出现“微型菜单”

- Edge 设置 -> 外观 -> 选择文本时的微型菜单 -> **关闭「选择文本时显示迷你菜单」**

  <img data-zoomable width="720" src="../screenshot/win-mini-menu.jpg" />

## PDF 无法使用

如果 PDF 非文字版，而是图片影印版，则无法识别。

## 请问查词的时候面板右上角显示的“（内）”是什么意思

不属于等级词库，但和等级词库中的单词存在关联关系（如词根或曲折变形关系）。
推测为常用单词，故存储在浏览器本地（内部），可不经过服务端查询。

<script setup>
  import WinMissTTS from '../comp/WinMissTTS.vue';
</script>
