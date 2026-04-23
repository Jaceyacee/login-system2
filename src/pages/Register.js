import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);
    navigate("/setup");
  };

  return (
    <div>
      <h2>Register</h2>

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

        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword", {
            validate: (value) =>
              value === password || "Passwords do not match",
          })}
        />
        <p>{errors.confirmPassword?.message}</p>

        <button type="submit">Register</button>
      </form>

      <Link to="/">Back to Login</Link>
    </div>
  );
}

export default Register;