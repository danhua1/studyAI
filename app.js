const course = {
  title: "LLM 大语言模型基础到企业应用开发",
  subtitle: "面向资深前端架构师的 AI 应用工程课程",
  totalLessons: 20,
  finalProject: { title: "企业智能 AI 助手", html: "lessons/final-project.html" },
  lessons: ["什么是人工智能", "机器学习基础", "神经网络基础", "计算机如何理解文字", "Token 和 Tokenizer", "Embedding", "为什么需要 Transformer", "Attention 机制", "Self Attention", "Transformer 结构", "GPT 模型是什么", "LLM 如何生成文字", "模型参数", "预训练", "Fine-tuning", "RLHF", "Prompt Engineering", "Context Window", "RAG", "Agent"].map((title, index) => ({ number: index + 1, title, html: `lessons/lesson-${String(index + 1).padStart(2, "0")}.html` }))
};
const modules = [["01", "AI 基础", 1, 3], ["02", "文本表示", 4, 6], ["03", "Transformer", 7, 10], ["04", "LLM 原理", 11, 13], ["05", "LLM 训练", 14, 16], ["06", "应用开发", 17, 20]];
const materials = [{ title: "LLM 应用工程术语表", note: "概念快速查阅", path: "reference/glossary.html" }, { title: "示例运行指南", note: "跟着代码动手", path: "reference/examples.html" }, { title: "课程评估与项目验收", note: "检查学习成果", path: "reference/assessment.html" }, { title: "官方资料索引", note: "继续深入阅读", path: "reference/sources.html" }];
const key = "llm-course-read";
const read = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function save() { localStorage.setItem(key, JSON.stringify([...read].sort((a, b) => a - b))); }
function updateProgress() {
  const percent = Math.round(read.size / course.totalLessons * 100);
  $$('[data-progress-percent]').forEach((el) => { el.textContent = `${percent}%`; });
  $$('[data-progress-count]').forEach((el) => { el.textContent = `${read.size} / ${course.totalLessons}`; });
  $$('[data-progress-bar]').forEach((el) => { el.style.width = `${percent}%`; });
  $$('.chapter-card, .lesson-side').forEach((el) => el.classList.toggle('is-read', read.has(Number(el.dataset.lesson))));
}
function openLesson(lesson) {
  $$('.view').forEach((view) => { view.hidden = true; });
  $('[data-lesson-view]').hidden = false;
  $('[data-breadcrumb]').textContent = `第 ${lesson.number} 课 · ${lesson.title}`;
  $('[data-lesson-meta]').textContent = `第 ${String(lesson.number).padStart(2, '0')} / ${course.totalLessons} 课　${lesson.title}`;
  $('[data-lesson-frame]').src = `../llm-learning-course/${lesson.html}`;
  const next = course.lessons[lesson.number] || null;
  const nextButton = $('[data-next]');
  nextButton.textContent = next ? '下一课 →' : '打开最终项目 →';
  nextButton.onclick = () => next ? openLesson(next) : openProject();
  read.add(lesson.number); save(); updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openProject() { $('[data-lesson-frame]').src = `../llm-learning-course/${course.finalProject.html}`; $('[data-lesson-meta]').textContent = '最终项目 · 企业智能 AI 助手'; $$('.view').forEach((view) => { view.hidden = true; }); $('[data-lesson-view]').hidden = false; $('[data-breadcrumb]').textContent = '最终项目 · 企业智能 AI 助手'; }
function showOverview() { $$('.view').forEach((view) => { view.hidden = true; }); $('[data-overview-view]').hidden = false; $('[data-breadcrumb]').textContent = '课程总览'; window.scrollTo({ top: 0, behavior: 'smooth' }); }
function lessonCard(lesson) { return `<button class="chapter-card" data-lesson="${lesson.number}" type="button"><span class="chapter-number">${String(lesson.number).padStart(2, '0')}</span><span><strong class="chapter-name">${lesson.title}</strong><small class="chapter-note">预计 60–90 分钟</small></span><span class="chapter-state">${read.has(lesson.number) ? '已读' : '开始'}</span></button>`; }
function renderCourse() { $('[data-course-list]').innerHTML = modules.map(([code, name, start, end]) => `<section class="module-block" data-module><h3 class="module-title">${code} · ${name}<small>第 ${start}–${end} 课</small></h3><div class="chapter-grid">${course.lessons.slice(start - 1, end).map(lessonCard).join('')}</div></section>`).join(''); $$('.chapter-card').forEach((card) => card.addEventListener('click', () => openLesson(course.lessons[Number(card.dataset.lesson) - 1]))); }
function renderSidebar() { $('[data-sidebar-lessons]').innerHTML = course.lessons.map((lesson) => `<button class="lesson-side" data-lesson="${lesson.number}" type="button"><span class="chapter-no">${String(lesson.number).padStart(2, '0')}</span>${lesson.title}</button>`).join(''); $$('.lesson-side').forEach((button) => button.addEventListener('click', () => { openLesson(course.lessons[Number(button.dataset.lesson) - 1]); closeSidebar(); })); }
function renderMaterials() { $('[data-material-list]').innerHTML = materials.map((item) => `<button class="material-card" data-reference="${item.path}" type="button"><strong>${item.title}</strong><span>${item.note}　↗</span></button>`).join(''); $$('[data-reference]').forEach((button) => button.addEventListener('click', () => openReference(button.dataset.reference))); }
function openReference(path) { $('[data-lesson-frame]').src = `../llm-learning-course/${path}`; $('[data-lesson-meta]').textContent = '配套资料'; $$('.view').forEach((view) => { view.hidden = true; }); $('[data-lesson-view]').hidden = false; $('[data-breadcrumb]').textContent = '配套资料'; }
function closeSidebar() { $('[data-sidebar]').classList.remove('open'); $('[data-close-sidebar]').classList.remove('show'); }
function filterCourse() { const query = $('[data-search]').value.trim().toLowerCase(); const mode = $$('.filter-button.is-active')[0]?.dataset.filter || 'all'; $$('.chapter-card').forEach((card) => { const matchesText = card.textContent.toLowerCase().includes(query); const matchesMode = mode === 'all' || (mode === 'unread' && !read.has(Number(card.dataset.lesson))); card.hidden = !(matchesText && matchesMode); }); $$('[data-module]').forEach((module) => { module.hidden = !module.querySelector('.chapter-card:not([hidden])'); }); }
function bind() { $$('[data-home-view]').forEach((button) => button.addEventListener('click', showOverview)); $('[data-project]').addEventListener('click', openProject); $('[data-continue]').addEventListener('click', () => openLesson(course.lessons.find((lesson) => !read.has(lesson.number)) || course.lessons[0])); $('[data-search]').addEventListener('input', filterCourse); $$('[data-filter]').forEach((button) => button.addEventListener('click', () => { $$('.filter-button').forEach((item) => { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', String(item === button)); }); filterCourse(); })); $('[data-reset]').addEventListener('click', () => { read.clear(); save(); updateProgress(); renderCourse(); bindCards(); }); $('[data-open-sidebar]').addEventListener('click', () => { $('[data-sidebar]').classList.add('open'); $('[data-close-sidebar]').classList.add('show'); }); $$('[data-close-sidebar]').forEach((el) => el.addEventListener('click', closeSidebar)); }
function bindCards() { $$('.chapter-card').forEach((card) => card.addEventListener('click', () => openLesson(course.lessons[Number(card.dataset.lesson) - 1]))); }
renderCourse(); renderSidebar(); renderMaterials(); bind(); updateProgress();
