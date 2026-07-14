const jwt = require("jsonwebtoken");

/**
 * Protects mutating routes. Requires a valid `Authorization: Bearer <token>`
 * header signed with JWT_SECRET. Read-only (GET) routes are intentionally left
 * public so a future public-facing site can consume this API directly.
 */
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Missing or malformed Authorization header." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
}

module.exports = { requireAuth };
