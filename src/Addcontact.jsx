import React from 'react'
import { useState } from 'react'

function Addcontact({addContact}) {
    const [contactData, setContactData] = useState({name:"",email:""})

    const handler=(e) =>{
        if(e.target.name == "name"){
            setContactData({...contactData, name: e.target.value})
        }else if(e.target.name === "email"){
            setContactData({...contactData,email: e.target.value})
        }
    }

    function handleAdd(e){
        if(contactData.name == '' || contactData.email == "")
        {
            return alert("All fields are required");
        }
        addContact(contactData)
        setContactData({name:"", email:""})
        
    }
  return (
    <div>
        <h3>Add Contacts</h3>
        <form >
           <label for="name">Name:</label>
           <br />
           <input type="text" placeholder='Enter your name' name='name' value={contactData.name} onChange={handler} />
           <br />
           <label for="email">Email:</label>
           <br />
           <input type="email" placeholder='Enter your email' name='email' value ={contactData.email} onChange={handler} />
        </form>
        <button className='btn' onClick={handleAdd}>Add Contact</button>
    </div>

  )
}

export default Addcontact