import { useSelector } from 'react-redux';
import Contact from '../Contact/Contact';
import css from './ContactList.module.css';

const selectFilteredContacts = state => {
  const contacts = state.contacts.items;
  const filter = state.filters.name.toLowerCase();

  return contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter)
  );
};

export default function ContactList() {
  const filteredContacts = useSelector(selectFilteredContacts);

  return (
    <ul className={css.list}>
      {filteredContacts.map(contact => (
        <li className={css.item} key={contact.id}>
          <Contact contact={contact} />
        </li>
      ))}
    </ul>
  );
}