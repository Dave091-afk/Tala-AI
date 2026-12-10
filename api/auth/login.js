import bcrypt from "bcryptjs";
import { getDb } from "../_lib/db.js";
import { createToken, handleError, requirePost, setAuthCookie } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (!requirePost(req, res)) return;
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const db = getDb();
    const [rows] = await db.execute(
      "SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const publicUser = { id: user.id, name: user.name, email: user.email };
    setAuthCookie(res, createToken(publicUser));
    return res.status(200).json({ message: "Login successful.", user: publicUser });
  } catch (error) {
    return handleError(res, error);
  }
}
