import './App.css';
import {useState, useEffect} from 'react'
function App() {
  const [state,setState] = useState(0)
  const [timer,setTimer] = useState(0)

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json)
    .then()
  },[])

  return (
    <div>
      Count is : {timer}
      <div>
      <button onClick={()=> setState(state+1)}>Increment</button>
      </div>
    </div>
  );
}

export default App;
