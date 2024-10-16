# v0.11

## 0.11.0

### 更新

1. **生词语境**，增加**等级过滤** [@ZXK325](@https://gitee.com/wamich/personal-vocabulary/issues/IAV04B)
2. **生词语境**，增加展示单词原形（Anki 同步后同样支持展示原形）

   ![生词语境](../screenshot/update/0.11.0/0.11.0-wordcontext.jpg#max-width-720px){data-zoomable}

3. **兼容规则**，增加**编辑**功能

   ![兼容规则](../screenshot/update/0.11.0/0.11.0-forbiddenrule-edit.jpg#max-width-720px){data-zoomable}

4. **兼容规则**，指定的元素，从禁止功能，改变为只禁止高亮，但可以使用功能键

   ![兼容规则](../screenshot/update/0.11.0/0.11.0-forbiddenrule-show.jpg#max-width-540px){data-zoomable}

5. 如修改默认开启**快捷键**，在 popup 弹出页面，则提示为修改后的快捷键 [@liyuewen](https://gitee.com/wamich/personal-vocabulary/issues/IAUUFP)

   ![修改快捷键](../screenshot/update/0.11.0/0.11.0-shortcut-edit.jpg#max-width-720px){data-zoomable}
   ![修改快捷键](../screenshot/update/0.11.0/0.11.0-shortcut-show.jpg#max-width-290px){data-zoomable}

6. 元素（如视频）**全屏时，自动隐藏**页面生词一览等按钮 [@我大哥](@https://gitee.com/wamich/personal-vocabulary/issues/IAU9T7)

### 修复 bug

1. 新版浏览器插件无法开启 @wx:波波童（Bob） @wx:一路向南
2. 输入区域可能造成冲突 @wx:Z @mail:Sanchez Evans
3. 生词语境，存在 5 条记录时，新增记录只会更新第 5 条 [@ZXK325](https://gitee.com/wamich/personal-vocabulary/issues/IAX5TF)
4. 删除语境时，同步删除生词记录 [@ZXK325](https://gitee.com/wamich/personal-vocabulary/issues/IAX6N5)

<style module>
img[src*="#max-width-720px"] {
  max-width: 720px;
}
img[src*="#max-width-540px"] {
  max-width: 540px;
}
img[src*="#max-width-360px"] {
  max-width: 360px;
}
img[src*="#max-width-290px"] {
  max-width: 290px;
}
</style>
