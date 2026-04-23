    import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data);
    navigate("/home");
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Email"
          {...register("email", { required: "Email is required" })}
        />
        <p>{errors.email?.message}</p>

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: "Password is required" })}
        />
        <p>{errors.password?.message}</p>

        <button type="submit">Login</button>
      </form>

      <Link to="/register">Go to Register</Link>
    </div>
  );
}

export default Login;