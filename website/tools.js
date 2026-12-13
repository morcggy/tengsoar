// os: "windows" | "android" | "linux" | "all" | 数组，如 ["windows","linux"]
// source: github / official / store / foss / other
// repo: 仅 source=github 时需要，写 "owner/name" 或完整 URL；desc/cover 缺省时自动从 GitHub 拉取
// desc / cover: 可省略，省略时自动从 GitHub 获取（非 github 来源请手动填）
const TOOLS_DATA = [
  {
    name: "Everything",
    url: "https://www.voidtools.com/",
    os: "windows",
    source: "official",
    desc: "文件搜索神器，毫秒级定位本地任意文件，Windows 必备",
    tags: ["搜索", "效率"]
  },
  {
    name: "Geek Uninstaller",
    url: "https://geekuninstaller.com/",
    os: "windows",
    source: "official",
    desc: "轻量无广告的卸载清理工具，可清除残留注册表和文件",
    tags: ["卸载", "清理"]
  },
  {
    name: "7-Zip",
    url: "https://www.7-zip.org/",
    os: "windows",
    source: "official",
    desc: "免费开源的压缩解压工具，兼容格式多，压缩率高",
    tags: ["压缩", "开源"]
  },
  {
    name: "LocalSend",
    url: "https://github.com/localsend/localsend",
    repo: "localsend/localsend",
    os: ["windows", "android", "linux"],
    source: "github",
    desc: "跨设备局域网文件传输，无需联网，手机电脑秒传",
    tags: ["传输", "跨平台", "开源"]
  },
  {
    name: "OneDrive",
    url: "https://www.microsoft.com/microsoft-365/onedrive/online-cloud-storage",
    os: ["windows", "android"],
    source: "official",
    desc: "微软云存储服务，与 Office 深度集成，自动同步备份",
    tags: ["云存储", "同步"]
  },
  {
    name: "Visual Studio Code",
    url: "https://code.visualstudio.com/",
    os: ["windows", "linux"],
    source: "official",
    desc: "微软出品的轻量级代码编辑器，插件生态丰富",
    tags: ["编辑器", "开发"]
  },
  {
    name: "Ollama",
    url: "https://github.com/ollama/ollama",
    repo: "ollama/ollama",
    os: ["windows", "linux"],
    source: "github",
    desc: "本地运行大语言模型的一键工具，支持 Llama、Qwen 等模型",
    tags: ["AI", "大模型", "开源"]
  },
  {
    name: "Rufus",
    url: "https://rufus.ie/",
    os: "windows",
    source: "official",
    desc: "制作 USB 启动盘的轻量工具，支持 Windows/Linux 镜像",
    tags: ["启动盘", "装机"]
  },
  {
    name: "Ventoy",
    url: "https://github.com/ventoy/Ventoy",
    repo: "ventoy/Ventoy",
    os: ["windows", "linux"],
    source: "github",
    desc: "多合一启动盘方案，镜像直接拷贝即可启动，无需反复刻录",
    tags: ["启动盘", "开源"]
  },
  {
    name: "PCL CE",
    url: "https://github.com/Meloong-Git/PCL",
    repo: "Meloong-Git/PCL",
    os: "windows",
    source: "github",
    desc: "Plain Craft Launcher 社区版，Minecraft Java 版启动器",
    tags: ["Minecraft", "启动器"]
  },
  {
    name: "Steam Community",
    url: "https://github.com/SteamTools-Team/SteamTools",
    repo: "SteamTools-Team/SteamTools",
    os: "windows",
    source: "github",
    desc: "Steam 社区加速工具，解决商店与社区访问问题",
    tags: ["Steam", "加速"]
  },
  {
    name: "IDM",
    url: "https://www.internetdownloadmanager.com/",
    os: "windows",
    source: "official",
    desc: "多线程下载工具，支持浏览器接管与断点续传",
    tags: ["下载", "多线程"]
  },
  {
    name: "VMware Workstation",
    url: "https://www.vmware.com/products/workstation-pro.html",
    os: ["windows", "linux"],
    source: "official",
    desc: "专业虚拟机软件，可同时运行多个操作系统",
    tags: ["虚拟机", "开发"]
  },
  {
    name: "gVim",
    url: "https://www.vim.org/download.php",
    os: "windows",
    source: "official",
    desc: "Vim 编辑器的图形界面版本，面向键盘流用户",
    tags: ["编辑器", "Vim"]
  },
  {
    name: "Campfire",
    url: "https://github.com/Xocio/Campfire",
    repo: "Xocio/Campfire",
    os: ["windows", "android"],
    source: "github",
    desc: "先进的 Minecraft 工具箱，支持邀请码联机、在线地图、启动器修复",
    tags: ["Minecraft", "联机", "工具箱", "开源"]
  },
  {
    name: "Tools3000",
    url: "https://github.com/yuan278501381/Tools3000",
    repo: "yuan278501381/Tools3000",
    os: "windows",
    source: "github",
    desc: "轻量级原生 Windows一体化生产力套件，集成文件搜索、剪贴板、OCR等 28 项功能",
    tags: ["效率", "一体化", "开源", "GPL"]
  },
  {
    name: "云析",
    url: "https://github.com/tidain/YunX-Desktop",
    repo: "tidain/YunX-Desktop",
    os: "windows",
    source: "github",
    desc: "粘贴网盘或视频分享链接即可高速下载，支持夸克/UC/迅雷/百度等网盘与 B站/抖音/小红书等平台",
    tags: ["下载", "网盘", "视频解析", "开源"]
  }
];