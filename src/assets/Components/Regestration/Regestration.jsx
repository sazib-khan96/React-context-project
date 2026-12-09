import React, { useContext } from "react";
import { UserContext } from "../../Context/UserContext";
import { ToastContainer, toast } from 'react-toastify';
import { Link} from "react-router";

const Regestration = () => {
 const {userInfo} = useContext(UserContext)

  const passwordAuthentication = (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    userInfo(email,password)
    .then(result => {
      console.log(result)
      toast.success('Regestration Successfull')
      e.target.reset()
    })
    .catch(error => {
      console.log(error)
    })
    
  }
  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Regestration now!</h1>
       <form onSubmit={passwordAuthentication}>
         <fieldset className="fieldset">
          {/* email field  */}
          <label className="label">Email</label>
          <input type="email" name="email" className="input" placeholder="Email" />
          {/* password field  */}
         <div>
           <label className="label">Password</label>
          <input type="password" name="password" className="input" placeholder="Password" />
         </div>

          {/* trams And condition  */}
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="checkbox"  /> 
            Are you agree trams and<Link to="/condition" className="text-blue-500 underline">conditions?</Link>
          </div>
          {/* btn  */}
          <button className="btn btn-neutral mt-4">Regestration</button>
        </fieldset>
        <p>Allready have an account? Please <Link to="/login" className="text-blue-500 underline">Login</Link></p>
       </form>
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Regestration;
