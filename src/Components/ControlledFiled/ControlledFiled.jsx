import React, { useState } from 'react';

const ControlledFiled = () => {
    const [password, SetPassword] = useState('secret');
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submitted')
    }
    const handlePasswordOnChange = e => {
        console.log(name, email, password)
        SetPassword(e.target.value)
        if (password.length < 6) {
            setError('Password must be 6 digit longer', error)
        }
        else {
            setError('')
        }
    }
    const handleEmailChange = (e) => {
        setEmail(e.target.value)
    }
    const handleNameChange = e => {
        setName(e.target.value)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={handleNameChange} defaultValue={name} placeholder='Write Name ' />
                <br />
                <input type="email" onChange={handleEmailChange} name="email" placeholder='Email' defaultValue={email} required />
                <br />
                <input type="password" name="password" onChange={handlePasswordOnChange} placeholder='Password' defaultValue={password} required />
                <br />
                <input type="submit" value="submit" />
            </form>
            <p style={{ color: 'red' }}>
                <small>{error}</small>
            </p>
        </div >
    );
};

export default ControlledFiled;