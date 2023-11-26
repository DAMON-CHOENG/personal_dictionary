# 更新日志

## 0.3.12.2

- 完善 TTS 语音，优化**朗读标记**功能
  - **Edge 浏览器**： **在线 TTS** 效果：<iframe src="//player.bilibili.com/player.html?bvid=BV1Zj41177Pb&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
  - **Chrome 浏览器**： **内置 TTS** 效果：<iframe src="//player.bilibili.com/player.html?bvid=BV1Mb4y1T7TM&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
- 对于 Win 中浏览器**内置 TTS 缺失问题的解决方案**：![缺失TTS](./screenshot/miss-tts.png#width-250px)
  1. 打开【设置】->【时间和语言】->【语言和区域】
  2. 点击【添加语言】，添加**英语(美国)**、**英语(英国)**，最终如图设置。![英文语言设置](./screenshot/win11-time-zone.png)
  3. 添加完成后，插件中 **TTS 声音** 选择框可以选择内置的 TTS 发音。
- 优化 popup 页面白屏体验
- 优化 F 键自由选择，跨块级元素的问题
- 修复有道翻译换行 bug
- 插件升级时，自动跳转更新日志

## 0.3.12

- 优化 TTS 语音，支持动态高亮朗读的句子中的单词（Edge 在线 TTS 功能尤为优秀）
- 增加翻译缓存，优化翻译响应

## 0.3.11

- 修复服务回收后，数据丢失，需要重新刷新才能显示的 bug
- 【设置与数据同步】
  - 【个人词库】增加点击单词播放读音

## 0.3.10

- 增加离线后自动登录功能
- 增加音标类型（美式音标、英式音标）切换
- 【设置与数据同步】
  - 【词库快筛】查询单词释义，精简展示内容、优化滚动位置
  - 【个人词库】增加词库范围提示

## 0.3.9

- 增加网络查询单词关联：原形、比较级、最高级

## 0.3.8

- **认识或不认识所有简单变形的单词**
- 优化单词释义展示的大小写变形

## 0.3.7

- Popup 中 按钮【设置与数据同步】始终显示

## 0.3.6

- **增加单词关系，单词变形、单词原形、关联单词**

<style scoped>
iframe {
  width: 100%;
  aspect-ratio: 16/9;
}
img[src*="#width-250px"] {
 width: 250px;
}
</style>
