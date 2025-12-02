import React from 'react';
import ReactDOM from 'react-dom/client';
import Welcome from './Welcome';
import Header from './Header';
import Card from './Card';
import RandomFF from './RandomFF';
import './index.css';

var array = [["BMW E46", "Jak zbudować zimowego wojownika"], ["Audi A6 C5", "Droższy Passat"], ["Golf 4 1.9 TDI", "Oporowy tuning"]];

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<>
<Header/>
<Welcome />
<RandomFF />
<Card title={array[0][0]} description={array[0][1]}/>
<Card title={array[1][0]} description={array[1][1]}/>
<Card title={array[2][0]} description={array[2][1]}/>
</>);
