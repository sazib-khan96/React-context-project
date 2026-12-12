import React, { use, useContext } from 'react';


import { Link } from 'react-router';
import { Eye  } from 'lucide-react';
import { UserContext } from '../../../Context/UserContext';

const Login = () => {
  const {userLogin,signOutUser,user} = useContext(UserContext)

  const userLoginHandle = (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    userLogin(email,password)
    .then( result => {
      console.log(result.user)
    })
    .catch(error => {
      console.log(error)
    })
  }

    return (
         <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-5xl font-bold">LogIn now!</h1>
            <form onSubmit={userLoginHandle}>
              <fieldset className="fieldset">
                {/* Email  */}
              <label className="label">Email</label>
              <input type="email"
               name='email' 
               className="input" 
               placeholder="Email" />
            {/* Password  */}
              <div className='relative'>
                <label className="label">Password</label>
              <input type='password'
                 name='password'
                 className="input"
                 placeholder="Password" />
                 <button type='button'  className='absolute top-7 right-5'><Eye></Eye> </button>
              
              </div>
              {/* forget password  */}
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              {/* btn  */}
               
               
                   <button type='submit' className="btn btn-neutral mt-4">Log In</button> 
             
               
            
            </fieldset>
            <p>Are you new here? Please <Link to='/regestration' className='text-blue-500 underline'>Regestrer</Link></p>
            </form>
          </div>
     
        </div>
    );
};

export default Login;