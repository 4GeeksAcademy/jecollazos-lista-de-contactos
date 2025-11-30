import React, { useEffect } from "react";
import { Link } from "react-router-dom"; 
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { ContactCard } from "../components/ContactCard.jsx";

const API_URL = "https://playground.4geeks.com/contact/agendas/mi_agenda_test/contacts";

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        const loadContacts = () => {
            fetch(API_URL)
                .then((response) => {
                    if (response.status === 404) return [];
                    if (!response.ok) throw new Error("Error al cargar contactos");
                    return response.json();
                })
                .then(data => { 
                    const contactsArray = data.contacts || [];
                    dispatch({ type: "SET_CONTACTS", payload: contactsArray });
                })
                .catch(error => console.error(error)); 
        };
        loadContacts();
    }, []); 

    return (
        <div className="container">
            
            <div className="d-flex justify-content-end my-3">
                <Link to="/add-contact"> 
                    <button className="btn btn-success">Add new contact</button>
                </Link>
            </div>

            {store.contacts && store.contacts.length > 0 ? (
                store.contacts.map((contact) => (
                    <ContactCard key={contact.id} contact={contact} />
                ))
            ) : (
                <div className="alert alert-info text-center">
                    No hay contactos. ¡Añade uno nuevo!
                </div>
            )}
        </div>
    );
};