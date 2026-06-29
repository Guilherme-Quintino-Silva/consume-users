import type { User } from "../types";

const API_URL = "https://jsonplaceholder.typicode.com/users";

/**
 * Busca a lista de usuários na API pública do JsonPlaceholder.
 *
 * @returns Uma promessa com o array de usuários retornado pela API.
 * @throws {Error} Quando a resposta da requisição não for bem-sucedida.
 */
export async function getUsers(): Promise<User[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Não foi possível carregar os usuários.");
  }

  return response.json() as Promise<User[]>;
}
