import React from 'react';
import Special from './Special';
import Friend from './Friend';

const Cousins = ({ name, assets }) => {
    return (
        <div>
            <h3>{name}</h3>
            {
                name === 'Tom Tom' && <Special assets={assets}></Special>
            }
            {
                name === 'JO JO' && <Friend></Friend>
            }
        </div>
    );
};

export default Cousins;