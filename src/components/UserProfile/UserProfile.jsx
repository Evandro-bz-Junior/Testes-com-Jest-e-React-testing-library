import React, { useEffect, useState } from "react";
import { getUser } from "../../api/userService";

export default function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  if (!user) return <p>Carregando...</p>;
  return <h1>Olá, {user.name}!</h1>;
}
