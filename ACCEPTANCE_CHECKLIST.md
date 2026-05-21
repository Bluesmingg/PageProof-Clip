# PageProof Clip 验收清单

## 安装

- [ ] Chrome/Edge 开发者模式可以加载扩展文件夹。
- [ ] 扩展卡片显示 PageProof Clip。
- [ ] 扩展图标可以固定到地址栏。

## 扫描

- [ ] 打开 `demo-page.html` 后，点击扩展可以打开弹窗。
- [ ] 点击扫描当前页后，显示检查分、问题数、字段数。
- [ ] 页面信息区域显示 URL、标题、描述。
- [ ] 检查清单至少包含标题、描述、H1、图片 alt、表单标签、按钮文字、链接文字。
- [ ] 问题列表能显示样例页面中的已知问题。

## 双语

- [ ] 中文界面显示正常。
- [ ] English 界面显示正常。
- [ ] 切换语言后检查结果仍保留。

## 导出

- [ ] 可以导出 Markdown 报告。
- [ ] 可以导出 CSV 问题清单。
- [ ] 备注内容能进入 Markdown 报告。

## 安全边界

- [ ] `manifest.json` 使用 Manifest V3。
- [ ] 权限只有 `activeTab`、`scripting`、`storage`。
- [ ] 不要求 token、cookie、后台管理员密码或真实支付信息。
- [ ] 不上传网页内容。

## 交付物

- [ ] 源码文件齐全。
- [ ] README 可读。
- [ ] DEPLOYMENT 可指导客户安装。
- [ ] PRIVACY 可解释权限和数据边界。
- [ ] SELLING、CLIENT_INTAKE、PLATFORM_LISTINGS 可用于接单。
