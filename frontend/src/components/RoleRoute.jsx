import { Navigate } from "react-router-dom";

function RoleRoute({ role, children }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  if (!user) return <Navigate to="/" replace />;

  const userRole = user.role || "passenger";
  if (userRole !== role) {
    return <Navigate to={userRole === "driver" ? "/driver" : "/passenger"} replace />;
  }
  return children;
}

export default RoleRoute;