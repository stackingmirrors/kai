Pages.home = {
  render(container) {
    document.getElementById("sub-title").textContent = "Main Menu";
    container.className = "page";
    
    const items = [
      { title: "🚇 Browse Routes", sub: "Subway & Commuter Rail", action: "nav-routes" },
      { title: "🚏 Search Stops", sub: "Find station by name", action: "nav-search" },
      { title: "📍 Nearby Stops", sub: "Find stations via GPS", action: "nav-nearby" },
      { title: "⭐ Favorites", sub: "Saved stations", action: "nav-favorites" },
      { title: "🚨 Service Alerts", sub: "Live MBTA advisories", action: "nav-alerts" },
      { title: "⚙️ Settings", sub: "App configuration", action: "nav-settings" }
    ];

    items.forEach(i => {
      const el = Utils.createElement("div", "focusable", `
        <span class="item-title">${i.title}</span>
        <span class="subtext">${i.sub}</span>
      `, { "tabIndex": "0", "data-action": i.action });
      container.appendChild(el);
    });
  }
};