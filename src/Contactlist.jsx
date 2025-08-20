import React from 'react'

function Contactlist({contact , removeContact}) {

  const contlist = contact.map((val) => {
   return(
     <div className="acont">
      <div>{val.data.name}</div>
      <div>{val.data.email}</div>
      <span onClick={() => removeContact(val.id)}>❌</span>
     </div>
   )
  })

  return (
   <>
    <div className='heading'>Contactlist</div>
    <div>{contlist}</div>
    </>
  )
}

export default Contactlist