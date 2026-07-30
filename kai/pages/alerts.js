Pages.alerts = {
  async render(container) {
    document.getElementById("sub-title").textContent = "Service Alerts";
    container.innerHTML = '<div class="status-msg">Loading alerts...</div>';

    try {
      const res = await API.fetch("/alerts?filter[activity]=BOARD,EXIT,RIDE&page[limit]=6");
      container.innerHTML = "";

      if (!res.data || res.data.length === 0) {
        container.innerHTML = '<div class="status-msg">No active service alerts.</div>';
        return;
      }

      res.data.forEach(a => {
        const el = Utils.createElement("div", "focusable", `
          <span class="item-title">${a.attributes.header}</span>
          <span class="subtext">${a.attributes.lifecycle || "Active"}</span>
        `, { "tabIndex": "0" });
        container.appendChild(el);
      });
      Navigation.focusCurrent();
    } catch(err) {
      container.innerHTML = '<div class="status-msg">Failed to load alerts.</div>';
    }
  }
};