const dotenv = require("dotenv");
dotenv.config();

module.exports = {
  port: process.env.PORT || 30000,
  apiKey: process.env.API_KEY || "",
};
// console.log(process.env);
