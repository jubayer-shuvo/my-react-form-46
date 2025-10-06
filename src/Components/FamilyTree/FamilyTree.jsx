import React, { createContext, useState } from 'react';
import Grandpa from './Grandpa';
import './familyTree.css'
export const AssetsContext = createContext('');
export const MoneyContext = createContext(0);

const FamilyTree = () => {
    const [money, setMoney] = useState(0)

    const assets = 'Diamond';
    const newAsset = 'Gold';

    return (
        <div className='family-tree'>
            <h1>Family Tree</h1>
            <h1>Total Family money : {money}</h1>
            <MoneyContext value={[money, setMoney]}>
                <AssetsContext.Provider value={newAsset}>
                    <Grandpa assets={assets}></Grandpa>
                </AssetsContext.Provider>
            </MoneyContext>
        </div>
    );
};

export default FamilyTree;