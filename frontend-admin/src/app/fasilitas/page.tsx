'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Facility } from '@/types';

export default function AdminFasilitasPage() {
    const [facilities, setFacilities] = useState<Facility[]>([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const loadFacilities = () => {
        apiFetch<Facility[]>('/facilities').then(setFacilities).catch(console.error);
  };

   useEffect(() => {
    loadFacilities();
 }, []);

 const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/facilities', {
            method: 'POST',
            body: JSON.stringify({ name, description }),
        });
        setName('');
        setDescription('');
        loadFacilities();
    };

    const handleDelete = async (id: number) => {
        await apiFetch(`/facilities/${id}`, { method: 'DELETE' });
        loadFacilities();
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold text-slate-900">Kelola Fasilitas</h1>

            <form
            onSubmit={handleCreate}
            className="mt-6 flex flex-wrap gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
                <input
                required
                placeholder="Nama Fasilitas (mis. Wi-Fi Gratis, AC, Kolam Renang)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 rounded-xl border border-slate-300 px-4 py-2 text-sm"
                />
                <input
                placeholder="Deskripsi"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex-1 rounded-xl border border-slate-300 px-4 py-2 text-sm"
                />
                <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-700"
                >
                    <Plus className="h-4 w-4" />
                    Tambah
                </button>
            </form>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {facilities.map((f) => (
                    <div
                    key={f.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div>
                        <h3 className="font-bold text-slate-900">{f.name}</h3>
                        <p className="text-xs text-slate-500">
                        {f.description || 'Fasilitas hotel'}
                        </p>
                        </div>
                        <button
                        onClick={() => handleDelete(f.id)}
                        className="text-red-600 hover:text-red-800"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
            </div>
        </div>
    )