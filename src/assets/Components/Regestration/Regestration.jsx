
import { Link} from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { UserContext } from "../../../Context/UserContext";
import { use, useContext } from "react";


const Regestration = () => {
const {createUser} = useContext(UserContext)

const createUserHandle = (e) =>{
  e.preventDefault()
  const email = e.target.email.value
  const password = e.target.password.value
  createUser(email,password)
  .then(result => {
    console.log(result.user)
  })
  .catch(error => {
    console.log(error)
  })
}



  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Regestration now!</h1>
       <form onSubmit={createUserHandle}>
         <fieldset className="fieldset">
          {/* email field  */}
          <label className="label">Email</label>
          <input type="email" name="email" className="input" placeholder="Email" />
          {/* password field  */}
         <div className="relative">
           <label className="label">Password</label>
          <input type='password'
          name="password" 
          className="input"
           placeholder="Password" />
          <button type="button" className="absolute top-6 right-5"><Eye></Eye></button>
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
      
    </div>
  );
};

export default Regestration;
