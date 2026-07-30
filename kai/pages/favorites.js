Pages.favorites = {
  render(container) {
    document.getElementById("sub-title").textContent = "Favorites";
    const favs = Favorites.getAll();

    container.innerHTML = "";
    if (favs.length === 0) {
      container.innerHTML = '<div class="status-msg">No saved stations.</div>';
      return;
    }

    favs.forEach(f => {
      const el = Utils.createElement("div", "focusable", `
        <span class="item-title">⭐ ${f.name}</span>
        <span class="subtext">Press SELECT to view arrivals</span>
      `, {
        "tabIndex": "0",
        "data-action": "view-stop",
        "data-stop-id": f.id,
        "data-stop-name": f.name
      });
      container.appendChild(el);
    });
  }
};