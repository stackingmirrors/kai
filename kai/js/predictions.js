const PredictionsService = {
  async getForStop(stopId) {
    return await API.fetch(`/predictions?filter[stop]=${stopId}&include=route,trip&page[limit]=8`);
  }
};