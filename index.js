const express = require("express");
const app = express();
const config = require("./config.js");
const request = require("request");
const fs = require("fs");
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.send("API Weather!");
});

app.get("/city=:id", (req, res) => {
  const cityId = req.params.id;
  console.log(cityId);
  var url = `https://api.tomorrow.io/v4/weather/forecast?location=${cityId}&apikey=${config.apiKey}`;
  request.get(
    {
      url: url,
      json: true,
      headers: { "User-Agent": "request" },
    },
    (err, response, data) => {
      if (err || response.statusCode !== 200) {
        return res.status(500).send("Error occurred while fetching data");
      }
      // Data is successfully parsed as a JSON object:
      fs.writeFile(`${cityId}.json`, JSON.stringify(data), (err) => {
        if (err) return res.status(500).send("Error writing file");

        res.redirect(`/view?city=${cityId}`);
      });
    }
  );
});

// Serve HTML page with stock data
app.get("/view", (req, res) => {
  res.sendFile(path.join(__dirname, "/public/index.html"));
});

// Serve stock data as JSON for frontend to fetch
app.get("/data/:city", (req, res) => {
  const city = req.params.city;
  const filePath = path.join(__dirname, `${city}.json`);
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return res.status(404).send("Data not found");
    }
    res.json(JSON.parse(data));
  });
});

app.listen(config.port, () => {
  console.log(`Finances REST API listening at http://localhost:${config.port}`);
});
