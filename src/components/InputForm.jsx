import { useContext, useRef } from "react";
import { TarefaContext } from "./context/TarefaContext";

export function InputForm() {
  const inputRef = useRef(null);
  const { adicionarTarefa } = useContext(TarefaContext);
  return (
    <>
      <input
        ref={inputRef}
        type="text"
        placeholder="Escreva o nome da Tarefa"
      />
      <button onClick={() => adicionarTarefa(inputRef.current.value)}>
        Adicionar
      </button>
    </>
  );
}
