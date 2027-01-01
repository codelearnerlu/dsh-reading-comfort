# dsh-reading-comfort · 护眼阅读

![dsh-reading-comfort icon](https://raw.githubusercontent.com/codelearnerlu/dsh-reading-comfort/main/assets/market-icon.png)

为 **DeepSeek Harness（DSH）** 的阅读界面提供字号、配色与排版控制：正文可以放大到更舒服的尺寸，背景可以换成低蓝光或低亮配色，代码块、预览和文档式段落也会跟着调整。

Eye-friendly reading controls for DeepSeek Harness: adjustable body and Plugin Market text sizes, remembered per-session/per-page sizes, calming palettes, Ctrl/Cmd + wheel zoom, and typography that follows into code blocks and previews.

> 公开包名：`dsh-reading-comfort`。此前的本地私有包名是 `@local/eye-comfort`；改名后保留原有的浏览器偏好键，已有字号和配色设置不会丢失。

## 功能

### 正文字号

- 在 **设置 → 护眼阅读 → 正文字号** 用 `−` / `+` 以 `1 px` 为步进调整，范围 `10–120 px`，默认 `14 px`。
- 影响对话正文、标题、输入框、代码块及其顶部语言栏、「收到执行请求」等通知卡片、继续生成提示等阅读区域。
- 右侧文件/代码预览（CodeMirror 与普通 `pre` / `code`）使用同一阅读字号。
- 按住 **Ctrl**（macOS 为 **⌘ Command**）滚动鼠标滚轮可随时调整；插件会阻止浏览器对该组合的默认缩放，并限制触发频率。

### 插件市场独立字号

- **设置 → 护眼阅读 → 插件市场字号** 可单独设置 `10–120 px`。
- 默认「跟随正文字号」；也可使用独立字号，之后点「跟随正文」恢复跟随。
- 调整范围有上下限，市场面板不会无限放大或缩小。

### 按会话 / 页面记住字号

- 插件根据当前激活的会话行或页面导航分别记录字号，新会话可以有自己的阅读尺寸。
- 已识别的页面包括会话，以及「插件」「插件市场」「自动化任务」「更多」等导航；其他页面会退回按主标题区分。
- 每个页面的记录与全局正文字号、市场字号一起保存在当前浏览器。

### 护眼背景

在 **设置 → 护眼阅读 → 界面背景** 选择：

| 配色 | 风格 |
|---|---|
| 跟随主题 | 恢复 DSH 自带的明暗主题 |
| 浅绿 | 柔和豆沙绿，适合白天 |
| 暖米 | 低蓝光羊皮纸色 |
| 墨黑 | 低亮深色，适合夜间 |
| 深青 | 更暗的深青绿色，适合弱光 |

配色通过 DSH 主题令牌立即生效，包括正文、侧栏、卡片、边框和状态色；不会修改你的系统主题。「上下文洞察」的同源内嵌页面会继承当前护眼背景。

### 文档式段落

- 有些 Markdown 回复会把整段自然语言误包在普通围栏代码块里。插件会识别「没有声明代码语言、篇幅足够、以中文自然语言为主、代码特征很少」的块。
- 这类块会按正文样式排版，并渲染粗体、斜体、删除线、行内代码、链接、标题、引用、无序/有序列表等轻量 Markdown。
- 声明了代码语言（如 `js`、`python`、`json`）的块不会被当作正文；真正的代码块保持代码样式，只跟随字号。
- 这是基于启发式的展示增强，不是完整的 Markdown 解析器。

## 安装

要求 DSH `>=0.3.0-rc.5 <0.5.0-0`（DSH 的兼容检查包含预发布版）。已在 DSH `0.4.0-rc.2` 的 Windows Desktop 环境验证；此前也在此前的 DSH 0.3 桌面环境中长期使用。

收录后可在 DSH 的插件市场搜索 `dsh-reading-comfort` 或「护眼阅读」安装。

也可以直接从 GitHub 安装（`desktop` 可换成你的 profile 名）：

```sh
dsh plugin --profile desktop add github:codelearnerlu/dsh-reading-comfort
```

或使用 [Releases](https://github.com/codelearnerlu/dsh-reading-comfort/releases) 中的预构建 `dsh-reading-comfort.tgz`。

> 这是纯客户端界面插件，同时声明 `platform: web`，不包含原生命令、后台常驻进程或 Host HTTP 路由。当前只在 DSH Desktop 的 Windows 环境做了实机验证。

## 使用

1. 打开 **设置 → 护眼阅读**。
2. 用 `−` / `+` 调正文字号；如需让插件市场独立于正文，再调「插件市场字号」。
3. 在「界面背景」选一个配色，或选「跟随主题」。
4. 平时按住 `Ctrl`（macOS `⌘`）滚轮即可快速改字号。
5. 如需恢复默认，点「恢复默认」：字号回到 `14 px`，市场字号回到跟随正文，背景回到跟随主题。

## 隐私与实现说明

- **不联网**：插件没有 `fetch`、XHR、WebSocket、遥测或第三方脚本；没有运行时依赖，也没有安装脚本。
- **设置只保存在本机浏览器**：使用 `localStorage`，不会写入 profile 配置，也不会同步到其他浏览器或设备。清理 DSH 的站点数据会重置这些偏好。

  | 键 | 内容 |
  |---|---|
  | `dsh.eye-comfort.preset.v1` | 背景配色 |
  | `dsh.eye-comfort.text-override.v1` | 超过主题原生范围时的正文字号 |
  | `dsh.eye-comfort.market-size.v1` | 插件市场独立字号 |
  | `dsh.eye-comfort.page-sizes.v1` | 各会话/页面的字号 |

- **它会读取和修改当前 DSH 界面**：读取激活的导航项和渲染后的代码块文本，用来判断当前页面、识别文档式块；向页面注入带 `ec-` 前缀的样式和少量 DOM。文档式 Markdown 在插入前会转义 HTML，链接仅允许 `http(s)`。
- **对「上下文洞察」的处理**：只对同源的 `iframe` 尝试读取其 `document` 并设置背景样式；跨源或无法访问时静默跳过。
- **兼容性风险**：字号令牌、设置页槽位和主题服务属于 DSH 客户端接口；代码块/预览样式与「上下文洞察」背景依赖 DSH 当前的数据属性和页面结构。DSH 大版本升级后若局部样式失效，应重新核对并更新插件，而不是修改 DSH 安装目录。

## 文件

| 文件 | 作用 |
|---|---|
| `index.js` | Host 半边的空实现，仅用于挂载 bundle |
| `client.js` | 全部界面逻辑：设置页、字号控制、护眼色板、快捷键、文档式段落与预览样式 |
| `cordis.patch.yml` | 插入 `id: eye-comfort` 的 bundle 挂载声明 |
| `locale/en.json`、`locale/zh.json` | 插件管理器显示的标题和说明 |
| `icon.svg`、`assets/market-icon.png` | 原矢量图标与由它直接渲染的 180px 商店图标 |
| `test/*.test.mjs` | 包元数据、模块身份、语法与偏好键保护测试 |
| `CHANGELOG.md` | 版本记录 |
| `LICENSE` | MIT 许可证 |

## 开发与验证

需要 Node.js 24+（仅用于测试；插件没有构建步骤或 npm 依赖）。

```sh
npm test
npm run check
```

测试覆盖包清单与公开命名一致性、模块 ID 与挂载名一致、客户端脚本语法和工厂导出，以及改名后原有偏好存储键保持不变。界面渲染与 DOM 行为依赖真实 DSH 页面；仓库不包含浏览器端到端测试。

## 许可证

[MIT](LICENSE) © 2027 codelearnerlu
