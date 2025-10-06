import React from 'react';
import useInputFiled from '../../Hooks/usingInputField';

const HookForm = () => {
    const [name, nameOnChange] = useInputFiled('');
    const [email, emailOnChange] = useInputFiled('');
    const [password, passwordOnChange] = useInputFiled('');
    const handleFormSubmit = e => {
        e.preventDefault();
        console.log("Submit", name, email, password)
    }
    return (
        <div>
            <form onSubmit={handleFormSubmit}>
                <input type="text" onChange={nameOnChange} defaultValue={name} /><br />
                <input type="email" onChange={emailOnChange} defaultValue={email} /><br />
                <input type="password" onChange={passwordOnChange} defaultValue={password} /><br />
                <input type="submit" value='Submit' />

            </form>
        </div>
    );
};

export default HookForm;