let express = require("express");
let path = require("path");
let fs = require("fs");
let MongoClient = require("mongodb").MongoClient;
let bodyParser = require("body-parser");

let app = express();

app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);
app.use(bodyParser.json());

// Serve index.html
app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Serve profile picture
app.get("/profile-picture", function (req, res) {
  let img = fs.readFileSync(path.join(__dirname, "images/profile-1.jpg"));
  res.writeHead(200, { "Content-Type": "image/jpg" });
  res.end(img, "binary");
});

// Local Mongo URL
let mongoUrlLocal = "mongodb://admin:password@127.0.0.1:27017";

// Database name
let databaseName = "my-db";

// ---------------------- UPDATE PROFILE -------------------------
app.post("/update-profile", async function (req, res) {
  let userObj = req.body;
  userObj.userid = 1;

  try {
    const client = await MongoClient.connect(mongoUrlLocal);
    const db = client.db(databaseName);

    await db
      .collection("users")
      .updateOne({ userid: 1 }, { $set: userObj }, { upsert: true });

    await client.close();
    res.send(userObj);
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).send({ error: "Database error" });
  }
});

// ---------------------- GET PROFILE -----------------------------
app.get("/get-profile", async function (req, res) {
  try {
    const client = await MongoClient.connect(mongoUrlLocal);
    const db = client.db(databaseName);

    const result = await db.collection("users").findOne({ userid: 1 });

    await client.close();
    res.send(result ? result : {});
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).send({ error: "Database error" });
  }
});

// ---------------------- START SERVER ----------------------------
app.listen(3000, function () {
  console.log("app listening on port 3000!");
});
