'use client';

export default function Footbar() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">© 2025 MyStore. All rights reserved.</p>
        <ul className="flex space-x-6 mt-4 md:mt-0 text-sm">
          <li className="hover:text-blue-400 cursor-pointer">Privacy</li>
          <li className="hover:text-blue-400 cursor-pointer">Terms</li>
          <li className="hover:text-blue-400 cursor-pointer">Support</li>
        </ul>
      </div>
    </footer>
  );
}
