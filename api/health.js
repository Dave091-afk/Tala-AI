export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    service: "Tala AI API",
    status: "healthy",
    timestamp: new Date().toISOString()
  });
}
