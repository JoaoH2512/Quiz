import React from 'react'
import './Quiz.css'

const Quiz = () => {
    return  (
        <div className='container'>
            <h1>Quiz App</h1>
            <hr />
            <h2>1. Wich device is required for the Internet connection?</h2>
            <ul>
                <li>Modem</li>
                <li>Router</li>
                <li>LAN Cable</li>
                <li>Pen Drive</li>
            </ul>
            <button>Next</button>
            <div className="index">1 de 5 questões</div>
        </div>
    )

}

export default Quiz

