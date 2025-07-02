import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar/index";
import PostsList from "./components/PostsList/index";
import Modal from "./components/Modal/index";

function App() {
  let [posts, setPosts] = useState([
    {
      id: 1,
      title: "First post",
    },
    {
      id: 2,
      title: "Second post",
    },
    {
      id: false,
      title: "Third post",
    },
  ]);

  return (  
      <>
      <Navbar/>

      <PostsList posts={posts}/>

      <Modal>
        {/* modal content  */}
        <h2>Zoom class is available now</h2>
        <p>feel free to <a href="">join</a> here</p>
      </Modal>

      
      </>
  );
}

export default App;
