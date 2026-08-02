window.Pages = {};

window.App = {
  init() {
    Navigation.init();
    Navigation.navigate("home");
  },

  handleAction(action, data) {
    switch (action) {
      case "nav-home": Navigation.navigate("home"); break;
      case "nav-routes": Navigation.navigate("route"); break;
      case "nav-search": Navigation.navigate("stop"); break;
      case "nav-favorites": Navigation.navigate("favorites"); break;
      case "nav-nearby": Navigation.navigate("nearby"); break;
      case "nav-alerts": Navigation.navigate("alerts"); break;
      case "nav-settings": Navigation.navigate("settings"); break;
      case "view-stop": 
        Navigation.navigate("stopDetails", { stopId: data.stopId, stopName: data.stopName });
        break;
    }
  }
};

document.addEventListener("DOMContentLoaded", () => window.App.init());

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
}