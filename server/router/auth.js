import express from "express";
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const dummyUser = {
    email: "admin@gmail.admin",
    password: "12345"
  };

  if (email === dummyUser.email && password === dummyUser.password) {
    return res.json({ success: true, message: "Login berhasil 🎉" });
  }

  res.status(401).json({ success: false, message: "Email atau password salah!" });
});

export default router;
