Pages.route = {
  async render(container) {
    document.getElementById("sub-title").textContent = "Routes";
    container.innerHTML = '<div class="status-msg">Loading routes...</div>';

    try {
      const res = await RoutesService.getSubwayAndRail();
      container.innerHTML = "";

      res.data.forEach(r => {
        const el = Utils.createElement("div", "focusable", `
          <span class="item-title">${r.attributes.long_name || r.attributes.short_name}</span>
          <span class="subtext">${r.attributes.description}</span>
        `, { "tabIndex": "0" });
        container.appendChild(el);
      });
      Navigation.focusCurrent();
    } catch(err) {
      container.innerHTML = '<div class="status-msg">Failed to load routes.</div>';
    }
  }
};