# CZYZ 腾骧一班官网

> 本仓库为 CZYZ 腾骧一班官方网站及核心资源共享库。旨在为班级同学提供一个稳定、高效、美观的在线学习资源聚合平台。

## 🔗 访问官网
👉 **[tengx.pages.dev](https://tengx.pages.dev)** 

👉 **[tengx-ba.pages.dev](https://tengx-ba.pages.dev)**  
//这是副站 :D

---

## 📂 目录结构规范

本项目采用**前后端分离**与**静态资源独立**的架构设计：

```text
tengsoar/
├── README.md               # 仓库说明文档（本文件）
├── website/                # 🌐 前端代码目录 (由 Cloudflare Pages 托管)
│   ├── index.html          # 官网主页面（包含动态渲染、搜索、分类功能）
│   ├── useful_tools.html   # 实用工具交互页面
│   └── echo.html           # "回声洞"交互页面
├── website-ba/
│   ├── index.html
│   ├── useful_tools.html
│   └── echo.html
├── files/                  # 📦 核心资源库 (通过 GitHub 仓库存储)
│   ├── yy_听力音频.mp3      # [科目前缀]_[文件名].[后缀]
│   ├── hx_化学讲义.pdf
│   └── ...
├── tools.json          # 实用工具内容文件
├── echo.json           # "回声洞"内容文件
└── upload_to_github.bat    # 简易上传脚本 
```

---

## ⚙️ 系统架构与技术栈

1. **前端渲染**：`index.html` 托管于 **Cloudflare Pages** 边缘节点。
2. **数据获取**：网页加载时，通过 `GitHub REST API` 动态读取 `files/` 目录下的全部文件数据（文件名、大小等）。
3. **双通道下载策略**：
   - **小体积 HTML 课件**：至 Cloudflare 节点，实现在线预览。
   - **大体积音视频/文档**：通过 `gh-proxy.com` 等代理。

---

## 📝 资源上传与命名规范

为确保前端能够正确解析并渲染，所有存放于 `files/` 目录的文件必须遵循以下命名规则：

**格式：`[科目拼音缩写]_[真实文件名].[后缀]`**

| 科目 | 缩写前缀 | 示例 |
| :--- | :--- | :--- |
| 语文 | `yw_` | `yw_古诗文背诵.docx` |
| 数学 | `sx_` | `sx_导数专项练习.pdf` |
| 英语 | `yy_` | `yy_U4听力音频.mp3` |
| 物理 | `wl_` | `wl_力学实验演示.mp4` |
| 化学 | `hx_` | `hx_方程式默写表.pdf` |
| 生物 | `sw_` | `sw_细胞结构.pptx` |
| 其他/综合 | *无前缀* | `班会课件.pptx` (系统将自动标记为灰色“其他”) |

*注：系统过滤支持的扩展名包括：`.html`, `.pdf`, `.docx`, `.pptx`, `.xlsx`, `.mp3`, `.mp4`, `.zip` 等常见格式。*

---

## 🚀 维护与更新指南

当前资源库采用本地 Git 同步方案，更新流程如下：

1. 将新资源文件按规范命名，放入本地 `files/` 目录。
2. 运行根目录下的 `upload_to_github.bat` 批处理脚本。
3. 输入更新日志（Commit Message）并回车。

---
*© 2026 CZYZ 腾骧一班。保留所有权利。*

