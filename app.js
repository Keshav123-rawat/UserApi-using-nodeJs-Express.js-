const express = require("express");
const app = express();
app.use(express.json());

// Logging Middleware
app.use((req, res, next) => {
  res.on("finish", () => {
    console.log(`${req.method} ${req.url} ${res.statusCode}`);
  });

  next();
});

// Validation Middleware
const validateUser = (req, res, next) => {
  const { id, firstName, lastName, hobby } = req.body;

  if (!id || !firstName || !lastName || !hobby) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  next();
};

// In-memory users data
let users = [
  {
    id: "1",
    firstName: "Anshika",
    lastName: "Agarwal",
    hobby: "Teaching",
  },
  {
    id: "2",
    firstName: "Rahul",
    lastName: "Sharma",
    hobby: "Reading",
  },
];

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to User API");
});

// Get all users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

// Get user by ID
app.get("/users/:id", (req, res) => {
  const id = req.params.id;

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json(user);
});

// Add a new user
app.post("/user", validateUser, (req, res) => {
  console.log(req.body); // Debugging

  // Get user data from request body
  const newUser = req.body;

  // Add new user to in-memory array
  users.push(newUser);

  console.log(users);

  res.status(201).json({
    message: "User added successfully",
    user: newUser,
  });
});

// Update user by ID
app.put("/user/:id", validateUser, (req, res) => {
  const id = req.params.id;

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  user.firstName = req.body.firstName;
  user.lastName = req.body.lastName;
  user.hobby = req.body.hobby;

  res.status(200).json({
    message: "User updated successfully",
    user: user,
  });
});

// Delete user by ID
app.delete("/user/:id", (req, res) => {
  const id = req.params.id;

  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const deletedUser = users.splice(userIndex, 1);

  res.status(200).json({
    message: "User deleted successfully",
    user: deletedUser[0],
  });
});

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
