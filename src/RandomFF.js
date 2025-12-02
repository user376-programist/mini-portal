export default function RandomFF() {
    const randomIndex = Math.floor(Math.random() * 10);
    const funFacts = ["Puk, Puk. Tu panewka", "~Nie będziesz [...] dyfra spawał~", "~Daj mu miodu~", "~Nie mniej jednak~", "~TY TO JEST CIVIC!~", "Pa tera", "~On na gazie nie ma limitów~", "Potęga 1.9 TDI", "Pamietaj wymieńić płyn do kierunkowskazów", "~AAA! Ale urwał!~"];
    return <div className="fun-fact">
        <h4>Słówko na dziś:</h4>
        <p>{funFacts[randomIndex]}</p>
    </div>;
}