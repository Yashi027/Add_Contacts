import { useState } from 'react'
import './App.css'
import Header from './Header'
import Addcontact from './Addcontact'
import Contactlist from './Contactlist'
import uuid4 from 'uuid4'
import { useEffect } from 'react'

function App() {
  const localStorageKey = "contact"
  const [contact, setContact] = useState(() => {
    return JSON.parse(localStorage.getItem(localStorageKey)) || []
  } )
  

  useEffect(() => {
   localStorage.setItem(localStorageKey, JSON.stringify(contact))
  }, [contact]);

  const addContact = (data) =>{
     setContact([...contact,{id: uuid4(), data}])
  }

  const removeContact = (id) =>{
      const updatedList = contact.filter((val) =>{
        return val.id != id;
      })
      setContact(updatedList)
  }

  return (
    <>
      <Header/>
      <Addcontact addContact={addContact}/>
      <Contactlist contact={contact} removeContact={removeContact}/>
    </>
  )
}

export default App
