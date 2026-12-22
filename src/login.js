export function login(password) {
  if (password === "secret") return 200;
  return 401;
}
