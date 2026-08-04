// MES 知识库数据 —— 由 MES_Related.txt 整理而来
window.MES_DATA = {
  updated: "2026-07-16",
  categories: [
    {
      id: "core",
      title: "核心系统与平台",
      en: "Core Systems & Platforms",
      icon: "🧩",
      summary: "群内沟通的基础，所有问题都围绕这些系统展开。",
      items: [
        { term: "POD", en: "Production Operation Dashboard", desc: "核心系统，生产操作仪表板。" },
        { term: "MES", en: "Manufacturing Execution System", desc: "制造执行系统。" },
        { term: "Gantt", en: "Gantt Chart", desc: "甘特图，用于查看和排布生产计划。" },
        { term: "CMT", en: "", desc: "施工表 / 配方管理系统。" },
        { term: "SBS", en: "", desc: "条码系统。" },
        { term: "EWM", en: "Extended Warehouse Management", desc: "扩展仓库管理系统。" },
        { term: "MII", en: "SAP MII", desc: "SAP 制造集成与智能系统，用于数据展示和操作界面。" },
        { term: "RFID", en: "", desc: "射频识别，用于芯片胎的物料追踪。" },
        { term: "NTI", en: "New Tire Introduction", desc: "新轮胎试制 / 导入系统。" },
        { term: "SAP", en: "", desc: "企业资源管理系统。" }
      ]
    },
    {
      id: "hardware",
      title: "硬件与设备",
      en: "Hardware & Equipment",
      icon: "🖥️",
      summary: "问题常常源于硬件。",
      items: [
        { term: "扫描枪 / 扫码枪", en: "", desc: "条码扫描设备，核心数据输入工具。" },
        { term: "电脑 / 主机 / 显示器", en: "", desc: "POD 运行的终端。" },
        { term: "网线 / 网络 / 网口", en: "", desc: "连接基础，频繁出现网络问题。" },
        { term: "键盘 / 鼠标 / USB口", en: "", desc: "人机交互设备，经常损坏或失灵。" },
        { term: "条码机 / 打印机", en: "", desc: "打印物料条码 / 菲子的设备。" },
        { term: "条码 / 菲子 / 痱子", en: "Label", desc: "物料的身份标识。" },
        { term: "芯片 / 芯片胎", en: "RFID Tag", desc: "新型带芯片的轮胎。" }
      ]
    },
    {
      id: "software",
      title: "软件与功能模块",
      en: "Software & Functional Modules",
      icon: "⚙️",
      summary: "系统内的具体功能点。",
      items: [
        { term: "NSNL", en: "No Scan No Load", desc: "关键防错功能，不扫描就不能卸胎。打开 / 关闭是高频操作。" },
        { term: "工单", en: "Work Order", desc: "生产指令。窃取 / 偷 (Steal) 工单是常见操作。" },
        { term: "日限 / 米数", en: "Daily Limit / Meter Count", desc: "物料消耗的限制和计量。改不了 / 加不上是常见问题。" },
        { term: "版本", en: "Version", desc: "施工表或 BOM 的版本，版本不对 / 不匹配导致扫描失败。" },
        { term: "工位", en: "Workstation", desc: "POD 上的物料验证位置。" },
        { term: "备料", en: "Material Preparation", desc: "物料上线前的准备步骤。" },
        { term: "对策", en: "Workaround", desc: "处理系统报警或问题的操作。" },
        { term: "施工表", en: "Process / Recipe", desc: "生产的工艺标准。" }
      ]
    },
    {
      id: "issues",
      title: "故障与问题",
      en: "Issues & Errors",
      icon: "🚨",
      summary: "群内大部分消息是在描述问题。",
      items: [
        { term: "扫描不上 / 扫不上 / 输不上", en: "", desc: "最高频问题，指扫码失败。" },
        { term: "不卸胎 / 不消耗 / 不计数", en: "", desc: "扫描成功但系统无响应，不扣除库存。" },
        { term: "卡死 / 死机 / 黑屏 / 闪退", en: "", desc: "软件或硬件无响应。" },
        { term: "掉号 / 掉线 / 掉网", en: "", desc: "扫描的物料信息或网络连接突然丢失。" },
        { term: "登录不上 / 账号锁死", en: "", desc: "用户认证失败，权限问题。" },
        { term: "没有工单 / 窃取不了", en: "", desc: "无法获取生产订单。" },
        { term: "网络卡 / 网慢 / 断网", en: "", desc: "网络延迟或中断。" },
        { term: "满卷消耗 / 整卷消耗", en: "", desc: "物料数据被错误清空。" },
        { term: "报警 / 报错 / 弹窗", en: "", desc: "系统弹出的错误提示。" },
        { term: "不匹配 / 不符", en: "", desc: "扫描的物料与系统预期不一致。" }
      ]
    },
    {
      id: "actions",
      title: "操作与解决动作",
      en: "Actions & Solutions",
      icon: "🛠️",
      summary: "应对上述问题的具体操作。",
      items: [
        { term: "关扫描 / 开扫描", en: "Close/Open Scan", desc: "最常用的“重启”式解决方法，即关闭再开启 POD 系统的扫描功能。" },
        { term: "重启 / 在线重启", en: "", desc: "重启 POD 软件或电脑。" },
        { term: "刷新 / 下载所有", en: "", desc: "刷新页面或强制同步所有订单数据。" },
        { term: "清缓存 / 重置浏览器", en: "", desc: "解决界面卡顿或显示异常的常用 IT 手段。" },
        { term: "重新插拔网线", en: "", desc: "解决网络连接问题的物理操作。" },
        { term: "重新登录", en: "", desc: "解决账号或权限问题。" },
        { term: "换网线 / 换电脑 / 换键盘", en: "", desc: "硬件更换。" },
        { term: "加米数 / 改日限", en: "", desc: "手动调整系统物料数据。" },
        { term: "换条码 / 重新生成码", en: "", desc: "为物料生成新的可扫描标签。" }
      ]
    },
    {
      id: "people",
      title: "IT 角色与人员",
      en: "IT Roles & People",
      icon: "👥",
      summary: "支持团队与关键联系人。",
      items: [
        { term: "IT", en: "", desc: "信息技术支持。" },
        { term: "RT", en: "Robot Technology?", desc: "现场自动化 / 设备技术支持。" },
        { term: "Global IT / 老外 / 歪果仁", en: "", desc: "海外或总部的 IT 团队，往往有更高权限处理核心问题。" },
        { term: "Adam", en: "", desc: "核心 IT 支持人员。" },
        { term: "Roy", en: "", desc: "IT 团队负责人 / 协调者。" },
        { term: "Forrest / 虾仁不仁", en: "", desc: "现场 IT 支持。" },
        { term: "Swapna", en: "", desc: "外部 / 全球 IT 支持团队成员。" },
        { term: "Jesscia / 懿霏", en: "", desc: "MES 专家。" },
        { term: "白音诺尔 (Sheldon)", en: "", desc: "EWM / 技术专家。" }
      ]
    },
    {
      id: "backend",
      title: "开发与后台",
      en: "Development & Backend",
      icon: "🔧",
      summary: "底层通讯、数据与运维相关概念。",
      items: [
        { term: "OPC UA", en: "", desc: "工业设备与 MES 通讯的协议，其状态（红色 / 绿色）直接反映设备连接状况。" },
        { term: "Queue / 队列", en: "", desc: "数据缓存队列，积压会导致问题。" },
        { term: "PLC", en: "Programmable Logic Controller", desc: "可编程逻辑控制器，设备控制层。" },
        { term: "RDI", en: "", desc: "可能指实时数据接口。" },
        { term: "Patch / 升级", en: "", desc: "软件补丁或版本更新。" },
        { term: "日志", en: "Log", desc: "用于排查问题的系统记录。" },
        { term: "权限", en: "Permission", desc: "用户操作权限。" }
      ]
    }
  ],

  // 问题 → 排查 / 解决动作 关联（现场速查）
  playbook: [
    {
      issue: "扫描不上 / 扫不上 / 输不上",
      cause: "扫描枪、网络、版本或工位不匹配。",
      actions: ["关扫描 / 开扫描", "重新插拔网线", "检查施工表版本是否匹配", "换扫描枪 / 换条码", "刷新 / 下载所有"]
    },
    {
      issue: "不卸胎 / 不消耗 / 不计数",
      cause: "扫描成功但系统无响应，不扣库存。",
      actions: ["关扫描 / 开扫描", "在线重启 POD", "检查 NSNL 状态", "查队列是否积压", "联系 IT / MES 专家"]
    },
    {
      issue: "卡死 / 死机 / 黑屏 / 闪退",
      cause: "软件或硬件无响应。",
      actions: ["重启 POD 软件", "清缓存 / 重置浏览器", "重启电脑", "换电脑 / 换显示器"]
    },
    {
      issue: "掉号 / 掉线 / 掉网",
      cause: "物料信息或网络连接突然丢失。",
      actions: ["重新插拔网线", "换网线", "刷新 / 下载所有", "检查 OPC UA 状态（红/绿）"]
    },
    {
      issue: "登录不上 / 账号锁死",
      cause: "用户认证失败或权限问题。",
      actions: ["重新登录", "检查权限配置", "联系 IT 解锁账号"]
    },
    {
      issue: "没有工单 / 窃取不了",
      cause: "无法获取生产订单。",
      actions: ["刷新 / 下载所有", "在 Gantt 查看排程", "窃取 (Steal) 工单", "联系计划 / MES 专家"]
    },
    {
      issue: "网络卡 / 网慢 / 断网",
      cause: "网络延迟或中断。",
      actions: ["重新插拔网线", "换网口 / 换网线", "检查交换机 / 网络", "联系 IT"]
    },
    {
      issue: "满卷消耗 / 整卷消耗",
      cause: "物料数据被错误清空。",
      actions: ["加米数 / 改日限", "重新生成条码", "核对备料记录", "联系 MES 专家修数据"]
    },
    {
      issue: "版本不对 / 不匹配 / 不符",
      cause: "施工表或 BOM 版本不一致。",
      actions: ["核对施工表版本", "刷新 / 下载所有", "在 CMT 确认配方版本", "联系 MES 专家"]
    }
  ],

  // 仪表板统计数据
  dashboard: {
    // 各问题类别的统计（query 用于点击后钻取到具体条目）
    categories: [
      { id: "scanning",  name: "扫描问题",  icon: "📡", total: 156, resolved: 89,  severity: "critical", color: "#5b8def", query: "扫描" },
      { id: "network",   name: "网络问题",  icon: "🌐", total: 112, resolved: 67,  severity: "high",     color: "#5aa9a3", query: "网络" },
      { id: "system",    name: "系统问题",  icon: "💻", total: 82,  resolved: 50,  severity: "high",     color: "#7b9ec9", query: "死机" },
      { id: "hardware",  name: "硬件问题",  icon: "🖥️", total: 67,  resolved: 54,  severity: "medium",   color: "#8aa17d", query: "键盘" },
      { id: "data",      name: "数据同步",  icon: "🔄", total: 52,  resolved: 31,  severity: "medium",   color: "#c9a86a", query: "工单" },
      { id: "auth",      name: "认证问题",  icon: "🔐", total: 23,  resolved: 19,  severity: "low",      color: "#9d8ec2", query: "登录" },
      { id: "other",     name: "其他问题",  icon: "⚠️", total: 89,  resolved: 62,  severity: "low",      color: "#a89a8c", query: "报警" }
    ],

    // 近30天每日趋势（每类）
    trends: (function () {
      const base = { scanning: 18, network: 14, system: 9, hardware: 6, data: 7, auth: 2, other: 10 };
      const seed = [3,1,4,1,5,9,2,6,5,3,5,8,9,7,9,3,2,3,8,4,6,2,6,4,3,3,8,3,2,7];
      const days = [];
      for (let i = 0; i < 30; i++) {
        const d = new Date(2026, 5, 17 + i);
        const label = `${d.getMonth()+1}/${d.getDate()}`;
        const jitter = (k) => Math.max(0, base[k] + Math.round((seed[(i + [3,7,11,17,19,23,29][Object.keys(base).indexOf(k)]) % 30] - 5) * 0.6));
        days.push({
          date: label,
          scanning: jitter("scanning"),
          network:  jitter("network"),
          system:   jitter("system"),
          hardware: jitter("hardware"),
          data:     jitter("data"),
          auth:     jitter("auth"),
          other:    jitter("other"),
        });
      }
      return days;
    })()
  }
};

