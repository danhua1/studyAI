# LLM 学习空间

这是 `llm-learning-course` 的独立前端学习壳。它不复制课程正文，而是通过 iframe 加载课程目录中的已生成 HTML，因此课程内容仍由 `llm-learning-course/lessons/*.md` 和渲染脚本维护。

## 启动

```bash
cd study
npm run dev
```

浏览器打开 <http://localhost:4173/study/>。

当前提供课程总览、章节搜索、未完成筛选、学习进度、继续学习、章节导航、最终项目和配套资料入口。进度保存在浏览器的 `localStorage` 中。
