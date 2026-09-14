import { Link } from "react-router";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Hello from the main page of the app!</h1>
      <p>Here are some examples of links to other pages</p>
      <nav>
        <ul>
          <li>
            <Link to="sample">Sample page</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default App;
