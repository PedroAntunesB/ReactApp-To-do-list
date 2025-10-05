import { useState } from "react";
import { TarefaContext } from "../context/TarefaContext";
export function TarefaProvider({ children }) {
  const [tarefas, setTarefas] = useState([
    { nome: "Arrumar o Quarto", isCompleted: false },
    { nome: "Arrumar a cozinha", isCompleted: false },
  ]);
  return (
    <TarefaContext.Provider value={[tarefas, setTarefas]}>
      {children}
    </TarefaContext.Provider>
  );
}
