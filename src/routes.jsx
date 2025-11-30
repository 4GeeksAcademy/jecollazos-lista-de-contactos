// Import necessary components and functions from react-router-dom.

import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { AddContact } from "./pages/AddContact";
import { ContactDetails } from "./pages/ContactDetails";

export const router = createBrowserRouter(
    createRoutesFromElements(
   
      <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>} >

        <Route path= "/" element={<Home />} />
        <Route path= "/add-contact" element={<AddContact />} />
        <Route path= "/edit/:contactId" element={<AddContact />} />
        <Route path="/contact/:contactId" element={<ContactDetails />} />
      </Route>
    )
);