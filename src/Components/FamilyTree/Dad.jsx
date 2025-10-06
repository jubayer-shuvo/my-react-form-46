import React from 'react';
import Myself from './Myself';
import Brothers from './Brothers';
import Sister from './Sister';

const Dad = ({ assets }) => {
    return (
        <div>
            <h3>Dad</h3>
            <section className='flex'>
                <Myself assets={assets}></Myself>
                <Brothers></Brothers>
                <Sister></Sister>
            </section>
        </div>
    );
};

export default Dad;