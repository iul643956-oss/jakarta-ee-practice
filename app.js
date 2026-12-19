(() => {
  const questions = window.QUESTION_BANK;
  const STORAGE_KEY = "web-study-desk-jakarta-v2";
  const topics = [...new Set(questions.map((q) => q.topic))];
  const topicGlyphs = ["⌘", "¶", "≋", "◉", "↗", "⇄", "{}", "◇", "▦", "∑"];
  let state = loadState();
  let view = "overview";
  let listView = "practice";
  let topicFilter = "";
  let typeFilter = "all";
  let mistakesOnly = false;
  let sessionIds = questions.map((q) => q.id);
  let sessionIndex = 0;
  let selected = [];
  let fillDraft = "";
  let showAnswer = false;
  let fillSelfGrade = null;
  let reviewMode = "all";
  let toastTimer;
  let advanceTimer;
  let autoGradeTimer;

  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[char]));
  const getQuestion = (id) => questions.find((q) => q.id === id);
  const recordFor = (id) => state.records[id] || { attempts: 0, correct: 0, wrong: 0, streak: 0, mastered: false };
  const choiceKeys = (answer) => String(answer).match(/[A-F]/g) || [];

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        records: saved.records || {},
        bookmarks: saved.bookmarks || [],
        attempts: saved.attempts || 0,
        correct: saved.correct || 0,
        startedAt: saved.startedAt || new Date().toISOString(),
        autoAdvance: saved.autoAdvance === true,
      };
    } catch {
      return { records: {}, bookmarks: [], attempts: 0, correct: 0, startedAt: new Date().toISOString(), autoAdvance: false };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateChrome();
  }

  function formatToday() {
    return new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(new Date());
  }

  function updateChrome() {
    $("#today-label").textContent = formatToday();
    $("#question-nav-count").textContent = questions.length;
    $("#mistake-nav-count").textContent = questions.filter((q) => recordFor(q.id).wrong > 0 && !recordFor(q.id).mastered).length;
    $("#memorize-mistake-count").textContent = $("#mistake-nav-count").textContent;
  }

  function progressForTopic(topic) {
    const list = questions.filter((q) => q.topic === topic);
    const known = list.filter((q) => recordFor(q.id).mastered).length;
    return { total: list.length, known, percent: list.length ? Math.round((known / list.length) * 100) : 0 };
  }

  function masteredCount() {
    return questions.filter((q) => recordFor(q.id).mastered).length;
  }

  function viewLabel(name) {
    return {
      overview: "学习总览",
      practice: "全部题目",
      mistakes: "错题复习",
      reviewSession: "错题重练",
      memorizeAll: "全题背诵",
      memorizeMistakes: "错题背诵",
      bookmarks: "我的收藏",
      plan: "三天计划",
      topic: topicFilter || "知识点练习",
    }[name] || "学习总览";
  }

  function renderTopicNav() {
    $("#topic-nav").innerHTML = topics.map((topic, index) => {
      const p = progressForTopic(topic);
      return `<button class="topic-item ${topicFilter === topic ? "active" : ""}" data-topic="${esc(topic)}">
        <span class="topic-dot"></span><span>${esc(topic)}</span><span class="topic-total">${p.total}</span>
      </button>`;
    }).join("");
  }

  function setView(next) {
    view = next;
    listView = next;
    selected = [];
    fillDraft = "";
    showAnswer = false;
    fillSelfGrade = null;
    if (next !== "topic") topicFilter = "";
    typeFilter = "all";
    mistakesOnly = false;
    document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === next));
    $("#view-title").textContent = viewLabel(next);
    renderTopicNav();
    renderPage();
  }

  function statCard(label, value, suffix, glyph) {
    return `<article class="stat-card">
      <div class="stat-top"><span>${label}</span><span class="stat-glyph">${glyph}</span></div>
      <div class="stat-value"><strong>${value}</strong><small>${suffix}</small></div>
    </article>`;
  }

  function renderOverview() {
    const mastered = masteredCount();
    const accuracy = state.attempts ? Math.round((state.correct / state.attempts) * 100) : 0;
    const mistakes = questions.filter((q) => recordFor(q.id).wrong > 0 && !recordFor(q.id).mastered).length;
    return `<div class="page-heading">
        <div><div class="eyebrow">题库概览</div><h1>课后题练习</h1><p>${questions.length} 道题，按知识点练习并查看答题记录。</p></div>
        <div class="date-pill"><b>今天</b> · ${formatToday()}</div>
      </div>
      <section class="stats-grid">
        ${statCard("累计作答", state.attempts, `共 ${questions.length} 题`, "▤")}
        ${statCard("正确率", `${accuracy}%`, "基于已判分作答", "↗")}
        ${statCard("稳定掌握", mastered, `共 ${questions.length} 题`, "✓")}
        ${statCard("待复习错题", mistakes, "错题可重复练习", "↺")}
      </section>
      <div class="overview-grid">
        <section class="panel">
          <div class="panel-header"><div><h2>知识点掌握度</h2><p>答对并通过复测后，计为稳定掌握</p></div><button class="text-button" data-view="practice">查看全部题目 →</button></div>
          <div class="topic-progress-list">${topics.map((topic) => {
            const p = progressForTopic(topic);
            return `<button class="topic-progress-row" data-topic="${esc(topic)}">
              <span><span class="topic-progress-name">${esc(topic)}</span><span class="topic-progress-count">${p.known} / ${p.total} 题掌握</span></span>
              <span class="progress-track"><span class="progress-fill" style="width:${p.percent}%"></span></span>
              <span class="topic-progress-value">${p.percent}%</span>
            </button>`;
          }).join("")}</div>
        </section>
        <div>
          <section class="panel plan-card">
            <div class="eyebrow">复习安排</div><h2>三天复习计划</h2><p>按主题分组练习，并安排错题复测。</p>
            <div class="plan-steps"><div class="plan-step"><span class="step-number">01</span>Servlet、JSP 与四大作用域</div><div class="plan-step"><span class="step-number">02</span>过滤器、异步与数据访问</div><div class="plan-step"><span class="step-number">03</span>全题回测，补上薄弱点</div></div>
            <button class="plan-cta" data-view="plan">查看复习安排　→</button>
          </section>
          <section class="panel continue-panel">
            <div><h3>开始练习</h3><p>${state.attempts ? `已完成 ${state.attempts} 次作答` : "题目按原题库顺序排列"}</p></div>
            <button class="primary-button" data-start="all">开始练习　→</button>
          </section>
        </div>
      </div>
      <div class="section-topline"><h2>按知识点练习</h2><span>选择一个主题开始</span></div>
      <div class="topic-cards">${topics.map((topic, index) => {
        const p = progressForTopic(topic);
        return `<button class="topic-card" data-topic="${esc(topic)}">
          <div class="topic-card-top"><span class="topic-card-mark">${topicGlyphs[index % topicGlyphs.length]}</span><span class="topic-card-count">${p.total} 道题</span></div>
          <h3>${esc(topic)}</h3><div class="topic-card-count">已掌握 ${p.known} 题</div>
          <div class="progress-track"><div class="progress-fill" style="width:${p.percent}%"></div></div>
        </button>`;
      }).join("")}</div>`;
  }

  function topicQuestionIds(topic = topicFilter) {
    return questions.filter((q) => !topic || q.topic === topic).map((q) => q.id);
  }

  function filteredIds() {
    let list = questions.filter((q) => {
      if (topicFilter && q.topic !== topicFilter) return false;
      if (typeFilter !== "all" && q.type !== typeFilter) return false;
      if (mistakesOnly && (!recordFor(q.id).wrong || recordFor(q.id).mastered)) return false;
      if (view === "mistakes" && (!recordFor(q.id).wrong || recordFor(q.id).mastered)) return false;
      if (view === "bookmarks" && !state.bookmarks.includes(q.id)) return false;
      if (view === "topic" && topicFilter && q.topic !== topicFilter) return false;
      if (view === "plan" && false) return false;
      if (view === "overview") return false;
      return true;
    }).map((q) => q.id);

    return list;
  }

  function beginSession(ids, targetView = "practice") {
    if (state.autoAdvance && targetView !== "memorizeAll" && targetView !== "memorizeMistakes") {
      ids = questions.map((q) => q.id);
      targetView = "practice";
      topicFilter = "";
      typeFilter = "all";
      mistakesOnly = false;
    }
    sessionIds = [...ids];
    sessionIndex = 0;
    selected = [];
    fillDraft = "";
    showAnswer = targetView === "memorizeAll" || targetView === "memorizeMistakes";
    fillSelfGrade = null;
    if (targetView) view = targetView;
    document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle(
      "active",
      button.dataset.view === view
        || (view === "memorizeAll" && button.dataset.startMemorize === "all")
        || (view === "memorizeMistakes" && button.dataset.startMemorize === "mistakes"),
    ));
    $("#view-title").textContent = viewLabel(view);
    renderTopicNav();
    renderPage();
  }

  function beginMemorization(scope) {
    const ids = scope === "mistakes"
      ? questions.filter((q) => recordFor(q.id).wrong > 0 && !recordFor(q.id).mastered).map((q) => q.id)
      : questions.map((q) => q.id);
    beginSession(ids, scope === "mistakes" ? "memorizeMistakes" : "memorizeAll");
  }

  function beginReviewFromList(id) {
    listView = view;
    beginSession([id], "reviewSession");
  }

  function currentQuestion() {
    return getQuestion(sessionIds[sessionIndex]);
  }

  function questionImage(question) {
    if (question.type === "judge" && question.num === 15) return `<img class="question-image" src="question-async.png" alt="Servlet 调用 startAsync 并从 AsyncContext 获取请求和响应的代码">`;
    if (question.type === "choice" && question.num === 45) return `<img class="question-image" src="question-taglib.png" alt="Spring Framework JSP Tag Library 的 TLD 配置片段">`;
    return "";
  }

  function answerKeySet(question) {
    if (question.type === "judge") return new Set([question.answer]);
    return new Set(choiceKeys(question.answer));
  }

  function isManual(question) {
    return question.answer === "争议" || question.answer === "条件题" || question.answer.includes("旧版");
  }

  function renderOption(question, option) {
    const correctSet = answerKeySet(question);
    const isSelected = selected.includes(option.key);
    const show = showAnswer;
    let stateClass = isSelected ? "selected" : "";
    if (show && correctSet.size) {
      if (correctSet.has(option.key)) stateClass = "correct";
      else if (isSelected) stateClass = "incorrect";
    } else if (show && isSelected && isManual(question)) {
      stateClass = "neutral-answer";
    }
    return `<button class="option-button ${stateClass}" data-option="${esc(option.key)}" ${show ? "disabled" : ""}>
      <span class="option-key">${esc(option.key)}</span><span class="option-text">${esc(option.text)}</span>
    </button>`;
  }

  function answerSource(question) {
    return question.teacherAnswer ? "老师标准答案" : "课本变式参考答案";
  }

  function explanationHTML(question, wrong = false) {
    return `<div class="answer-explanation"><p><b>记忆点：</b>${esc(question.explanation || "")}</p>
      ${wrong && question.wrongExplanation ? `<p class="error-memory"><b>易错提醒：</b>${esc(question.wrongExplanation)}</p>` : ""}</div>`;
  }

  function wrongSelectionHTML(question, correctSet) {
    const extra = selected.filter((key) => !correctSet.has(key));
    const missing = [...correctSet].filter((key) => !selected.includes(key));
    const describe = (keys) => keys.map((key) => {
      const option = question.options.find((item) => item.key === key);
      return question.type === "judge" ? key : `${key}（${option?.text || ""}）`;
    }).join("；");
    return `<div class="selection-comparison">
      ${extra.length ? `<p>错选：${esc(describe(extra))}</p>` : ""}
      ${missing.length ? `<p>${correctSet.size > 1 ? "漏选" : "应选"}：${esc(describe(missing))}</p>` : ""}
    </div>`;
  }

  function renderFeedback(question) {
    if (!showAnswer) return "";
    if (question.type === "fill") {
      const title = fillSelfGrade === true ? "已记为掌握" : fillSelfGrade === false ? "已加入错题复习" : "参考答案";
      const cls = fillSelfGrade === true ? "good" : fillSelfGrade === false ? "bad" : "neutral";
      return `<div class="feedback ${cls}" role="status"><strong>${title}</strong><div>${answerSource(question)}：${esc(question.answer)}</div>
        ${fillDraft.trim() ? `<p class="fill-comparison">你的填写：${esc(fillDraft)}</p>` : ""}
        ${explanationHTML(question, fillSelfGrade === false)}</div>`;
    }
    if (isManual(question)) {
      const label = question.answer === "条件题" ? "条件题，按题意记录" : question.answer.includes("旧版") ? "版本相关题目，请结合课程口径复核" : "题目存在歧义，未按单一选项判分";
      return `<div class="feedback neutral"><strong>${label}</strong>参考整理结论：${esc(question.answer)}${explanationHTML(question)}</div>`;
    }
    const correctSet = answerKeySet(question);
    const correct = selected.length === correctSet.size && selected.every((key) => correctSet.has(key));
    return `<div class="feedback ${correct ? "good" : "bad"}" role="status"><strong>${correct ? "答对了" : "再复习一下"}</strong>
      <div>${answerSource(question)}：${esc(question.answer)}</div>
      ${correct ? "" : wrongSelectionHTML(question, correctSet)}${explanationHTML(question, !correct)}</div>`;
  }

  function renderQuestionBody(question) {
    if (question.type === "fill") {
      return `<div class="select-hint">写下你的答案，然后揭晓参考答案；可自评是否掌握。</div>
        <input id="fill-answer" class="answer-input" type="text" value="${esc(fillDraft)}" placeholder="输入你的答案…" ${showAnswer ? "disabled" : ""} autocomplete="off">`;
    }
    const hint = question.answer.includes("、") ? "多选题 · 选择所有正确项" : "选择一个答案";
    return `<div class="select-hint">${isManual(question) ? "先选择你的判断，揭晓后查看题目说明" : hint}</div>
      <div class="options-list">${question.options.map((option) => renderOption(question, option)).join("")}</div>`;
  }

  function renderQuestion() {
    const question = currentQuestion();
    if (!question) return `<div class="panel practice-empty"><div class="empty-state"><span class="empty-mark">✓</span><strong>这一组题已完成</strong>进度已保存。回看错题，或者切换知识点继续巩固。<br><br><button class="primary-button" data-view="overview">回到学习总览</button></div></div>`;
    const record = recordFor(question.id);
    const bookmarked = state.bookmarks.includes(question.id);
    const typeLabel = { choice: "选择题", judge: "判断题", fill: "填空题" }[question.type];
    const displayNum = question.type === "choice" ? question.num : question.type === "judge" ? `判断 ${question.num}` : `填空 ${question.num}`;
    return `<article class="panel practice-card">
      <div class="practice-toolbar"><div class="question-meta"><span class="meta-pill green">${esc(question.topic)}</span><span class="meta-pill">${typeLabel}</span><span>第 ${displayNum} 题</span>${record.attempts ? `<span>已练 ${record.attempts} 次</span>` : ""}</div>
        <button class="bookmark-button ${bookmarked ? "saved" : ""}" data-bookmark="${question.id}" title="${bookmarked ? "取消收藏" : "收藏题目"}" aria-label="${bookmarked ? "取消收藏" : "收藏题目"}">${bookmarked ? "★" : "☆"}</button>
      </div>
      <div class="question-body">
        <label class="check-line auto-advance-control"><input type="checkbox" role="switch" data-auto-advance ${state.autoAdvance ? "checked" : ""}>自动下一题（答错回全题第 1 题）</label>
        <div class="question-counter">本组第 ${sessionIndex + 1} / ${sessionIds.length} 题</div>
        <div class="question-stem">${esc(question.stem)}</div>
        ${questionImage(question)}
        ${renderQuestionBody(question)}
        ${renderFeedback(question)}
        <div class="question-actions">
          <div class="question-actions-left">
            <button class="icon-button" data-step="-1" aria-label="上一题" title="上一题" ${sessionIndex === 0 ? "disabled" : ""}>←</button>
            <span class="question-index">${sessionIndex + 1} / ${sessionIds.length}</span>
            <button class="icon-button" data-step="1" aria-label="下一题" title="下一题">→</button>
          </div>
          <div class="question-actions-right">
            ${showAnswer && question.type === "fill" && fillSelfGrade === null ? `<button class="secondary-button" data-fill-grade="wrong">仍需复习</button><button class="primary-button" data-fill-grade="right">我掌握了</button>` : ""}
            ${showAnswer ? `<button class="secondary-button" data-next>继续　→</button>` : `<button class="primary-button" data-submit ${question.type !== "fill" && !selected.length ? "disabled" : ""}>查看答案　↗</button>`}
          </div>
        </div>
      </div>
    </article>`;
  }

  function renderNavigator() {
    const ids = sessionIds;
    const grid = ids.map((id, index) => {
      const q = getQuestion(id);
      const record = recordFor(id);
      const status = record.wrong > 0 && !record.mastered ? "wrong" : record.attempts ? "answered" : "";
      return `<button class="q-dot ${status} ${index === sessionIndex ? "current" : ""}" data-jump="${index}" title="${q.type === "choice" ? "选择" : q.type === "judge" ? "判断" : "填空"}题 ${q.num}">${index + 1}</button>`;
    }).join("");
    return `<section class="panel side-card"><h3>题目导航</h3><div class="side-card-sub">${ids.length} 道题 · 点击题号跳转</div><div class="navigator-grid">${grid || `<span class="side-card-sub">暂无题目</span>`}</div></section>`;
  }

  function renderMemorization() {
    const question = currentQuestion();
    const title = viewLabel(view);
    if (!question) {
      const empty = view === "memorizeMistakes";
      return `<div class="page-heading"><div><div class="eyebrow">${title}</div><h1>${title}</h1><p>${empty ? "目前没有待复习错题。" : "题库中还没有题目。"}</p></div></div>
        <div class="panel practice-empty"><div class="empty-state"><span class="empty-mark">${empty ? "✓" : "⌕"}</span><strong>${empty ? "错题背诵已完成" : "题库为空"}</strong>${empty ? "答错的题目会出现在错题复习中。" : ""}</div></div>`;
    }
    const typeLabel = { choice: "选择题", judge: "判断题", fill: "填空题" }[question.type];
    const displayNum = question.type === "choice" ? question.num : question.type === "judge" ? `判断 ${question.num}` : `填空 ${question.num}`;
    const options = question.options?.length
      ? `<div class="options-list memorize-options">${question.options.map((option) => `<div class="option-button memorize-option ${showAnswer && answerKeySet(question).has(option.key) ? "correct" : ""}"><span class="option-key">${esc(option.key)}</span><span class="option-text">${esc(option.text)}</span></div>`).join("")}</div>`
      : "";
    const answer = showAnswer ? `<div class="feedback neutral memorize-feedback"><strong>${answerSource(question)}：${esc(question.answer)}</strong>${explanationHTML(question, true)}</div>` : "";
    return `<div class="page-heading"><div><div class="eyebrow">${title}</div><h1>${title}</h1><p>${sessionIds.length} 道题，翻页回忆并按需查看答案。</p></div></div>
      <div class="practice-layout"><div><article class="panel practice-card">
        <div class="practice-toolbar"><div class="question-meta"><span class="meta-pill green">${esc(question.topic)}</span><span class="meta-pill">${typeLabel}</span><span>第 ${displayNum} 题</span></div></div>
        <div class="question-body"><div class="question-counter">本组第 ${sessionIndex + 1} / ${sessionIds.length} 题</div>
          <div class="question-stem">${esc(question.stem)}</div>${questionImage(question)}${options}${answer}
          <div class="question-actions"><div class="question-actions-left">
            <button class="icon-button" data-step="-1" aria-label="上一题" title="上一题" ${sessionIndex === 0 ? "disabled" : ""}>←</button>
            <span class="question-index">${sessionIndex + 1} / ${sessionIds.length}</span>
            <button class="icon-button" data-step="1" aria-label="下一题" title="下一题">→</button>
          </div><div class="question-actions-right">
            <button class="secondary-button" data-toggle-answer>${showAnswer ? "隐藏答案" : "显示答案"}</button>
            <button class="primary-button" data-step="1">下一题　→</button>
          </div></div>
        </div></article></div><aside class="practice-side">${renderNavigator()}</aside></div>`;
  }

  function renderPractice(titleOverride = "", eyebrowOverride = "") {
    const mistakesCount = questions.filter((q) => recordFor(q.id).wrong > 0 && !recordFor(q.id).mastered).length;
    const body = sessionIds.length ? renderQuestion() : `<div class="panel practice-empty"><div class="empty-state"><span class="empty-mark">⌕</span><strong>这里还没有题目</strong>${view === "bookmarks" ? "先收藏几道题，它们会出现在这里。" : "当前筛选条件下没有待复习的题目。"}<br><br><button class="secondary-button" data-clear-filter>清除筛选</button></div></div>`;
    const heading = titleOverride || (view === "topic" ? topicFilter : viewLabel(view));
    return `<div class="page-heading"><div><div class="eyebrow">${eyebrowOverride || (view === "mistakes" ? "错题复习" : view === "bookmarks" ? "收藏题目" : "题目练习")}</div>
      <h1>${esc(heading)}</h1><p>${view === "mistakes" || view === "reviewSession" ? `${mistakesCount} 道需要再练的题，答对并通过复测后会从错题列表移出。` : view === "bookmarks" ? "收藏的题目会保存在此浏览器，方便稍后回看。" : "按自己的节奏作答，答案和解析会在提交后出现。"}</p></div>
      <div class="segmented"><button class="segment-button ${typeFilter === "all" ? "active" : ""}" data-type="all">全部</button><button class="segment-button ${typeFilter === "choice" ? "active" : ""}" data-type="choice">选择</button><button class="segment-button ${typeFilter === "judge" ? "active" : ""}" data-type="judge">判断</button><button class="segment-button ${typeFilter === "fill" ? "active" : ""}" data-type="fill">填空</button></div>
    </div>
    <div class="practice-layout"><div>${body}</div><aside class="practice-side">
      <section class="panel side-card"><h3>练习筛选</h3><div class="side-card-sub">调整本轮练习范围</div>
        <label class="filter-label" for="topic-select">知识点</label><select id="topic-select" class="filter-select"><option value="">所有知识点</option>${topics.map((topic) => `<option value="${esc(topic)}" ${topicFilter === topic ? "selected" : ""}>${esc(topic)}</option>`).join("")}</select>
        <label class="check-line"><input type="checkbox" id="mistakes-check" ${mistakesOnly ? "checked" : ""}>只练待复习错题 (${mistakesCount})</label>
        <button class="secondary-button" style="width:100%;margin-top:13px" data-apply-filter>应用筛选</button>
      </section>
      ${renderNavigator()}
      <section class="panel side-card"><h3>掌握规则</h3><div class="side-card-sub">不是只看一次对错</div><div class="mastery-note">一题首次答对后记为待复测；答错会进入错题本。答对并在之后再次答对，才计入稳定掌握。争议题不进行自动判分。</div></section>
    </aside></div>`;
  }

  function renderMistakes() {
    const ids = filteredIds();
    if (!ids.length) return `<div class="panel practice-empty"><div class="empty-state"><span class="empty-mark">✓</span><strong>${view === "bookmarks" ? "还没有收藏题目" : "错题本暂时空了"}</strong>${view === "bookmarks" ? "练习时点击右上角的星标收藏题目。" : "答错的题会自动收录在这里，通过复测后移出待复习列表。"}<br><br><button class="primary-button" data-view="practice">去练几题　→</button></div></div>`;
    return `<div class="panel">${ids.map((id) => {
      const q = getQuestion(id);
      const record = recordFor(id);
      const answer = record.lastAnswer || "";
      const displayNum = q.type === "choice" ? q.num : q.type === "judge" ? `判断 ${q.num}` : `填空 ${q.num}`;
      return `<div class="mistake-row"><span class="mistake-num">第 ${displayNum} 题<br>${record.wrong} 次错</span><div><div class="mistake-stem">${esc(q.stem.replace(/\n/g, " ").slice(0, 120))}${q.stem.length > 120 ? "…" : ""}</div><div class="mistake-topic">${esc(q.topic)}${answer ? ` · 上次作答 ${esc(answer)}` : ""}</div></div><button class="mistake-action" data-review-one="${id}">重练 →</button></div>`;
    }).join("")}</div>`;
  }

  function renderPlan() {
    const plans = [
      { title: "Servlet、JSP 与作用域", range: [1, 58], subtitle: "先把请求流程、页面语法、EL 与四大作用域串起来。" },
      { title: "过滤器、异步与数据访问", range: [59, 99], subtitle: "围绕接口方法、监听事件和异步生命周期练习。" },
      { title: "JSF 与全量回测", range: [100, 115], subtitle: "辨认旧版机制，再回测全题并巩固错题。" },
    ];
    const mastered = masteredCount();
    return `<div class="page-heading"><div><div class="eyebrow">复习安排</div><h1>三天复习计划</h1><p>按主题分组练习，并复测之前答错的题目。</p></div><div class="date-pill">当前稳定掌握 <b>${mastered} / ${questions.length} 题</b></div></div>
      <div class="plan-days">${plans.map((plan, index) => {
        const daily = dayQuestions(index);
        const done = daily.filter((q) => recordFor(q.id).mastered).length;
        const percent = Math.round(done / daily.length * 100);
        return `<section class="panel plan-day"><div class="day-label">DAY 0${index + 1}</div><h3>${plan.title}</h3><p>${plan.subtitle}</p><div class="day-progress"><span>${done} / ${daily.length} 题稳定掌握</span><span>${percent}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><button class="primary-button day-button" data-day="${index}">开始第 ${index + 1} 天　→</button></section>`;
      }).join("")}</div>
      <section class="panel plan-total"><div><strong>题库共 ${questions.length} 道题</strong><span>进度按各天题目中已稳定掌握的数量统计；争议题不进行自动判分。</span></div><button class="secondary-button" data-view="mistakes">复习错题　↗</button></section>`;
  }

  function dayQuestions(day) {
    return questions.filter((q) => {
      if (day === 0) return (q.type === "choice" && q.num <= 58) || (q.type === "judge" && q.num <= 8) || q.type === "fill";
      if (day === 1) return (q.type === "choice" && q.num >= 59 && q.num <= 99) || (q.type === "judge" && q.num >= 9);
      return q.type === "choice" && q.num >= 100 && q.num <= 116;
    });
  }

  function renderPage() {
    clearTimeout(advanceTimer);
    clearTimeout(autoGradeTimer);
    if (view === "overview") {
      $("#page-content").innerHTML = renderOverview();
      return;
    }
    if (view === "memorizeAll" || view === "memorizeMistakes") {
      $("#page-content").innerHTML = renderMemorization();
      return;
    }
    if (view === "mistakes" || view === "bookmarks") {
      const ids = filteredIds();
      sessionIds = ids;
      sessionIndex = Math.min(sessionIndex, Math.max(0, ids.length - 1));
      const title = viewLabel(view);
      $("#view-title").textContent = title;
      $("#page-content").innerHTML = `<div class="page-heading"><div><div class="eyebrow">${view === "mistakes" ? "错题复习" : "收藏题目"}</div><h1>${title}</h1><p>${view === "mistakes" ? "答错的题会优先出现在这里，答对并通过复测后移出待复习列表。" : "收藏的题目会保存在此浏览器，方便稍后回看。"}</p></div></div>${renderMistakes()}`;
      return;
    }
    if (view === "plan") {
      $("#page-content").innerHTML = renderPlan();
      return;
    }
    if (view === "reviewSession") {
      $("#page-content").innerHTML = `<button class="text-button" data-back-review>← 返回${listView === "bookmarks" ? "收藏" : "错题列表"}</button>${renderPractice("错题重练", "错题复习")}`;
      return;
    }
    sessionIds = filteredIds();
    sessionIndex = Math.min(sessionIndex, sessionIds.length);
    $("#page-content").innerHTML = renderPractice();
  }

  function normalizeIds(ids) {
    return ids.filter((id) => getQuestion(id));
  }

  function startFiltered() {
    const ids = normalizeIds(filteredIds());
    beginSession(ids, view === "topic" ? "topic" : view);
  }

  function submitAnswer() {
    const question = currentQuestion();
    if (!question || showAnswer) return;
    if (question.type === "fill") {
      fillDraft = $("#fill-answer")?.value.trim() || "";
      if (!fillDraft) {
        toast("先写下你的答案，再揭晓参考答案");
        return;
      }
      showAnswer = true;
      fillSelfGrade = null;
      renderPage();
      return;
    }
    if (!selected.length) {
      toast("先选择一个答案");
      return;
    }
    showAnswer = true;
    const correctSet = answerKeySet(question);
    const manual = isManual(question);
    const correct = !manual && selected.length === correctSet.size && selected.every((key) => correctSet.has(key));
    state.attempts += manual ? 0 : 1;
    if (correct) state.correct += 1;
    const record = recordFor(question.id);
    record.attempts += manual ? 0 : 1;
    if (correct) {
      record.correct += 1;
      record.streak += 1;
      if (record.streak >= 2) record.mastered = true;
    } else if (!manual) {
      record.wrong += 1;
      record.streak = 0;
      record.mastered = false;
    }
    record.lastAnswer = selected.join("");
    state.records[question.id] = record;
    saveState();
    renderPage();
    if (!manual) scheduleAdvance(question, correct);
  }

  function gradeFill(correct) {
    const question = currentQuestion();
    if (!question || !showAnswer || fillSelfGrade !== null) return;
    fillSelfGrade = correct;
    const record = recordFor(question.id);
    state.attempts += 1;
    record.attempts += 1;
    record.lastAnswer = fillDraft;
    if (correct) {
      state.correct += 1;
      record.correct += 1;
      record.streak += 1;
      if (record.streak >= 2) record.mastered = true;
    } else {
      record.wrong += 1;
      record.streak = 0;
      record.mastered = false;
    }
    state.records[question.id] = record;
    saveState();
    renderPage();
    scheduleAdvance(question, correct);
  }

  function scheduleAdvance(question, correct) {
    if (!state.autoAdvance) return;
    clearTimeout(advanceTimer);
    const next = correct ? questions.findIndex((q) => q.id === question.id) + 1 : 0;
    advanceTimer = setTimeout(() => {
      advanceTimer = undefined;
      topicFilter = "";
      typeFilter = "all";
      mistakesOnly = false;
      view = "practice";
      sessionIds = questions.map((q) => q.id);
      sessionIndex = next;
      selected = [];
      fillDraft = "";
      showAnswer = false;
      fillSelfGrade = null;
      renderPage();
      if (!correct) toast("答错了，已回到全部题库第 1 题");
    }, correct ? 550 : 1200);
  }

  function move(delta) {
    if (!sessionIds.length) return;
    const next = sessionIndex + delta;
    if (next < 0) return;
    if (next >= sessionIds.length) {
      sessionIndex = sessionIds.length;
      renderPage();
      return;
    }
    sessionIndex = next;
    selected = [];
    fillDraft = "";
    showAnswer = view === "memorizeAll" || view === "memorizeMistakes";
    fillSelfGrade = null;
    renderPage();
  }

  function toggleBookmark(id) {
    const index = state.bookmarks.indexOf(id);
    if (index >= 0) state.bookmarks.splice(index, 1);
    else state.bookmarks.push(id);
    saveState();
    renderPage();
    toast(index >= 0 ? "已取消收藏" : "已加入收藏");
  }

  function toast(message) {
    const element = $("#toast");
    element.textContent = message;
    element.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => element.classList.remove("show"), 1900);
  }

  function handleClick(event) {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.view) {
      setView(target.dataset.view);
      return;
    }
    if (target.dataset.topic) {
      topicFilter = target.dataset.topic;
      typeFilter = "all";
      mistakesOnly = false;
      beginSession(topicQuestionIds(topicFilter), "topic");
      return;
    }
    if (target.dataset.start === "all") {
      topicFilter = "";
      typeFilter = "all";
      mistakesOnly = false;
      beginSession(questions.map((q) => q.id), "practice");
      return;
    }
    if (target.dataset.startMemorize) {
      beginMemorization(target.dataset.startMemorize);
      return;
    }
    if (target.hasAttribute("data-toggle-answer")) {
      showAnswer = !showAnswer;
      renderPage();
      return;
    }
    if (target.dataset.option) {
      const question = currentQuestion();
      if (!question || showAnswer) return;
      clearTimeout(autoGradeTimer);
      if (question.answer.includes("、")) {
        selected = selected.includes(target.dataset.option)
          ? selected.filter((key) => key !== target.dataset.option)
          : [...selected, target.dataset.option].sort();
      } else selected = [target.dataset.option];
      renderPage();
      if (state.autoAdvance) {
        if (!question.answer.includes("、")) {
          submitAnswer();
        } else if (selected.length) {
          autoGradeTimer = setTimeout(() => {
            autoGradeTimer = undefined;
            submitAnswer();
          }, 450);
        }
      }
      return;
    }
    if (target.hasAttribute("data-submit")) {
      submitAnswer();
      return;
    }
    if (target.dataset.step) {
      move(Number(target.dataset.step));
      return;
    }
    if (target.hasAttribute("data-next")) {
      move(1);
      return;
    }
    if (target.dataset.jump !== undefined) {
      sessionIndex = Number(target.dataset.jump);
      selected = [];
      fillDraft = "";
      showAnswer = view === "memorizeAll" || view === "memorizeMistakes";
      fillSelfGrade = null;
      renderPage();
      return;
    }
    if (target.dataset.bookmark) {
      toggleBookmark(target.dataset.bookmark);
      return;
    }
    if (target.hasAttribute("data-apply-filter")) {
      topicFilter = $("#topic-select").value;
      mistakesOnly = $("#mistakes-check").checked;
      startFiltered();
      return;
    }
    if (target.hasAttribute("data-clear-filter")) {
      topicFilter = "";
      typeFilter = "all";
      mistakesOnly = false;
      beginSession(questions.map((q) => q.id), "practice");
      return;
    }
    if (target.dataset.fillGrade) {
      gradeFill(target.dataset.fillGrade === "right");
      return;
    }
    if (target.dataset.reviewOne) {
      beginReviewFromList(target.dataset.reviewOne);
      return;
    }
    if (target.hasAttribute("data-back-review")) {
      setView(listView);
      return;
    }
    if (target.dataset.reviewMode) {
      reviewMode = target.dataset.reviewMode;
      renderPage();
      return;
    }
    if (target.dataset.type) {
      typeFilter = target.dataset.type;
      startFiltered();
      return;
    }
    if (target.dataset.day !== undefined) {
      const ids = dayQuestions(Number(target.dataset.day)).map((q) => q.id);
      topicFilter = "";
      typeFilter = "all";
      beginSession(ids, "practice");
      return;
    }
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("change", (event) => {
    if (!event.target.matches("[data-auto-advance]")) return;
    const currentId = currentQuestion()?.id;
    const pendingSelection = showAnswer ? [] : [...selected];
    state.autoAdvance = event.target.checked;
    clearTimeout(advanceTimer);
    clearTimeout(autoGradeTimer);
    saveState();
    if (state.autoAdvance) {
      beginSession(questions.map((q) => q.id), "practice");
      sessionIndex = Math.max(0, questions.findIndex((q) => q.id === currentId));
      selected = pendingSelection;
      renderPage();
      if (selected.length) submitAnswer();
    }
  });
  document.addEventListener("input", (event) => {
    if (event.target.id === "fill-answer") fillDraft = event.target.value;
  });
  $("#topic-reset").addEventListener("click", () => {
    topicFilter = "";
    renderTopicNav();
    toast("已显示全部知识点");
  });
  $("#reset-progress").addEventListener("click", () => {
    if (!confirm("确定清除本浏览器保存的全部作答、错题和收藏记录吗？")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderTopicNav();
    setView("overview");
    toast("学习记录已清除");
  });

  updateChrome();
  renderTopicNav();
  renderPage();
})();
