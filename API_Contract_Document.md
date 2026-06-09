# 前端接口对接文档（API Contract Document）

> 本文档定义了心理健康测评平台前后端接口契约，所有接口均已在前端 Mock 层实现。
> 后端开发时请严格按照此文档实现接口，确保前后端无缝对接。

---

## 通用约定

**Base URL:** `/api/v1`

**通用响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

**状态码：**
- 200：成功
- 400：参数错误
- 401：未认证/登录失败
- 403：无权限
- 404：资源不存在
- 500：服务器异常

**认证方式：** Bearer Token（Header: `Authorization: Bearer <token>`）

---

## 1. 认证模块

### POST /api/v1/auth/login

**描述：** 用户登录

**请求参数（Body JSON）：**
```json
{
  "username": "string (必填)",
  "password": "string (必填)"
}
```

**响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "mock-token-1-1707400000000",
    "userInfo": {
      "id": 1,
      "username": "user01",
      "nickname": "张三",
      "avatar": "",
      "role": "user",
      "email": "user01@test.com",
      "phone": "13800000001",
      "createdAt": "2026-01-15"
    }
  }
}
```

**错误响应：**
- 401: `{ "code": 401, "message": "用户名或密码错误" }`

---

### POST /api/v1/auth/register

**描述：** 用户注册

**请求参数（Body JSON）：**
```json
{
  "username": "string (必填)",
  "password": "string (必填)",
  "nickname": "string (必填)",
  "email": "string (必填)"
}
```

**响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1707400000000,
    "username": "newuser",
    "nickname": "新用户",
    "avatar": "",
    "role": "user",
    "email": "new@test.com",
    "phone": "",
    "createdAt": "2026-02-09"
  }
}
```

**错误响应：**
- 400: `{ "code": 400, "message": "用户名已存在" }`

---

## 2. 测评模块

### GET /api/v1/tests/list

**描述：** 获取用户可参与的心理测评列表

**请求参数（Query）：**
- `category?: string` 测评分类（mental_health, depression, anxiety, creativity）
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
        "desc": "评估近一周内的心理健康状况，涵盖躯体化、强迫、人际敏感等9个维度",
        "duration": 20,
        "questionsCount": 90,
        "category": "mental_health",
        "coverImage": "",
        "tags": ["综合评估", "经典量表"],
        "status": "available"
      }
    ],
    "total": 4,
    "page": 1,
    "size": 10
  }
}
```

---

### GET /api/v1/tests/:scaleId/questions

**描述：** 获取量表题目列表

**路径参数：**
- `scaleId: number` 量表ID

**响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "scaleId": 1001,
      "index": 1,
      "content": "头痛",
      "options": [
        { "label": "没有", "value": 1 },
        { "label": "很轻", "value": 2 },
        { "label": "中等", "value": 3 },
        { "label": "偏重", "value": 4 },
        { "label": "严重", "value": 5 }
      ],
      "category": "躯体化"
    }
  ]
}
```

---

### POST /api/v1/tests/submit

**描述：** 提交测评结果

**请求参数（Body JSON）：**
```json
{
  "scaleId": 1001,
  "answers": [
    { "questionId": 1, "value": 2 },
    { "questionId": 2, "value": 3 }
  ],
  "duration": 600
}
```

**响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1707400000000,
    "scaleId": 1001,
    "scaleTitle": "SCL-90 症状自评量表",
    "totalScore": 145,
    "maxScore": 450,
    "level": "轻度",
    "levelDesc": "您的心理健康状况总体良好，部分维度存在轻度症状。",
    "dimensions": [
      {
        "name": "躯体化",
        "score": 15,
        "maxScore": 60,
        "level": "正常",
        "desc": "身体不适感在正常范围内"
      }
    ],
    "suggestion": "建议保持健康的生活方式。",
    "completedAt": "2026/2/9 14:30:00"
  }
}
```

---

## 3. 报告模块

### GET /api/v1/reports/generate

**描述：** 获取AI生成的测评报告

**请求参数（Query）：**
- `resultId: number` 测评结果ID

**响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "testResult": { "...同TestResult结构" },
    "aiAnalysis": "根据您的SCL-90测评结果...",
    "riskLevel": "low",
    "recommendations": [
      "每天进行15-20分钟正念冥想",
      "保持每周3-4次有氧运动"
    ],
    "chartData": [
      { "name": "躯体化", "value": 15, "max": 60 }
    ]
  }
}
```

---

## 4. 管理员模块

### GET /api/v1/admin/dashboard

**描述：** 获取管理员数据大屏数据

**权限：** 需要 admin 角色

**响应结构：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "totalEmployees": 1280,
    "testedCount": 956,
    "testRate": 74.7,
    "riskDistribution": [
      { "level": "正常", "count": 612, "color": "#00D1B2" },
      { "level": "轻度", "count": 218, "color": "#79FFEF" },
      { "level": "中度", "count": 98, "color": "#E6A23C" },
      { "level": "重度", "count": 28, "color": "#F56C6C" }
    ],
    "departmentStats": [
      { "name": "研发部", "tested": 180, "total": 220, "avgScore": 132 }
    ],
    "monthlyTrend": [
      { "month": "2025-09", "count": 120, "avgScore": 138 }
    ],
    "recentAlerts": [
      {
        "id": 1,
        "employeeName": "李**",
        "department": "研发部",
        "scaleTitle": "SCL-90",
        "riskLevel": "high",
        "score": 268,
        "time": "2026-02-09 10:30"
      }
    ],
    "scaleUsage": [
      { "name": "SCL-90", "count": 420 }
    ]
  }
}
```

---

## 接口文件映射

| 接口 | 前端文件 | Mock 数据文件 |
|------|----------|---------------|
| auth/login, auth/register | `src/api/authApi.ts` | `src/mock/index.ts` |
| tests/list, tests/questions, tests/submit | `src/api/testApi.ts` | `src/mock/index.ts`, `src/mock/questions.ts` |
| reports/generate | `src/api/reportApi.ts` | `src/mock/results.ts` |
| admin/dashboard | `src/api/adminApi.ts` | `src/mock/results.ts` |
