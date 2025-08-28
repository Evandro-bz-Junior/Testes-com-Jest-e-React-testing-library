export async function getUser() {
  // Em app real seria algo como:
  // return fetch("/api/user").then(res => res.json());
  return { name: "Usuário Real" };
}