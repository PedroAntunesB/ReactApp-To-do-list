import { useContext, useRef } from "react";
import { TarefaContext } from "./context/TarefaContext";

export function InputForm() {
  const inputRef = useRef(null);
  const [tarefas, setTarefas] = useContext(TarefaContext);
  const adcionarTarefa = (nomeTarefa) => {
    const novaTarefa = {
      nome: nomeTarefa,
      isCompleted: false,
    };
    setTarefas(() => {
      return [...tarefas, novaTarefa];
    });
  };
  return (
    <>
      <input
        ref={inputRef}
        type="text"
        placeholder="Escreva o nome da Tarefa"
      />
      <button onClick={() => adcionarTarefa(inputRef.current.value)}>
        Adicionar
      </button>
    </>
  );
}
