// app/success/page.jsx
export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <div className="bg-white p-8 rounded-3xl shadow-sm text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-stone-900">
          Thank you for your purchase!
        </h1>
        <p className="text-stone-600 mt-2">
          Your eco-friendly choices are making a difference. Check your email
          for your receipt and digital download links.
        </p>
        <button className="mt-6 w-full bg-green-700 text-white py-3 rounded-xl font-medium">
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
