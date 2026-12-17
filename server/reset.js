// `npm run reset`: delete saved reports so every count goes back to the
// sample numbers (the ones shown in the demo video).
const store = require("./store");
store.resetReports();
console.log("Saved reports cleared. Counts are back to the sample data.");
