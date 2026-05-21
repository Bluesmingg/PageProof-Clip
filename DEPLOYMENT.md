# PageProof Clip 安装与交付说明

## 内部安装方式

适合客户团队内部试用或验收。

1. 打开 Chrome 或 Edge。
2. 进入扩展管理页：
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. 打开 Developer mode / 开发者模式。
4. 点击 Load unpacked / 加载已解压的扩展。
5. 选择项目文件夹：`pageproof-clip-20260522`。
6. 打开要检查的网页。
7. 点击浏览器右上角 PageProof Clip 图标。
8. 点击 Scan current page / 扫描当前页。

## 验收用样例

可以用同目录下的 `demo-page.html` 验收。

预期结果：

- 扩展弹窗正常打开。
- 点击扫描后显示检查分、问题数、字段数。
- 页面信息区域显示 URL、标题、描述。
- 问题列表里能看到图片 alt、表单 label、按钮文字、链接文字等问题。
- 可以切换中文 / English。
- 可以填写备注。
- 可以导出 Markdown 和 CSV。

## Chrome Web Store 上架前需要补齐

如客户要求公开或非公开商店上架，至少还需要：

- Chrome Web Store 开发者账号。
- 隐私政策 URL。
- 商店标题、短描述、长描述。
- 128x128 图标。
- 至少 1-3 张商店截图。
- 权限用途说明。
- 单一用途说明。

本 demo 默认建议先做内部安装，不急着上架商店。

## 权限说明

`manifest.json` 只使用：

- `activeTab`
- `scripting`
- `storage`

没有声明全站 host permissions。扩展只在用户点击后读取当前标签页内容。

## 不需要客户提供

- token
- cookie
- 后台管理员密码
- 真实支付信息
- 客户隐私数据

如需扫描登录后页面，请客户提供低权限测试账号，并写清允许检查的页面范围。
