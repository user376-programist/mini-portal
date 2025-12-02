import { useState } from "react";

export default function Welcome() {
    const [name, setName] = useState('dodaj imię');
    const [isNameSet, setIsNameSet] = useState(false);

    if (!isNameSet) {
        whatsYourName();
        setIsNameSet(true);
    }
    
    function whatsYourName() {
        setName(prompt('What is your name?'));
        localStorage.setItem('username', name);
    }
  
  return <>
    <h2 onClick={whatsYourName}>Witaj, {name}!</h2>
  </>;
}