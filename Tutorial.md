# 使用教程

## 简明视频教程

- **快速上手** <iframe src="//player.bilibili.com/player.html?bvid=BV19c41197D3&page=1&autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>

  <TTS />

## 一、介绍

这是一款构建「**个人词库**」的浏览器（Chrome/Edge）插件。

### 目的

为了解决英语阅读中，因词汇量不足，频繁查询词典，打断阅读节奏，耐心耗尽的问题。

### 功能

- **高亮网页中的英文生词，提供单词释义及快捷交互，以最小干扰的方式，建立个人词库。**

- 在持续的使用过程中，词库逐渐完善匹配，更加精确地高亮英文网页中生词，**为用户带来源源不断的正向反馈**。
<!--

### 类似插件

Google 翻译、沉浸式翻译、ReLingo、在线词典助手、划词翻译 ... -->

<!--
### 背景

学校考试的英文阅读理解，通常不是你感兴趣的材料，未必有相应的背景知识，再加上词汇量不足，那么阅读完全变成负反馈，产生厌倦排斥的心理。而你主动选取的感兴趣的文章，正是最好的情境。希望能通过这款插件，让你能在感兴趣的情境中遨游得更为轻松。长此以往，生词逐渐内化为你自己的词汇，成为你的一部分。
**短期记忆 + 情景 + 重复 = 长期记忆**
### 不解决
不解决语法、常用搭配、语句结构分析等。
-->

## 二、安装教程

### 1. 在线安装

- [Chrome 应用商店](https://chrome.google.com/webstore/detail/ecneibafmplgkfjomcbbgbajkleanoml)
- [Edge 应用商店](https://microsoftedge.microsoft.com/addons/detail/egcempkdcpieaobaboopdpfkehceccbd)
- [App Store](https://apps.apple.com/cn/app/个人词库/id6475354792)

### 2. iOS 移动端安装 {#ios-safari}

- 直接打开链接 [个人词库 in App Store](https://apps.apple.com/cn/app/个人词库/id6475354792)，或者
- 进入 App Store，搜索“个人词库”，点击安装
  ![iOS扩展安装](./screenshot/ios/appstore.jpg#max-width-512px)

### 3. 安卓 移动端安装 {#android-kiwi}

- a. 下载 **Kiwi** 浏览器（可安装 Chrome 插件，可**在线安装**或**本地安装**）

  - [GitHub Releases](https://github.com/kiwibrowser/src.next/releases/)（需科学上网），或者
  - [Kiwi 浏览器中文网](https://kiwibrowsercn.github.io/)（选择合适的镜像地址下载）

- b. 在 **Kiwi** 中安装插件

  - 点击“**...**”(地址栏最右侧图标)，点击“**扩展程序**”，打开扩展程序页面: **kiwi://extensions**
  - 安装
    - **在线安装**：（需科学上网）选择“**三 扩展程序**”，访问 Chrome 应用商店搜索**个人词库**
    - **手动安装**：
      - [下载离线安装包](./extension-releases/personal-vocabulary-0.3.16.zip)（适用于 Chrome、Edge、[Kiwi For 安卓](#android-kiwi)）
      - 勾选开发者模式，点击按钮 <button style="border: 1px solid gray;">+(from .zip/.crx/.user.js)</button>
      - 选择刚下载的 .zip 文件，安装完成的示意图：
        ![kiwi扩展安装](./screenshot/kiwi/kiwi扩展安装.jpg#max-width-512px)

  <!-- - 设置 Kiwi： TODO: -->

- 安装后，请查看[这里](/UpdateLog#android-adapt)更新说明

### 4. 本地安装

- [下载离线安装包](./extension-releases/personal-vocabulary-0.3.16.zip)（仅适用于 Chrome、Edge、[Kiwi](#android-kiwi)）
- 解压 personal-vocabulary.zip 文件。
  <img width="720" src="./screenshot/chrome-dev-mode.png" />
- 复制 URL: **chrome://extensions/**，打开【扩展程序】页面
- 勾选【开发者模式】
- 点击【加载已解压的扩展程序】，选择第一步解压后的文件目录

## 三、使用说明

### 1. 插件设置

#### a. 置顶插件

<table>
  <tr>
    <td>
      <img width="420" src="./screenshot/popup/置顶插件.png" />
    </td>
    <td>
      <ul>
        <li>点击<b>扩展图标</b>（类似拼图形状）</li>
        <li>在展开列表中，点击<b>置顶操作</b></li>
      </ul>
    </td>
  </tr>
</table>

#### b. 功能设置

<!--
- **高亮**：
  - **颜色**：由于存在浅色和深色等主题，建议选择**中性灰色**。
  - **样式**：为尽量不改动原文样式，且不让高亮显得特别突兀，样式只支持 **三选一**。
  - **策略**：**动态策略**实时高亮网页中视野范围内的单词；**全文策略**高亮网页内所有单词。
- **快捷键**：采用 空格 ASDF 作为快捷键，因为左手放在键盘上更方便。其中 F 键可以连按，减少记忆负担
  - **空格**：当出现单词释义时，空格键可快速**增加生词**、**删除生词**。
  - **A/F\*1**: **查单词**。在单词上按 **A 键**或 **F 键**。
  - **S/F\*2**: **翻译短句**，通常指逗号分隔的短句。在单词上按 **S 键** 或 **FF 键**。
  - **D/F\*3**: **翻译整句**。在单词上按 **D 键** 或 **FFF 键**。
- **文本翻译引擎**：对短句、整句进行翻译，选择**有道、谷歌**翻译引擎
- **自动发音**：对单词、短句、整句，是否继续自动发音，**视觉、听觉组合加强记忆**
- **发音次数**：在自动发音的前提下，**连续播放**几次，可以设置 1-3 次，默认 1 次
- **单词长度**：至少几个字符认定为**有效单词**。用来**减少无效词汇或缩略语干扰**，默认为 4

![高亮设置](screenshot/popup/高亮设置.png)
-->

<table>
  <tr>
    <td>
      <img width="250" src="./screenshot/popup/点击图标-高亮设置.png" />
    </td>
    <td>
      <ul>
        <li><b>标记高亮生词</b>: 高亮当前网页中的生词，默认快捷键 <kbd>Alt</kbd>+<kbd>U</kbd>。</li>
        <li><b>设置与数据同步</b>: 打开<a href="#_3-词库管理">词库管理页面</a>。</li>
        <li><b>高亮设置</b>:
          <ul>
            <li>
              <div><b>样式</b>: 由于存在浅色和深色等主题，支持<b style="background-color: #c8c0ff;">背景色</b>+<b style="color: blue;">字体色</b>+<b style="border-bottom: 1px solid black;">下划线</b>组合设置。</div>
              <div>注意: 通过插件打开PDF时，仅支持<b style="background-color: #c8c0ff;">背景色</b>+<b style="border-bottom: 1px solid black;">下划线</b>组合设置。<b style="color: blue;">字体色</b>对渲染有冲突。</div>
            </li>
            <li><b>策略</b>: <b>全文策略</b>高亮网页内所有单词；<b>动态策略</b>实时高亮视野范围内的单词。</li>
          </ul>
        </li>
        <li>
          <div>
            <div><b>快捷操作</b>:</div>
            <div></div>
          </div>
          <ul>
            <li>
              <b>电脑端</b>: 采用 <kbd>Space</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>Q</kbd> 作为快捷键，<b>左手放在键盘上更方便</b>。
              <img width="250" src="./screenshot/popup/电脑端快捷操作.png" />
              <ul>
                <li><b>A键</b>: <b>查询单词</b>。在单词上按 <kbd>A</kbd> 键。</li>
                <li><b>空格</b>: 当出现单词释义时，<kbd>Space</kbd>可快速<b>增加生词</b>、<b>删除生词</b>。</li>
                <li><b>S键</b>: <b>翻译短句</b>，通常指逗号分隔的短句。在单词所在段落上按 <kbd>S</kbd> 键。</li>
                <li><b>D键</b>: <b>翻译整句</b>。在单词所在段落上按 <kbd>D</kbd> 键。</li>
                <li><b>F键</b>: <b>翻译选区</b>。选择要翻译的文本，再按 <kbd>F</kbd> 键翻译。</li>
              </ul>
            </li>
            <li>
              <b>移动端</b>: 采用 <kbd>点</kbd> <kbd>滑</kbd> <kbd>选</kbd> 作为快捷操作，<b>只需单手就能满足交互</b>。
              <img width="250" src="./screenshot/popup/移动端快捷操作.png" />
              <ul>
                <li><b>点</b>: 点击单词，查看释义。</li>
                <li><b>滑</b>: 滑动单词，翻译整句。</li>
                <li><b>选</b>: 查询或翻译已选择内容。</li>
              </ul>
            </li>
          </ul>
        </li>
        <li><b>自动发音</b>：对单词、短句、整句，自动发音，<b>视听结合</b>强化记忆。</li>
        <li><b>发音次数</b>：自动发音时，<b>连续朗读</b>多次，默认 1 次。</li>
        <li>
          <b>语音类型</b>：<b>内置语音</b>：TTS（文本转语音）、<b>在线语音</b>：有道
          <ul>
            <li>使用TTS时，可以<b>选择人声</b>、<b>调整语速</b>、部分选择支持<b>实时标记</b>当前单词</li>
            <li>TTS语音也包含<b>离线</b>和<b>在线</b>声音合成。离线速度快，在线质量更佳</li>
          </ul>
        </li>
        <li><b>翻译引擎</b>：选择翻译服务商，对短句、整句、选区进行翻译。</li>
        <!-- <li><b>单词长度</b>：<b>有效单词</b>至少几个字符,用来<b>减少</b>无效词汇或缩略语<b>干扰</b>，默认为 4。</li> -->
      </ul>
    </td>
  </tr>
</table>

#### c. Windows 下缺失内置 TTS 的解决方案 {#win-miss-tts}

<WinMissTTS />

#### d. Windows 下 Edge 浏览器，选择文本出现“微型菜单”，导致 <kbd>F</kbd> 快捷键无效的解决方案{#win-mini-menu}

- Edge 设置 -> 外观 -> 选择文本时的微型菜单 -> **关闭「选择文本时显示迷你菜单」**
  <img width="720" src="./screenshot/win-mini-menu.jpg" />

### 2. 阅读展示

以 [Vue 开发文档](https://vuejs.org/) 和 [环球时报](https://www.globaltimes.cn/) 为例：(或其他技术类、新闻类英文网站)

#### a. 高亮生词

- 鼠标悬浮在高亮词汇时，展示释义
- <kbd>Space</kbd> 键: 删除生词，取消高亮

<!-- <span style="background-color: #FDD0D0;">高亮样式</span>(红色背景)

> ![高亮生词-展示释义](screenshot/content/高亮生词-展示释义-vue.jpg) -->

<!-- <span style="border-bottom: 1px solid gray;">高亮样式</span>(灰色下划线) -->

> <span style="background-color: #c8c0ff;">高亮样式</span>(背景)
> ![高亮生词-展示释义](screenshot/content/高亮生词-展示释义.png)

#### b. 查询单词

- <kbd>A</kbd> 键: 查询鼠标所在单词释义
- <kbd>Space</kbd> 键:
  - 加入生词，同时高亮
  - 剔除生词，同时取消高亮

<!-- > 高亮样式(红色背景)
> ![单词释义](screenshot/content/查询单词释义-vue.jpg) -->

> <span style="border-bottom: 1px solid gray;">高亮样式</span>(下划线)
> ![单词释义](screenshot/content/查询单词释义.png)

#### c. 短句翻译

- <kbd>S</kbd> 键: 翻译鼠标所在短句

![生词一览](screenshot/content/短句翻译.png)

#### d. 整句翻译

- <kbd>D</kbd> 键: 翻译鼠标所在整句

![整句翻译](screenshot/content/整句翻译.png)

#### e. 选择翻译

- <kbd>F</kbd> 键: 1.先选择文本，2.再按 <kbd>F</kbd> 键翻译选择内容

![整句翻译](screenshot/content/选择翻译.png)

#### f. 生词一览

- 展示文章中出现的所有生词
- 可以预习、复习、剔除生词

![生词一览](screenshot/content/生词一览.png)

### 3. 词库管理

#### a. 单词设置

- 选择等级： 选择最接近个人水平的等级
- 词库导入、导出

![单词设置](screenshot/options/单词设置.png)

<!--
#### b. 等级词库

**词库等级按照考试等级的词汇量数量进行分级。**

**注意各等级词汇已经过筛选！** 高等级的词汇不包括任何低等级的词汇，减少重复，便于用户自测。

可以在等级词汇表格里，**查看单词释义**，并**增加生词**（不认识的单词），**增加熟词**（已认识的单词）。

![等级词库](screenshot/options/等级词库.png)
-->

#### b. 词库快筛

通过直接粗暴的方式进行快速筛选，一步到位建立个人词库 😄

**注意：各等级词汇已经过筛选！** 高等级的词汇不包括低等级的词汇，减少重复，便于自测。

<!-- 是等级词库的筛选方式的**另一种快捷实现**。简单快速，适用于想尽快完善个人词库的急性子同学。 -->

| 鼠标点击        | ≤ 当前等级     | > 当前等级     |
| :-------------- | :------------- | :------------- |
| <kbd>左键</kbd> | 表示**不认识** | 表示**已认识** |
| <kbd>右键</kbd> | 查询单词释义   | 查询单词释义   |

![词库快筛](screenshot/options/词库快筛.png)

#### c. 个人词库

- 展示<b>等级内「不认识」的单词</b>

![个人词库-不认识的单词](screenshot/options/个人词库-不认识的单词.png)

- 展示<b>等级外「已认识」的单词</b>

![个人词库-已认识的单词](screenshot/options/个人词库-已认识的单词.png)

#### d. 高亮规则 {#highlight-rule}

<HighlightRule />

<!-- ## 提交 bug/建议反馈

1.  新建 Issue -->

<!-- ## 赞助作者 -->

## 四、联系我们

如果您有任何关于插件使用上的建议，请通过以下方式联系我们：

电子邮件：<wamich@126.com>

<script setup>
  import WinMissTTS from './comp/win-miss-tts.md';
  import HighlightRule from './comp/highlight-rule.md';
  import TTS from './comp/tts.md';
</script>

<style module>
iframe {
  width: 360px;
  aspect-ratio: 16/9;
}

img[src*="#max-width-512px"] {
 max-width: 512px;
}

</style>
