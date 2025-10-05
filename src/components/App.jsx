import { List } from "./List";
import { InputForm } from "./InputForm";
import { TarefaProvider } from "./provider/TarefaProvider";
import "../styles/App.css";
function App() {
  return (
    <TarefaProvider>
      <List />
      <InputForm />
    </TarefaProvider>
  );
}

export default App;
