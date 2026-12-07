# 平行世界 · PARALLEL V1.0

第一阶段项目骨架：Vue 3 + TypeScript + Vite + Tailwind CSS + Pinia + Vue Router + Supabase。

## 已包含
- 手机优先黑色科技风、蓝紫流光界面
- 首页、世界探索、创建世界、社区、登录、注册、我的空间
- Supabase 客户端、基础 Auth、世界创建和帖子读取/发布入口
- PostgreSQL 初始化 SQL、RLS 基础策略和论坛分类数据

## 运行
需要 Node.js 20.19+ 或 22.12+：
```bash
npm install
cp .env.example .env
npm run dev
```
Windows 可手动复制 `.env.example` 为 `.env`。

## 配置 Supabase
1. 创建项目，在 API 设置中复制 Project URL 和 anon/public key。
2. 写入 `.env` 的 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`。
3. 在 SQL Editor 依次执行 `001_initial_schema.sql`、`002_seed_data.sql`。
4. 在 Authentication 设置站点 URL 和邮箱验证规则。
5. 注册测试账号，检查 `profiles` 是否自动生成。

**绝对不要**把 `service_role` 密钥放进前端、GitHub 或 `.env`。

## 构建
```bash
npm run build
```
输出目录为 `dist/`。

## 当前边界
这是可启动的开发骨架，不是已完成上线的完整社区。评论提交、点赞交互、关注管理、图片上传、完整编辑世界、管理员审核后台、内容审核与频率限制仍需后续开发。未配置 Supabase 时展示预览界面，真实数据操作不可用。正式运营前需要完成安全审计、备份、审核流程，并核实部署地法规。面向中国大陆用户需实测 Supabase 登录、数据库和存储访问质量后再决定是否迁移国内服务。
