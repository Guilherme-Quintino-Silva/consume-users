import "./Feedback.scss";

/**
 * Componente de feedback visual usado para exibir mensagens de sucesso ou erro.
 *
 * Recebe uma mensagem e um tipo de aparência, e renderiza uma mensagem
 * estilizada para informar o estado da operação ao usuário.
 *
 * @param message - Texto exibido na mensagem de feedback.
 * @param type - Tipo visual da mensagem, que define a aparência do componente.
 * @returns Um elemento de UI com a mensagem formatada conforme o tipo informado.
 */
function Feedback({ message, type }: { message: string; type: "success" | "error" }) {
  return <div className={`feedback ${type}`}>{message}</div>;
}

export default Feedback;