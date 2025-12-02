export default function Card(props) {
    return <div className="card">
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <a href="https://youtu.be/dQw4w9WgXcQ?list=RDdQw4w9WgXcQ">Dowiedz się więcej...</a>
    </div>;
}