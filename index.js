// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const app = express();
// const port = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb"); // ✅ ObjectId added

// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.azj20jt.mongodb.net/?appName=Cluster0`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// async function run() {
//   try {
//     await client.connect();

//     const database = client.db("Event_Hub_Db");
//     const groupsCollection = database.collection("groups");
//     const usersCollection = database.collection("users");
//     const joinsCollection = database.collection("joins"); // ✅ joinsCollection added

//     // ── Group Routes ──────────────────────────────────────────

//     app.get("/groups", async (req, res) => {
//       const cursor = groupsCollection.find();
//       const result = await cursor.toArray();
//       res.send(result);
//     });

//     app.post("/groups", async (req, res) => {
//       const result = await groupsCollection.insertOne(req.body);
//       res.send(result);
//     });

//     // ✅ Fixed: ObjectId imported + try/catch for invalid id
//     app.get("/groups/:id", async (req, res) => {
//       const { id } = req.params;
//       try {
//         const group = await groupsCollection.findOne({
//           _id: new ObjectId(id),
//         });
//         if (!group) {
//           return res.status(404).send({ message: "Group not found" });
//         }
//         res.send(group);
//       } catch (err) {
//         res
//           .status(400)
//           .send({ message: "Invalid ID format", error: err.message });
//       }
//     });

//     // ── Join Routes ───────────────────────────────────────────

//     // ✅ Fixed: joinsCollection now defined above
//     app.post("/joins", async (req, res) => {
//       const joinData = req.body;
//       try {
//         const existing = await joinsCollection.findOne({
//           groupId: joinData.groupId,
//           userEmail: joinData.userEmail,
//         });

//         if (existing) {
//           return res.send({ message: "You have already joined this group." });
//         }

//         const result = await joinsCollection.insertOne(joinData);
//         res.send(result);
//       } catch (err) {
//         res
//           .status(500)
//           .send({ message: "Failed to join group", error: err.message });
//       }
//     });

//     // ── User Routes ───────────────────────────────────────────

//     app.get("/users", async (req, res) => {
//       const cursor = usersCollection.find();
//       const result = await cursor.toArray();
//       res.send(result);
//     });

//     app.post("/users", async (req, res) => {
//       const user = req.body;
//       const existingUser = await usersCollection.findOne({ email: user.email });

//       if (existingUser) {
//         await usersCollection.updateOne(
//           { email: user.email },
//           { $set: { lastSignInTime: user.lastSignInTime } },
//         );
//         return res.send({ message: "User already exists", insertedId: null });
//       }

//       const result = await usersCollection.insertOne(user);
//       res.send(result);
//     });

//     // ✅ GET groups by user email
//     app.get("/groups", async (req, res) => {
//       const { email } = req.query;
//       const query = email ? { userEmail: email } : {};
//       const cursor = groupsCollection.find(query);
//       const result = await cursor.toArray();
//       res.send(result);
//     });

//     // ✅ DELETE group by id
//     app.delete("/groups/:id", async (req, res) => {
//       const { id } = req.params;
//       try {
//         const result = await groupsCollection.deleteOne({
//           _id: new ObjectId(id),
//         });
//         res.send(result);
//       } catch (err) {
//         res.status(400).send({ message: "Invalid ID", error: err.message });
//       }
//     });

//     await client.db("admin").command({ ping: 1 });
//     console.log(
//       "Pinged your deployment. You successfully connected to MongoDB!",
//     );
//   } finally {
//     // await client.close();
//   }
// }
// run().catch(console.dir);

// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });

// app.listen(port, () => {
//   console.log(`Server is listening on port ${port}`);
// });

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const port = process.env.PORT || 3000;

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
    await client.connect();

    const database = client.db("Event_Hub_Db");
    const groupsCollection = database.collection("groups");
    const usersCollection = database.collection("users");
    const joinsCollection = database.collection("joins");

    // ── Group Routes ──────────────────────────────────────────

    // ✅ Single GET /groups — handles both all groups and filter by email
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
        res
          .status(400)
          .send({ message: "Invalid ID format", error: err.message });
      }
    });

    app.delete("/groups/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const result = await groupsCollection.deleteOne({
          _id: new ObjectId(id),
        });
        res.send(result);
      } catch (err) {
        res.status(400).send({ message: "Invalid ID", error: err.message });
      }
    });

    // ── Join Routes ───────────────────────────────────────────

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
        res
          .status(500)
          .send({ message: "Failed to join group", error: err.message });
      }
    });

    app.put("/groups/:id", async (req, res) => {
      const { id } = req.params;
      const updatedData = req.body;
      try {
        const result = await groupsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updatedData },
        );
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
      const existingUser = await usersCollection.findOne({ email: user.email });
      if (existingUser) {
        await usersCollection.updateOne(
          { email: user.email },
          { $set: { lastSignInTime: user.lastSignInTime } },
        );
        return res.send({ message: "User already exists", insertedId: null });
      }
      const result = await usersCollection.insertOne(user);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
