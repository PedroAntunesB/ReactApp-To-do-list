import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";

export function ConcluirTarefa({ indexprop }) {
  const { toggleTask } = useContext(TarefaContext);
  return <button onClick={() => toggleTask(indexprop)}>Concluida</button>;
}
