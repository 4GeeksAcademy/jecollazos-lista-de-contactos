const API_URL = "https://playground.4geeks.com/contact/agendas/mi_agenda_test";


export const initialStore = () => {
  return {
    contacts: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {

    //guardar los contactos 
    case 'SET_CONTACTS':
      return {
        ...store,
        contacts: action.payload
      };

    //añadir contacto nuevo a la lista 
    case 'ADD_CONTACT':
      return {
        ...store,
        contacts: [...store.contacts, action.payload]
      };

    //actualizar un contacto existente 
    case 'UPDATE_CONTACT':
      return {
        ...store,
        contacts: store.contacts.map((contact) =>
          contact.id === action.payload.id ? action.payload : contact
        )
      };

    case 'DELETE_CONTACT':
      return {
        ...store,
        contacts: store.contacts.filter((contact) => contact.id !== action.payload)
      };

    default:
      return store;
  }
}