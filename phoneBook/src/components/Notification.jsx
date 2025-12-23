import '../index.css'

const Notification = ({ message, isError }) => {
    if(message === null) return null

    const confirmedStyle = {
        color: "green",
        background: "lightgrey",
        fontSize: 20,
        borderStyle: "solid",
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    }

    const errorStyle = {
        color: "red",
        background: "lightgrey",
        fontSize: 20,
        borderStyle: "solid",
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    }



    return (
        <div style={isError ? errorStyle : confirmedStyle}>
            {message}
        </div>
    )
}

export default Notification