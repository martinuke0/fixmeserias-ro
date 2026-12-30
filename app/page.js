'use client';

import { useState } from 'react';
import providers from '../data/providers';

export default function Home() {
  const [city, setCity] = useState('București');
  const [category, setCategory] = useState('Toate');
  const [selected, setSelected] = useState(null);

  const cities = ['București', 'Cluj-Napoca', 'Timișoara', 'Iași', 'Constanța', 'Brașov'];
  const categories = ['Toate', 'Electrician', 'Instalator', 'Handyman', 'Montaj AC', 'Reparații'];

  const filtered = providers.filter(p =>
    (city === 'Toate' || p.city === city) &&
    (category === 'Toate' || p.category === category)
  );

  return (
    <div className="min-h-screen">
      <header className="bg-blue-700 text-white py-6 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold">FixMeserias RO</h1>
          <p className="mt-1 text-blue-100">Electricieni și instalatori de încredere – cerere &gt; ofertă în toată România</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Găsește un meseriaș acum</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <select value={city} onChange={e => setCity(e.target.value)} className="border rounded px-3 py-2 flex-1">
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={category} onChange={e => setCategory(e.target.value)} className="border rounded px-3 py-2 flex-1">
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="bg-white rounded-lg shadow p-4 border hover:border-blue-500 cursor-pointer" onClick={() => setSelected(p)}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <p className="text-blue-600">{p.category}</p>
                  <p className="text-sm text-gray-600">{p.city} • {p.experience} ani experiență</p>
                </div>
                <div className="text-right">
                  <div className="text-yellow-500 font-bold">{p.rating} ★</div>
                  <div className="text-sm text-gray-500">{p.reviews} recenzii</div>
                </div>
              </div>
              <p className="mt-2 text-sm">{p.description}</p>
              <div className="mt-3 text-green-700 font-medium">De la {p.price} RON</div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-xl font-bold">{selected.name}</h3>
              <p className="text-blue-600">{selected.category} – {selected.city}</p>
              <p className="mt-2">{selected.description}</p>
              <p className="mt-2">Telefon: {selected.phone}</p>
              <button onClick={() => alert('Cerere trimisă! În versiunea reală: notificare + programare.')} className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                Solicită ofertă / Programare
              </button>
              <button onClick={() => setSelected(null)} className="mt-2 w-full border py-2 rounded">Închide</button>
            </div>
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-sm text-gray-500">
        FixMeserias RO – Rezolvăm deficitul de meseriași în România. Deploy pe Vercel în 2 minute.
      </footer>
    </div>
  );
}