# 常见问题

## Anki

### 下载

官网：<https://apps.ankiweb.net/> 。 官网首页**最下面**有不同平台的**下载链接**。

**安卓版：非谷歌商店安装方法**：

- **Github**: <https://github.com/ankidroid/Anki-Android/releases/tag/v2.18.4>  
  建议选择: **AnkiDroid-2.18.4-arm64-v8a.apk**

- **uptodown**: <https://ankidroid.en.uptodown.com/android>

- **百度网盘**: <https://pan.baidu.com/s/1f3IVgbkjQnF-ZC41exzrzg?pwd=cccc>

### AnkiConnect 端口占用

- 安装完 AnkiConnect 插件后，需要重启 Anki。

- 修改默认端口 8765:

![微型菜单](./screenshot/faq/anki-connect-change-port.jpg#max-width-720px){data-zoomable}

### 移动端同步

数据流传过程:

|               |     |               | 操作                             |
| :------------ | :-- | :------------ | :------------------------------- |
| 个人词库      | ->  | 电脑端 Anki   | **个人词库**: 点击 **同步 Anki** |
| 电脑端 Anki   | ->  | Anki Web 云端 | **电脑端** Anki: 点击 **同步**   |
| Anki Web 云端 | ->  | 移动端 Anki   | **移动端** Anki: 点击 **同步**   |

文字说明:

- **生词语境** 传入到电脑端 Anki 后，在电脑端 Anki 上需要**先点击同步**，数据才能同步到 Anki Web。

- 然后，再在移动端 Anki，选择同步，才可以把 Anki Web 同步到移动端。

## ollama 本地大模型 跨域问题 {#ollama-cors}

设置 CORS 环境变量: **OLLAMA_ORIGINS** ，来自[Medium 文章](https://medium.com/dcoderai/how-to-handle-cors-settings-in-ollama-a-comprehensive-guide-ee2a5a1beef0)。

- **macOS**:

在 macOS 上，如果您将 ollama 作为应用程序运行，则设置环境变量涉及使用 launchctl 。此方法允许您定义允许哪些源访问您的资源。设置环境变量：

对于允许所有域：要允许所有域从您的应用程序请求资源，请使用以下命令：

```shell
launchctl setenv OLLAMA_ORIGINS "*"
```

设置所需的环境变量后，**重新启动 OLLAMA** 应用程序以应用更改。

```shell
brew services restart ollama
```

- **Windows**:

在 Windows 上，ollama 使用为用户或系统设置的**环境变量**：

通过从任务栏退出应用程序来确保 ollama 没有运行。

打开控制面板并导航至“编辑系统环境变量”。

选择编辑或创建名为 **OLLAMA_ORIGINS** 的新变量。允许所有域：

```
OLLAMA_ORIGINS=*
```

- **Linux**:

对于将 ollama 作为 systemd 服务运行的 Linux 用户， **systemctl** 命令用于设置环境变量：

使用 systemctl edit ollama.service 在编辑器中打开服务文件。

```shell
systemctl edit ollama.service
```

在 [Service] 部分中，添加包含 CORS 设置的 Environment 行。对于无限制访问：

```
[Service]
Environment="OLLAMA_ORIGINS=*"
```

保存更改，然后重新加载 systemd 并使用以下命令**重新启动 ollama**：

```shell
systemctl daemon-reload
systemctl restart ollama
```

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
