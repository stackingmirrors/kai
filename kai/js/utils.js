const Utils = {
  formatMinutes(timeString) {
    if (!timeString) return "Approaching";
    const diffMs = new Date(timeString) - new Date();
    const mins = Math.max(0, Math.floor(diffMs / 60000));
    return mins === 0 ? "NOW" : `${mins} min`;
  },

  createElement(tag, className, innerHTML, attributes = {}) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    Object.keys(attributes).forEach(key => el.setAttribute(key, attributes[key]));
    return el;
  }
};