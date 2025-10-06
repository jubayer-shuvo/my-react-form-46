import React from 'react';

const SingleForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault()
        // console.log('submit your idea')
        // console.log(e.target)
        console.log(e.target.name.value)
        console.log(e.target.email.value)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='Enter your name' />
                <br />
                <input type="email" name='email' placeholder='Enter Your Email' />
                <br />
                <input type="submit" value='submit' />
            </form>
        </div>
    );
};

export default SingleForm;