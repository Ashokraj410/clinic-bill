import React, {  useState } from 'react'
import './Login.css'

const Login = () => {

    const [username,setUsername]=useState('');
    const [password,setPassword]=useState('');  
    const [errors,setErrors]=useState({username:'',password:''});
    const [toast,setToast]=useState(null);

    const handleSubmit=(e)=>{
      e.preventDefault();
      let valid=true;
      const newErrors={username:'',password:''};
      if(username.trim()===''){
        newErrors.username='Username is required';
        valid=false;
      } 
      if(password.trim()===''){
        newErrors.password='Password is required';
        valid=false;
      } 
      setErrors(newErrors);
      if(valid){
        // Proceed with form submission (e.g., API call)
        console.log('Form submitted:', { username, password });
      }



    }

    



  return (
    <div id='frm'>
        <h5 style={{textAlign:"center"}}>Login</h5>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="username">UserName</label>
                <input type="text" placeholder='UserName' value={username} onChange={(e)=>setUsername(e.target.value)}  id='username'/>
                <span>{errors.username}</span>
            </div>
            <div>
                <label htmlFor="password">Password</label>
                <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} id='password'/>
                <span>{errors.password}</span>
            </div>
            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Login