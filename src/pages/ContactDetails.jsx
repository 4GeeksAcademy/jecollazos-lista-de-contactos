import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const ContactDetails = () => {
  const { contactId } = useParams();
  const navigate = useNavigate();
  const { store } = useGlobalReducer();

  // Buscar el contacto en el store por ID (contactId viene de params)
  const contact = store.contacts.find(c => c.id.toString() === contactId);

  if (!contact) {
    return (
      <div className="container text-center mt-5">
        <h3>El contacto no existe.</h3>
        <Link to="/" className="btn btn-primary mt-3">Volver a la lista</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Detalle de contacto</h1>

      <div className="card p-4 shadow-sm" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div className="text-center mb-3">
          <img
            src="https://via.placeholder.com/150"
            alt="Contact"
            className="rounded-circle"
            style={{ width: "150px", height: "150px" }}
          />
        </div>
        <h3 className="text-center mb-3">{contact.name}</h3>
        <ul className="list-group list-group-flush">
          <li className="list-group-item"><strong>Email:</strong> {contact.email}</li>
          <li className="list-group-item"><strong>Teléfono:</strong> {contact.phone}</li>
          <li className="list-group-item"><strong>Dirección:</strong> {contact.address}</li>
        </ul>

        <div className="d-flex justify-content-between mt-4">
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            Volver
          </button>
          <Link to={`/edit/${contact.id}`} className="btn btn-primary">
            Editar contacto
          </Link>
        </div>
      </div>
    </div>
  );
};