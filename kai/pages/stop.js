Pages.stop = {
  softRightText: "Search",

  render(container) {
    document.getElementById("sub-title").textContent = "Search Stops";
    container.innerHTML = `
      <input type="text" id="stop-search-input" class="focusable" tabIndex="0" placeholder="Type station name...">
      <div id="stop-results"></div>
    `;
  },

  async onSoftRight() {
    const input = document.getElementById("stop-search-input");
    if (!input || !input.value.trim()) return;

    const results = document.getElementById("stop-results");
    results.innerHTML = '<div class="status-msg">Searching...</div>';

    try {
      const res = await StopsService.search(input.value.trim());
      results.innerHTML = "";
      if(res.data.length === 0) {
        results.innerHTML = '<div class="status-msg">No stops found.</div>';
        return;
      }

      res.data.forEach(s => {
        const el = Utils.createElement("div", "focusable", `
          <span class="item-title">${s.attributes.name}</span>
          <span class="subtext">${s.attributes.address || "MBTA Station"}</span>
        `, { 
          "tabIndex": "0", 
          "data-action": "view-stop",
          "data-stop-id": s.id,
          "data-stop-name": s.attributes.name
        });
        results.appendChild(el);
      });
      Navigation.focusCurrent();
    } catch(err) {
      results.innerHTML = '<div class="status-msg">Search failed.</div>';
    }
  }
};

Pages.stopDetails = {
  softRightText: "Fav",

  async render(container, params) {
    this.params = params;
    document.getElementById("sub-title").textContent = params.stopName || "Arrivals";
    container.innerHTML = '<div class="status-msg">Loading predictions...</div>';

    this.softRightText = Favorites.isFav(params.stopId) ? "Unfav" : "Fav";
    Navigation.updateSoftkeys();

    try {
      const res = await PredictionsService.getForStop(params.stopId);
      container.innerHTML = "";

      if (!res.data || res.data.length === 0) {
        container.innerHTML = '<div class="status-msg">No upcoming predictions.</div>';
        return;
      }

      res.data.forEach(p => {
        const timeStr = p.attributes.arrival_time || p.attributes.departure_time;
        const displayTime = Utils.formatMinutes(timeStr);
        const el = Utils.createElement("div", "focusable", `
          <span class="item-title">${displayTime}</span>
          <span class="subtext">Status: ${p.attributes.status || "On Time"}</span>
        `, { "tabIndex": "0" });
        container.appendChild(el);
      });
      Navigation.focusCurrent();
    } catch(err) {
      container.innerHTML = '<div class="status-msg">Error loading predictions.</div>';
    }
  },

  onSoftRight() {
    if (this.params && this.params.stopId) {
      Favorites.toggle(this.params.stopId, this.params.stopName);
      this.softRightText = Favorites.isFav(this.params.stopId) ? "Unfav" : "Fav";
      Navigation.updateSoftkeys();
    }
  }
};