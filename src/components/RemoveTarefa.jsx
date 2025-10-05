import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";

export function RemoveTarefa({ index }) {
  const { removeTaskFunction } = useContext(TarefaContext);
  return <button onClick={() => removeTaskFunction(index)}>Remover</button>;
}
