import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerSchema } from "../components/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/api";
import "../App.css";

function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerSchema)
  });

  async function onSubmit(data) {
    try {
      const response = await API.post("/api/users/register", data);

      console.log(data);

      alert(response.data.message);

      navigate("/login", {
        state: data
      });
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Registration failed");
      }
    }
  }
  return (
    <div className="login-container">
      <form
        className="login-form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2>Gym Owner Registration</h2>

        <input type="email" placeholder="Enter Email." {...register("email")} />
        <p className="error">{errors.email?.message}</p>

        <input type="password" placeholder="Enter Password." {...register("password")} />
        <p className="error">{errors.password?.message}</p>

        <button type="submit">Register</button>
        <p>
            Already have an account?{" "}
            <button type="button" onClick={() => navigate("/login")}>
            Login
           </button>
       </p>
      </form>
    </div>
  );
}
export default Register;