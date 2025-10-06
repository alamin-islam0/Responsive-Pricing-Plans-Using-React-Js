import React, { use } from 'react';
import PricingCard from './PricingCard';

const Pricing = ({pricingPromise}) => {

    const pricingData = use(pricingPromise);

    return (
        <div className='py-8 max-w-[1200px] mx-auto'>
            <h2 className='text-5xl font-semibold text-center'>Get our membership</h2>
            <div className='grid grid-cols-3 gap-8 pt-18 max-md:grid-cols-1 '>
                {
                    pricingData.map(pricing => <PricingCard 
                    pricing = {pricing}
                    key={pricing.id}
                    ></PricingCard>)
                }
            </div>
        </div>
    );
};

export default Pricing;