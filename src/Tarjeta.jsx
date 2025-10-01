export function Tarjeta(props){
    const myStyle = {
        display: 'flex',
        alignItem: 'center',
        gap: 10,
        margin: 10
    }
    return (
        <>
        <div style={myStyle}>
            <h3>Nombre: {props.name}</h3>
            <h3>Edad: {props.age}</h3>
            <h3>Profesion: {props.profesion}</h3>
        </div>
        
        </>
    );
}