import React, { use } from 'react';
import Cousins from './cousins';
import { MoneyContext } from './FamilyTree';

const Aunty = ({ assets }) => {
    const [money, setMoney] = use(MoneyContext);
    return (
        <div>
            <h3>Aunty</h3>
            <section className='flex'>
                <Cousins assets={assets} name={'Tom Tom'}></Cousins>
                <Cousins name={'JO JO'}></Cousins>
                <button onClick={() => setMoney(money + 5000)}>Add 5000 Tk</button>
            </section>
        </div>
    );
};

export default Aunty;