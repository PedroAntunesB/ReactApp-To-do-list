import { useContext, useEffect, useRef } from "react";
import { TarefaContext } from "./context/TarefaContext";
import { RemoveTarefa } from "./RemoveTarefa";
import { ConcluirTarefa } from "./ConcluirTarefa";

export function List() {
  const { tarefas } = useContext(TarefaContext);
  const ulRef = useRef(null);
  const renderTarefas = (tarefas) => {
    return tarefas.map((tarefa, index) => (
      <li key={index}>
        {tarefa.nome} <ConcluirTarefa indexprop={index} />{" "}
        <RemoveTarefa index={index} />
      </li>
    ));
  };
  useEffect(() => {
    Array.from(ulRef.current.children).forEach((el, index) => {
      console.log(tarefas[index]);
      tarefas[index].isCompleted
        ? (el.style.color = "green")
        : (el.style.color = "red");
    });
  });
  return (
    <>
      <ul ref={ulRef}>{renderTarefas(tarefas)}</ul>
    </>
  );
}
