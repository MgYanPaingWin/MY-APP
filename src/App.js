import './App.css';
import Image from './assets/Grit.jpg';

function App() {
  let name="kyaw kyaw";
  return (
    <div>
    <h1>Hello {name}</h1>

    {/* absolute path  */}
    {/* <img src="http://localhost:3000/why_we_sleep.jpg" alt="" /> */}

    {/* relative path */}
    {/* <img src="/why_we_sleep.jpg" alt="" /> */}


    <img src={Image} alt="" />
    </div>
  );
}

export default App;
