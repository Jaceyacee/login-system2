import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Setup() {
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
      <h2>Account Setup</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="file"
          {...register("photo", { required: "Photo is required" })}
        />
        <p>{errors.photo?.message}</p>

        <input
          placeholder="First Name"
          {...register("firstName", { required: "First name required" })}
        />
        <p>{errors.firstName?.message}</p>

        <input
          placeholder="Last Name"
          {...register("lastName", { required: "Last name required" })}
        />
        <p>{errors.lastName?.message}</p>

        <button type="submit">Finish Setup</button>
      </form>
    </div>
  );
}

export default Setup;