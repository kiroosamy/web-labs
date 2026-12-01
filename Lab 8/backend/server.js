const express = require("express");
const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// In-memory storage
let posts = [];
let nextId = 1;

// POST /posts - Create a new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Both title and content are required." });
  }

  const post = {
    id: nextId++,
    title,
    content,
    comments: [],
  };
  

  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.status(201).json(post);
});

// GET /posts - Retrieve all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id - Retrieve a single post by ID
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.json(post);
});

let nextCommentId = 1;

// POST /posts/:id/comments - Add a comment to a specific post
app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Comment text is required." });
  }

  const comment = {
    id: nextCommentId++,
    text,
  };

  post.comments.push(comment);
  res.status(201).json(comment);
});

// GET /posts/:id/comments - Retrieve all comments for a specific post
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.json(post.comments);
});

// PUT /posts/:id - Update an existing post
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;

  res.json(post);
});

// DELETE /posts/:id - Delete a post
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  res.json({ message: "Post deleted", post: deletedPost });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});