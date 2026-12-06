import { useState } from "react";
import ContactForm from "./components/ContactForm";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);

  function addContact(newContact) {
    setContacts([...contacts, newContact]);
  }

  return (
    <div className="app">
      <h1>Contact Management System</h1>
      <p className="subtitle">Manage Your Contacts Easily</p>

      <ContactForm onAddContact={addContact} />

      <UserList contacts={contacts} />
    </div>
  );
}

export default App;