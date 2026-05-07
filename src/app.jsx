import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function App() {
  const { darkTheme, toggleTheme } =
    useContext(ThemeContext);

  const styles = {
    backgroundColor: darkTheme ? "black" : "white",
    color: darkTheme ? "white" : "black",
    height: "100vh",
    textAlign: "center",
    paddingTop: "50px",
  };

  return (
    <div style={styles}>
      <h1>
        {darkTheme ? "Dark Theme" : "Light Theme"}
      </h1>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;