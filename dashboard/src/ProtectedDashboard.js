
import React, { useEffect, useState } from "react";
import Home from "./components/Home";

function ProtectedDashboard() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/auth/me",
          {
            credentials: "include"
          }
        );

        if (!response.ok) {
          window.location.href = "http://localhost:3000/login";
          return;
        }

        setAuthenticated(true);
      } catch (error) {
        window.location.href = "http://localhost:3000/login";
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  if (loading) {
    return <h2>Checking authentication...</h2>;
  }

  return authenticated ? <Home /> : null;
}

export default ProtectedDashboard;
