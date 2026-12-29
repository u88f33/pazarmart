import React from 'react'

function PaymentMethodLabel({
    icon,
    isChecked,
    inputValue = "cod",
    paymentMethodTitle,
    paymentMethodDescription,
    formData,
    handleChange
}) {
  return (
        <label
        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
            formData.paymentMethod === inputValue
            ? "border-primary bg-blue-50 dark:bg-blue-950/30"
            : "border-neutral-300 dark:border-neutral-700"
        }`}
        >
            <div className="text-primary">
                { icon }
            </div>
            <input
                type="radio"
                name="paymentMethod"
                value={ inputValue }
                className='hidden'
                checked={isChecked}
                onChange={handleChange}
            />

            <div>
                <p className="font-bold text-primary">
                    { paymentMethodTitle }
                </p>

                <p className="text-sm text-neutral-500">
                    { paymentMethodDescription }
                </p>
            </div>
        </label>
  )
}

export default PaymentMethodLabel;