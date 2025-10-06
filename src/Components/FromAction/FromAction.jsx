import React from 'react';

const FromAction = () => {
    const handleFromAction = (fromData) => {
        console.log(fromData.ger('name'));
    }
    return (
        <div>
            <form action={handleFromAction}>
                <input type="text" name='name' placeholder='Enter Your Name' />
                <br />
                <input type="email" name='email' placeholder='Enter Your Email' />
                <br />
                <input type="submit" value='Submit' />
            </form>
        </div>
    );
};

export default FromAction;