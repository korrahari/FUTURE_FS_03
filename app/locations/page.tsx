import Link from "next/link";

const locations = [
  { name: "Aurora Coffee NYC", address: "123 Broadway, New York, NY", lat: 40.7128, lng: -74.006 },
  { name: "Aurora Coffee SF", address: "456 Market St, San Francisco, CA", lat: 37.7749, lng: -122.4194 },
  { name: "Aurora Coffee London", address: "789 Oxford St, London, UK", lat: 51.5074, lng: -0.1278 },
  { name: "Aurora Coffee India", address: "Connaught Place, New Delhi, India", lat: 28.6139, lng: 77.2090 },
  { name: "Aurora Coffee Mumbai", address: "Bandra Kurla Complex, Mumbai, India", lat: 19.0760, lng: 72.8777 },
  { name: "Aurora Coffee Hyderabad", address: "Hitech City, Hyderabad, India", lat: 17.3850, lng: 78.4867 },
  { name: "Aurora Coffee Tamil Nadu", address: "T Nagar, Chennai, Tamil Nadu, India", lat: 13.0827, lng: 80.2707 },
  { name: "Aurora Coffee Delhi", address: "Saket, New Delhi, India", lat: 28.5245, lng: 77.1855 },
  { name: "Aurora Coffee Bengaluru", address: "Indiranagar, Bengaluru, India", lat: 12.9716, lng: 77.5946 },
  { name: "Aurora Coffee Pune", address: "Koregaon Park, Pune, India", lat: 18.5204, lng: 73.8567 },
  { name: "Aurora Coffee Kolkata", address: "Park Street, Kolkata, India", lat: 22.5726, lng: 88.3639 },
  { name: "Aurora Coffee Kochi", address: "MG Road, Kochi, India", lat: 9.9312, lng: 76.2673 },
  { name: "Aurora Coffee Paris", address: "Champs-Élysées, Paris, France", lat: 48.8566, lng: 2.3522 },
  { name: "Aurora Coffee Tokyo", address: "Shibuya, Tokyo, Japan", lat: 35.6895, lng: 139.6917 },
  { name: "Aurora Coffee Sydney", address: "George St, Sydney, Australia", lat: -33.8688, lng: 151.2093 }
];

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-16 px-6">
      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-500/30">
        <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">Store Locator</h1>
        <p className="mb-8 text-lg">Find your nearest Aurora Coffee Co. location below. (Map integration coming soon!)</p>
        <div className="mb-8">
          <ul className="space-y-6">
            {locations.map((loc, i) => (
              <li key={i} className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl px-4 py-3 text-white font-semibold shadow-md flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <div>
                  <span className="block text-lg">{loc.name}</span>
                  <span className="block text-sm font-normal">{loc.address}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-8">
          <div className="w-full h-64 bg-gray-800 rounded-xl flex items-center justify-center text-gray-400 text-lg">
            {/* Placeholder for interactive map */}
            Interactive map coming soon!
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href="/" className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
