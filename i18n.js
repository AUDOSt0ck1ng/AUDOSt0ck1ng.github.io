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
    heroLead: 'Agent orchestration、retrieval pipeline，以及讓 LLM demo 能在正式環境站穩腳步的後端。',
    viewWork: '看我的作品',
    getInTouch: '與我聯絡',
    currentDirection: '目前方向',

    technologies: '使用技術',
    privateRepo: '私有儲存庫',

    lapSubtitle: '在本機運作的控制平台：把 skill 與 MCP 工具組合成有版本、有權限邊界的 agent。',
    lapBody1: '每個 agent 由有版本的 skill 加上 MCP 工具白名單組成，可在 Claude Code 或 Codex 上執行。Builder agent 能依自然語言描述起草 skill 與 agent，但一律要經過審核才會上線。',
    lapFlow: '<span aria-hidden="true">&gt;</span> skills + 工具白名單 → 版本化 agent → 在對話中核准',
    lapBody2: '有風險的工具呼叫會在對話中等待核准，機密資訊則存放在作業系統的金鑰鏈。平台本身也提供 MCP endpoint，其他 agent 可以執行你的 agent，但永遠無法替你核准。',
    lapAlt5: '新對話畫面，搭配插畫背景與建議提示',
    lapAlt6: '所有對話的格狀檢視，依 agent 分組並可封存',
    lapAlt7: 'Agents 格狀列表，顯示每個 agent 的 runtime、版本與副作用等級',
    lapAlt8: 'Plugin 與 Skill 格狀列表，附能力類型與副作用標籤',
    lapAlt1: 'Local Agent Platform 首頁與 agent 選擇器',
    lapAlt2: 'Agents 列表，顯示 runtime、版本與副作用等級',
    lapAlt3: 'Plugin 與 Skill 註冊表，每個版本都是不可變的快照',
    lapAlt4: 'MCP Server 註冊表，包含本機與遠端 server',

    stentorSubtitle: '給 Claude Code 與 Codex 使用的本機 agent 工作區——有人監督的委派，而且會開口說話。',
    stentorBody1: '單一桌面程式即可同時維持多個持久對話。對話紀錄存在 SQLite，關掉視窗、重啟 provider 或切換模型都不會讓對話中斷；背景 worker 完成工作後，也會回報到派出它的那個對話。',
    stentorBody2: '專案開發交給受監督的 agent loop：研究、實作，再由獨立的審查把關；沒通過就退回重修，有疑慮就停下來等你決定。',
    stentorBody3: 'Stentor 會說話，在真的需要你做決定時提醒你，解放 agent coding 時的注意力。',
    stentorAlt1: 'Stentor 的 agent orchestration 儀表板',
    stentorAlt2: 'Stentor 的 worker 迴圈細節',
    stentorAlt3: 'Stentor 的工作區設定',

    otherProjects: '其他專案',
    roleContributor: '貢獻者',
    roleCoauthor: '共同作者',
    roleAuthor: '作者',
    myContributions: '我的貢獻',
    whatItDoes: '功能',
    viewGithub: '在 GitHub 查看',
    oauthVroid: 'VRoid Hub OAuth 串接',

    personaSummary: '跨平台的 AI 虛擬角色應用程式',
    personaMcp: 'MCP 效能改善',
    personaInteraction: '使用者與虛擬角色的互動功能',
    personaAlt1: 'Persona 語音聊天介面',
    personaAlt2: 'Persona 設定畫面',

    avatarSummary: '會對嘴的 VRM 陪伴角色，陪你工作、讀書，也陪你日常聆聽。',
    avatarMcp: 'MCP 服務與 motion bus 整合',
    avatarCache: '快取與效能改善',
    avatarAlt1: 'AVATAR 角色畫面與模型姿勢控制',
    avatarAlt2: 'AVATAR 桌面陪伴角色與 VRoid Hub 設定面板',

    kyokyoSummary: '可自訂角色的聊天機器人——以 RAG 檢索角色設定與聊天紀錄',
    kyokyo1: '任何你定義的角色——異世界、小說人物，或單純的助理',
    kyokyo2: '每個頻道各自保存聊天紀錄，可存在本機檔案或資料庫',
    kyokyo3: '跨頻道共享的長期記憶，以 RAG 作為依據',
    kyokyo4: '同一個頻道裡多人與同一個角色對話',
    kyokyoAlt: 'KyoKyoBot 專案重點',

    otherContributions: '<span aria-hidden="true">◉</span> 其他貢獻',
    llamaindex: '錯誤修正與功能改進',
    textToVrma: '新增 Claude API 支援',
    dataset: '碩士期間建立並公開的車輛重識別資料集',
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
