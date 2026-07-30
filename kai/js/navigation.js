const Navigation = {
  history: [],
  currentPage: null,
  focusIndex: 0,

  init() {
    document.addEventListener("keydown", (e) => this.handleKeyDown(e));
  },

  navigate(pageName, params = {}, pushHistory = true) {
    if (pushHistory && this.currentPage) {
      this.history.push({ name: this.currentPage, params: this.currentParams });
    }
    
    this.currentPage = pageName;
    this.currentParams = params;
    this.focusIndex = 0;

    const container = document.getElementById("page-container");
    container.innerHTML = "";

    const pageClass = Pages[pageName];
    if (pageClass && pageClass.render) {
      pageClass.render(container, params);
    }

    this.updateSoftkeys();
    setTimeout(() => this.focusCurrent(), 50);
  },

  back() {
    if (this.history.length > 0) {
      const prev = this.history.pop();
      this.navigate(prev.name, prev.params, false);
    }
  },

  getFocusables() {
    return Array.from(document.querySelectorAll(".focusable"));
  },

  focusCurrent() {
    const items = this.getFocusables();
    items.forEach(i => i.classList.remove("focused"));
    if (items.length > 0) {
      if (this.focusIndex < 0) this.focusIndex = 0;
      if (this.focusIndex >= items.length) this.focusIndex = items.length - 1;
      const el = items[this.focusIndex];
      el.focus();
      el.classList.add("focused");
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  },

  moveFocus(direction) {
    const items = this.getFocusables();
    if (items.length === 0) return;
    this.focusIndex += direction;
    this.focusCurrent();
  },

  handleKeyDown(e) {
    switch (e.key) {
      case "ArrowUp": this.moveFocus(-1); e.preventDefault(); break;
      case "ArrowDown": this.moveFocus(1); e.preventDefault(); break;
      case "Enter": case "HeadsetHook": this.triggerSelect(); e.preventDefault(); break;
      case "SoftLeft": case "F1": if (this.history.length > 0) this.back(); e.preventDefault(); break;
      case "SoftRight": case "F2": this.triggerSoftRight(); e.preventDefault(); break;
      case "Backspace": if (this.history.length > 0) { this.back(); e.preventDefault(); } break;
    }
  },

  triggerSelect() {
    const items = this.getFocusables();
    const current = items[this.focusIndex];
    if (current && current.dataset.action) {
      window.App.handleAction(current.dataset.action, current.dataset);
    }
  },

  triggerSoftRight() {
    if (Pages[this.currentPage] && Pages[this.currentPage].onSoftRight) {
      Pages[this.currentPage].onSoftRight();
    }
  },

  updateSoftkeys() {
    document.getElementById("sk-left").textContent = this.history.length > 0 ? "Back" : "";
    document.getElementById("sk-center").textContent = "SELECT";
    
    const page = Pages[this.currentPage];
    document.getElementById("sk-right").textContent = (page && page.softRightText) ? page.softRightText : "";
  }
};