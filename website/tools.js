// os: "windows" | "android" | "linux" | "all" | 数组，如 ["windows","linux"]
// source: github / official / store / foss / other
// repo: 仅 source=github 时需要，写 "owner/name" 或完整 URL；desc/cover 缺省时自动从 GitHub 拉取
// desc / cover: 可省略，省略时自动从 GitHub 获取（非 github 来源请手动填）
const TOOLS_DATA = [
  {
    name: "PCL2",
    url: "https://github.com/Meloong-Git/PCL",
    repo: "Meloong-Git/PCL",
    os: "windows",
    source: "github",
    tags: ["Minecraft", "启动器"]
  },
  {
    name: "Material Files",
    url: "https://github.com/zhanghai/MaterialFiles",
    repo: "zhanghai/MaterialFiles",
    os: "android",
    source: "github",
    tags: ["文件管理", "开源"]
  },
  {
    name: "Joplin",
    url: "https://github.com/laurent22/joplin",
    repo: "laurent22/joplin",
    os: ["windows", "android", "linux"],
    source: "github",
    desc: "跨平台开源笔记，端到端加密同步",
    tags: ["笔记", "加密"]
  },
  {
    name: "Visual Studio Code",
    url: "https://code.visualstudio.com/",
    os: ["windows", "linux"],
    source: "official",
    desc: "微软出品的轻量级代码编辑器，插件生态丰富",
    tags: ["编辑器", "开发"]
  }
];