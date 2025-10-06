import React from 'react';
import Dad from './Dad';
import Uncle from './Uncle';
import Aunty from './Aunty';

const Grandpa = ({ assets }) => {
    return (
        <div>
            <h1>Grandpa </h1>
            <section className='flex'>
                <Dad assets={assets}></Dad>
                <Uncle></Uncle>
                <Aunty assets={assets}></Aunty>
            </section>
        </div>
    );
};

export default Grandpa;