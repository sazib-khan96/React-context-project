import React, { useContext, useState } from 'react';
import { UserContext } from '../../Context/UserContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router';
import { Eye,EyeOff  } from 'lucide-react';

const Login = () => {
 const [password,setPassword] = useState(false)
  const {signInwithEmail} = useContext(UserContext)
  const hadleLogin = (e) => {
   e.preventDefault()
   const email = e.target.email.value
   const password = e.target.password.value

     signInwithEmail(email,password)
     .then((result) => {
      console.log(result)
        toast.success('Login Successfull')
      e.target.reset()
     })
     .catch(error => {
      console.log(error)
     })
  }

  const showPasswordHandle = () => {
    setPassword(!password)
  }
 
  const paswordReset = () => {
       console.log('reset')
  }
    return (
         <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-5xl font-bold">LogIn now!</h1>
            <form onSubmit={hadleLogin}>
              <fieldset className="fieldset">
                {/* Email  */}
              <label className="label">Email</label>
              <input type="email" name='email' className="input" placeholder="Email" />
            {/* Password  */}
              <div className='relative'>
                <label className="label">Password</label>
              <input type={password ? "text" : "password"}
                 name='password'
                 className="input"
                 placeholder="Password" />
                 <button type='button' onClick={ showPasswordHandle} className='absolute top-7 right-5'>{password ?<EyeOff />  :<Eye></Eye> }</button>
              
              </div>
              {/* forget password  */}
              <div>
                <a onClick={paswordReset} className="link link-hover">Forgot password?</a>
              </div>
              {/* btn  */}
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
            <p>Are you new here? Please <Link to='/regestration' className='text-blue-500 underline'>Regestrer</Link></p>
            </form>
          </div>
          <ToastContainer></ToastContainer>
        </div>
    );
};

export default Login;