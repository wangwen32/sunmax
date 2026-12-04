/* sunMax · scripts */
(function () {
  // --------- 导航栏 is-active 自动标记 ---------
  (function () {
    var cur = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      var h = (a.getAttribute("href") || "").toLowerCase();
      // 首页匹配
      if (cur === "" || cur === "index.html") {
        if (h === "index.html") a.classList.add("is-active");
      } else if (h === cur) {
        a.classList.add("is-active");
      } else {
        a.classList.remove("is-active");
      }
    });
  })();

  "use strict";

  var QUIZ = [
    {
      cat: "身体常识",
      q: "关于月经期，下列哪种说法是正确的？",
      options: [
        "经期不能洗澡，否则会落下病根",
        "经期可以正常淋浴，注意保暖和卫生即可",
        "经期必须卧床休息，不能运动",
        "经期不能吃任何水果和冷饮"
      ],
      answer: 1,
      explain:
        "经期可以正常淋浴，保持外阴清洁反而更重要；避免盆浴和泡温泉即可。适度运动、热敷有助于缓解不适。"
    },
    {
      cat: "青春期",
      q: "关于遗精，下列说法正确的是？",
      options: [
        "遗精是肾虚的表现，需要吃补药",
        "遗精是青春期正常的生理现象，通常每月 1–3 次",
        "遗精说明生殖系统有炎症",
        "只有成年男性才会遗精"
      ],
      answer: 1,
      explain:
        "遗精是青春期男性正常的生理现象，通常每月 1–3 次。它是身体发育成熟的信号，不是疾病，也不需要治疗。"
    },
    {
      cat: "身体常识",
      q: "关于自慰，下列说法正确的是？",
      options: [
        "自慰会导致肾虚、脱发和不孕",
        "自慰是自然正常的生理行为，不影响健康",
        "只有男性会自慰",
        "自慰后必须感到羞耻"
      ],
      answer: 1,
      explain:
        "自慰是自然、正常的生理行为，男女都可能发生。它不会导致肾虚、不孕、脱发或其他疾病。只要不影响日常生活和学习，就不需要担心。"
    },
    {
      cat: "边界与同意",
      q: "别人碰你的身体让你不舒服时，你应该？",
      options: [
        "忍着，不好意思拒绝",
        "明确说“不”，并离开或求助",
        "先答应，事后再后悔",
        "觉得是自己太敏感"
      ],
      answer: 1,
      explain:
        "你的身体只属于你自己。任何人——无论是谁——对你的身体接触，你都有权利同意或拒绝。感到不舒服时，说“不”不是你的错。"
    },
    {
      cat: "性健康",
      q: "关于安全套的使用，正确的做法是？",
      options: [
        "只要最后快射精时戴上就够了",
        "性行为一开始就要戴好，并全程使用",
        "用一次可以重复使用",
        "戴两层会更安全"
      ],
      answer: 1,
      explain:
        "安全套应该在性行为开始前、性器官接触之前就戴好；必须全程使用，不能中途再戴；一次性，不能重复使用，也不能叠戴两层。"
    },
    {
      cat: "性健康",
      q: "关于 HPV 疫苗，下列说法正确的是？",
      options: [
        "越早接种效果越好，青少年是推荐年龄层",
        "只有 25 岁以后才需要接种",
        "接种后就不用再做宫颈筛查",
        "男性不需要接种"
      ],
      answer: 0,
      explain:
        "HPV 疫苗在性行为发生前接种效果最佳。我国推荐 9–14 岁女性优先接种，男性也可以接种以降低感染风险。接种后仍需按建议做宫颈筛查。"
    },
    {
      cat: "自我保护",
      q: "如果有人强迫你发生性行为，你应该？",
      options: [
        "算了，别声张，免得麻烦",
        "尽快告诉信任的成年人，并报警或联系专业机构",
        "以后找机会“报复”回去",
        "把这件事当成自己的错，独自承受"
      ],
      answer: 1,
      explain:
        "这不是你的错。尽快告诉信任的成年人，拨打 110 报警，或者联系 12355、12338 等热线。保护好证据，不要洗澡、不要销毁任何东西。"
    },
    {
      cat: "恋爱与关系",
      q: "关于“早恋”，正确的看法是？",
      options: [
        "学生时代绝对不能喜欢任何人",
        "心动是正常的，但要学会在关系里保护自己和他人",
        "只要互相喜欢就应该发生性关系",
        "喜欢一个人就必须答应对方所有要求"
      ],
      answer: 1,
      explain:
        "青春期对异性产生好感是正常的。重要的是学会如何表达、如何拒绝、如何在关系里守住身体的边界。性同意需要双方都自愿且足够成熟。"
    },
    {
      cat: "恋爱与关系",
      q: "以下哪个信号最可能表示一段关系不健康？",
      options: [
        "彼此都有自己的朋友圈和兴趣爱好",
        "对方不让你和朋友出去、查看你的手机",
        "有争执但能好好说开",
        "会认真听你说“不”"
      ],
      answer: 1,
      explain:
        "控制行为（查岗、限制社交、用分手威胁、情绪暴力）是关系不健康的明确信号。健康的关系让你有安全感，而不是时时刻刻小心翼翼。"
    },
    {
      cat: "求助",
      q: "遇到关于身体或性的困惑，以下哪种做法最合适？",
      options: [
        "上网随便搜一条就信了",
        "找家长/老师或靠谱的科普渠道咨询",
        "不好意思问，自己憋着",
        "只相信同学之间传的说法"
      ],
      answer: 1,
      explain:
        "专业的医生、学校心理老师、以及像 sunMax 这样的科普网站，都是靠谱的来源。网络上真假混杂，同伴之间也可能互相传播错误信息。"
    }
  ];

  // ============ 滚动动效 ============
  var revealables = document.querySelectorAll(
    ".reveal, .stagger > *"
  );
  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealables.forEach(function (el) {
      io.observe(el);
    });
  }

  // ============ 首页 header 滚动切换 ============
  var homeHeader = document.querySelector(".home .site-header");
  if (homeHeader) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          if (window.scrollY > 40) {
            homeHeader.classList.add("is-solid");
          } else {
            homeHeader.classList.remove("is-solid");
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ============ 导航菜单 ============
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ============ 阅读进度条 ============
  var bar = document.getElementById("read-progress");
  if (bar && document.body.scrollHeight > window.innerHeight + 200) {
    window.addEventListener("scroll", function () {
      var top = window.scrollY || document.documentElement.scrollTop;
      var height =
        document.documentElement.scrollHeight - window.innerHeight;
      if (height > 0) {
        bar.style.width = Math.min(100, (top / height) * 100) + "%";
      }
    });
  }

  // ============ 锚点平滑 ============
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ============ Quiz ============
  var quizRoot = document.getElementById("quiz-app");
  if (quizRoot) {
    var idx = 0;
    var score = 0;
    var total = QUIZ.length;

    function resultCopy(ratio) {
      if (ratio === 1) {
        return {
          title: "全部答对，厉害",
          desc: "这些知识你掌握得很扎实。把它分享给身边还在困惑的人，也是一种温柔。"
        };
      }
      if (ratio >= 0.7) {
        return {
          title: "了解得不错",
          desc: "大部分常识你已经清楚，个别题目答错也很正常。回到对应主题页再读一遍，会更安心。"
        };
      }
      if (ratio >= 0.4) {
        return {
          title: "还有进步空间",
          desc: "有些知识可能被误会了很久。没关系，愿意来了解，本身就是很好的开始。"
        };
      }
      return {
        title: "别担心，从了解开始",
        desc: "答错不代表什么，很多误解本来就很普遍。去青春期、边界与同意这些页面慢慢看，会一点点清楚起来。"
      };
    }

    function renderResult() {
      var copy = resultCopy(score / total);
      var pct = Math.round((score / total) * 100);
      quizRoot.innerHTML =
        '<div class="quiz-result">' +
        '<p class="result-eyebrow">自测完成</p>' +
        '<div class="score-ring" style="--pct:' + pct + '">' +
        '<div class="score-ring-inner">' +
        '<span class="score-num">' + score + '</span>' +
        '<span class="score-total">/ ' + total + '</span>' +
        '</div>' +
        '</div>' +
        '<h2 class="result-title">' + copy.title + '</h2>' +
        '<p class="result-desc">' + copy.desc + '</p>' +
        '<div class="result-stats">' +
        '<span class="result-stat"><b>' + score + '</b> 题答对</span>' +
        '<span class="result-stat"><b>' + (total - score) + '</b> 题答错</span>' +
        '</div>' +
        '<div class="quiz-actions quiz-actions--center">' +
        '<button class="btn btn-ghost" id="quiz-restart" type="button">再做一次</button>' +
        '<a class="btn btn-primary" href="chat.html">去广场聊聊</a>' +
        '</div>' +
        '</div>';
      document.getElementById("quiz-restart").addEventListener("click", function () {
        idx = 0;
        score = 0;
        renderQuestion();
        quizRoot.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    function renderQuestion() {
      if (idx >= total) {
        renderResult();
        return;
      }
      var q = QUIZ[idx];
      var isLast = idx === total - 1;
      var opts = "";
      q.options.forEach(function (opt, i) {
        opts +=
          '<button class="option" type="button" data-i="' + i + '">' +
          '<span class="idx">' + String.fromCharCode(65 + i) + '</span>' +
          '<span class="option-text">' + opt + '</span>' +
          '</button>';
      });
      quizRoot.innerHTML =
        '<div class="quiz-progress">' +
        '<span class="quiz-progress-label">第 ' + (idx + 1) + ' <span class="quiz-progress-total">/ ' + total + '</span> 题</span>' +
        '<span class="quiz-progress-score">得分 <b>' + score + '</b></span>' +
        '</div>' +
        '<div class="quiz-bar"><span style="width:' + Math.round((idx / total) * 100) + '%"></span></div>' +
        '<div class="quiz-card">' +
        '<div class="q-head">' +
        '<p class="q-num">Q' + (idx + 1) + '</p>' +
        '<span class="q-cat">' + q.cat + '</span>' +
        '</div>' +
        '<h3 class="q-text">' + q.q + '</h3>' +
        '<div class="options">' + opts + '</div>' +
        '<div class="explain" id="q-exp">' +
        '<div class="explain-head">' +
        '<span class="explain-tag">解析</span>' +
        '<span class="explain-verdict" id="q-verdict"></span>' +
        '</div>' +
        '<p>' + q.explain + '</p>' +
        '</div>' +
        '<div class="quiz-actions">' +
        '<button class="btn btn-primary btn-next" id="quiz-next" type="button" disabled>' +
        (isLast ? "查看结果" : "下一题") +
        '</button>' +
        '</div>' +
        '</div>';

      var optionEls = quizRoot.querySelectorAll(".option");
      var nextBtn = document.getElementById("quiz-next");
      optionEls.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (quizRoot.dataset.done === "1") return;
          quizRoot.dataset.done = "1";
          var picked = parseInt(btn.dataset.i, 10);
          optionEls.forEach(function (o, j) {
            o.disabled = true;
            if (j === q.answer) o.classList.add("is-correct");
          });
          var verdict = document.getElementById("q-verdict");
          if (picked !== q.answer) {
            btn.classList.add("is-wrong");
            verdict.textContent = "回答有误";
            verdict.className = "explain-verdict is-bad";
          } else {
            score++;
            verdict.textContent = "回答正确";
            verdict.className = "explain-verdict is-ok";
          }
          var scoreEl = quizRoot.querySelector(".quiz-progress-score b");
          if (scoreEl) scoreEl.textContent = score;
          document.getElementById("q-exp").classList.add("show");
          nextBtn.disabled = false;
          nextBtn.focus();
        });
      });
      nextBtn.addEventListener("click", function () {
        idx++;
        quizRoot.dataset.done = "0";
        renderQuestion();
      });
    }

    renderQuestion();
  }

  // ============ 视频切换 ============
  var videos = document.querySelectorAll(".home-hero video.hero-video");
  if (videos.length >= 2) {
    var cur = 0;
    var timer = setInterval(function () {
      cur = (cur + 1) % videos.length;
      videos.forEach(function (v, i) {
        v.classList.toggle("is-active", i === cur);
      });
    }, 7000);
  }

  // ============ Profile · 用户身份 ============
  var PROFILE_KEY = "sunmax-profile-v1";
  var CHAT_KEY = "sunmax-chat-v1";
  var WALL_KEY = "sunmax-wall-v1";
  var AVATARS = ["🌸", "🌱", "🌊", "🪨", "🦊", "🍃", "🌙", "☁️", "🌟", "🐳", "🫧", "🪷", "🌿", "🌼", "🪐", "🔥", "🐱", "🐼", "🍀", "🌈", "✨", "🎐", "🧋"];
  var NICKNAMES = [
    "想被听见", "一个普通的孩子", "想长大的人", "想抱抱自己",
    "偷偷困惑", "想被温柔对待", "想说说心里话", "藏起眼泪的人"
  ];
  var SENSITIVE = [
    "滚", "去死", "蠢货", "傻逼", "操你", "婊子", "妈的", "废物",
    "垃圾", "白痴"
  ];

  function nowStr() {
    var d = new Date();
    var pad = function (n) { return n < 10 ? "0" + n : n; };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function randAvatar() { return AVATARS[Math.floor(Math.random() * AVATARS.length)]; }
  function randNick() { return NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)]; }
  function randAge() { return 13 + Math.floor(Math.random() * 6); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function containsBad(text) {
    var t = (text || "").toLowerCase();
    for (var i = 0; i < SENSITIVE.length; i++) {
      if (t.indexOf(SENSITIVE[i]) !== -1) return true;
    }
    return false;
  }
  function load(key, seed) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    localStorage.setItem(key, JSON.stringify(seed));
    return seed.map(function (x) { return JSON.parse(JSON.stringify(x)); });
  }
  function save(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
  }

  // ---- Supabase 数据层（未配置时自动退回本地存储） ----
  var SB_URL = String(window.SUNMAX_SUPABASE_URL || "").replace(/\/+$/, "");
  var SB_KEY = String(window.SUNMAX_SUPABASE_ANON_KEY || "");
  var SB_BUCKET = String(window.SUNMAX_SUPABASE_BUCKET || "media");
  var SB_ON = !!(SB_URL && SB_KEY && window.fetch);
  var CLIENT_KEY = "sunmax-client-id";
  var HUG_KEY = "sunmax-hugs-v1";
  var clientId = (function () {
    try {
      var v = localStorage.getItem(CLIENT_KEY);
      if (v) return v;
      v = "c_" + uid() + uid();
      localStorage.setItem(CLIENT_KEY, v);
      return v;
    } catch (e) { return "c_" + uid(); }
  })();
  var PROFILE_TOKEN_KEY = "sunmax-profile-token-v1";
  function getProfileToken() {
    try {
      var t = localStorage.getItem(PROFILE_TOKEN_KEY);
      if (t) return t;
      t = "t_" + uid() + uid() + uid();
      localStorage.setItem(PROFILE_TOKEN_KEY, t);
      return t;
    } catch (e) { return "t_" + uid() + uid(); }
  }
  var huggedIds = (function () {
    try { return JSON.parse(localStorage.getItem(HUG_KEY) || "[]"); } catch (e) { return []; }
  })();
  function isHugged(id) { return huggedIds.indexOf(id) !== -1; }
  function markHugged(id) {
    if (huggedIds.indexOf(id) === -1) {
      huggedIds.push(id);
      try { localStorage.setItem(HUG_KEY, JSON.stringify(huggedIds)); } catch (e) {}
    }
  }
  function fmtTime(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) return String(iso || "");
    var pad = function (n) { return n < 10 ? "0" + n : n; };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function sbUrl(path) { return SB_URL + path; }
  function sbHeaders(extra) {
    var h = {
      "apikey": SB_KEY,
      "Authorization": "Bearer " + SB_KEY,
      "Content-Type": "application/json"
    };
    if (extra) for (var k in extra) h[k] = extra[k];
    return h;
  }
  function sbGet(query) {
    return fetch(sbUrl("/rest/v1/posts?" + query), { headers: sbHeaders() })
      .then(function (r) {
        if (!r.ok) throw new Error("读取失败 " + r.status);
        return r.json();
      });
  }
  function sbInsert(row) {
    return fetch(sbUrl("/rest/v1/posts"), {
      method: "POST",
      headers: sbHeaders({ "Prefer": "return=representation" }),
      body: JSON.stringify(row)
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) { throw new Error(t || ("发布失败 " + r.status)); });
      }
      return r.json();
    });
  }
  function sbRpc(fn, body) {
    return fetch(sbUrl("/rest/v1/rpc/" + fn), {
      method: "POST",
      headers: sbHeaders(),
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          var msg = t || ("操作失败 " + r.status);
          try { var j = JSON.parse(t); if (j && j.message) msg = j.message; } catch (e) {}
          throw new Error(msg);
        });
      }
      if (r.status === 204) return null;
      return r.json().catch(function () { return null; });
    });
  }
  function sbSaveProfile(p) {
    return sbRpc("save_profile", {
      p_client: clientId,
      p_token: getProfileToken(),
      p_nick: p.nick,
      p_avatar: p.avatar,
      p_age: p.age
    });
  }
  function sbUpload(dataUrl) {
    return fetch(dataUrl).then(function (r) { return r.blob(); }).then(function (blob) {
      var path = clientId + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + ".jpg";
      return fetch(sbUrl("/storage/v1/object/" + SB_BUCKET + "/" + path), {
        method: "POST",
        headers: {
          "apikey": SB_KEY,
          "Authorization": "Bearer " + SB_KEY,
          "Content-Type": "image/jpeg",
          "x-upsert": "false"
        },
        body: blob
      }).then(function (r) {
        if (!r.ok) throw new Error("图片上传失败 " + r.status);
        return sbUrl("/storage/v1/object/public/" + SB_BUCKET + "/" + path);
      });
    });
  }
  function sbRowToItem(r) {
    return {
      id: r.id, client_id: r.client_id, type: r.type, nick: r.nick, avatar: r.avatar, age: r.age,
      content: r.content, time: fmtTime(r.created_at), images: r.images || [],
      hug: r.hug || 0, hugged: isHugged(r.id), replies: []
    };
  }
  function sbLoadProfiles() {
    return fetch(sbUrl("/rest/v1/profiles?select=client_id,nick,avatar,age&limit=2000"), { headers: sbHeaders() })
      .then(function (r) {
        if (!r.ok) throw new Error("读取失败 " + r.status);
        return r.json();
      });
  }
  function sbProfileMap(profs) {
    var map = {};
    (profs || []).forEach(function (p) { if (p && p.client_id) map[p.client_id] = p; });
    return map;
  }
  function sbResolve(row, map) {
    var it = sbRowToItem(row);
    var p = row.client_id ? map[row.client_id] : null;
    if (p) { it.nick = p.nick; it.avatar = p.avatar; it.age = p.age; }
    return it;
  }
  function sbLoadFeed() {
    return Promise.all([
      sbGet("kind=eq.post&select=*&order=created_at.desc&limit=100"),
      sbGet("kind=eq.reply&select=*&order=created_at.asc&limit=500"),
      sbLoadProfiles().catch(function () { return []; })
    ]).then(function (res) {
      var map = sbProfileMap(res[2]);
      var posts = (res[0] || []).map(function (r) { return sbResolve(r, map); });
      var byId = {};
      posts.forEach(function (p) { byId[p.id] = p; });
      (res[1] || []).forEach(function (r) {
        var p = byId[r.parent_id];
        if (p) p.replies.push(sbResolve(r, map));
      });
      return posts;
    });
  }
  function sbLoadWall() {
    return Promise.all([
      sbGet("kind=eq.wall&select=*&order=created_at.desc&limit=60"),
      sbLoadProfiles().catch(function () { return []; })
    ]).then(function (res) {
      var map = sbProfileMap(res[1]);
      return (res[0] || []).map(function (r) { return sbResolve(r, map); });
    });
  }
  function sbErrText(err) {
    var m = String(err && err.message ? err.message : "");
    if (m.indexOf("too frequent") !== -1) return "发得太快啦，休息几秒再试";
    if (m.indexOf("blocked word") !== -1) return "内容里有不太合适的词";
    if (m.indexOf("wall content too long") !== -1) return "留言最多 30 个字";
    if (m.indexOf("empty post") !== -1) return "写点什么，或者加一张图片";
    if (m.indexOf("token mismatch") !== -1) return "资料同步失败，请刷新页面后重试";
    if (m.indexOf("bad ") !== -1) return "资料格式不正确，请检查昵称和年龄";
    return "请稍后再试";
  }

  // ---- 图片仓库：IndexedDB（避免 base64 撑爆 localStorage） ----
  var MEDIA_DB = "sunmax-media-v1";
  var mediaDBCache = null;
  function openMediaDB() {
    return new Promise(function (resolve, reject) {
      if (mediaDBCache) { resolve(mediaDBCache); return; }
      if (!window.indexedDB) { reject(new Error("no-idb")); return; }
      var req = indexedDB.open(MEDIA_DB, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("images")) {
          req.result.createObjectStore("images");
        }
      };
      req.onsuccess = function () { mediaDBCache = req.result; resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  function mediaPut(key, value) {
    return openMediaDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction("images", "readwrite");
        tx.objectStore("images").put(value, key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }
  function mediaGet(key) {
    return openMediaDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction("images", "readonly");
        var rq = tx.objectStore("images").get(key);
        rq.onsuccess = function () { resolve(rq.result); };
        rq.onerror = function () { reject(rq.error); };
      });
    });
  }
  // 把 <img data-img="idb:xxx"> 异步填上 src
  function hydrateMedia(scope) {
    var imgs = scope.querySelectorAll("img[data-img]");
    imgs.forEach(function (img) {
      var token = img.getAttribute("data-img");
      if (!token) return;
      if (token.indexOf("idb:") !== 0) { img.src = token; return; }
      mediaGet(token.slice(4)).then(function (dataUrl) {
        if (dataUrl) img.src = dataUrl;
      }).catch(function () {});
    });
  }
  // 客户端压缩图片，返回 dataURL
  function compressImage(file, maxEdge, quality) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var w = img.width, h = img.height;
          if (w > h && w > maxEdge) { h = h * maxEdge / w; w = maxEdge; }
          else if (h >= w && h > maxEdge) { w = w * maxEdge / h; h = maxEdge; }
          var canvas = document.createElement("canvas");
          canvas.width = Math.round(w); canvas.height = Math.round(h);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality || 0.72));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function getProfile() {
    try {
      var p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      if (p && p.avatar && p.nick) return p;
    } catch (e) {}
    var p = { avatar: randAvatar(), nick: randNick(), age: randAge() };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    return p;
  }
  function setProfile(p) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  }

  var CHAT_SEED = [
    { id: "s0", type: "story", nick: "想被温柔对待", avatar: "🫧", age: 15,
      content: "周末一个人去看海，什么都没想，就坐着吹风。突然觉得那些纠结好像也没那么糟了。🌊 你们难过的时候会去哪里？",
      time: "2024-11-02 18:40", images: ["assets/videos/poster-1.jpg"], hug: 12, replies: [
        { id: "r0", nick: "想抱抱自己", avatar: "🪷", age: 14, content: "我也喜欢一个人待着，安静的时候反而更容易想明白。", time: "2024-11-02 20:05" }
      ] },
    { id: "s1", type: "worry", nick: "一个普通的孩子", avatar: "🌱", age: 14,
      content: "妈妈说我已经'长大了'，但我连月经来的时候怎么跟老师请假都不知道。上课的时候突然感觉很尴尬，躲在厕所好久才敢出来。",
      time: "2024-06-12 21:34", replies: [
        { id: "r1", nick: "想抱抱自己", avatar: "🪷", age: 15, content: "下次可以提前把卫生巾放在书包的小隔层里，实在不好意思开口就写个小纸条给老师，温柔的老师一般都会懂的。", time: "2024-06-13 09:11" },
        { id: "r2", nick: "想被听见", avatar: "🌙", age: 16, content: "你不是一个人。第一次都会紧张，多来几次就知道怎么应对了。", time: "2024-06-13 18:22" }
      ] },
    { id: "s2", type: "story", nick: "想被听见", avatar: "🌙", age: 16,
      content: "我喜欢了一个男生，他先跟我表白的，我们在一起三个月。最近他说'如果你真的爱我就不要穿那件外套'。我有点不对，但不知道为什么不对。",
      time: "2024-07-02 23:05", replies: [
        { id: "r3", nick: "藏起眼泪的人", avatar: "🦊", age: 15, content: "这句话让你不舒服，这本身就是原因。一段好的关系不会让你觉得要'为了对方改变'。你的感受很重要，别忽略它。", time: "2024-07-03 07:40" }
      ] },
    { id: "s3", type: "question", nick: "偷偷困惑", avatar: "☁️", age: 15,
      content: "我闺蜜总是跟我说她男朋友有多好，但有时候我觉得她在勉强自己。我要不要多问她？又怕她觉得我管太多。",
      time: "2024-08-15 15:27", replies: [] },
    { id: "s4", type: "worry", nick: "想长大的人", avatar: "🌟", age: 17,
      content: "爸妈说我现在这个年纪不应该考虑喜欢谁，但我已经初三了，我真的喜欢一个人好多年了。这是不对的吗？",
      time: "2024-08-22 20:48", replies: [
        { id: "r4", nick: "想被温柔对待", avatar: "🫧", age: 14, content: "喜欢不是错。大人只是怕你受伤害，所以说得简单粗暴一点。心动是很正常也很珍贵的事，你要做的是学会在喜欢里保护好自己，而不是不喜欢。", time: "2024-08-23 10:15" }
      ] },
    { id: "s5", type: "story", nick: "想说说心里话", avatar: "🐳", age: 18,
      content: "我之前以为只要两个人互相喜欢，亲密就是应该的。后来我才知道，原来我当时说'好'的时候其实是有点犹豫的。那件事之后我难过了很久，但我不敢告诉任何人。",
      time: "2024-09-10 22:18", replies: [] },
    { id: "s6", type: "question", nick: "藏起眼泪的人", avatar: "🪨", age: 16,
      content: "如果被亲戚开玩笑说'这么大了还没男朋友'，我应该怎么怼回去？每次都尴尬到不知道说什么。",
      time: "2024-10-03 11:02", replies: [
        { id: "r5", nick: "想抱抱自己", avatar: "🌼", age: 13, content: "试试说'谢谢关心，但我现在不想聊这个话题'，礼貌但不接话。对方如果继续说，就起身去倒水或者去别的房间，用行动表明你不想继续。", time: "2024-10-03 14:33" }
      ] }
  ];
  var WALL_SEED = [
    { id: "w1", nick: "想被听见", avatar: "🌙", age: 16, content: "今天考试前深呼吸了三次，好一点点。", time: "2024-10-01 08:45" },
    { id: "w2", nick: "想长大的人", avatar: "🌟", age: 17, content: "给自己买了一束花，放在书桌前。", time: "2024-10-01 12:03" },
    { id: "w3", nick: "藏起眼泪的人", avatar: "🪨", age: 15, content: "说不出口的时候，写下来也有用。", time: "2024-10-02 21:18" },
    { id: "w4", nick: "想抱抱自己", avatar: "🪷", age: 14, content: "今天被夸了，偷偷开心了一整天。", time: "2024-10-03 07:30" },
    { id: "w5", nick: "偷偷困惑", avatar: "🦊", age: 15, content: "你不需要解释，你有感受的权利。", time: "2024-10-03 19:42" },
    { id: "w6", nick: "想说说心里话", avatar: "🐳", age: 18, content: "谢谢你愿意说出来，我在听。", time: "2024-10-04 18:22" },
    { id: "w7", nick: "一个普通的孩子", avatar: "🌱", age: 13, content: "没关系，慢慢来。", time: "2024-10-05 22:07" },
    { id: "w8", nick: "想被温柔对待", avatar: "🫧", age: 16, content: "今天给自己做了饭，味道还不错。", time: "2024-10-06 06:51" }
  ];

  function renderAvatarPicker(selectedAvatar) {
    var picker = document.getElementById("avatar-picker");
    if (!picker) return;
    picker.innerHTML = AVATARS.map(function (a) {
      var sel = a === selectedAvatar ? "is-selected" : "";
      return '<button type="button" class="avatar-pick ' + sel + '" data-avatar="' + a + '" aria-label="选择头像 ' + a + '">' + a + '</button>';
    }).join("");
    picker.querySelectorAll(".avatar-pick").forEach(function (btn) {
      btn.addEventListener("click", function () {
        picker.querySelectorAll(".avatar-pick").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        var form = picker.closest("form");
        if (form) {
          var hidden = form.querySelector('input[name="avatar-hidden"]');
          if (!hidden) {
            hidden = document.createElement("input");
            hidden.type = "hidden";
            hidden.name = "avatar-hidden";
            form.appendChild(hidden);
          }
          hidden.value = btn.dataset.avatar;
        }
      });
    });
  }

  function isImageAvatar(avatar) {
    return typeof avatar === "string" &&
      (avatar.indexOf("data:image") === 0 || /^https?:\/\//.test(avatar));
  }
  function renderAvatarImgOrEmoji(avatar, extraClass) {
    extraClass = extraClass || "";
    if (isImageAvatar(avatar)) {
      return "<img src=\"" + escapeHtml(avatar) + "\" class=\"" + extraClass + "\">";
    }
    return escapeHtml(avatar);
  }

  function initProfileModal() {
    var modal = document.getElementById("profile-modal");
    if (!modal) return;

    var openBtn = document.getElementById("my-btn");
    var closeBtn = modal.querySelector(".modal-close");
    var form = document.getElementById("profile-form");
    var avatarPicker = document.getElementById("avatar-picker");
    var fileInput = document.getElementById("avatar-upload");
    var preview = document.getElementById("avatar-preview");

    var profile = getProfile();

    function renderPreview() {
      if (!preview) return;
      preview.innerHTML = renderAvatarImgOrEmoji(profile.avatar, "profile-preview-img");
    }

    function renderPicker() {
      if (!avatarPicker) return;
      avatarPicker.innerHTML = AVATARS.map(function (a) {
        var sel = a === profile.avatar && !isImageAvatar(profile.avatar) ? "is-selected" : "";
        return '<button type="button" class="avatar-pick ' + sel + '" data-avatar="' + a + '">' + a + "</button>";
      }).join("");
      avatarPicker.querySelectorAll(".avatar-pick").forEach(function (btn) {
        btn.addEventListener("click", function () {
          avatarPicker.querySelectorAll(".avatar-pick").forEach(function (b) { b.classList.remove("is-selected"); });
          btn.classList.add("is-selected");
          profile.avatar = btn.dataset.avatar;
          renderPreview();
        });
      });
    }

    function fillForm() {
      if (!form) return;
      form.elements.nick.value = profile.nick || "";
      form.elements.age.value = profile.age || "";
      renderPicker();
      renderPreview();
    }

    if (openBtn) openBtn.addEventListener("click", function () { modal.classList.add("is-open"); fillForm(); });
    if (closeBtn) closeBtn.addEventListener("click", function () { modal.classList.remove("is-open"); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("is-open"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) modal.classList.remove("is-open");
    });

    if (fileInput) {
      fileInput.addEventListener("change", function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) { alert("只能选图片"); return; }
        var reader = new FileReader();
        reader.onload = function () {
          var img = new Image();
          img.onload = function () {
            var max = 256;
            var w = img.width, h = img.height;
            if (w > h && w > max) { h = h * max / w; w = max; }
            else if (h > max) { w = w * max / h; h = max; }
            var canvas = document.createElement("canvas");
            canvas.width = w; canvas.height = h;
            canvas.getContext("2d").drawImage(img, 0, 0, w, h);
            profile.avatar = canvas.toDataURL("image/jpeg", 0.82);
            renderPreview();
            renderPicker();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var nick = form.elements.nick.value.trim();
        var ageRaw = form.elements.age.value.trim();
        if (!nick || nick.length > 16) { alert("昵称 1–16 字"); return; }
        var age = parseInt(ageRaw, 10);
        if (!age || age < 3 || age > 99) { alert("年龄填 3–99"); return; }
        var next = { avatar: profile.avatar, nick: nick, age: age };
        var done = function () {
          profile = next;
          setProfile(profile);
          var finish = function () {
            modal.classList.remove("is-open");
            document.dispatchEvent(new CustomEvent("sunmax:profile-updated"));
          };
          if (SB_ON) {
            sbSaveProfile(profile).then(finish).catch(function () {
              finish();
              alert("资料已保存在本机，云端同步失败，请稍后重试");
            });
            return;
          }
          finish();
        };
        if (SB_ON && isImageAvatar(next.avatar) && next.avatar.indexOf("data:image") === 0) {
          sbUpload(next.avatar).then(function (url) {
            next.avatar = url;
            done();
          }).catch(function () {
            alert("头像上传失败，请稍后再试");
          });
          return;
        }
        done();
      });
    }
  }

  initProfileModal();


  // ---- 广场 chat · 微博式信息流 ----
  var chatFormEl = document.getElementById("chat-form");
  if (chatFormEl) {
    var chatData = [];
    var publishing = false;
    var activeTab = "all";
    var profile = getProfile();
    var listEl = document.getElementById("chat-list");
    var tabEl = document.getElementById("chat-tabs");
    var textEl = document.getElementById("composer-text");
    var countEl = document.getElementById("composer-count");
    var sendBtn = document.getElementById("composer-send");
    var mediaWrap = document.getElementById("composer-media");
    var emojiPanel = document.getElementById("emoji-panel");
    var imageInput = document.getElementById("image-input");
    var composerAvatar = document.getElementById("composer-avatar");
    var pendingImages = [];
    var MAX_IMAGES = 4;
    var TYPE_LABEL = { worry: "烦恼", story: "故事", question: "疑惑" };

    var ICON_COMMENT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 01-8.5 8.5H7l-4 2 1.2-4.2A8.5 8.5 0 1121 11.5z"/></svg>';
    var ICON_HUG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5S3.5 15 3.5 8.9A4.4 4.4 0 0112 6.3a4.4 4.4 0 018.5 2.6c0 6.1-8.5 11.6-8.5 11.6z"/></svg>';

    var EMOJI_GROUPS = [
      { title: "此刻的心情", items: ["😊", "😄", "😁", "🥲", "😢", "😭", "😔", "😞", "😣", "😰", "😳", "🥺", "😴", "🤔", "😅", "😤"] },
      { title: "给你一点力气", items: ["🤗", "🫂", "💛", "💪", "🌷", "🌱", "✨", "🌙", "☀️", "🌈", "🍀", "🫧"] },
      { title: "日常小事", items: ["📚", "✏️", "🎧", "🍵", "🍜", "🧋", "🛏️", "🎒", "🌧️", "🌊", "🐱", "🐼"] },
      { title: "颜文字", items: ["(｡•́︿•̀｡)", "(๑•́ ₃ •̀๑)", "(⁎˃ᆺ˂)", "ʕ•ᴥ•ʔ", "(ง •̀_•́)ง", "(´；ω；`)", "(◍•ᴗ•◍)"] }
    ];

    function openProfile() {
      var b = document.getElementById("my-btn");
      if (b) b.click();
    }
    function avatarHtml(avatar, cls) {
      return '<span class="' + cls + '">' + renderAvatarImgOrEmoji(avatar) + "</span>";
    }
    function ageSmall(age) {
      return age ? "<span>" + age + " 岁</span>" : "";
    }
    function mediaHtml(images) {
      if (!images || !images.length) return "";
      var n = Math.min(images.length, 4);
      var cells = images.slice(0, 4).map(function (src) {
        return '<img data-img="' + escapeHtml(src) + '" alt="帖子配图" loading="lazy">';
      }).join("");
      return '<div class="post-media" data-n="' + n + '">' + cells + "</div>";
    }
    function commentsHtml(post) {
      var reps = (post.replies || []).map(function (r) {
        return '<div class="comment-item">' + avatarHtml(r.avatar, "comment-avatar") +
          '<div class="comment-body"><div class="comment-meta"><strong>' + escapeHtml(r.nick) + "</strong>" +
          ageSmall(r.age) + "<span>" + escapeHtml(r.time) + "</span></div>" +
          "<p>" + escapeHtml(r.content) + "</p></div></div>";
      }).join("");
      var list = reps ? '<div class="post-comments">' + reps + "</div>" : "";
      return list +
        '<form class="post-comment-form" data-id="' + post.id + '">' +
        '<input name="reply-content" maxlength="200" placeholder="写一句温柔的话……" aria-label="回复内容">' +
        "<button type=\"submit\">发送</button></form>";
    }
    function postHtml(post) {
      var typeLabel = TYPE_LABEL[post.type] || "动态";
      var isMine = post.nick === profile.nick && post.avatar === profile.avatar;
      var hug = post.hug || 0;
      var nComments = (post.replies || []).length;
      return '<article class="post' + (isMine ? " is-mine" : "") + '" data-id="' + post.id + '">' +
        '<header class="post-head">' + avatarHtml(post.avatar, "post-avatar") +
        '<div class="post-meta"><div class="post-name"><strong>' + escapeHtml(post.nick) + "</strong>" +
        '<span class="post-type post-type-' + post.type + '">' + typeLabel + "</span></div>" +
        '<div class="post-sub">' + (post.age ? post.age + " 岁 · " : "") + escapeHtml(post.time) + "</div></div>" +
        "</header>" +
        (post.content ? '<p class="post-text">' + escapeHtml(post.content) + "</p>" : "") +
        mediaHtml(post.images) +
        '<div class="post-actions">' +
        '<button type="button" class="post-act" data-action="comment" data-id="' + post.id + '">' + ICON_COMMENT + "<span>" + nComments + "</span></button>" +
        '<button type="button" class="post-act' + (post.hugged ? " is-hugged" : "") + '" data-action="hug" data-id="' + post.id + '">' + ICON_HUG + "<span>" + hug + "</span></button>" +
        "</div>" +
        commentsHtml(post) +
        "</article>";
    }

    function renderList() {
      var filtered = activeTab === "all"
        ? chatData
        : chatData.filter(function (p) { return p.type === activeTab; });
      if (!filtered.length) {
        listEl.innerHTML = '<div class="feed-empty">这里还空着，要不要说第一句？</div>';
      } else {
        listEl.innerHTML = filtered.map(postHtml).join("");
      }
      hydrateMedia(listEl);
      var fc = document.getElementById("feed-count");
      if (fc) fc.textContent = filtered.length + " 条";
    }

    function renderSidebar() {
      var av = document.getElementById("side-profile-avatar");
      if (av) av.innerHTML = renderAvatarImgOrEmoji(profile.avatar);
      if (composerAvatar) composerAvatar.innerHTML = renderAvatarImgOrEmoji(profile.avatar);
      var nm = document.getElementById("side-profile-name");
      if (nm) nm.textContent = profile.nick || "访客";
      var meta = document.getElementById("side-profile-meta");
      if (meta) meta.textContent = "匿名" + (profile.age ? " · " + profile.age + " 岁" : " · 年龄保密");
      var myPosts = 0, myReplies = 0;
      chatData.forEach(function (p) {
        if (p.nick === profile.nick && p.avatar === profile.avatar) myPosts++;
        (p.replies || []).forEach(function (r) {
          if (r.nick === profile.nick && r.avatar === profile.avatar) myReplies++;
        });
      });
      var sp = document.getElementById("stat-posts");
      if (sp) sp.textContent = myPosts;
      var sr = document.getElementById("stat-replies");
      if (sr) sr.textContent = myReplies;
    }

    // ---- 图片：选择 / 压缩 / 预览 ----
    function renderPendingMedia() {
      if (!pendingImages.length) { mediaWrap.hidden = true; mediaWrap.innerHTML = ""; return; }
      mediaWrap.hidden = false;
      mediaWrap.innerHTML = pendingImages.map(function (m, i) {
        return '<div class="composer-thumb"><img src="' + m.dataUrl + '" alt="待发布图片">' +
          '<button type="button" data-remove="' + i + '" aria-label="移除图片">×</button></div>';
      }).join("");
    }
    imageInput.addEventListener("change", function () {
      var files = Array.prototype.slice.call(imageInput.files || []);
      imageInput.value = "";
      if (!files.length) return;
      var room = MAX_IMAGES - pendingImages.length;
      if (room <= 0) { alert("最多添加 " + MAX_IMAGES + " 张图片"); return; }
      files = files.filter(function (f) { return f.type.indexOf("image/") === 0; }).slice(0, room);
      var jobs = files.map(function (f) {
        return compressImage(f, 1400, 0.74).then(function (dataUrl) {
          pendingImages.push({ id: uid(), dataUrl: dataUrl });
        }).catch(function () {});
      });
      Promise.all(jobs).then(function () {
        renderPendingMedia();
        updateCount();
      });
    });
    mediaWrap.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-remove]");
      if (!rm) return;
      pendingImages.splice(parseInt(rm.dataset.remove, 10), 1);
      renderPendingMedia();
      updateCount();
    });

    // ---- 表情面板 ----
    emojiPanel.innerHTML = EMOJI_GROUPS.map(function (g) {
      return '<div class="emoji-group"><span class="emoji-group-title">' + g.title + "</span>" +
        '<div class="emoji-grid">' + g.items.map(function (em) {
          return '<button type="button" data-emoji="' + escapeHtml(em) + '">' + escapeHtml(em) + "</button>";
        }).join("") + "</div></div>";
    }).join("");
    emojiPanel.addEventListener("click", function (e) {
      var b = e.target.closest("[data-emoji]");
      if (!b) return;
      insertAtCursor(textEl, b.dataset.emoji);
    });

    function insertAtCursor(el, text) {
      var start = el.selectionStart != null ? el.selectionStart : el.value.length;
      var end = el.selectionEnd != null ? el.selectionEnd : el.value.length;
      var val = el.value;
      el.value = val.slice(0, start) + text + val.slice(end);
      var pos = start + text.length;
      el.selectionStart = el.selectionEnd = pos;
      el.focus();
      updateCount();
    }
    function updateCount() {
      var len = textEl.value.length;
      countEl.textContent = len + " / 500";
      countEl.classList.toggle("is-over", len > 500);
      sendBtn.disabled = len === 0 && pendingImages.length === 0;
    }

    document.getElementById("tool-image").addEventListener("click", function () {
      imageInput.click();
    });
    var toolEmoji = document.getElementById("tool-emoji");
    toolEmoji.addEventListener("click", function () {
      emojiPanel.hidden = !emojiPanel.hidden;
      toolEmoji.classList.toggle("is-on", !emojiPanel.hidden);
    });
    textEl.addEventListener("input", updateCount);
    ["side-profile-edit", "side-profile-avatar", "composer-avatar"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("click", openProfile);
    });

    // ---- 话题 ----
    var topicEl = document.getElementById("topic-chips");
    if (topicEl) {
      topicEl.addEventListener("click", function (e) {
        var b = e.target.closest("[data-topic]");
        if (!b) return;
        insertAtCursor(textEl, "#" + b.dataset.topic + "# ");
        textEl.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    // ---- 灯箱 ----
    var lightbox = document.getElementById("img-lightbox");
    var lbImg = lightbox ? lightbox.querySelector("img") : null;
    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      if (lbImg) lbImg.removeAttribute("src");
    }
    function openLightbox(src) {
      if (!lightbox || !lbImg) return;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      lbImg.src = src;
    }
    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox || e.target.classList.contains("img-lightbox-close")) closeLightbox();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeLightbox();
      });
    }

    // ---- 标签切换 ----
    tabEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tab]");
      if (!btn) return;
      activeTab = btn.dataset.tab;
      tabEl.querySelectorAll("button").forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.tab === activeTab);
      });
      renderList();
    });

    // ---- 发布 ----
    function resetComposer() {
      textEl.value = "";
      pendingImages = [];
      renderPendingMedia();
      emojiPanel.hidden = true;
      toolEmoji.classList.remove("is-on");
      updateCount();
    }
    function afterPublish(type) {
      renderList();
      renderSidebar();
      if (activeTab !== "all" && type !== activeTab) {
        activeTab = "all";
        tabEl.querySelectorAll("button").forEach(function (b) {
          b.classList.toggle("is-active", b.dataset.tab === "all");
        });
        renderList();
      }
      if (listEl.firstElementChild) {
        listEl.firstElementChild.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    chatFormEl.addEventListener("submit", function (e) {
      e.preventDefault();
      if (publishing) return;
      var type = chatFormEl.querySelector('input[name="type"]:checked').value;
      var content = textEl.value.trim();
      if (!content && !pendingImages.length) { alert("写点什么，或者加一张图片"); return; }
      if (content.length > 500) { alert("最多 500 字"); return; }
      if (containsBad(content)) { alert("内容里有不太合适的词"); return; }
      profile = getProfile();

      if (SB_ON) {
        publishing = true;
        sendBtn.disabled = true;
        Promise.all(pendingImages.map(function (m) { return sbUpload(m.dataUrl); }))
          .then(function (urls) {
            return sbInsert({
              client_id: clientId, kind: "post", type: type,
              nick: profile.nick, avatar: profile.avatar, age: profile.age,
              content: content, images: urls
            });
          })
          .then(function () {
            resetComposer();
            return sbLoadFeed();
          })
          .then(function (data) {
            chatData = data;
            publishing = false;
            afterPublish(type);
          })
          .catch(function (err) {
            publishing = false;
            sendBtn.disabled = false;
            alert("发布失败：" + sbErrText(err));
          });
        return;
      }

      var tokens = [];
      var puts = pendingImages.map(function (m) {
        tokens.push("idb:" + m.id);
        return mediaPut(m.id, m.dataUrl).catch(function () {});
      });
      sendBtn.disabled = true;
      Promise.all(puts).then(function () {
        chatData.unshift({
          id: uid(), type: type, nick: profile.nick, avatar: profile.avatar, age: profile.age,
          content: content, time: nowStr(), images: tokens, hug: 0, replies: []
        });
        save(CHAT_KEY, chatData);
        resetComposer();
        afterPublish(type);
      });
    });

    // ---- 互动：评论 / 抱抱 / 看大图 ----
    listEl.addEventListener("click", function (e) {
      var img = e.target.closest(".post-media img");
      if (img && img.src) { openLightbox(img.src); return; }
      var act = e.target.closest("[data-action]");
      if (!act) return;
      var id = act.dataset.id;
      var post = chatData.find(function (p) { return p.id === id; });
      if (!post) return;
      if (act.dataset.action === "comment") {
        var form = listEl.querySelector('.post-comment-form[data-id="' + id + '"]');
        if (form) {
          form.classList.toggle("is-open");
          if (form.classList.contains("is-open")) form.querySelector("input").focus();
        }
        return;
      }
      if (act.dataset.action === "hug") {
        if (SB_ON) {
          if (post.hugged) return;
          sbRpc("hug_post", { p_post: post.id, p_client: clientId }).then(function (n) {
            post.hug = parseInt(n, 10) || 0;
            post.hugged = true;
            markHugged(post.id);
            act.classList.add("is-hugged");
            var span = act.querySelector("span");
            if (span) span.textContent = post.hug;
          }).catch(function () {});
          return;
        }
        post.hug = post.hug || 0;
        if (post.hugged) { post.hug = Math.max(0, post.hug - 1); post.hugged = false; }
        else { post.hug += 1; post.hugged = true; }
        save(CHAT_KEY, chatData);
        act.classList.toggle("is-hugged", !!post.hugged);
        var span = act.querySelector("span");
        if (span) span.textContent = post.hug;
      }
    });

    listEl.addEventListener("submit", function (e) {
      var form = e.target.closest(".post-comment-form");
      if (!form) return;
      e.preventDefault();
      var post = chatData.find(function (p) { return p.id === form.dataset.id; });
      if (!post) return;
      var input = form.querySelector("input");
      var content = input.value.trim();
      if (content.length < 2) { input.focus(); return; }
      if (content.length > 200) { alert("回复最多 200 字"); return; }
      if (containsBad(content)) { alert("内容里有不太合适的词"); return; }
      profile = getProfile();

      function reopen(id) {
        var nf = listEl.querySelector('.post-comment-form[data-id="' + id + '"]');
        if (nf) { nf.classList.add("is-open"); nf.querySelector("input").focus(); }
      }

      if (SB_ON) {
        sbInsert({
          client_id: clientId, kind: "reply", parent_id: post.id,
          nick: profile.nick, avatar: profile.avatar, age: profile.age,
          content: content, images: []
        }).then(sbLoadFeed).then(function (data) {
          chatData = data;
          renderList();
          renderSidebar();
          reopen(post.id);
        }).catch(function (err) {
          alert("回复失败：" + sbErrText(err));
        });
        return;
      }

      post.replies = post.replies || [];
      post.replies.push({
        id: uid(), nick: profile.nick, avatar: profile.avatar, age: profile.age,
        content: content, time: nowStr()
      });
      save(CHAT_KEY, chatData);
      renderList();
      renderSidebar();
      reopen(post.id);
    });

    document.addEventListener("sunmax:profile-updated", function () {
      profile = getProfile();
      renderSidebar();
      if (SB_ON) {
        sbLoadFeed().then(function (data) {
          chatData = data;
          renderList();
          renderSidebar();
        }).catch(function () { renderList(); });
        return;
      }
      renderList();
    });

    renderSidebar();
    updateCount();
    if (SB_ON) {
      sbLoadFeed().then(function (data) {
        chatData = data;
        renderList();
        renderSidebar();
      }).catch(function () {
        chatData = load(CHAT_KEY, CHAT_SEED);
        renderList();
        renderSidebar();
      });
    } else {
      chatData = load(CHAT_KEY, CHAT_SEED);
      renderList();
    }
  }

  // ---- wall 留言墙 ----
  var wallRoot = document.getElementById("wall-root");
  if (wallRoot) {
    var wallData = [];
    var wallForm = document.getElementById("wall-form");
    var wallInput = document.getElementById("wall-input");
    var wallList = document.getElementById("wall-list");

    function renderWall() {
      wallList.innerHTML = wallData.map(function (m, idx) {
        var rotate = ((idx * 7) % 11) - 5;
        var hue = (idx * 47) % 360;
        return (
          '<div class="wall-item" style="--rotate:' + rotate + 'deg; --hue:' + hue + '">' +
          '<span class="wall-pin">★</span>' +
          '<p class="wall-content">' + escapeHtml(m.content) + "</p>" +
          '<div class="wall-meta">' +
          '<span class="wall-avatar">' + renderAvatarImgOrEmoji(m.avatar) + "</span>" +
          '<span class="wall-name">' + escapeHtml(m.nick) + '</span>' +
          '<span class="wall-age">· ' + (m.age || "?") + "</span>" +
          '<span class="wall-time">' + m.time + "</span>" +
          "</div></div>"
        );
      }).join("");
    }

    wallForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var content = wallInput.value.trim();
      if (!content) return;
      if (content.length > 30) { alert("最多 30 个字"); return; }
      if (containsBad(content)) { alert("内容里有不太合适的词"); return; }
      var p = getProfile();

      if (SB_ON) {
        var btn = wallForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        sbInsert({
          client_id: clientId, kind: "wall",
          nick: p.nick, avatar: p.avatar, age: p.age,
          content: content, images: []
        }).then(function () {
          wallInput.value = "";
          return sbLoadWall();
        }).then(function (rows) {
          wallData = rows;
          renderWall();
          document.dispatchEvent(new CustomEvent("sunmax:wall-updated"));
          if (btn) btn.disabled = false;
        }).catch(function (err) {
          if (btn) btn.disabled = false;
          alert("留言失败：" + sbErrText(err));
        });
        return;
      }

      wallData.unshift({
        id: uid(), nick: p.nick, avatar: p.avatar, age: p.age,
        content: content, time: nowStr()
      });
      save(WALL_KEY, wallData);
      document.dispatchEvent(new CustomEvent("sunmax:wall-updated"));
      wallInput.value = "";
      renderWall();
    });

    if (SB_ON) {
      sbLoadWall().then(function (rows) {
        wallData = rows;
        renderWall();
        document.dispatchEvent(new CustomEvent("sunmax:wall-updated"));
      }).catch(function () {
        wallData = load(WALL_KEY, WALL_SEED);
        renderWall();
      });
    } else {
      wallData = load(WALL_KEY, WALL_SEED);
      renderWall();
    }
    document.addEventListener("sunmax:profile-updated", function () {
      if (SB_ON) {
        sbLoadWall().then(function (rows) {
          wallData = rows;
          renderWall();
          document.dispatchEvent(new CustomEvent("sunmax:wall-updated"));
        }).catch(function () { renderWall(); });
        return;
      }
      renderWall();
    });
  }

  // ============ 首页 · 情感弹幕系统 ============
  (function () {
    if (!document.body.classList.contains("home")) return;
    var wrap = document.getElementById("danmaku-wrap");
    var layer = document.getElementById("danmaku-layer");
    if (!wrap || !layer) return;

    var lines = [];
    var active = [];
    var SLOT_COUNT = 10;
    var PIXELS_PER_SEC_MIN = 32;
    var PIXELS_PER_SEC_MAX = 78;
    var SPAWN_INTERVAL_MIN = 700;
    var SPAWN_INTERVAL_MAX = 1600;
    var MAX_BARS = 14;

    // 柔和暖色板（HSL，统一 sat/light 让背景协调）
    var COLORS = [
      "hsl(15, 85%, 55%)",   /* 小米橙 */
      "hsl(35, 80%, 60%)",   /* 暖黄 */
      "hsl(280, 55%, 65%)",  /* 柔紫 */
      "hsl(200, 70%, 55%)",  /* 天蓝 */
      "hsl(160, 60%, 50%)",  /* 青绿 */
      "hsl(340, 70%, 62%)",  /* 玫粉 */
      "hsl(45, 90%, 62%)",   /* 金色 */
      "hsl(210, 50%, 65%)",  /* 柔蓝 */
    ];

    function applyLines(data) {
      lines = (data || []).map(function (m) {
        var age = m.age ? " (" + m.age + ")" : "";
        return escapeHtml(m.nick) + age + ": " + escapeHtml(m.content);
      });
    }
    function refreshLines() {
      if (SB_ON) {
        sbLoadWall().then(applyLines).catch(function () {
          applyLines(load(WALL_KEY, WALL_SEED));
        });
      } else {
        try { applyLines(load(WALL_KEY, WALL_SEED)); } catch (err) {}
      }
    }
    refreshLines();
    document.addEventListener("sunmax:wall-updated", refreshLines);

    function nextSpawnDelay() {
      return SPAWN_INTERVAL_MIN + Math.random() * (SPAWN_INTERVAL_MAX - SPAWN_INTERVAL_MIN);
    }

    function canStartAtSlot(slot, width, v, startX) {
      // 计算老弹幕从左边距 0 开始，是否会在接下来 0.15s 内进入 startX 到 startX+width 范围
      // 简化：检查同 slot 有没有弹幕，其 x 距离 startX 还不够拉开
      for (var i = 0; i < active.length; i++) {
        var d = active[i];
        if (d.slot !== slot) continue;
        // 同槽位，两个弹幕至少要错开 width + 20px 的安全距离
        // 新弹幕从右往左飞，老弹幕也从右往左飞
        // 新的速度 v_new, 老的速度 d.v — 相对速度 v_new - d.v（如果新的慢，就可能被老的追上？不，都是从右往左飞，新的在后）
        // 实际：两者都向左运动，startX（新的起点） - d.x（老的当前位置）需要 > d.width + 20
        var gap = startX - d.x;
        if (gap < d.width + 24) return false;
      }
      return true;
    }

    function spawnOne() {
      if (!lines.length) return;
      active = active.filter(function (d) { return d.x + d.width > -20; });
      if (active.length >= MAX_BARS) return;

      var slotHeight = wrap.clientHeight / SLOT_COUNT;
      var startX = wrap.clientWidth + 20;

      // 找一个能放下的槽位（尝试 6 次）
      var slot = -1;
      for (var attempt = 0; attempt < 6; attempt++) {
        var trySlot = Math.floor(Math.random() * SLOT_COUNT);
        if (canStartAtSlot(trySlot, 0, 0, startX)) {
          slot = trySlot;
          break;
        }
      }
      if (slot === -1) return;  // 这次发射放弃

      var v = PIXELS_PER_SEC_MIN + Math.random() * (PIXELS_PER_SEC_MAX - PIXELS_PER_SEC_MIN);
      var top = slot * slotHeight + Math.random() * Math.max(4, slotHeight * 0.35);

      var text = lines[Math.floor(Math.random() * lines.length)];
      var node = document.createElement("div");
      node.className = "danmaku-bar";
      node.textContent = text;
      node.style.top = top + "px";
      layer.appendChild(node);
      var width = node.offsetWidth;

      // 同槽位宽度检查
      if (!canStartAtSlot(slot, width, v, startX)) {
        layer.removeChild(node);
        return;
      }

      // 选颜色 + 生成 soft (带 18% alpha 的同色)
      var color = COLORS[Math.floor(Math.random() * COLORS.length)];
      var soft = color.replace(/hsl\(([^,]+),\s*([^,]+),\s*([^)]+)\)/, function (m, h, s, l) {
        return "hsla(" + h + "," + s + "," + l + ",0.18)";
      });
      node.style.setProperty("--dm-color", color);
      node.style.setProperty("--dm-color-soft", soft);

      node.style.transform = "translateX(" + startX + "px)";

      active.push({
        node: node,
        x: startX,
        width: width,
        v: v,
        slot: slot,
        top: top,
      });
    }

    function tick(ts) {
      if (!tick._running) return;
      if (tick._last === undefined) tick._last = ts;
      var dt = (ts - tick._last) / 1000;
      tick._last = ts;

      var toRemove = [];
      for (var i = 0; i < active.length; i++) {
        var d = active[i];
        d.x -= d.v * dt;
        d.node.style.transform = "translateX(" + d.x + "px)";
        if (d.x + d.width < -10) {
          if (d.node.parentNode) d.node.parentNode.removeChild(d.node);
          toRemove.push(i);
        }
      }
      for (var j = toRemove.length - 1; j >= 0; j--) active.splice(toRemove[j], 1);
      requestAnimationFrame(tick);
    }

    tick._running = true;
    requestAnimationFrame(tick);

    function schedule() {
      spawnOne();
      setTimeout(schedule, nextSpawnDelay());
    }
    setTimeout(schedule, 500);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) tick._last = undefined;
    });
  })();


})();
