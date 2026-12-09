import React, { useContext } from 'react';
import { UserContext } from '../../Context/UserContext';

const Login = () => {
  const {signInwithEmail} = useContext(UserContext)
  const hadleLogin = (e) => {
   e.preventDefault()
   const email = e.target.email.value
   const password = e.target.password.value
     signInwithEmail(email,password)
     .then((result) => {
      console.log(result)
      e.target.reset()
     })
     .catch(error => {
      console.log(error)
     })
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
              <label className="label">Password</label>
              <input type="password" name='password' className="input" placeholder="Password" />
              {/* forget password  */}
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              {/* btn  */}
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
            </form>
          </div>
        </div>
    );
};

export default Login;