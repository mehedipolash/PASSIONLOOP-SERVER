

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.azj20jt.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    const database = client.db("Event_Hub_Db");
    const groupsCollection = database.collection("groups");
    const usersCollection = database.collection("users");
    const joinsCollection = database.collection("joins");

    // ── Group Routes ──────────────────────────────────────────

    app.get("/groups", async (req, res) => {
      const { email } = req.query;
      const query = email ? { userEmail: email } : {};
      const cursor = groupsCollection.find(query);
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post("/groups", async (req, res) => {
      const result = await groupsCollection.insertOne(req.body);
      res.send(result);
    });

    app.get("/groups/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const group = await groupsCollection.findOne({ _id: new ObjectId(id) });
        if (!group) {
          return res.status(404).send({ message: "Group not found" });
        }
        res.send(group);
      } catch (err) {
        res.status(400).send({ message: "Invalid ID format", error: err.message });
      }
    });

    app.delete("/groups/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const result = await groupsCollection.deleteOne({ _id: new ObjectId(id) });
        res.send(result);
      } catch (err) {
        res.status(400).send({ message: "Invalid ID", error: err.message });
      }
    });

    app.put("/groups/:id", async (req, res) => {
      const { id } = req.params;
      const updatedData = req.body;
      try {
        const result = await groupsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updatedData }
        );
        res.send(result);
      } catch (err) {
        res.status(400).send({ message: "Invalid ID", error: err.message });
      }
    });

    // ── Join Routes ───────────────────────────────────────────

    // GET /joins?email=user@example.com - for MyJoinedGroups page
    app.get("/joins", async (req, res) => {
      const { email } = req.query;
      const query = email ? { userEmail: email } : {};
      const result = await joinsCollection.find(query).toArray();
      res.send(result);
    });

    app.post("/joins", async (req, res) => {
      const joinData = req.body;
      try {
        const existing = await joinsCollection.findOne({
          groupId: joinData.groupId,
          userEmail: joinData.userEmail,
        });
        if (existing) {
          return res.send({ message: "You have already joined this group." });
        }
        const result = await joinsCollection.insertOne(joinData);
        res.send(result);
      } catch (err) {
        res.status(500).send({ message: "Failed to join group", error: err.message });
      }
    });

    // ✅ FIXED: DELETE /joins/:id - allows user to leave a group
    app.delete("/joins/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const result = await joinsCollection.deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 0) {
          return res.status(404).send({ message: "Join record not found" });
        }
        res.send(result);
      } catch (err) {
        res.status(400).send({ message: "Invalid ID", error: err.message });
      }
    });

    // ── User Routes ───────────────────────────────────────────

    app.get("/users", async (req, res) => {
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post("/users", async (req, res) => {
      const user = req.body;
      const query = { email: user.email };
      const existingUser = await usersCollection.findOne(query);

      if (existingUser) {
        const result = await usersCollection.updateOne(
          query,
          { $set: { lastSignInTime: user.lastSignInTime } }
        );
        return res.send({
          message: "User updated",
          acknowledged: true,
          insertedId: existingUser._id,
        });
      }

      const result = await usersCollection.insertOne(user);
      res.send(result);
    });

    console.log("✅ Successfully connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`🚀 Server is listening on port ${port}`);
});