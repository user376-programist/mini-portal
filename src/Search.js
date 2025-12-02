export default function Search() {
    const [query, setQuery] = useState('');
    function searchQuery() {
        setQuery(document.querySelector('.search-input').value);
        console.log("Szukana fraza: " + query);
    }

    return <div className="search-bar">
        <input onChange={searchQuery} type="text" placeholder="Szukaj..."></input>
        <button>Szukaj</button>
    </div>;
}