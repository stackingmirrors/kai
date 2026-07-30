const Favorites = {
  KEY: "mbta_fav_stops",

  getAll() {
    return JSON.parse(localStorage.getItem(this.KEY) || "[]");
  },

  isFav(id) {
    return this.getAll().some(item => item.id === id);
  },

  toggle(id, name) {
    let list = this.getAll();
    const exists = list.some(item => item.id === id);
    if (exists) {
      list = list.filter(item => item.id !== id);
    } else {
      list.push({ id, name });
    }
    localStorage.setItem(this.KEY, JSON.stringify(list));
  }
};