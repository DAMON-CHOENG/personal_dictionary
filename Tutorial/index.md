# 桌面端教程

## 视频教程

<iframe class="w-full w-max-[640px] aspect-video" src="//player.bilibili.com/player.html?bvid=BV19c41197D3&page=1&autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>

## 一. 插件设置

### 1. 置顶插件

<div class="flex justify-center items-center flex-wrap md:flex-nowrap">
  <img style="border: 1px solid #888; border-radius: 10px;" width="320" src="../screenshot/popup/置顶插件.jpg" />
  <ul>
    <li>点击<b>扩展图标</b>（类似拼图形状）</li>
    <li>在展开列表中，点击<b>置顶操作</b></li>
  </ul>
</div>

### 2. 功能介绍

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
- **文本翻译引擎**：对整句进行翻译，选择**有道、谷歌**翻译引擎
- **自动发音**：对单词、整句，是否继续自动发音，**视觉、听觉组合加强记忆**
- **发音次数**：在自动发音的前提下，**连续播放**几次，可以设置 1-3 次，默认 1 次
- **单词长度**：至少几个字符认定为**有效单词**。用来**减少无效词汇或缩略语干扰**，默认为 4

![高亮设置](../screenshot/popup/高亮设置.png){data-zoomable}
-->

<img style="margin: auto;" width="250" src="../screenshot/popup/点击图标-高亮设置.jpg" />

<div class="flex justify-center items-center flex-wrap md:flex-nowrap">
  <ul>
    <li><b>开启高亮</b>: 高亮当前网页中的生词，默认快捷键 <kbd>Alt</kbd>+<kbd>U</kbd>。</li>
    <li><b>设置&同步</b>: 打开<a href="#三-词库管理">词库管理页面</a>。</li>
    <li><b>自动高亮</b>: 如当前网站为英文网站，自动开启高亮。</li>
    <li><b>黑名单</b>: 当前网站禁止启用插件； <b>白名单</b>: 当前网站始终启用插件。</li>
    <li><b>高亮设置</b>:
      <ul>
        <li>
          <div>
            <b>样式</b>: <b class="bg-[#c8c0ff]">背景色</b>+<b class="text-blue-500">字体色</b>+<b class="border-black border-b-[1px]">下划线</b>组合设置。
            <div>区分<b>更高、更低等级</b>词汇，搭配<b>不同高亮颜色</b>。颜色区分的目的是：</div>
            <ul style="margin: 0">
              <li style="margin: 0"><b>< (低)</b> 等级的生词， <b>应该务必掌握</b>；</li>
              <li style="margin: 0"><b>> (高)</b> 等级的生词， <b>可以暂时不用掌握</b>。</li>
            </ul>
            <img width="300" src="../screenshot/popup/高低等级不同高亮颜色.jpg" />
          </div>
          <div><i>注意</i>: 通过插件打开PDF时，仅支持<b class="bg-[#c8c0ff]">背景色</b>+<b class="border-black border-b-[1px]">下划线</b>组合设置。<b class="text-blue-500">字体色</b>对渲染有冲突。</div>
        </li>
        <li>
          <b>策略</b>:
          <ul>
            <li><b>全文策略</b> 高亮网页内所有单词；</li>
            <li><b>动态策略</b> 高亮视野范围内的单词。</li>
          </ul>
        </li>
      </ul>
    </li>
    <li>
      <div><b>快捷操作</b>:</div>
      <ul>
        <li>
          <b>电脑端</b>: 采用 <kbd>Space</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>Q</kbd> 作为主要快捷键
          <img width="300" src="../screenshot/popup/电脑端快捷操作.jpg" />
          <ul>
            <li>主要快捷键:
              <ul>
                <li><b>A 键</b>: <b>查询单词</b>。在单词上按 <kbd>A</kbd> 键</li>
                <li><b>空格</b>: <b>增减生词</b>。出现单词释义时，按<kbd>Space</kbd>键</li>
                <li><b>S 键</b>: <b>机译整句</b>。在单词所在句子上按 <kbd>S</kbd> 键</li>
                <li><b>D 键</b>: <b>词法依赖</b>。在单词所在句子上按 <kbd>D</kbd> 键</li>
                <li><b>F 键</b>: <b>语法分析</b>。在单词所在句子上按 <kbd>F</kbd> 键</li>
              </ul>
            </li>
            <li>次要快捷键:
              <ul>
                <li><b>Z 键</b>: <b>直译整句</b>。在单词所在句子上按 <kbd>Z</kbd> 键</li>
                <li><b>W 键</b>: <b>翻译上句</b>。在单词所在句子上按 <kbd>W</kbd> 键</li>
                <li><b>X 键</b>: <b>翻译下句</b>。在单词所在句子上按 <kbd>X</kbd> 键</li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <b>移动端</b>: 采用 <kbd>点</kbd> <kbd>右</kbd> <kbd>左</kbd> <kbd>选</kbd> 作为快捷操作
          <img width="300" src="../screenshot/popup/移动端快捷操作.jpg" />
          <ul>
            <li><b>点</b>: <b>查词</b>。点击单词，查看释义</li>
            <li><b>右</b>: <b>翻译</b>。向右滑动单词，翻译整句</li>
            <li><b>左</b>: <b>语法</b>。向左滑动单词，分析语法</li>
            <li><b>选</b>: <b>兜底</b>。选择文本后，自由选择查词、翻译、语法</li>
          </ul>
        </li>
      </ul>
    </li>
    <li><b>自动发音</b>：对单词、整句，自动发音，<b>视听结合</b>强化记忆。</li>
    <li><b>发音次数</b>：自动发音时，<b>连续朗读</b>多次，默认 1 次。</li>
    <li>
      <b>语音类型</b>：<b>TTS</b>(文本转语音)、<b>有道</b>在线语音
      <ul>
        <li>使用TTS时，可<b>选择人声</b>、<b>调整语速</b>。大部分支持朗读<b>实时标记</b>单词</li>
        <li>TTS语音包括<b>离线</b>和<b>在线</b>。离线速度快，在线质量佳</li>
      </ul>
    </li>
    <li><b>生词语境</b>：在<b>查看生词</b>、<b>新增生词</b>时，<b>自动加入</b>所在句子作为生词的语境</li>
  </ul>
</div>

## 二. 阅读展示

以 [Vue 开发文档](https://vuejs.org/) 和 [环球时报](https://www.globaltimes.cn/) 为例：(或其他技术类、新闻类英文网站)

### 1. 高亮生词

- 鼠标悬浮在高亮词汇时，展示释义
- <kbd>Space</kbd> 键: 删除生词，取消高亮

> <span class="bg-[#c8c0ff]">高亮样式</span>(背景)

![高亮生词-展示释义](../screenshot/content/高亮生词-展示释义.png){data-zoomable}

### 2. 查询单词

- 直接查询：在**鼠标所指单词**上，按<kbd>A</kbd> 键
- 选择查询：先<b class="bg-[#1890ff] text-white">选择</b>单词，再按 <kbd>A</kbd> 键
- <kbd>Space</kbd> 键:
  - **加入生词**，同时高亮
  - **删除生词**，取消高亮

> <span style="border-bottom: 1px solid gray;">高亮样式</span>(下划线)

![单词释义](../screenshot/content/查询单词释义.png){data-zoomable}

### 3. 翻译整句

- 直接翻译：在**鼠标所指单词**上，按<kbd>S</kbd> 键
- 选择翻译：先<b class="bg-[#1890ff] text-white">选择</b>句子，再按 <kbd>S</kbd> 键

![整句翻译](../screenshot/content/整句翻译.png){data-zoomable}

### 4. 词法依赖

- 直接分析：在**鼠标所指单词**上，按<kbd>D</kbd> 键
- 选择分析：先<b class="bg-[#1890ff] text-white">选择</b>句子，再按 <kbd>D</kbd> 键

![整句翻译](../screenshot/content/词法依赖.png){data-zoomable}

### 5. 语法分析

- 直接分析：在**鼠标所指单词**上，按<kbd>F</kbd> 键
- 选择分析：先<b class="bg-[#1890ff] text-white">选择</b>句子，再按 <kbd>F</kbd> 键

![整句翻译](../screenshot/content/语法分析.png){data-zoomable}

### 6. 生词一览

- 展示文章中出现的所有生词
- 可以预习、复习、删除生词

![生词一览](../screenshot/content/生词一览.png){data-zoomable}

## 三. 词库管理

### 1. 单词设置

- 选择等级： 选择最接近个人水平的等级
- 词库导入、导出

![单词设置](../screenshot/options/单词设置.png){data-zoomable}

<!--
### b. 等级词库

**词库等级按照考试等级的词汇量数量进行分级。**

**注意各等级词汇已经过筛选！** 高等级的词汇不包括任何低等级的词汇，减少重复，便于用户自测。

可以在等级词汇表格里，**查看单词释义**，并**增加生词**（不认识的单词），**增加熟词**（已认识的单词）。

![等级词库](../screenshot/options/等级词库.png){data-zoomable}
-->

### 2. 词库快筛

通过直接粗暴的方式进行快速筛选，一步到位建立个人词库 😄

**注意：各等级词汇已经过筛选！** 高等级的词汇不包括低等级的词汇，减少重复，便于自测。

<!-- 是等级词库的筛选方式的**另一种快捷实现**。简单快速，适用于想尽快完善个人词库的急性子同学。 -->

| 鼠标点击        | ≤ 当前等级     | > 当前等级     |
| :-------------- | :------------- | :------------- |
| <kbd>左键</kbd> | 表示**不认识** | 表示**已认识** |
| <kbd>右键</kbd> | 查询单词释义   | 查询单词释义   |

![词库快筛](../screenshot/options/词库快筛.png){data-zoomable}

### 3. 个人词库

- 展示<b>等级内「不认识」的单词</b>

![个人词库-不认识的单词](../screenshot/options/个人词库-不认识的单词.png){data-zoomable}

### 4. 生词语境

以下情况下：

- 单词未高亮，后加入高亮时
- 单词已高亮，查看释义后，未取消高亮时
- 单词所在语句长度 >26 个字符时

会将生词及所在的语句，同时加入生词语境

![生词语境](../screenshot/options/生词语境.png){data-zoomable}

### 5. 语法分析(AI)

- 提供：**免费**大模型、**本地**(Ollama)大模型、**Kimi** 大模型、**阿里千问**大模型

![语法分析(AI)](<../screenshot/options/语法分析(AI).png>){data-zoomable}

### 6. 高亮规则

<HighlightRule />

<script setup>
  import HighlightRule from '../comp/HighlightRule.md';
  import { onMounted } from 'vue';

  // URL 更新
  // /Tutorial#ios-safari    =>  /Tutorial/iOS
  // /Tutorial#android-kiwi  =>  /Tutorial/Android

  onMounted(() => {
    if(location.hash === '#ios-safari') {
      document.querySelector('a[href="/Tutorial/iOS"]').click();
    } else if(location.hash === '#android-kiwi') {
      document.querySelector('a[href="/Tutorial/Android"]').click();
    }
  });
</script>

<style module>
iframe {
  width: 360px;
  aspect-ratio: 16/9;
}

img[src*="#max-width-512px"] {
  width: 100%;
  max-width: 512px;
}

</style>
