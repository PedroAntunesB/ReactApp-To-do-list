import { TarefaContext } from "../context/TarefaContext";
import { useTarefas } from "../hooks/useTarefas";
export function TarefaProvider({ children }) {
  const tarefasTools = useTarefas([
    { nome: "Arrumar o Quarto", isCompleted: false },
    { nome: "Arrumar a cozinha", isCompleted: false },
  ]);
  return (
    <TarefaContext.Provider value={tarefasTools}>
      {children}
    </TarefaContext.Provider>
  );
}
