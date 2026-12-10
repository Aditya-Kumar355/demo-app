const assert = require("assert");
const app = require("./index");

assert.strictEqual(typeof app, "function", "Express app should be a function");
console.log("All tests passed!");
