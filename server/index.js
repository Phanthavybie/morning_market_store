const morgan = require("morgan");
const express = require("express");
const cors = require("cors");
const { readdirSync } = require("fs");
const path = require("path");
require("dotenv").config();
const app = express();

const PORT = process.env.SERVER_PORT || 8000;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

const routesPath = path.join(__dirname, "routes");
readdirSync(routesPath).forEach((files) => {
  app.use("/api", require(`./routes/${files}`));
});

app.listen(PORT, () => console.log(`server is runing on port ${PORT}`));
