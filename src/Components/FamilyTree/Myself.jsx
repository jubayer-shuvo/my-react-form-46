import React from 'react';
import Special from './Special';

const Myself = ({ assets }) => {
    return (
        <div>
            <h3>My Self</h3>
            <section className='flex'>

                <Special assets={assets}></Special>
            </section>
        </div>
    );
};

export default Myself;