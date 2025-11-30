import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";

export const Layout = () => {

  useEffect(() => {
    // Crear la agenda al iniciar la app
    fetch("https://playground.4geeks.com/contact/agendas/mi_agenda_test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    })
      .then(res => {
        if (!res.ok) throw Error("No se pudo crear la agenda");
        return res.json();
      })
      .then(data => console.log("Agenda OK:", data))
      .catch(err => console.error("Error creando agenda:", err));
  }, []);

  return (
    <div className="container">
      <Outlet />
    </div>
  );
};
