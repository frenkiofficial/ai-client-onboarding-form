// Built by @frenkiofficial — https://github.com/frenkiofficial
// App logic for the AI Client Onboarding Form.
// Reads all data from DATA (data.js). No top-level name collides with data.js.
(function () {
  "use strict";

  var K_STEP_COUNT = 4;
  var K_DRAFT_KEY = "ai-onboarding-draft-v1";
  var K_currentStep = 1;
  var K_submitted = false;

  function K_q(sel) { return document.querySelector(sel); }
  function K_qa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function K_money(n) { return "$" + n.toLocaleString("en-US"); }

  function K_getForm() {
    return {
      businessName: K_q("#businessName").value.trim(),
      industry: K_q("#industry").value,
      website: K_q("#website").value.trim(),
      size: K_q("#size").value,
      contactName: K_q("#contactName").value.trim(),
      email: K_q("#email").value.trim(),
      services: K_qa(".service-check:checked").map(function (c) { return c.value; }),
      budget: K_q("#budget").value,
      startDate: K_q("#startDate").value,
      urgency: (K_q('input[name="urgency"]:checked') || {}).value || "",
      notes: K_q("#notes").value.trim()
    };
  }

  function K_setForm(d) {
    K_q("#businessName").value = d.businessName || "";
    K_q("#industry").value = d.industry || "";
    K_q("#website").value = d.website || "";
    K_q("#size").value = d.size || "";
    K_q("#contactName").value = d.contactName || "";
    K_q("#email").value = d.email || "";
    K_qa(".service-check").forEach(function (c) {
      c.checked = (d.services || []).indexOf(c.value) !== -1;
      c.closest(".service-card").classList.toggle("selected", c.checked);
    });
    K_q("#budget").value = d.budget || "";
    K_q("#startDate").value = d.startDate || "";
    K_qa('input[name="urgency"]').forEach(function (r) { r.checked = r.value === d.urgency; });
    K_q("#notes").value = d.notes || "";
  }

  function K_selectedServices(f) {
    return DATA.services.filter(function (s) { return f.services.indexOf(s.id) !== -1; });
  }
  function K_total(f) {
    return K_selectedServices(f).reduce(function (sum, s) { return sum + s.price; }, 0);
  }
  function K_budgetLabel(id) {
    var b = DATA.budgets.find(function (x) { return x.id === id; });
    return b ? b.label : "Not set";
  }
  function K_urgencyLabel(id) {
    var u = DATA.urgencies.find(function (x) { return x.id === id; });
    return u ? u.label : "Not set";
  }
  function K_fmtDate(iso) {
    if (!iso) return "Not set";
    var d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  function K_buildBrief(f) {
    var lines = [];
    lines.push("CLIENT ONBOARDING BRIEF");
    lines.push("Business: " + (f.businessName || "—"));
    lines.push("Industry: " + (f.industry || "—") + "  |  Size: " + (f.size || "—"));
    lines.push("Website: " + (f.website || "—"));
    lines.push("Contact: " + (f.contactName || "—") + " <" + (f.email || "—") + ">");
    lines.push("");
    lines.push("Services requested (" + K_selectedServices(f).length + "):");
    K_selectedServices(f).forEach(function (s) {
      lines.push("  - " + s.label + " — " + K_money(s.price) + "/month");
    });
    lines.push("Estimated monthly total: " + K_money(K_total(f)));
    lines.push("");
    lines.push("Budget range: " + K_budgetLabel(f.budget));
    lines.push("Preferred start: " + K_fmtDate(f.startDate));
    lines.push("Urgency: " + K_urgencyLabel(f.urgency));
    lines.push("");
    lines.push("Notes:");
    lines.push(f.notes || "—");
    return lines.join("\n");
  }

  function K_renderSummary() {
    var f = K_getForm();
    var services = K_selectedServices(f);
    K_q("#sumName").textContent = f.businessName || "Your business";
    K_q("#sumIndustry").textContent = [f.industry, f.size].filter(Boolean).join(" · ") || "—";
    var list = K_q("#sumServices");
    if (services.length === 0) {
      list.innerHTML = '<li class="empty">No services selected yet</li>';
    } else {
      list.innerHTML = services.map(function (s) {
        return '<li><span>' + s.label + '</span><strong>' + K_money(s.price) + '/mo</strong></li>';
      }).join("");
    }
    K_q("#sumTotal").textContent = K_money(K_total(f)) + "/mo";
    K_q("#sumBudget").textContent = K_budgetLabel(f.budget);
    K_q("#sumStart").textContent = K_fmtDate(f.startDate);
    K_q("#sumUrgency").textContent = K_urgencyLabel(f.urgency);
    K_q("#briefPreview").textContent = K_buildBrief(f);
    K_q("#reviewBrief").textContent = K_buildBrief(f);
    return f;
  }

  function K_showError(id, msg) {
    var el = K_q("#err-" + id);
    var input = K_q("#" + id);
    if (el) el.textContent = msg || "";
    if (input) input.classList.toggle("invalid", !!msg);
  }

  function K_validateStep(step) {
    var f = K_getForm();
    var ok = true;
    if (step === 1) {
      if (!f.businessName) { K_showError("businessName", "Business name is required."); ok = false; } else K_showError("businessName");
      if (!f.industry) { K_showError("industry", "Please choose an industry."); ok = false; } else K_showError("industry");
      if (!f.contactName) { K_showError("contactName", "Contact name is required."); ok = false; } else K_showError("contactName");
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(f.email)) { K_showError("email", "Please enter a valid email address."); ok = false; } else K_showError("email");
      if (f.website && !/^https?:\/\/.+\..+/.test(f.website)) { K_showError("website", "Website should start with http:// or https://"); ok = false; } else K_showError("website");
    }
    if (step === 2) {
      var err = K_q("#err-services");
      if (f.services.length === 0) { err.textContent = "Please select at least one service."; ok = false; } else err.textContent = "";
    }
    if (step === 3) {
      if (!f.budget) { K_showError("budget", "Please choose a budget range."); ok = false; } else K_showError("budget");
      if (!f.startDate) { K_showError("startDate", "Please pick a preferred start date."); ok = false; } else K_showError("startDate");
      var uErr = K_q("#err-urgency");
      if (!f.urgency) { uErr.textContent = "Please choose how urgent this is."; ok = false; } else uErr.textContent = "";
    }
    return ok;
  }

  function K_goTo(step) {
    K_currentStep = step;
    K_qa(".step-panel").forEach(function (p) { p.classList.toggle("active", +p.dataset.step === step); });
    K_qa(".progress-step").forEach(function (el) {
      var n = +el.dataset.step;
      el.classList.toggle("done", n < step);
      el.classList.toggle("current", n === step);
    });
    K_q("#progressFill").style.width = ((step - 1) / (K_STEP_COUNT - 1)) * 100 + "%";
    K_q("#btnBack").style.visibility = step === 1 ? "hidden" : "visible";
    K_q("#btnNext").textContent = step === K_STEP_COUNT ? "Submit onboarding →" : "Continue →";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function K_saveDraft(silent) {
    try {
      localStorage.setItem(K_DRAFT_KEY, JSON.stringify(K_getForm()));
      if (!silent) K_toast("Draft saved on this device.");
    } catch (e) { /* storage unavailable; ignore */ }
  }
  function K_loadDraft() {
    try {
      var raw = localStorage.getItem(K_DRAFT_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) { return null; }
  }

  var K_toastTimer = null;
  function K_toast(msg) {
    var t = K_q("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(K_toastTimer);
    K_toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  function K_refCode() {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var s = "";
    for (var i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return "OB-2026-" + s;
  }

  function K_submit() {
    var f = K_getForm();
    var code = K_refCode();
    K_q("#refCode").textContent = code;
    K_q("#successName").textContent = f.businessName || "your business";
    K_q("#successTotal").textContent = K_money(K_total(f)) + "/month";
    K_q("#successBrief").textContent = K_buildBrief(f);
    K_q("#wizardView").classList.add("hidden");
    K_q("#successView").classList.remove("hidden");
    try { localStorage.removeItem(K_DRAFT_KEY); } catch (e) {}
    K_submitted = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function K_buildOptions() {
    var ind = K_q("#industry");
    DATA.industries.forEach(function (x) {
      var o = document.createElement("option"); o.value = x; o.textContent = x; ind.appendChild(o);
    });
    var sz = K_q("#size");
    DATA.sizes.forEach(function (x) {
      var o = document.createElement("option"); o.value = x; o.textContent = x; sz.appendChild(o);
    });
    var bg = K_q("#budget");
    DATA.budgets.forEach(function (x) {
      var o = document.createElement("option"); o.value = x.id; o.textContent = x.label; bg.appendChild(o);
    });
    var grid = K_q("#serviceGrid");
    DATA.services.forEach(function (s) {
      var label = document.createElement("label");
      label.className = "service-card";
      label.innerHTML = '<input type="checkbox" class="service-check" value="' + s.id + '">' +
        '<span class="service-body"><span class="service-name">' + s.label + '</span>' +
        '<span class="service-desc">' + s.desc + '</span></span>' +
        '<span class="service-price">' + K_money(s.price) + '<small>/mo</small></span>';
      grid.appendChild(label);
    });
    var urg = K_q("#urgencyGroup");
    DATA.urgencies.forEach(function (u) {
      var label = document.createElement("label");
      label.className = "radio-pill";
      label.innerHTML = '<input type="radio" name="urgency" value="' + u.id + '"> ' + u.label;
      urg.appendChild(label);
    });
  }

  function K_init() {
    K_buildOptions();
    var draft = K_loadDraft();
    if (draft) { K_setForm(draft); K_toast("Draft restored from your last visit."); }
    K_renderSummary();

    K_qa("#onboardingForm input, #onboardingForm select, #onboardingForm textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        if (el.classList.contains("service-check")) {
          el.closest(".service-card").classList.toggle("selected", el.checked);
        }
        K_renderSummary();
        K_saveDraft(true);
      });
      el.addEventListener("change", function () {
        if (el.classList.contains("service-check")) {
          el.closest(".service-card").classList.toggle("selected", el.checked);
        }
        K_renderSummary();
        K_saveDraft(true);
      });
    });

    K_q("#btnNext").addEventListener("click", function () {
      if (!K_validateStep(K_currentStep)) { K_toast("Please fix the highlighted fields."); return; }
      if (K_currentStep < K_STEP_COUNT) K_goTo(K_currentStep + 1);
      else K_submit();
    });
    K_q("#btnBack").addEventListener("click", function () {
      if (K_currentStep > 1) K_goTo(K_currentStep - 1);
    });
    K_q("#btnSaveDraft").addEventListener("click", function () { K_saveDraft(false); });
    K_q("#btnSample").addEventListener("click", function () {
      K_setForm(DATA.sampleClient);
      K_renderSummary();
      K_saveDraft(true);
      K_goTo(1);
      K_toast("Sample client loaded — Oma Retta Store.");
    });
    K_q("#btnClear").addEventListener("click", function () {
      K_setForm({ services: [] });
      try { localStorage.removeItem(K_DRAFT_KEY); } catch (e) {}
      K_renderSummary();
      K_goTo(1);
      K_toast("Form cleared.");
    });
    K_q("#btnCopyBrief").addEventListener("click", function () {
      var text = K_q("#successBrief").textContent;
      function done() { K_toast("Brief copied to clipboard."); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { K_fallbackCopy(text); done(); });
      } else { K_fallbackCopy(text); done(); }
    });
    K_q("#btnNewForm").addEventListener("click", function () {
      K_setForm({ services: [] });
      K_renderSummary();
      K_q("#successView").classList.add("hidden");
      K_q("#wizardView").classList.remove("hidden");
      K_goTo(1);
    });
    K_goTo(1);
  }

  function K_fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.addEventListener("DOMContentLoaded", K_init);
})();
