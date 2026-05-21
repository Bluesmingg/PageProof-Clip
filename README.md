# PageProof Clip

PageProof Clip 是一个 Chrome/Edge 浏览器扩展，用来做页面检查、信息摘录、备注和导出。它适合运营、QA、客服、销售和小型 agency 使用。

这个 demo 不使用 OpenClaw，由 Codex 直接完成。

## 它有什么用

打开一个网页后，点击扩展就能得到：

- 页面 URL、标题、描述。
- H1/H2/H3、链接、图片、表单字段、按钮的基础统计。
- 标题、meta description、H1、图片 alt、表单 label、按钮文字、链接文字的基础检查。
- 检查分、问题列表和备注。
- Markdown 报告和 CSV 问题清单。

## 解决什么问题

很多页面复查靠手工复制和聊天记录。PageProof Clip 把页面检查结果整理成一份能交给客户、开发或运营同事的记录。

它不做后台登录，不抓取受限数据，不上传网页内容，也不要求任何 token。

## 如何安装

1. 打开 Chrome 或 Edge。
2. 进入扩展管理页。
3. 打开开发者模式。
4. 点击 Load unpacked / 加载已解压的扩展。
5. 选择本文件夹：`pageproof-clip-20260522`。
6. 打开任意普通网页，点击扩展图标后选择 Scan current page / 扫描当前页。

## 如何预览

如果还没有安装扩展，可以直接打开：

```text
popup.html
```

然后点击 Load sample / 加载样例。

也可以打开：

```text
popup.html?sample=1
```

直接展示样例扫描结果，方便截图。

安装扩展后，可以打开：

```text
demo-page.html
```

然后用扩展扫描这个样例页面。

## 权限说明

`manifest.json` 只声明了三个权限：

- `activeTab`：用户点击扩展后，允许读取当前标签页。
- `scripting`：把扫描脚本注入当前页。
- `storage`：保存语言选择。

没有声明 host permissions，没有后台远程服务。

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `manifest.json` | Manifest V3 扩展配置 |
| `popup.html` | 扩展弹窗结构 |
| `popup.css` | 弹窗样式 |
| `popup.js` | 弹窗逻辑、双语、分析和导出 |
| `content.js` | 当前网页采集脚本 |
| `demo-page.html` | 用于扫描的样例网页 |
| `PRD.md` | 简版产品需求 |
| `SELLING.md` | 接单套餐说明 |
| `CLIENT_INTAKE.md` | 客户需求表 |
| `PLATFORM_LISTINGS.md` | 平台上架文案 |
| `DEPLOYMENT.md` | 安装与交付说明 |
| `PRIVACY.md` | 隐私与权限说明 |
| `ACCEPTANCE_CHECKLIST.md` | 验收清单 |
| `sample-deliverables/` | 样例交付物 |
| `marketing-assets/` | 截图和平台素材 |

## 已知限制

- 某些浏览器内部页面、扩展商店页面、受保护页面不能被扩展扫描。
- 当前版本只做基础结构和可用性检查，不替代完整可访问性、SEO 或安全审计。
- 当前版本不保存历史项目列表，只导出当前扫描结果。

## 后续可定制

- 客户专属 checklist。
- 指定站点字段采集。
- 截图备注。
- 多页面批量检查。
- 团队模板和导出格式。
- CRM/Notion/Sheets 手动导入模板。
