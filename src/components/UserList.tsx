import { useEffect, useState } from "react";
import type { User } from "../types";
import { getUsers } from "../services/userService";
import Feedback from "./feedback/Feedback";

/**
 * Componente funcional responsável por buscar e exibir a lista de usuários.
 *
 * No efeito de montagem, o componente dispara a busca na API pública do
 * JsonPlaceholder, controla o estado de carregamento e exibe uma mensagem de
 * erro caso a operação falhe. Quando os dados chegam, eles são armazenados em
 * `users` e renderizados em uma lista com o nome de cada usuário.
 *
 * @returns Um elemento React contendo o título da seção, o estado de carregamento
 * ou erro e a lista de usuários quando a requisição for concluída.
 */
function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const carregarUsuarios = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch {
        setError("Ops, tivemos um problema ao carregar os usuários.");
      } finally {
        setLoading(false);
      }
    };

    carregarUsuarios();
  }, []);

  return (
    <div>
      <h1>Lista de Usuários</h1>

      {error ? (
        <Feedback message={error} type="error" />
      ) : loading ? (
        <p>Carregando usuários...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;
