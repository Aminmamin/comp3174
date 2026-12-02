const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users`);

  if (!response.ok) {
    throw new Error(`Could not load contacts (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function getUser(id) {
  const response = await fetch(`${BASE_URL}/users/${id}`);

  if (!response.ok) {
    throw new Error(`Could not load contact ${id} (HTTP ${response.status}).`);
  }

  return response.json();
}