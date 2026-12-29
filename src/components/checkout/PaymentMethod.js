import React from 'react'
import PaymentMethodLabel from './PaymentMethodLabel';
import { BsCash } from 'react-icons/bs';
import { MdOutlineBookOnline } from 'react-icons/md';

function PaymentMethod({
    handleChange,
    formData
}) {
  return (
    <div className="sm:col-span-2">

        <h3 className="mb-4 text-lg font-semibold dark:text-white">
            Payment Method
        </h3>

        <div className="grid gap-2 max-sm:space-y-3 md:grid-cols-2">

            {/* Cash on Delivery */}
            <PaymentMethodLabel 
                formData={formData}
                handleChange={handleChange}
                icon={<BsCash size={30} />}
                inputValue={"cod"}
                isChecked={formData.paymentMethod === "cod"}
                paymentMethodTitle={"Cash on Delivery"}
                paymentMethodDescription={"Pay when the order arrives"}
            />

            {/* Online Payment */}
            <PaymentMethodLabel 
                formData={formData}
                handleChange={handleChange}
                icon={<MdOutlineBookOnline size={30} />}
                inputValue={"online"}
                isChecked={formData.paymentMethod === "online"}
                paymentMethodTitle={"Online payment"}
                paymentMethodDescription={"Demo payment option. No real transaction."}
            />


        </div>

    </div>
  )
}

export default PaymentMethod;