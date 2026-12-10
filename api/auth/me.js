import { getDb } from "../_lib/db.js";
import { handleError, readToken } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  try {
    const token = readToken(req);
    if (!token) return res.status(401).json({ error: "Not authenticated." });

    const db = getDb();
    const [rows] = await db.execute(
      "SELECT id, name, email, created_at FROM users WHERE id = ? LIMIT 1",
      [token.sub]
    );
    if (!rows[0]) return res.status(401).json({ error: "Account no longer exists." });
    return res.status(200).json({ user: rows[0] });
  } catch (error) {
    return handleError(res, error);
  }
}
