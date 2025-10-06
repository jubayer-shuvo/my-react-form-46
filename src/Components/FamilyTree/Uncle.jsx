import React from 'react';
import Cousins from './cousins';

const Uncle = () => {
    return (
        <div>
            <h3>Uncle</h3>
            <section className='flex'>
                <Cousins name={'Rafsan'}></Cousins>
                <Cousins name={'Mahbub'}></Cousins>
                <Cousins name={'Jisan'}></Cousins>
            </section>
        </div>
    );
};

export default Uncle;