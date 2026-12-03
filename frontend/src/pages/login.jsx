
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import "../App.css";

function Login() {
  const location = useLocation();

  const [logindata, setLogindata] = useState({
    email: " ",
    password: " "
  });

  const navigate = useNavigate();

  function handlechange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  const formsubmit = async(e) => {
    e.preventDefault();
    try{
      const response = await API.post("api/users/login",logindata)
      if(response.data.success===true){
        localStorage.setItem("token",response.data.token)
        alert("login successful");
        navigate("/dashboard",{state :response.data.message})
      }
    }catch(error){
      console.log(error)
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={formsubmit}>
        <h2>Gym Management System</h2>
        <h3>Owner Login</h3>
        <input type="email" placeholder="Enter Owner Email." required name="email" onChange={handlechange}/>
        <input type="password" placeholder="Enter Password." required name="password" onChange={handlechange}/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
