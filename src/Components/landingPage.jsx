import React from 'react'
import '../App.css'
import { useNavigate } from 'react-router-dom'
const landingPage = () => {
    const navigate = useNavigate();

    let gotoLogin = () => {
        navigate('/login');

    }
    let gotosignUp = () => {
        navigate('/signup');
    }

  return (
    <div id='container' >
      <div className='flex flex-col gap-10' style={{padding:'20px'}}>
        <div className='flex flex-col justify-between gap-3'>
        <h1 id='heading'>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      </div>
      <div style={{display:'flex',justifyContent:'center',flexDirection:'column',gap:'10px'}}>
        <button onClick={gotosignUp} style={{color:'#FFFFFF',border:'none'}}><b>Create Account</b></button>
      <button onClick={gotoLogin} style={{color:'#1D2226',border:'none',background:'#6C25FF4B 0% 0% no-repeat padding-box'}}><b>Already registered? Login</b></button>
      </div>
      </div>
    </div>
  )
}

export default landingPage
