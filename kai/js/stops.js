const StopsService = {
  async search(query) {
    return await API.fetch(`/stops?filter[q]=${encodeURIComponent(query)}&page[limit]=10`);
  },

  async getNearby(lat, lon) {
    return await API.fetch(`/stops?filter[latitude]=${lat}&filter[longitude]=${lon}&page[limit]=10`);
  }
};