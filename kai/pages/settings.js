Pages.settings = {
  render(container) {
    document.getElementById("sub-title").textContent = "Settings";
    container.innerHTML = `
      <div class="focusable" tabIndex="0">
        <span class="item-title">Version</span>
        <span class="subtext">1.0.0 (KaiOS 3.0)</span>
      </div>
      <div class="focusable" tabIndex="0">
        <span class="item-title">API Source</span>
        <span class="subtext">api-v3.mbta.com</span>
      </div>
    `;
  }
};