import "./App.css";
import UserList from "./components/UserList";

/**
 * Componente principal da aplicação.
 *
 * Responsável por montar a estrutura inicial da interface e renderizar o
 * componente que exibe a lista de usuários.
 *
 * @returns O layout inicial da aplicação com o título e a lista de usuários.
 */
function App() {
  return (
    <>
      <h2>Bem vindo a lista de usuarios do Placeholder</h2>
      <UserList />
    </>
  );
}

export default App;
