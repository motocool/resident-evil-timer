# 自毁倒计时器 ☣️🎬

复古未来风格的主题自毁倒计时器合集，包含 *Resident Evil*（保护伞公司）和 *The Matrix*（黑客帝国）两种主题，使用纯 HTML、CSS 和原生 JavaScript 构建。

🌐 **[在线演示 (GitHub Pages)](https://motocool.github.io/resident-evil-timer/)**

---

## 🎮 版本一览

本项目包含四个不同风格的计时器版本：

| 文件 | 风格 | 特色 |
|------|------|------|
| `index.html` | 保护伞终端 (Umbrella Terminal) | 经典红白黑配色、CSS 八角 logo、控制台日志、Web Audio 合成警报 |
| `timer-biohazard.htm` | 生化危机 (Biohazard Matrix) | 基因代码雨 Canvas 动画、故障文字特效、橙色警报状态 |
| `timer-umbrella.htm` | 保护伞主机 (Umbrella Mainframe) | 与 index.html 相同的经典终端风格 |
| `timer-matrix.htm` | 黑客帝国 (Matrix Terminal) | 绿色代码雨 3D 透视效果、毫秒显示、故障文字特效、青色警报/红色终结 |

---

## ✨ 功能特性

- **复古终端 UI**：经典保护伞公司红、黑、白配色方案，CRT 扫描线叠加效果
- **纯 CSS 八角 Logo**：使用 `conic-gradient` 渲染的标志性保护伞八角形标志
- **三阶段状态机**：
  - `NORMAL`：标准倒计时终端
  - `ALERT`：在设定的警告时间触发，屏幕闪烁红色警示灯，界面进入紧急状态
  - `OVER`：系统崩溃 / 设施摧毁
- **Web Audio API 警报音效**（index.html / timer-umbrella.htm）：
  - 完全合成音效，无需外部音频文件
  - **警报循环**：多振荡器不和谐音（A5 + 三全音 Eb5），快速 LFO 调制模拟机械颤音
  - **引爆轰鸣**：低频锯齿波模拟断电和结构坍塌
- **基因代码雨**（timer-biohazard.htm）：
  - Canvas 绘制的 ACTG/病毒主题字符雨
  - 颜色随状态变化（红 → 橙 → 白）
  - 数字切换时的故障（Glitch）文字特效
- **黑客帝国代码雨**（timer-matrix.htm）：
  - Canvas 绘制的经典绿色字符雨，3D 透视倾斜效果
  - 颜色随状态变化（绿 → 青 → 红）
  - 毫秒级精度显示
  - 数字切换时的故障（Glitch）文字特效
- **控制台输出日志**：复古打字机风格的系统事件日志
- **完全可定制**：可设置小时、分钟、秒数及警告阶段阈值

---

## 🚀 使用方法

直接在浏览器中打开任意 HTML 文件，或访问在线演示链接。

1. **设置时间**：使用 `H`、`M`、`S` 输入框设置倒计时时长
2. **设置警告阈值**：使用 `WARN (M)` 输入框设置倒计时结束前多少分钟触发警报
3. **音效开关**：`SND` 设为 `Y` 开启沉浸式音效体验
4. **控制按钮**：
   - `INITIATE`：启动倒计时
   - `PAUSE`：暂停倒计时并静音警报
   - `ABORT`：重置终端至待机模式
   - `FULL` / `FULLSCREEN`：切换全屏模式

---

## 🛠 技术栈

- 纯 HTML5 / CSS3 / JavaScript（零依赖）
- Web Audio API（合成音效）
- Canvas API（代码雨动画）
- CSS `conic-gradient`（八角 Logo）
- `requestAnimationFrame`（高精度计时）
- `localStorage`（设置持久化）

---

## 📁 项目结构

```
├── index.html              # 保护伞终端版（主入口）
├── timer-biohazard.htm     # 生化危机代码雨版
├── timer-umbrella.htm      # 保护伞主机版
├── timer-matrix.htm        # 黑客帝国代码雨版
├── script.js               # 简化版计时器脚本
├── style.css               # 简化版样式
└── .github/
    └── workflows/
        └── deploy.yml      # GitHub Pages 自动部署
```

---

## ⚠️ 免责声明

本项目为受 *Resident Evil* 游戏系列和 *The Matrix* 电影启发的粉丝创作。保护伞公司名称及相关图标的所有权归 Capcom Co., Ltd. 所有；The Matrix 相关版权归 Warner Bros. 所有。
