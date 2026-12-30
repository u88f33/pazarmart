import Link from "next/link";

export default async function OrderConfirmation({ params }) {
  const { id } = await params;

  return (
    <main className="contianer min-h-[80vh] flex items-center justify-center px-4 py-12 dark:bg-neutral-800">
      <div className="w-full max-w-lg rounded-xl border border-gray-200 dark:border-gray-300 p-8 text-center">

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-9 w-9 text-green-600 dark:text-green-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="mb-3 text-2xl font-bold dark:text-white">
          Order Placed Successfully!
        </h1>

        <p className="mb-6 text-gray-500 dark:text-white">
          Thank you for shopping with us.
          Your order has been received.
        </p>

        <div className="mb-6 rounded-lg bg-gray-100 dark:bg-gray-700 p-4">
          <p className="mb-2 text-sm text-gray-500 dark:text-white">
            Your Order ID
          </p>

          <p className="break-all font-semibold dark:text-white">
            {id}
          </p>
        </div>

        <p className="mb-6 text-sm text-gray-500 dark:text-white">
          Please keep your order ID for future reference.
        </p>

        <Link
          href="/products"
          className="inline-block rounded-lg bg-orange-600 px-6 py-3 font-medium text-white hover:bg-orange-700 transition"
        >
          Continue Shopping
        </Link>

      </div>
    </main>
  );
}
