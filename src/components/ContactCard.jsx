import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import useGlobalReducer from "../hooks/useGlobalReducer";

const API_URL = "https://playground.4geeks.com/contact/agendas/mi_agenda_test/contacts";

const placeholderImg = "https://via.placeholder.com/150";

export const ContactCard = ({ contact }) => {
    const { dispatch } = useGlobalReducer();

    const handleDelete = () => {
        const confirmDelete = window.confirm(`¿Estás seguro de que quieres eliminar a ${contact.name}?`);
        if (confirmDelete) {
            fetch(`${API_URL}/${contact.id}`, {
                method: "DELETE"
            })
                .then(response => {
                    if (!response.ok) {
                        if (response.status === 404) throw new Error("Contacto no encontrado");
                        throw new Error("Error de red");
                    }
                    dispatch({ type: "DELETE_CONTACT", payload: contact.id });
                })
                .catch(error => {
                    console.error("Error al eliminar el contacto", error);
                    if (error.message.includes("Contacto no encontrado")) {
                        dispatch({ type: "DELETE_CONTACT", payload: contact.id });
                    }
                });
        }
    };

    return (
        <div className="card mb-3">
            <div className="row g-0">
                <div className="col-md-2 d-flex justify-content-center align-items-center">
                    <img src={placeholderImg} className="img-fluid rounded-circle" alt="contact" style={{ width: "150px", height: "150px" }} />
                </div>
                <div className="col-md-8">
                    <div className="card-body">
                        <h5 className="card-title">{contact.name}</h5>
                        <p className="card-text mb-1"><i className="fas fa-map-marker-alt me-2"></i>{contact.address}</p>
                        <p className="card-text mb-1"><i className="fas fa-phone me-2"></i>{contact.phone}</p>
                        <p className="card-text mb-0"><i className="fas fa-envelope me-2"></i>{contact.email}</p>
                    </div>
                </div>
                <div className="col-md-2 d-flex flex-column justify-content-center align-items-center">
                    <Link to={`/contact/${contact.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                        <h5 className="card-title">{contact.name}</h5>
                    </Link>
                    <button className="btn btn-outline-danger" onClick={handleDelete} title="Delete">
                        <i className="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

ContactCard.propTypes = {
    contact: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string,
        email: PropTypes.string,
        phone: PropTypes.string,
        address: PropTypes.string,
    }).isRequired,
};