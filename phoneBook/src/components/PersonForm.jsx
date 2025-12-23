const PersonForm = ({ 
        handleEntryNameChange, 
        handleEntryNumberChange, 
        newPerson, 
        newNumber,
        addPerson
    }) => {
    return (
        <form onSubmit={addPerson}>
        <div>
          name: <input 
                  value={newPerson}
                  onChange={handleEntryNameChange}
                />
          </div>
          <div>
          number: <input 
                  value={newNumber}
                  onChange={handleEntryNumberChange}
                />
          </div>
        <div>
          <button type="submit">Add</button>
        </div>
      </form>
    )
}

export default PersonForm