// 工具数据：从 morcggy/tengsoar/website/tools.js 读取
// category 可选值：windows / android / github / other
// icon 可省略，默认 🔗
const TOOLS_DATA = [
  {
    name: "Argus",
    desc: "Windows 任务管理器替代品，Rust 开发，界面流畅，支持进程树、性能图表",
    url: "https://github.com/Ray-lea/Argus",
    category: "windows",
    icon: "📊",
    tags: ["任务管理器", "Rust", "开源"]
  },
  {
    name: "MDNote",
    desc: "打开像记事本一样快的 Markdown 编辑器，所见即所得，保存标准 .md 文件",
    url: "https://www.appinn.com/mdnote/",
    category: "windows",
    icon: "📝",
    tags: ["Markdown", "笔记", "轻量"]
  },
  {
    name: "TreeSize",
    desc: "老牌磁盘空间分析工具，快速找出大文件与重复文件，支持可视化图表",
    url: "https://www.jam-software.com/treesize_free",
    category: "windows",
    icon: "💾",
    tags: ["磁盘分析", "清理", "免费"]
  },
  {
    name: "Material Files",
    desc: "质感设计风格的 Android 文件管理器，支持 FTP/SMB、免 Root 访问 data 目录",
    url: "https://github.com/zhanghai/MaterialFiles",
    category: "android",
    icon: "📁",
    tags: ["文件管理", "开源", "Material Design"]
  },
  {
    name: "Joplin",
    desc: "跨平台开源笔记软件，Markdown 支持，端到端加密同步，隐私友好",
    url: "https://github.com/laurent22/joplin",
    category: "android",
    icon: "📓",
    tags: ["笔记", "加密", "跨平台"]
  },
  {
    name: "Breezy Weather",
    desc: "Material Design 风格天气 App，数据源丰富，动态壁纸随天气变色",
    url: "https://github.com/breezy-weather/breezy-weather",
    category: "android",
    icon: "🌤️",
    tags: ["天气", "开源", "美观"]
  },
  {
    name: "awesome-foss-android-apps",
    desc: "开源自 Android 应用中文精选列表，涵盖浏览器、文件管理、生产力等",
    url: "https://github.com/toby-bridges/awesome-foss-android-apps",
    category: "github",
    icon: "📦",
    tags: ["Awesome", "Android", "开源合集"]
  },
  {
    name: "PCL2",
    desc: "Plain Craft Launcher 2，Minecraft Java 版启动器，国内最流行的第三方启动器",
    url: "https://github.com/Meloong-Git/PCL",
    category: "github",
    icon: "⛏️",
    tags: ["Minecraft", "启动器", "C#"]
  }
];