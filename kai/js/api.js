const API = {
  BASE_URL: "https://api-v3.mbta.com",

  async fetch(endpoint) {
    try {
      const response = await fetch(`${this.BASE_URL}${endpoint}`);
      if (!response.ok) throw new Error("Network error");
      return await response.json();
    } catch (err) {
      console.error("API Error:", err);
      throw err;
    }
  }
};