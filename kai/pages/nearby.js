Pages.nearby = {
  render(container) {
    document.getElementById("sub-title").textContent = "Nearby Stops";
    container.innerHTML = '<div class="status-msg">Acquiring GPS location...</div>';

    if (!navigator.geolocation) {
      container.innerHTML = '<div class="status-msg">GPS not supported on this device.</div>';
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await StopsService.getNearby(pos.coords.latitude, pos.coords.longitude);
          container.innerHTML = "";
          res.data.forEach(s => {
            const el = Utils.createElement("div", "focusable", `
              <span class="item-title">${s.attributes.name}</span>
              <span class="subtext">${s.attributes.address || "Nearby Station"}</span>
            `, {
              "tabIndex": "0",
              "data-action": "view-stop",
              "data-stop-id": s.id,
              "data-stop-name": s.attributes.name
            });
            container.appendChild(el);
          });
          Navigation.focusCurrent();
        } catch (err) {
          container.innerHTML = '<div class="status-msg">Failed to fetch nearby stops.</div>';
        }
      },
      () => {
        container.innerHTML = '<div class="status-msg">Location access denied or unavailable.</div>';
      },
      { timeout: 10000 }
    );
  }
};