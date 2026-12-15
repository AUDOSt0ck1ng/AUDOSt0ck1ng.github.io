// English / Traditional Chinese switch.
//
// English stays in index.html as the source of truth: an element opts in with
// data-i18n (its inner HTML), data-i18n-alt (alt) or data-i18n-aria
// (aria-label), and the English is read back from the page itself, so only the
// Chinese lives here. Strings that script.js builds at runtime go through
// i18n.t(), which has both languages. A change fires a "langchange" event on
// window so those strings can be rebuilt.
window.i18n = (() => {
  const zh = {
    'meta.title': '許恒誠 — AI / 後端工程師',
    'meta.description': '許恒誠 — AI 與後端工程師，打造 agent orchestration、retrieval pipeline，以及讓它們在正式環境穩定運作的後端。',

    skip: '跳到主要內容',
    backToTop: '回到頁首',
    navLabel: '主要導覽',
    navWork: '作品',
    navExperience: '經歷',
    navContact: '聯絡',
    menu: '選單',

    heroEyebrow: '<b>Hsu Heng-Cheng</b><span class="zh" lang="zh-Hant">許恒誠</span> / AI · 後端工程師',
    heroTitle: '打造<br><em>穩定運行</em>的系統。',
    heroLead: '我打造 Agent 編排與文件檢索服務，讓它們在正式環境穩定運作。',
    viewWork: '看我的作品',
    getInTouch: '與我聯絡',
    currentDirection: '目前方向',

    technologies: '使用技術',
    privateRepo: '私有儲存庫',

    lapSubtitle: '在自己的電腦建立並執行 AI Agent，管理技能版本與工具權限。',
    lapBody1: '<span class="sentence">Claude Code 或 Codex 能在這裡執行有版本的 Agent。</span><span class="sentence">Builder 可依自然語言起草 Skill 與 Agent，經你審閱才發佈。</span>',
    lapFlow: '<span aria-hidden="true">&gt;</span> 技能 + 可用工具 → 版本化 Agent → 看見執行並核准操作',
    lapBody2: '<span class="sentence">你可以編排多個 Agent 依序接手任務、設定迴圈，並查看每一步的狀態、工具呼叫與結果。</span><span class="sentence">流程可從對話啟動，也能透過排程定時執行。</span>',
    lapBody3: '高風險操作須經你核准，憑證由作業系統的認證管理員保管。',
    lapAlt1: '新對話畫面，搭配插畫背景與建議提示',
    lapAlt2: '所有對話的格狀檢視，依 agent 分組並可封存',
    lapAlt3: 'Agents 格狀列表，顯示每個 agent 的 runtime、版本與副作用等級',
    lapAlt4: 'Plugin 與 Skill 格狀列表，附能力類型與副作用標籤',
    lapAlt5: 'MCP Server 註冊表，包含本機與遠端 server',
    lapAlt6: '流程面板，顯示 LocalAgent 開發流程從設定到交付的各階段',
    lapAlt7: '執行環境設定，顯示 Claude Code 和 Codex 的用量配額及決策器',
    lapAlt8: '手機版的 Agent 格狀列表與近期對話',
    lapAlt9: 'Local Agent Platform 手機版畫面，展示動態虛擬角色、Agent 卡片與近期對話',
    lapAlt10: 'Agent Builder 對話與執行報告，顯示 Token 用量和工具呼叫時間軸',

    stentorSubtitle: '讓 Claude Code 與 Codex 能開口回應，也能把專案工作交給受監督 Worker 的本機工作區。',
    stentorBody1: '<span class="sentence">Stentor 把對話留在同一個地方，回覆一邊產生、一邊分句轉成語音。</span><span class="sentence">接上選配的 Persona 應用程式，桌面角色就能跟著聲音動嘴。</span>',
    stentorBody2: '<span class="sentence">需要實作時，Stentor 把任務交給 Claude Code 或 Codex Worker。</span><span class="sentence">受監督的流程可安排研究、實作與審查；進度和結果會回到原本的對話。</span>',
    stentorBody3: '<span class="sentence">對話紀錄保存在 SQLite，儀表板能查看工作視窗與設定。</span><span class="sentence">需要你決定時，Stentor 會開口提醒。</span>',
    stentorAlt1: 'Stentor 儀表板的對話與委派工作通知',
    stentorAlt2: 'Stentor 的 CLI、模型、語言與人格卡設定',
    stentorAlt3: 'Stentor 的設定分類與委派工作細節',

    percontorSubtitle: '讓 AI Agent 能搜尋自己文件的本機檢索服務。',
    percontorBody1: '把筆記、手冊與專案檔案整理成知識庫，在網頁面板管理文件與底層 Qdrant collection。',
    percontorBody2: '檢索可結合向量搜尋、BM25 與選配的重排；唯讀 MCP 工具把相關段落與來源資訊提供給 Agent，每次查詢也會記錄各階段耗時。',
    percontorAlt1: 'Percontor 管理面板的向量資料庫連線與已登錄 collection',
    percontorAlt2: '聊天 Agent 透過 Percontor 的 MCP 搜尋取得段落後回答',
    percontorAlt3: '查詢紀錄顯示向量搜尋、BM25、RRF 與重排的各階段耗時',

    otherProjects: '其他專案',
    roleContributor: '貢獻者',
    roleCoauthor: '共同作者',
    roleAuthor: '作者',
    myContributions: '我的貢獻',
    whatItDoes: '功能',
    viewGithub: '在 GitHub 查看',
    oauthVroid: 'VRoid Hub OAuth 串接',

    personaSummary: '跨平台桌面 VRM 角色，依指定應用程式的聲音動嘴並切換動作。',
    personaMcp: 'MCP 效能改善',
    personaInteraction: '使用者與虛擬角色的互動功能',
    personaAlt1: 'Persona 桌面角色與外部語音對話應用程式',
    personaAlt2: 'Persona 的待機與說話動作設定',

    avatarSummary: 'Windows 桌面 VRM 陪伴角色，隨本機音訊動嘴並播放 VRMA 動作。',
    avatarMcp: 'MCP 服務與 motion bus 整合',
    avatarCache: '快取與效能改善',
    avatarAlt1: 'AVATAR 桌面角色與底部控制列',
    avatarAlt2: 'AVATAR 角色與 VRoid Hub 連線設定面板',

    kyokyoSummary: '可自訂角色的聊天機器人——以 RAG 檢索角色設定與聊天紀錄',
    kyokyo1: '任何你定義的角色——異世界、小說人物，或單純的助理',
    kyokyo2: '每個頻道各自保存聊天紀錄，可存在本機檔案或資料庫',
    kyokyo3: '跨頻道共享的長期記憶，以 RAG 作為依據',
    kyokyo4: '同一個頻道裡多人與同一個角色對話',
    kyokyoAlt: 'KyoKyoBot 專案重點',

    otherContributions: '<span aria-hidden="true">◉</span> 其他貢獻',
    llamaindex: '錯誤修正與功能改進',
    textToVrma: '新增 Claude API 支援',
    duckovMod: 'C# 遊戲 mod，Steam 工作坊 600+ 訂閱；main branch 把官方的 Visual Studio 流程改成只需 .NET SDK 的容器開發環境，可直接用 AI 輔助開發 mod',
    dataset: '碩士期間主導製作的車輛重識別資料集',
    viewDataset: '查看資料集',

    experience: '<span aria-hidden="true">▣</span> 經歷',
    seniorBackend: '資深後端工程師',
    mai1: '為正式上線的 AI 助理平台開發核心的 agentic 對話與 workflow 功能；改為非同步執行後，關鍵情境的處理時間縮短超過 60%。',
    mai2: '重新設計後端架構——將助理與知識庫解耦，並以 QueryFusionRetriever 加入 multi-source retrieval。',
    mai3: '建置並維護 Text-to-SQL pipeline，讓使用者能用自然語言查詢資料庫。',
    mai4: '串接第三方通訊平台，並實作 MCP OAuth 驗證。',
    mai5: '以 GitHub Issues、Sentry 與 Slack bot 自動化工程流程的監控與告警，將對話服務的錯誤率從最高 5% 降到穩定低於 0.5%。',
    ccu: '國立中正大學',
    ccuMaster: '資訊工程學系 碩士',
    ccuBachelor: '資訊工程學系 學士',
    ares: '資通電腦 Ares International Corporation',
    seniorDesigner: '資深系統設計師',
    ares1: '開發並維護核心後端與批次系統。',
    ares2: '維護 QA 與 CI 環境並自動化軟體打包，打包時間縮短超過 80%。',

    teaEyebrow: '05 / 永遠有空喝杯茶',
    teaTitle: '請入座。',
    teaContact: '歡迎與我聯絡。',
    teaTime: '03:00 &nbsp; / &nbsp; 時間停駐，思緒漫遊。'
  };

  // Strings script.js builds at runtime; {name} placeholders are filled by t().
  const runtime = {
    en: {
      viewer: 'Screenshot viewer',
      close: 'Close',
      previous: 'Previous image',
      next: 'Next image',
      screenshot: 'project screenshot',
      fullScreen: 'View full screen: {label}',
      bringForward: 'Bring image {number} of {total} to the front: {label}',
      switchTo: 'Switch to Traditional Chinese',
      toggleText: '中文'
    },
    zh: {
      viewer: '截圖檢視器',
      close: '關閉',
      previous: '上一張',
      next: '下一張',
      screenshot: '專案截圖',
      fullScreen: '全螢幕檢視：{label}',
      bringForward: '將第 {number} 張（共 {total} 張）移到最前面：{label}',
      switchTo: '切換為英文',
      toggleText: 'EN'
    }
  };

  const bindings = [
    ['data-i18n', element => element.innerHTML, (element, value) => { element.innerHTML = value; }],
    ['data-i18n-alt', element => element.alt, (element, value) => { element.alt = value; }],
    ['data-i18n-aria', element => element.getAttribute('aria-label'), (element, value) => element.setAttribute('aria-label', value)]
  ];
  const metaDescription = document.querySelector('meta[name="description"]');
  // The English each element shipped with, read once before anything changes.
  const english = Object.fromEntries(bindings.map(([attribute]) => [attribute, new WeakMap()]));
  const englishMeta = { title: document.title, description: metaDescription.content };
  bindings.forEach(([attribute, read]) => {
    document.querySelectorAll(`[${attribute}]`).forEach(element => english[attribute].set(element, read(element)));
  });

  const stored = (() => { try { return localStorage.getItem('lang'); } catch { return null; } })();
  const prefersChinese = (navigator.languages || [navigator.language]).some(code => /^zh\b/i.test(code));
  let lang = stored === 'zh' || stored === 'en' ? stored : (prefersChinese ? 'zh' : 'en');

  function apply() {
    const chinese = lang === 'zh';
    document.documentElement.lang = chinese ? 'zh-Hant-TW' : 'en';
    document.title = chinese ? zh['meta.title'] : englishMeta.title;
    metaDescription.content = chinese ? zh['meta.description'] : englishMeta.description;
    bindings.forEach(([attribute, , write]) => {
      document.querySelectorAll(`[${attribute}]`).forEach(element => {
        const key = element.getAttribute(attribute);
        const value = chinese && key in zh ? zh[key] : english[attribute].get(element);
        write(element, value);
      });
    });
    document.querySelectorAll('.lang-toggle').forEach(button => {
      button.textContent = t('toggleText');
      button.lang = chinese ? 'en' : 'zh-Hant';
      button.setAttribute('aria-label', t('switchTo'));
    });
  }

  function t(key, values = {}) {
    const text = runtime[lang][key] ?? runtime.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
  }

  function set(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem('lang', lang); } catch { /* private mode: still switch */ }
    apply();
    dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  document.querySelectorAll('.lang-toggle').forEach(button => {
    button.addEventListener('click', () => set(lang === 'zh' ? 'en' : 'zh'));
  });
  apply();

  return { t, set, get lang() { return lang; } };
})();
