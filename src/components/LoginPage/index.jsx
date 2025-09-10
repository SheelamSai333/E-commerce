import './index.css'
import { useState } from 'react'
import { useNavigate,Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
// import { useNavigate } from 'react-router-dom';
function LoginPage(){
    // const navigate = useNavigate();
    const[username,setUserName] = useState('');
    const[password,setPassword] = useState('');
    const[showPassword,setShowPassword] = useState(false)
    const[showErrMsg,setShowErrMsg] = useState(false);
    const[errMsg,setErrMssg] = useState('')
    const isFormFilled = username.trim() !== '' && password.trim() !== '';
    const navigate = useNavigate() ;

    function handleUserName(e){
        setUserName(e.target.value)
    }
    function handlePassword(e){
        setPassword(e.target.value)
    }
   const onSubmitSuccesfull = jwtToken => {
    Cookies.set('jwt_token',jwtToken)
    navigate('/home')
   }
   const onSubmitFailur = errmsg =>{
    setShowErrMsg(true)
    setErrMssg(errmsg)
   }
//    const jwtToken = Cookies.get('jwt_token')
//    if(jwtToken===undefined){
//         return <Navigate to="/"/>
//    }
    const submitForm = async (event)=>{
        event.preventDefault();
        const userDeatails = {username,password};
        const url = "https://apis.ccbp.in/login";
        const options = {
            method : 'POST',
            body : JSON.stringify(userDeatails)
        }
        const response = await fetch(url,options)
        const data = await response.json();
        if(response.ok===true){
            onSubmitSuccesfull(data.jwt_token);
        }
        else{
            onSubmitFailur(data.error_msg)
        }
    }

    return(
        <div className='Container'>
            <div className='card'>
                <img src='https://res.cloudinary.com/dquu2hthg/image/upload/v1752314384/Logo_2_qlvasi.svg' className='image'/>
                <form onSubmit={submitForm}>
                    <div className='inputs'>
                    <p className='para'>UserName</p>
                    <input className='inputbar' type='text' value={username} onChange={handleUserName} require/>
                    <p className='para'>Password</p>
                    <input className='inputbar' type={showPassword?'text':'password'} value={password} onChange={handlePassword} require/>
                    <div>
                        <label className='sp'>
                        <input
                            type="checkbox"
                            onChange={() => setShowPassword(!showPassword)}
                            className='checkbox'
                        />
                               Show Password
                    </label>
                    </div>
                    
                </div>
                <button type='submit' className={`button ${isFormFilled ? 'button-active' : 'button-inactive'}`}
                        disabled={!isFormFilled}

               >Login</button>
               {showErrMsg && <p className='error-msg'>{errMsg}</p>}
                </form>
            </div>
        </div>
    )
}
 export default LoginPage