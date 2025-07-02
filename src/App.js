import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar/index";
import PostsList from "./components/PostsList/index";
import Modal from "./components/Modal/index";

function App() {
  let [showModal,setShowModal]=useState(false);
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
      <Navbar setShowModal={setShowModal}/>

      <PostsList posts={posts}/>

      {/* <Modal>
        <h2>Zoom class is available now</h2>
        <p>feel free to <a href="">join</a> here</p>
      </Modal> */}

      {showModal && <Modal danger={false}>
        <h2>Terms and Conditions</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eum veritatis reiciendis laboriosam quidem fugiat laborum sapiente explicabo possimus earum!
        </p>
        <button onClick={()=>setShowModal(false)}>close</button>
      </Modal>

      }
      </>
  );
}

export default App;
