import './App.css'
import AddPerson from './components/AddPerson'
import RemovePerson from './components/RemovePerson'
import CustomizedTable from './components/CustomizedTable'
import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [people, setPeople] = useState([]);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users', {
        headers: {
          "Cache-Control": "no-cache",
          "Content-Type": "application/x-www-form-urlencoded"
        }
      })
      .then((res) => {
        setPeople(res.data);
        console.log(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <div>
          <CustomizedTable people={people} />
          <br />
          <AddPerson setPeople={setPeople} />
          <br />
          <RemovePerson setPeople={setPeople} />
      </div>
      
    </>
  )
}

export default App
