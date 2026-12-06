import ContactCard from "./ContactCard";

function UserList({ contacts }) {
  return (
    <div className="user-list">
      <h2>Contact List</h2>

      {contacts.length === 0 ? (
        <p>No contacts added yet!</p>
      ) : (
        <div className="contact-container">
          {contacts.map((contact, index) => (
            <ContactCard key={index} contact={contact} />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserList;