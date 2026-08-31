export function validateApiKey(req: Request) {
  const apiKey = req.headers.get("x-api-key");
  const expected = process.env.PROJECTS_API_KEY;
  if (!expected || !apiKey || apiKey !== expected) {
    return false;
  }
  return true;
}
