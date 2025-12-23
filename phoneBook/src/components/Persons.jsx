import Entry from './Entry'

const Persons = ({ people, deleteEntry }) => {
    return (
        <ul>
            {people.map(person => 
            <Entry 
                key={person.id} 
                entry={person} 
                deleteEntry={() => deleteEntry(person)} />
            )}
      </ul>
    )
}

export default Persons