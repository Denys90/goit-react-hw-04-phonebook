import React, { useState, useEffect, ChangeEvent } from 'react';
import Form from '../Form/Form';
import Filter from '../Filter/Filter';
import ContactList from '../ContactList/ContsctList';
import Container from '../Styled/Container.styled';
import Title from '../Styled/Title.styled';
import MiniTitle from '../Styled/MiniTitle.styled';
import { nanoid } from 'nanoid';
//=============================================================>
type Contact = {
  id: string;
  name: string;
  number: string;
};
export function PhoneBook() {
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const savedContacts = localStorage.getItem('contacts');
    return savedContacts ? JSON.parse(savedContacts) : [];
  });
  const [filter, setFilter] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [number, setNumber] = useState<string>('');
  const [showDeleted] = useState<boolean>(false);
  //=============================================================>
  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);
  //=============================================================>
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (name === 'name') {
      setName(value);
    } else if (name === 'number') {
      setNumber(value);
    }
  }
  //=============================================================>
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      contacts.some(
        contact => contact.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      alert(`${name} is already in contacts`);
      return;
    }
    const newContact = {
      id: nanoid(),
      name: name,
      number: number,
    };

    setContacts(prevState => [...prevState, newContact]);
    setName('');
    setNumber('');
  };
  //=============================================================>
  const deleteContact = (id: string) => {
    setContacts(prevState => prevState.filter(contact => contact.id !== id));
  };
  //=============================================================>
  const filterValue = (value: string) => {
    setFilter(value);
  };
  //=============================================================>
  const filteredContacts = showDeleted
    ? contacts
    : contacts.filter(contact =>
        contact.name.toLowerCase().includes(filter.toLowerCase())
      );
  //=============================================================>
  return (
    <Container>
      <Title>Phonebook</Title>
      <Form
        name={name}
        number={number}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />

      <MiniTitle>Contacts</MiniTitle>
      <Filter value={filter} onChange={filterValue} />
      <ContactList contacts={filteredContacts} deleteContact={deleteContact} />
    </Container>
  );
}
