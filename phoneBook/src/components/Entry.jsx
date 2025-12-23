const Entry = ({ entry, deleteEntry }) => {
    return (
        <li>
            {entry.name} {entry.number}
            <button type="submit" onClick={deleteEntry}>Delete</button>
        </li>
    )
}

export default Entry