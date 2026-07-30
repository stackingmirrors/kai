const RoutesService = {
  async getSubwayAndRail() {
    return await API.fetch("/routes?filter[type]=0,1,2");
  }
};