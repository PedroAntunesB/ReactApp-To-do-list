import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";

export function RemoveTarefa({ index }) {
  const [tarefas, setTarefas] = useContext(TarefaContext);
  const removeTaskFunction = (index) => {
    setTarefas(tarefas.filter((tarefa, i) => i != index));
  };
  return <button onClick={() => removeTaskFunction(index)}>Remover</button>;
}
