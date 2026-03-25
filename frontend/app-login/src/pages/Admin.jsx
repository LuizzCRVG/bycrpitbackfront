
export default function Admin(){
   return(
    <>
    <div className='container'>
     <h1>Obrigado!</h1>
     <p>Você chegou ao fim!</p>
     <p onClick={() => navigate('/register')} style={{ cursor: 'pointer', color: 'blue' }}>Logout</p>
     </div>
     
    </>
   
   ) 
}