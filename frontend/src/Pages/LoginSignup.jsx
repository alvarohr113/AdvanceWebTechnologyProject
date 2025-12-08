import React, { useState } from 'react'
import './CSS/LoginSignup.css'
const LoginSignup = () => {

  const [state, setState] = useState("login");
  const [formData, setFormData] = useState({
    username:"",
    password:"",
    email:"",
    address:"",
  })

  const changeHandler = (e) =>{
    setFormData({...formData,[e.target.name]:e.target.value})

  }
  const login = async () =>{
    console.log("ESTAS EN LOGIN", formData);
    let responseData;
    await fetch('http://localhost:4000/login',{
      method:'POST',
      headers:{
        Accept:'application/form-data',
        'Content-Type':'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response)=> response.json()).then((data)=>responseData=data)
  
    if(responseData.success)
      {
        localStorage.setItem('auth-token',responseData.token);
        console.log('Token stored:', responseData.token);
        window.location.replace("/");
      }else
      {
        alert(responseData.errors)
      }
  
  }

  const signup = async () =>{
    console.log("ESTAS EN SIGNUP", formData);
    let responseData;
    await fetch('http://localhost:4000/signup',{
      method:'POST',
      headers:{
        Accept:'application/form-data',
        'Content-Type':'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response)=> response.json()).then((data)=>responseData=data)
  
    if(responseData.success)
      {
        localStorage.setItem('auth-token',responseData.token);
        console.log('Token stored:', responseData.token);
        window.location.replace("/");
      }else
      {
        alert(responseData.errors)
      }
  
  }

  return (
    <div className='loginSignup'>
      <div className="loginsignup-container">
        <h1>{state === "login" ? "Login" : "Sign Up"}</h1>
        <div className="loginsignup-fields">
          {state==="signup"?<input name='username' value={formData.username} onChange={changeHandler} type="text" placeholder='Your name' />:<></>}
          {state==="signup"?<input name='address' value={formData.address} onChange={changeHandler} type="text" placeholder='Address' />:<></>}
          <input name='email' value={formData.email} onChange={changeHandler} type="email" placeholder='Email Address' />
          <input name='password' value={formData.password} onChange={changeHandler} type="password" placeholder='Password' />
        </div>
        <button onClick={() =>{state==="login"?login():signup()}}>Continue</button>
        {state==="signup"? <p className="loginsignup-login">Already have an account? <span onClick={()=>{setState("login")}}>Login here</span></p>
        :<p className="loginsignup-login">Create account? <span onClick={()=>{setState("signup")}}>Register here</span></p>}
        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, I agree to terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
