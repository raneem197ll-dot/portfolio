(function () {
  var s = document.currentScript;
  var fixed = (s && s.dataset.project) || "";            // مشروع ثابت (صفحة حارس المياه)
  var theme = (s && s.dataset.theme) || "red";
  var before = s && s.dataset.before;
  var modal = s && s.dataset.mode === "modal";
  var base = s ? s.src.replace(/testimonials\.js.*$/, "") : "/portfolio/comments/";
  var COOLDOWN = 30000;
  var PROJECTS = [
    ["water", "حارس المياه · Water Guard"],
    ["adud", "عَضُد · Odod"],
    ["nasj", "نَسْج · NASJ"],
    ["madinah", "مدينتي بعيوني"],
    ["committee", "لجنة التنظيم"],
    ["stand", "قاعدة نادي الابتكار"],
    ["star", "النجمة"],
    ["general", "تجربة عامة معي"]
  ];
  var LABEL = {}; PROJECTS.forEach(function (p) { LABEL[p[0]] = p[1]; });

  function boot() {
    var cfg = window.COMMENTS_CONFIG || {};
    var ready = !!(cfg.url && cfg.anonKey);
    var host = document.createElement("section");
    host.id = "testimonials";
    var anchor = before && document.querySelector(before);
    if (modal) { host.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:none"; document.body.appendChild(host); }
    else if (anchor) anchor.parentNode.insertBefore(host, anchor); else document.body.appendChild(host);
    var root = host.attachShadow({ mode: "open" });

    var themes = {
      red:  "--bg:#7d0a1c;--card:rgba(255,255,255,.08);--line:rgba(255,255,255,.22);--ink:#fff;--mute:rgba(255,255,255,.72);--acc:#fff;--accInk:#7d0a1c;--field:rgba(0,0,0,.22);",
      teal: "--bg:#060C0B;--card:rgba(255,255,255,.04);--line:rgba(255,255,255,.12);--ink:#ECF3F1;--mute:#8A9C98;--acc:#2EC4A0;--accInk:#06201a;--field:rgba(255,255,255,.05);"
    };
    var css = ":host{display:block}*{box-sizing:border-box}" +
      ".wrap{" + (themes[theme] || themes.red) + "background:var(--bg);color:var(--ink);font-family:'Noto Kufi Arabic','IBM Plex Sans Arabic',system-ui,sans-serif;padding:72px 20px;direction:rtl;overflow-x:hidden}" +
      ".in{max-width:1000px;margin:0 auto}" +
      "h2{margin:0 0 8px;font-size:clamp(26px,4vw,38px);font-weight:600}" +
      ".sub{margin:0 0 28px;color:var(--mute);font-size:15px;line-height:1.8}" +
      ".grid{display:grid;grid-template-columns:minmax(0,1fr);gap:28px}" +
      "@media(min-width:860px){.grid{grid-template-columns:minmax(0,380px) minmax(0,1fr);align-items:start}}" +
      "form{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px;display:grid;gap:14px}" +
      "label{display:grid;gap:6px;font-size:13px;color:var(--mute)}" +
      "input,textarea,select{font:inherit;font-size:15px;color:var(--ink);background:var(--field);border:1px solid var(--line);border-radius:12px;padding:12px 14px;outline:none;width:100%;transition:border-color .25s,box-shadow .25s}" +
      "select option{color:#111;background:#fff}" +
      "textarea{min-height:120px;resize:vertical;line-height:1.8}" +
      "input:focus,textarea:focus,select:focus{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 22%,transparent)}" +
      "::placeholder{color:var(--mute);opacity:.6}" +
      "button{font:inherit;font-weight:600;font-size:15px;border:0;border-radius:999px;padding:13px 22px;background:var(--acc);color:var(--accInk);cursor:pointer;transition:transform .25s cubic-bezier(.22,.8,.18,1),opacity .25s}" +
      "button:hover:not(:disabled){transform:translateY(-2px)}button:disabled{opacity:.5;cursor:not-allowed}" +
      ".count{font-size:12px;color:var(--mute);text-align:left;direction:ltr}" +
      ".msg{font-size:13px;min-height:20px;color:var(--mute)}.msg.ok{color:var(--acc)}.msg.err{color:#ffb4a8}" +
      ".hp{position:absolute;left:-9999px;opacity:0;height:0;width:0}" +
      ".chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}" +
      ".chip{padding:8px 14px;font-size:13px;font-weight:500;background:transparent;color:var(--ink);border:1px solid var(--line)}" +
      ".chip.on{background:var(--acc);color:var(--accInk);border-color:var(--acc)}" +
      ".list{display:grid;gap:14px;align-content:start}" +
      ".c{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px 20px;animation:in .5s cubic-bezier(.22,.8,.18,1) both}" +
      "@keyframes in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
      ".top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-bottom:8px}" +
      ".n{font-weight:600;font-size:16px}" +
      ".tag{font-size:12px;padding:3px 10px;border-radius:999px;border:1px solid var(--line);color:var(--acc)}" +
      ".d{margin-inline-start:auto;font-size:12px;color:var(--mute)}" +
      ".t{margin:0;line-height:1.9;font-size:15px;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere}" +
      ".empty{color:var(--mute);padding:24px;text-align:center;border:1px dashed var(--line);border-radius:20px}" +
      (modal ? ".wrap{position:absolute;inset:0;overflow-y:auto;padding:64px 20px 48px;overscroll-behavior:contain}.x{position:fixed;top:16px;inset-inline-start:16px;width:44px;height:44px;padding:0;display:grid;place-items:center;font-size:22px;line-height:1;z-index:2}" : "") +
      "@media(prefers-reduced-motion:reduce){.c{animation:none}button{transition:none}}";

    var title = fixed ? "تجارب من شاركوا في " + (LABEL[fixed] || "المشروع") : "تجارب من اشتغلوا معي";
    var opts = PROJECTS.map(function (p) { return "<option value='" + p[0] + "'>" + p[1] + "</option>"; }).join("");
    var chips = fixed ? "" : "<div class='chips' role='tablist'><button type='button' class='chip on' data-p=''>الكل</button>" +
      PROJECTS.map(function (p) { return "<button type='button' class='chip' data-p='" + p[0] + "'>" + p[1] + "</button>"; }).join("") + "</div>";

    root.innerHTML = "<style>" + css + "</style>" +
      "<div class='wrap'" + (modal ? " role='dialog' aria-modal='true' aria-label='التعليقات'" : "") + ">" +
      (modal ? "<button class='x' type='button' aria-label='إغلاق'>×</button>" : "") + "<div class='in'>" +
      "<h2>" + title + "</h2>" +
      "<p class='sub'>اشتغلتم معي؟ اكتبوا تجربتكم بكل أريحية، بدون تسجيل ولا حساب.</p>" +
      "<div class='grid'>" +
      "<form novalidate>" +
      "<label>الاسم<input name='name' maxlength='60' autocomplete='name' placeholder='اسمك' required></label>" +
      (fixed ? "" : "<label>المشروع<select name='project'>" + opts + "</select></label>") +
      "<label>تعليقك<textarea name='message' maxlength='600' placeholder='اكتب تجربتك معي' required></textarea></label>" +
      "<div class='count'><span id='cnt'>0</span>/600</div>" +
      "<input class='hp' name='website' tabindex='-1' autocomplete='off' aria-hidden='true'>" +
      "<button type='submit'>أرسل تعليقي</button>" +
      "<div class='msg' role='status' aria-live='polite'></div>" +
      "</form>" +
      "<div>" + chips + "<div class='list' aria-live='polite'></div></div>" +
      "</div></div></div>";

    var form = root.querySelector("form"), list = root.querySelector(".list"), msg = root.querySelector(".msg"),
        btn = form.querySelector("button[type=submit]"), cnt = root.querySelector("#cnt"), ta = form.elements.message;
    var current = fixed || "";
    ta.addEventListener("input", function () { cnt.textContent = ta.value.length; });

    function say(t, k) { msg.textContent = t || ""; msg.className = "msg" + (k ? " " + k : ""); }
    function fmt(iso) { try { return new Date(iso).toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" }); } catch (e) { return ""; } }
    function card(c) {
      var el = document.createElement("article"); el.className = "c";
      var top = document.createElement("div"); top.className = "top";
      var n = document.createElement("span"); n.className = "n"; n.textContent = c.name;
      top.appendChild(n);
      if (!fixed) { var g = document.createElement("span"); g.className = "tag"; g.textContent = LABEL[c.project] || c.collab || ""; top.appendChild(g); }
      var d = document.createElement("span"); d.className = "d"; d.textContent = fmt(c.created_at); top.appendChild(d);
      var t = document.createElement("p"); t.className = "t"; t.textContent = c.message;
      el.append(top, t); return el;
    }
    function empty(t) { list.innerHTML = ""; var e = document.createElement("div"); e.className = "empty"; e.textContent = t; list.appendChild(e); }
    var headers = { apikey: cfg.anonKey, Authorization: "Bearer " + cfg.anonKey };

    function load() {
      if (!ready) { empty("قسم التعليقات قيد التجهيز."); return; }
      var q = cfg.url + "/rest/v1/comments?select=name,project,collab,message,created_at&order=created_at.desc&limit=100" + (current ? "&project=eq." + encodeURIComponent(current) : "");
      fetch(q, { headers: headers }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (rows) {
          list.innerHTML = "";
          if (!rows.length) return empty("لا توجد تعليقات بعد، اكتب أول تجربة.");
          rows.forEach(function (c) { list.appendChild(card(c)); });
        }).catch(function () { empty("تعذّر تحميل التعليقات الآن."); });
    }

    root.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        root.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === b); });
        current = b.dataset.p;
        if (current && form.elements.project) form.elements.project.value = current;
        load();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!ready) return say("قسم التعليقات قيد التجهيز.", "err");
      if (form.elements.website.value) return;
      var proj = fixed || form.elements.project.value;
      var v = { name: form.elements.name.value.trim(), project: proj, collab: LABEL[proj] || proj, message: ta.value.trim() };
      if (!v.name || v.message.length < 3) return say("عبّي الاسم والتعليق.", "err");
      var last = 0; try { last = +localStorage.getItem("cm_last") || 0; } catch (x) {}
      if (Date.now() - last < COOLDOWN) return say("انتظر قليلاً قبل إرسال تعليق آخر.", "err");
      btn.disabled = true; say("جاري الإرسال...");
      fetch(cfg.url + "/rest/v1/comments", {
        method: "POST", headers: Object.assign({ "Content-Type": "application/json", Prefer: "return=minimal" }, headers), body: JSON.stringify(v)
      }).then(function (r) {
        if (!r.ok) throw 0;
        try { localStorage.setItem("cm_last", String(Date.now())); } catch (x) {}
        v.created_at = new Date().toISOString();
        if (!current || current === proj) {
          if (list.querySelector(".empty")) list.innerHTML = "";
          list.insertBefore(card(v), list.firstChild);
        }
        form.elements.name.value = ""; ta.value = ""; cnt.textContent = "0";
        say("وصل تعليقك وانضاف تحت «" + (LABEL[proj] || proj) + "»، شكراً لك.", "ok");
      }).catch(function () { say("ما انرسل التعليق، جرّب مرة ثانية.", "err"); })
        .then(function () { btn.disabled = false; });
    });
    load();

    if (modal) {
      var open = document.createElement("button");
      open.type = "button"; open.textContent = "تجارب من اشتغلوا معي";
      open.style.cssText = "position:fixed;bottom:20px;inset-inline-start:20px;z-index:2147482999;font:600 14px 'Noto Kufi Arabic',system-ui,sans-serif;color:#7d0a1c;background:#fff;border:0;border-radius:999px;padding:12px 20px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25);transition:transform .25s cubic-bezier(.22,.8,.18,1)";
      open.onmouseenter = function () { open.style.transform = "translateY(-2px)"; };
      open.onmouseleave = function () { open.style.transform = ""; };
      open.style.display = "none"; document.body.appendChild(open);
      var shown = false, showBtn = function () { if (shown) return; shown = true; open.style.display = ""; };
      var tries = 0, iv = setInterval(function () { tries++; if (document.getElementById("root") && document.getElementById("root").children.length && !document.querySelector(".intro")) { clearInterval(iv); showBtn(); } else if (tries > 60) { clearInterval(iv); showBtn(); } }, 250);
      var prevOv = "";
      var close = function () { host.style.display = "none"; document.documentElement.style.overflow = prevOv; open.focus(); };
      open.onclick = function () { prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden"; host.style.display = "block"; root.querySelector(".x").focus(); };
      root.querySelector(".x").onclick = close;
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && host.style.display === "block") close(); });
    }
  }

  function withConfig() {
    if (window.COMMENTS_CONFIG) return boot();
    var c = document.createElement("script"); c.src = base + "config.js"; c.onload = boot; c.onerror = boot; document.head.appendChild(c);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", withConfig); else withConfig();
})();
