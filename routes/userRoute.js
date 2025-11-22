import express from "express"
const router = express.Router();

import user from "../data/user.js"

router.post('/', (req, res) => {
  const { email, password } = req.body;

  const u = user.get(email);
  if (!u || u.password !== password)
    return res.status(401).json({ error: "Invalid credentials" });

  const safeUser = { ...u };
  delete safeUser.password;

  res.json({ message: "Logged in", user: safeUser });
});

export default router
