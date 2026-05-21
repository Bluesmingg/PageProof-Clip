# PageProof Clip 简版 PRD

## 项目名称

PageProof Clip：浏览器页面检查与摘录扩展

## 目标用户

- 网站运营：需要快速检查落地页、商品页、活动页。
- QA/客服：需要记录页面问题、复查状态和客户反馈。
- 销售/BD：需要从网页摘录公开信息并整理成表格。
- 小型 agency：需要给客户交付轻量页面检查报告。

## 问题定义

很多团队的页面检查仍然靠手工复制、截图、聊天记录和表格。结果通常有三个问题：

- 信息散：URL、标题、表单字段、图片问题、备注不在一个地方。
- 复查慢：开发或客户拿到问题后，很难知道页面上具体缺什么。
- 难复用：每个客户都重新写 checklist，交付成本高。

PageProof Clip 要把“打开网页检查一下”这件事变成一个可交付的小工具：扫描当前页，列出基础问题，写备注，导出 Markdown 或 CSV。

## 核心功能

- Manifest V3 浏览器扩展。
- 点击扩展后扫描当前标签页。
- 读取页面标题、meta description、canonical、H1/H2/H3、链接、图片、表单字段和按钮。
- 检查以下基础问题：
  - 标题缺失或过长。
  - meta description 缺失或过短。
  - H1 数量不是 1 个。
  - 图片缺少 alt。
  - 可见表单字段缺少 label、aria-label 或 placeholder。
  - 按钮缺少可识别文字。
  - 链接使用泛文案，比如 read more、click here。
- 显示检查分、问题数、字段数。
- 支持中文 / English 切换，并记住语言。
- 支持备注。
- 导出 Markdown 报告。
- 导出 CSV 问题清单。
- 支持样例数据，方便没有安装扩展时演示。

## 非目标

- 不自动登录网站。
- 不绕过网站权限。
- 不批量抓取受限数据。
- 不上传网页内容到服务器。
- 不替代完整可访问性审计。
- 不承诺 SEO、转化率或广告效果提升。

## 技术建议

- Chrome/Edge Manifest V3。
- 权限只使用：
  - `activeTab`
  - `scripting`
  - `storage`
- 扫描逻辑放在 `content.js`。
- UI 和导出逻辑放在 `popup.js`。
- 所有数据只在浏览器本地处理。
- 后续定制版可增加客户专属规则文件，但默认不请求远程接口。

## 验收标准

- 在 Chrome/Edge 开发者模式中可以 Load unpacked 安装。
- 点击扩展后可以扫描普通网页。
- 可以加载样例数据。
- 中英文切换正常，并能记住选择。
- 报告里包含 URL、标题、扫描时间、分数、问题列表和备注。
- CSV 导出包含 `severity,title,detail`。
- `manifest.json` 使用 Manifest V3。
- 不要求任何 token、cookie、后台密码或生产权限。

## 可直接转成实现任务的要点

- 创建 Manifest V3 扩展结构。
- 实现 `content.js` 页面采集函数。
- 实现 popup 双语 UI。
- 实现本地分析规则。
- 实现 Markdown/CSV 导出。
- 增加样例页面和样例扫描数据。
- 写 README、安装说明、服务边界和样例报告。
- 用 `node --check` 检查 JS 语法。
- 用浏览器打开 popup 和 demo page 做视觉验证。
