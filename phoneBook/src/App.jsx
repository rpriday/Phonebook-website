import { useState, useEffect } from 'react'
import  Entry  from './components/Entry'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import peopleService from './services/peopleService'
import Notification from './components/Notification'

const App = () => {
  // -- HOOKS
  const [persons, setPersons] = useState([])
  const [newPerson, setNewPerson] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [notificationMessage, setNotificationMessage] = useState({
    message: null,
    error: false
  })

  // Fetching data from database
  useEffect(() => {
    peopleService
      .getAll()
      .then(people => {
        setPersons(people)
        setSearchResults(people)
      })
      .catch(() => {
        alert(`Unable to connect to backend`)
      })
  }, [])

  // -- FUNCTIONALITY
  const addPerson = (event) => {
    event.preventDefault();
    // Check to see if name already exists    
    const existingPerson = persons.find(p => p.name === newPerson)
    if(existingPerson !== undefined){
      if(!confirm(`${newPerson} is already added to the phonebook, replace the old number with the new one?`)) return
      const newEntry = {
        name: newPerson,
        number: newNumber,
        id: String(persons.length + 1)
      }
      updateEntry(existingPerson.id, newEntry)
      return
    }

    // Add new persons
    const newEntry = {
      name: newPerson,
      number: newNumber,
      id: String(persons.length + 1)
    }
    peopleService.create(newEntry)
      .then(person => {
        setPhoneBook(persons.concat(person))
        setNotificationMessage({
          message: `Added ${newPerson}`, 
          error: false
        })
        setTimeout(() => setNotificationMessage({message: null, error: null}), 2000)
      })
      .catch(() => {
        setNotificationMessage({
          message: `failed to add ${newPerson}`, 
          error: true
        })
        setTimeout(() => setNotificationMessage({message: null, error: null}), 2000)
      })

    setNewPerson('')
    setNewNumber('')
  }

  const updateEntry = (id, newEntry) => {
    peopleService.update(id, newEntry)
      .then(person => {
        setPhoneBook(persons.map(p => p.id === person.id ? newEntry : p))
        setNotificationMessage({
          message: `${newPerson} updated`, 
          error: false
        })
        setTimeout(() => setNotificationMessage({message: null, error: null}), 2000)
      })
      .catch(() =>{
        setNotificationMessage({
          message: `Information for ${newPerson} no longer exists`, 
          error: true
        })
        setTimeout(() => setNotificationMessage({message: null, error: null}), 2000)
        getPhoneBook()
      })
      setNewPerson('')
      setNewNumber('')
  }

  const getPhoneBook = () => {
    peopleService
      .getAll()
      .then(people => {
        setPersons(people)
        setSearchResults(people)
      })
      .catch(() => {
        alert(`Unable to connect to backend`)
      })
  }

  const deleteEntry = person => {
    if(!confirm(`Delete ${person.name}?`)) return
    peopleService.deleteData(person.id)
      .then(() => {
        setPhoneBook(persons.filter(p => p.id !== person.id))
      })
      .catch(() => {
        alert(`Something unexpected happened`)
      })
  }

  const filterSearch = (event) => {
    if(event.target.value === '') setSearchResults(persons)
    setSearchResults(persons.filter(p => p.name.toLowerCase().startsWith(event.target.value.toLowerCase())))
  }

  const handleEntryNameChange = (event) => {
    console.log(event.target.value)
    setNewPerson(event.target.value)
  }

  const handleEntryNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const setPhoneBook = (phoneBook) => {
    setSearchResults(phoneBook)
    setPersons(phoneBook)
  }

  return (
    <div>
      <h1>Phonebook</h1>
      <Notification message={notificationMessage.message} isError={notificationMessage.error}/>
      <Filter onChange={filterSearch}/>
      <h2>Add new</h2>
      <PersonForm 
        handleEntryNameChange={handleEntryNameChange}
        handleEntryNumberChange={handleEntryNumberChange}
        newPerson={newPerson}
        newNumber={newNumber}
        addPerson={addPerson}
      />
      <h2>Numbers</h2>
      <Persons people={searchResults} deleteEntry={deleteEntry} />
    </div>
  )
}

export default App