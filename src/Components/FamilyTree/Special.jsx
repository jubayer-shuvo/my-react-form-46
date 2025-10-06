import React, { useContext } from 'react';
import { AssetsContext } from './FamilyTree';

const Special = ({ name, assets }) => {
    const newAsset = useContext(AssetsContext)
    // console.log('new assets ', newAsset);
    return (
        <div>
            <h3>Special: {name} </h3>
            <p>Asset: {assets}</p>
            <p>newAsset: {newAsset}</p>
        </div>
    );
};

export default Special;