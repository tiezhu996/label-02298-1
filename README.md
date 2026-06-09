## How to Run

```bash
# 开发模式
cd frontend-admin
npm install
npm run dev
# 访问 http://localhost:8081

# Docker 部署
docker-compose up --build -d
# 访问 http://localhost:8081
```

## Services

| 服务 | 端口 | 说明 |
|------|------|------|
| frontend-admin | 8081 | 心理测评平台前端 |

## 测试账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 普通用户 | user01 | 123456 |
| 管理员 | admin | 123456 |

## 题目内容

心理健康测评平台，包含以下功能模块：

🎯 任务指令：构建心理测评平台前端（模拟数据驱动，契约先行） 
角色设定：  你现在是一位资深的前端架构师，具备全栈思维和企业级产品设计经验。请基于 Trae  开发环境，为我构建一个 现代化、高交互性、符合心理学体验设计规范 的心理健康测评平台前端系统。 
当前阶段目标： 
暂不开发后端，使用模拟数据驱动前端开发。重点完成： 
🧩 一、项目范围与功能模块 
请实现以下核心模块的前端页面与交互逻辑（均使用模拟数据）： 
1.  
用户登录 / 注册页 
2.  
心理测评首页（展示可选量表） 
3.  
量表测评页（如：SCL-90、SDS、SAS、房树人绘画测试） 
4.  
测评完成页（展示初步结果） 
5.  
个人报告页（可视化图表 + 文字分析） 
6.  
企业管理员大屏（员工心理态势总览） 
💡 所有数据使用 Mock  数据（可内置在代码中或通过 JSON  文件模拟 API 响应），但 必须按真实接口结构模拟 。 
🧱 二、前端技术架构与代码规范 
技术栈要求： 
●  
框架：Vue3（Composition API） + Vite 
●  
语言：TypeScript 
●  
状态管理：Pinia 
●  
UI 组件库：Element Plus 或 Ant Design Vue 
●  
图表：ECharts / Chart.js 
●  
请求模拟：使用 axios  + vite-plugin-mock  或 Mock.js 
代码规范（必须遵守）： 
●  
遵循 阿里前端代码规约  2 
●  
组件命名：PascalCase（如 MentalTestCard.vue ） 
●  
变量命名：camelCase，语义化（如 userId , testResultList ） 
●  
目录结构清晰： 
代码图标/24_new/复制 
src/ 
├── views/          # 页面级组件 
├── components/     # 可复用组件 
├── api/            # 接口定义与请求封装 
├── mock/           # 模拟数据与响应逻辑 
├── types/          # TypeScript 接口类型定义 
├── utils/          # 工具函数 
└── assets/         # 静态资源 
组件设计原则： 
●  
高内聚、低耦合，支持复用 
●  
使用 <script setup>  语法糖，提升开发效率 
●  
关键组件提供 props  类型定义与默认值 
🎨 三、UI/UX 设计要求（现代化、专业感、心理友好） 
设计风格： 
●  
主色调：深空蓝（ #0A0A16 ） + 渐变霓虹蓝（ #00D1B2  → #79FFEF ） 
●  
辅助色：浅灰白（ #F5F7FA ），用于文本与背景对比 
●  
字体：无衬线字体（如 Inter、PingFang SC），字号层级清晰 
●  
动效：适度使用微交互（如按钮点击反馈、页面切换淡入） 
交互体验重点： 
●  
量表答题页：支持分步导航、进度提示、防误操作 
●  
绘画测试页：Canvas 画板支持笔刷调节、撤销/重做、清空 
●  
报告页：图表动态加载，支持导出 PDF（按钮预留） 
●  
大屏页：响应式布局，支持全屏展示，数据滚动更新感 
📄 四、接口契约与文档输出（关键交付物） 
📌 目标：前端开发即契约设计，确保前后端无缝对接 
请在开发过程中， 严格定义并记录以下内容 ，最终输出为 API_Contract_Document.md ： 
✅ 接口契约规范格式（示例）： 
代码图标/24_new/复制 
### GET /api/v1/tests/list 
**描述：** 获取用户可参与的心理测评列表  
**请求参数：** 
- `category?: string`（可选）测评分类（如：anxiety, depression, creativity） 
- `page?: number` 页码，默认 1 
- `size?: number` 每页数量，默认 10 

**响应结构：** 
```json 
{ 
"code": 200, 
"message": "success", 
"data": { 
"list": [ 
{ 
"id": 1001, 
"title": "SCL-90 症状自评量表", 
"desc": "评估心理健康状况的综合性量表", 
"duration": 15, 
"questionsCount": 90, 
"category": "mental_health" 
} 
], 
"total": 12, 
"page": 1, 
"size": 10 
} 
} 
状态码： 
●  
200：成功 
●  
400：参数错误 
●  
500：服务器异常 
代码图标/24_new/复制 

#### ✅ 必须定义的接口列表： 
1. `GET /api/v1/auth/login` - 登录 
2. `POST /api/v1/tests/submit` - 提交测评结果 
3. `GET /api/v1/reports/generate` - 获取AI生成报告 
4. `GET /api/v1/admin/dashboard` - 管理员数据大屏 

> 📝 所有接口需在代码中通过 `api/testApi.ts` 等文件封装，并附带 JSDoc 注释。 

--- 

### 📎 五、交付成果要求 

1. **可运行的前端项目**（Vite 启动，`npm run dev` 可访问） 
2. **所有页面完成响应式适配**（PC + 平板 + H5） 
3. **模拟数据逻辑清晰**，可在 `mock/` 目录中查看 
4. **生成完整的《前端接口对接文档》**（Markdown 格式，放在项目根目录） 
5. **关键组件支持复用**（如 `<BaseQuestionItem />`, `<ResultChart />`） 

--- 

### 🚀 使用建议（在 Trae 中操作） 

1. **第一步：** 在 Trae 中粘贴本提示词，生成项目框架与核心页面 
2. **第二步：** 分模块指令细化开发，例如： 
- “生成‘SCL-90 量表测评页’Vue3 + TS 代码，使用模拟题目数据” 
- “生成‘员工心理态势大屏’ECharts 图表组件，深色背景，三栏布局” 
3. **第三步：** 让 Trae 输出 `API_Contract_Document.md` 文档 

--- 

✅ **这样做的价值：** 
- 前端开发不等待后端，进度领先 
- 接口契约清晰，减少联调成本 
- 项目结构规范，便于团队协作与后期维护 

当你准备开发后端时，我可以基于这份文档，一键生成 SpringBoot 或 Node.js 的接口代码，实现**真正的前后端并行开发、无缝集成**。

当前阶段使用模拟数据驱动，所有接口按真实结构模拟，接口契约文档见 `API_Contract_Document.md`。
