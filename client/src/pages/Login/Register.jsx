import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./Login";

const Register = () => {
  const navigate = useNavigate();

  // Redirect to unified login page with register tab parameter
  useEffect(() => {
    navigate("/login?tab=register", { replace: true });
  }, [navigate]);

  return <Login />;
};

export default Register;
