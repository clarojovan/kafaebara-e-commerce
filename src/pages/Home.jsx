import React from 'react';
import "./Home.css";
import logo from '../assets/kafaebara.png';
import Highlights from '../components/Highlights';

export default function Home() {
    return (
        <div className="home">
            <img src={logo} alt="Kafaebara Logo" className="kafaebara-logo-home mt-4" style={{maxWidth: '350px'}}/>
            <h1 style={{fontWeight: '900', fontFamily: 'unbounded, sans serif'}}>Welcome to Kafaebara!</h1>
            <p>Your cozy spot for Milktea, Iced Coffee, and Pastries!</p>
            <Highlights />
        </div>

        
    );
}