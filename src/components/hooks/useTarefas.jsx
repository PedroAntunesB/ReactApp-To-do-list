import { useState } from "react";

export function useTarefas(arr = []) {
  const [tarefas, setTarefas] = useState(arr);

  const toggleTask = (indexprop) => {
    setTarefas(
      tarefas.map((tarefa, i) =>
        indexprop === i
          ? { ...tarefa, isCompleted: !tarefa.isCompleted }
          : tarefa
      )
    );
  };

  const adicionarTarefa = (nomeTarefa) => {
    const novaTarefa = {
      nome: nomeTarefa,
      isCompleted: false,
    };
    setTarefas(() => {
      return [...tarefas, novaTarefa];
    });
  };

  return { tarefas, setTarefas, adicionarTarefa, toggleTask };
}
