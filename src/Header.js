import { useState } from 'react';
import moonIcon from './moon-svgrepo-com.svg';
import sunIcon from './sun-svgrepo-com.svg';

export default function Header() {
    const [theme, setTheme] = useState('light');

    function toggleTheme() {
      setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));

      if (theme === 'light') {
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white';
      } else {
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
      }
    }

    return <header>
        <h1 id='header'>Strona motoryzacyjna</h1>
        <label className="switch"><br/>
            <input type="checkbox" onChange={toggleTheme}></input>
            <span className="slider">
                
            </span>
            <br/>
            {theme === 'light' ? <img src={moonIcon} alt="Moon Icon" className="icon" height={23}/> : <img src={sunIcon} height={23} alt="Sun Icon" className="icon"/>}
        </label>
    </header>;
}