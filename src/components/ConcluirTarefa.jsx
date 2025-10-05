import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";

export function ConcluirTarefa({ indexprop }) {
  const [tarefas, setTarefas] = useContext(TarefaContext);
  const toggleTask = (indexprop) => {
    setTarefas(
      tarefas.map((tarefa, i) =>
        indexprop === i
          ? { ...tarefa, isCompleted: !tarefa.isCompleted }
          : tarefa
      )
    );
    console.log(tarefas[indexprop]);
  };
  return <button onClick={() => toggleTask(indexprop)}>Concluida</button>;
}
