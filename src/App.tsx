import "./App.css";
import { Button } from "./components/ui/button";

function App() {
  return (
    <main>
      <h1 className="text-xl underline bg-red-600">Hello, Tauri.</h1>
      <Button>Press Me!</Button>
    </main>
  );
}

export default App;
