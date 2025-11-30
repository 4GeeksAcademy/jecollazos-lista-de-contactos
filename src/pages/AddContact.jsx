import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer"; 

export const AddContact = () => {
    const { dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    // 1. Estado local para el formulario
    const [formData, setFormData] = useState({
        name: "",        
        email: "",
        phone: "",
        address: ""
    });

    // Función para escribir en los inputs
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 2. Función al Guardar
    const handleSubmit = async (e) => {
        e.preventDefault();

        
        const API_URL = "https://playground.4geeks.com/contact/agendas/mi_agenda_test/contacts";

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                const data = await response.json();
                
                dispatch({ type: "ADD_CONTACT", payload: data });

                navigate("/"); 
            } else {
                console.error("Error al guardar en la API");
            }
        } catch (error) {
            console.error("Error de conexión:", error);
        }
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center">Add a new contact</h1>
            
            <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
                
                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Full Name"
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Enter email"
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Enter phone"
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange} 
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Address</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Enter address"
                        name="address" 
                        value={formData.address} 
                        onChange={handleChange} 
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Save
                </button>
                
                <Link className="d-block mt-3 text-center" to="/">
                    or get back to contacts
                </Link>
            </form>
        </div>
    );
};