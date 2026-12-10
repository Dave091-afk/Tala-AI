import jwt from "jsonwebtoken";

export function getTokenSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    const error = new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
    error.statusCode = 503;
    throw error;
  }
  return secret;
}

export function createToken(user) {
  return jwt.sign(
    { sub: String(user.id), email: user.email },
    getTokenSecret(),
    { expiresIn: "7d", issuer: "tala-ai" }
  );
}

export function readToken(req) {
  const cookieHeader = req.headers.cookie || "";
  const tokenCookie = cookieHeader.split(";").map((part) => part.trim())
    .find((part) => part.startsWith("tala_token="));
  const token = tokenCookie ? decodeURIComponent(tokenCookie.slice("tala_token=".length)) : null;
  if (!token) return null;
  try {
    return jwt.verify(token, getTokenSecret(), { issuer: "tala-ai" });
  } catch {
    return null;
  }
}

export function setAuthCookie(res, token) {
  res.setHeader("Set-Cookie", `tala_token=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`);
}

export function clearAuthCookie(res) {
  res.setHeader("Set-Cookie", "tala_token=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0");
}

export function requirePost(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed." });
    return false;
  }
  return true;
}

export function handleError(res, error) {
  console.error("Tala API error:", error);
  const status = Number(error.statusCode) || 500;
  return res.status(status).json({
    error: status === 500 ? "Something went wrong. Please try again." : error.message
  });
}
