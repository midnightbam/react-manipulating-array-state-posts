
import "./App.css";
import Posts from "./components/Posts";
import { postData } from "./raw-data/post-data";


function App() {
  return (
    <div className="App">
      <Posts initialPosts={postData} />
    </div>
  );
}

export default App;
