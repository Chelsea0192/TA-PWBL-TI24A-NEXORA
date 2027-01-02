'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { apiFetch, formatRupiah } from '@/lib/api';
import { Room } from '@/types';

export default function AdminKamarPage() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [roomNumber, setRoomNumber] = useState('');
    const [name, setName] = useState('');
    const [type, setType] = useState('Deluxe')
    const [price, setPrice] = useState('');
    const [capacity, setCapacity] = useState('2');
    const [description, setDescription] = useState('');

    const loadRooms = () => {
        apiFetch<Room[]>('/rooms').then(setRooms).catch(console.error);
    };

    useEffect(() => {
        loadRooms();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        await apiFetch('/rooms', {
            method: 'POST',
            body: JSON.stringify({
                roomNumber,
                name,
                type,
                price: Number(price),
                capacity: Number(capacity),
                description,
            }),
        });
        setRoomNumber('');
        setName('');
        setPrice('');
        setDescription('');
        loadRooms();
    }

    const handleDelete = async (id: number) => {
        await apiFetch(`/rooms/${id}`, { method: 'DELETE' });
        loadRooms();
     };
}