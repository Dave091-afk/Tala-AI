import { clearAuthCookie, requirePost } from "../_lib/auth.js";

export default function handler(req, res) {
  if (!requirePost(req, res)) return;
  clearAuthCookie(res);
  return res.status(200).json({ message: "Logged out successfully." });
}
