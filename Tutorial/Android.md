# Android

## Edge 安装

安装扩展的前提：

1. 下载 <b style="color: red;">Canary 版</b>（**注意**：<del>正式版</del>、<del>Beta 版</del>、<del>Dev 版</del> 目前均不行）。

   - 百度网盘：[microsoft-edge-canary-133-0-3065-0.apk](https://pan.baidu.com/s/1OZl9gVT_0y5WSrS9lv-Gvg?pwd=cccc)

     > Edge 版本**经过测试**，可以保证插件的可用性

   - 在线下载：[Edge Canary 最新版](https://microsoft-edge-canary.en.uptodown.com/android)，**需要科学上网**

     > Edge 版本**更新频繁**，**不一定能保证插件的稳定性**

2. <b style="color: red;">扩展安装教程：</b>

   1. 下载并安装 **Edge Canary** 版
   2. 打开 Edge，点击 <span :class="isDark ? 'bg-gray-700' : 'bg-gray-200'" class="px-1"><MenuOutlined class="inline-block text-[14px] align-[2px]" /></span> (地址栏最右侧图标)，选择 <kbd>设置</kbd> 进入 **设置页**
   3. 在 **设置页** 最下方，点击 <kbd>关于 Microsoft Edge</kbd>，进入 **关于页**
   4. 在 **关于页** 最下方，**连击 5 次** Edge Canary 版本号，过程中出现提示 5 more taps to enable Developer options
   5. 再从 **关于页** <u>返回至</u> **设置页**，点击 **新出现**的 <kbd>开发人员选项</kbd>，进入 **开发者选项页** (Developer options)
   6. 点击 <kbd>Extension install by id</kbd>，在输入框中输入 **个人词库** 的插件 ID: **egcempkdcpieaobaboopdpfkehceccbd** （请长按复制）。点击 <kbd>确定</kbd> 后，自动安装插件
   7. 后续插件有新版本时，也会自动升级。

  <AndroidSetup />

## <del>Kiwi 安装</del> (过时， 因长期不更新， 对新版高亮支持不够完整)

### 1. 下载 **Kiwi** 浏览器（可以安装插件）

- [GitHub Releases](https://github.com/kiwibrowser/src.next/releases/) 需科学上网，或者
- [Kiwi 浏览器中文网](https://kiwibrowsercn.github.io/) 选择镜像地址下载

### 2. 在 **Kiwi** 中安装插件

- 点击<MoreOutlined :class="isDark ? 'bg-gray-700' : 'bg-gray-200'" class="inline-block text-[20px] align-baseline" />(地址栏最右侧图标)，点击“**扩展程序**”，打开扩展程序页面: **kiwi://extensions**

- **在线安装** (需科学上网)：

  - 点击<span :class="isDark ? 'bg-gray-700' : 'bg-gray-200'" class="px-1"><MenuOutlined class="inline-block text-[14px] align-[2px]" /> **扩展程序**</span>，访问 [Chrome 应用商店](https://chrome.google.com/webstore/detail/ecneibafmplgkfjomcbbgbajkleanoml)，搜索“**个人词库**”

- **手动安装**：

  1. [下载离线安装包](../extension-releases/personal-vocabulary-0.15.0.1.zip)，适用于 Chrome、Edge、Kiwi

  2. 勾选开发者模式，点击 <button class="p-1 rounded bg-white" style="border: 1px solid lightgray; color: rgb(64,99,152);">+(from .zip/.crx/.user.js)</button>

  3. 选择下载的 .zip 文件，安装完成如图：

     ![kiwi扩展安装](../screenshot/kiwi/kiwi扩展安装.jpg#max-width-512px){data-zoomable}

  <!-- - 设置 Kiwi： TODO: -->

## 简明视频

- 支持：**安卓手机**、**安卓平板**

待录制，与 iOS 安装方式不一致，但使用方式一致

<script setup>
  import { MoreOutlined, MenuOutlined } from "@ant-design/icons-vue";
  import { useData } from 'vitepress';
  import AndroidSetup from '../comp/AndroidSetup.vue';

  const { isDark } = useData();
</script>
