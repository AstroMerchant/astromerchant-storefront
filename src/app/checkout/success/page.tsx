import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="text-center py-20 max-w-md mx-auto">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
      <p className="text-slate-600 mb-8 text-lg">
        Thank you for your purchase. Your cosmic goods are being prepared for interstellar transport.
      </p>
      <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
        Back to Home
      </Link>
    </div>
  );
}
