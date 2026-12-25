# CHANGELOG · ClassFlow v1.0 → v1.2

> 学号：2503408058　姓名：赵奕佳
> 版本规则：语义化版本（MAJOR.MINOR.PATCH）。各次均为 MINOR 升级，向后兼容 v1.0 五类功能。

## [v1.2.0] - 2026-12-25

> 性质：**交付载体与部署能力补充**，不改动 v1.1 的 4 个 JS 成果文件与云端 8 个方法签名，不新增功能需求编号。

### 新增（Added）

| 改动文件 | 改动原因 | 验证命令 | 验证结果 |
| --- | --- | --- | --- |
| `index.html` | 提供可脱离教材站点独立运行的签到 + 弹幕页，作为 Pages 首页与现场演示载体；前端自动探测后端，连不上则降级本地模式 | `node --check`（内联脚本抽取）、DOM id 引用比对 | PASS；50 处引用无缺失 |
| `server.js` | 让同一 Wi-Fi 下多设备实时共享弹幕与签到（SSE 推送 + 原子写 + 弹幕 2 秒冷却限流 + `/api/ping`、`/api/lan`） | `node --check server.js`、`curl` 逐接口测试 | PASS；`/api/state`、`/api/danmaku`、`/api/checkin`、`/api/clear`、`/api/events`、`/api/ping`、`/api/lan` 均正常，429 限流生效 |
| `start.cmd` | Windows 一键启动，降低现场演示操作成本 | 文件内容审阅（CRLF 已转换） | PASS |
| `.github/workflows/deploy-pages.yml` | push 后自动部署 Pages，使静态成果可被判卷人直接访问 | 工作流字段审阅 + Actions 四步校验 | PASS |
| `.gitignore` / `.gitattributes` / `.nojekyll` | 忽略含学号昵称的 `data.json`、统一换行、Pages 跳过 Jekyll | `file` 换行符检查、`git check-ignore` 口径比对 | PASS |

### 文档同步（Changed）

| 改动文件 | 改动原因 | 验证命令 | 验证结果 |
| --- | --- | --- | --- |
| `README.md` | 由一行标题补为项目总览、交付物索引、运行方式与合规声明 | 文件清单比对 | 22 个文件全部登记 |
| `01规划与可行性.md` §7、`02需求分析.md` §0.1 | 明确交付载体的范围归属与需求体系对应关系 | 编号体系比对 | 未新增 FR/NFR 编号 |
| `03总体设计.md` §4.5/§5、`04详细设计.md` §7 | 补齐服务器接口清单、双部署形态与设计落点 | 接口四要素检查 | PASS |
| `05实施成果/IMPLEMENTATION.md` §1/§7/§8 | 登记根目录新增文件、补充运行步骤与限制 | 目录比对 | PASS |
| `06测试报告.md` §2/§3/§7 | 补交付载体的验证用例与执行记录（另列，不计入 32 项自动化用例） | `curl` + `node --check` 实跑 | PASS |
| `07部署交付.md` §1.1/§1.2/§2.1/§5 | 补 Pages 与局域网部署步骤、回滚口径、归档确认 | 段落审阅 | PASS |
| `08AI交互过程证明.md` §8 | 如实追加 Week16 交付阶段的补充交互记录 | 与本次会话核对 | 如实追加，未补造 A-01～A-08 |

### 兼容性回归（Regression）

- `node --check`：`05实施成果/` 4 个 JS + `server.js` 全部通过；`index.html` 内联脚本通过。
- 云端 8 个方法签名与 v1.0 五类功能未改动；`.gitignore` 已排除 `data.json`，隐私边界不变。
- 新增 7 个文件与仓库原有 15 个文件零重名；`演示页.html` 保持可读。

## [v1.1.0] - 2026-12-11

### 新增（Added）

| 改动文件 | 改动原因 | 验证命令 | 验证结果 |
| --- | --- | --- | --- |
| `05实施成果/ClassFlow-Core.js` | 抽出可复用纯逻辑层，使名单校验/去重/统计/哈希可被 Node 直接测试；避免 UI 逻辑与算法耦合 | `node --check 05实施成果/ClassFlow-Core.js` | PASS |
| `05实施成果/ClassFlow-Archive.js` | 方向1：过程化课堂数据入仓，按日期+类型输出 JSON 文本，学号自动脱敏 | `node tests/run-tests.js`（A5-01～A5-04） | PASS × 4 |
| `data/classroom/2026-12-11/*.json` | 提供可追溯的归档样本，证明数据结构与脱敏口径落地 | 文件内容比对（`grep 2026123456` 无完整学号） | PASS |
| `tests/run-tests.js`、`tests/last-run.txt` | 加分项：可重复运行的自动化测试，附真实输出 | `node tests/run-tests.js` | 32 PASS / 0 FAIL |

### 变更（Changed）

| 改动文件 | 改动原因 | 验证命令 | 验证结果 |
| --- | --- | --- | --- |
| `05实施成果/ClassFlow.js` · `renderPreview()` / `confirmImport()` / `showImportSuccess()` | A1：原静默跳过重复行、无行号提示、专业留空，改为预校验高亮 + 明细 + 汇总 | `node tests/run-tests.js`（A1-01～A1-05） | PASS × 5 |
| `05实施成果/ClassFlow.js` · `startLiveSync()` / `stopLiveSync()` | A2：原仅靠 `lastId` 且失败静默吞掉，改为 id 集合去重 + 连续失败降级 + 可见性补拉 + 先停后启 | `node tests/run-tests.js`（A2-01～A2-04） | PASS × 4 |
| `05实施成果/ClassFlow.js` · `enterLive()` · `openLiveEntry()` | A3：移除明文口令比对，改为异步 SHA-256 摘要校验，UI 补充安全边界说明 | `node tests/run-tests.js`（A3-03、A3-04） | PASS × 2 |
| `05实施成果/ClassFlow.js` · `showStats()` | A4：增加正确率、CSV 导出、空状态；补取题目答案配置 | `node tests/run-tests.js`（A4-01～A4-05） | PASS × 5 |
| `05实施成果/ClassFlow-Cloud.js` · `CFG` / `checkTeacherCode()` | A3：删除 `teacherCode: "isad-teacher-2026"` 明文，存 SHA-256 摘要 | 源码检索无明文、`checkTeacherCode` 双例验证 | PASS |
| `05实施成果/ClassFlow-Cloud.js` · `poll()` | A2：增加连续失败计数（阈值 3）、降级回调、成功清零 | `node tests/run-tests.js`（A2-02、A2-03） | PASS × 2 |
| `05实施成果/ClassFlow-Cloud.js` · `fetchQuestions()` | A4：select 增加 `answer_index` / `explanation` | `node tests/run-tests.js`（A4-05） | PASS |
| `05实施成果/ClassFlow-Cloud.js` · `submitAnswer()` | 公平性：同一昵称对同一题先查后写，重复作答转为更新 | 代码审阅 + 设计文档 4.4 节 | 通过 |

### 移除（Removed）

| 改动文件 | 改动原因 | 验证命令 | 验证结果 |
| --- | --- | --- | --- |
| `05实施成果/ClassFlow-Cloud.js` | A3：删除前端明文教师口令字段与明文比对函数体 | `grep -n "isad-teacher-2026\|teacherCode:" 05实施成果/ClassFlow-Cloud.js` | 无匹配 |

### 兼容性回归（Regression）

- `node --check`：4 个 JS 文件全部通过。
- v1.0 五类功能（名单导入 / 考勤标记 / 仓库上传 / 弹幕 / 练习入口）保留：`node tests/run-tests.js` 中 R-01～R-06 全部 PASS。
- 云端 8 个方法签名未变，仅返回字段与内部行为增强。
- 未修改教材站点 `style.css`：v1.1 增量样式由 `injectStyles()` 在运行时注入。

### 未做（Won't do this iteration）

- 未实现服务端强鉴权（静态站点无后端，SHA-256 本地校验仅防肩窥与误入；真实权限仍依赖云端列级隔离）。
- 未实现 WebSocket 实时推送（收益不足以抵消改造成本，详见 `03-总体设计.md` 技术选型论证）。
- 未实现 PPT 加载项（本期聚焦网页端 + 数据入仓，嵌入列为后续迭代）。
