'use client';

import { useEffect, useState } from 'react';
import { BedDouble, CalendarCheck, CreditCard, Users } from 'lucide-react';
import { apiFetch, formatRupiah } from '@/lib/api';
import { Booking, Payment, Room, User } from '@/types';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    rooms: 0,
    users: 0,
    bookings: 0,
    revenue: 0,
  });

  useEffect(() => {
    Promise.all([
      apiFetch<Room[]>('/rooms'),
      apiFetch<User[]>('/users'),
      apiFetch<Booking[]>('/bookings'),
      apiFetch<Payment[]>('/payments'),
    ])
      .then(([rooms, users, bookings, payments]) => {
        const revenue = payments
          .filter((p) => p.status === 'PAID')
          .reduce((acc, p) => acc + p.amount, 0);
        setStats({
          rooms: rooms.length,
          users: users.filter((u) => u.role === 'USER').length,
          bookings: bookings.length,
          revenue,
        });
      })
      .catch(console.error);
  }, []);

  const cards = [
    { label: 'Total Kamar', value: stats.rooms, icon: BedDouble, color: 'bg-amber-50 text-amber-700' },
    { label: 'Pelanggan', value: stats.users, icon: Users, color: 'bg-sky-50 text-sky-700' },
    { label: 'Total Reservasi', value: stats.bookings, icon: CalendarCheck, color: 'bg-indigo-50 text-indigo-700' },
    { label: 'Pendapatan Cash', value: formatRupiah(stats.revenue), icon: CreditCard, color: 'bg-emerald-50 text-emerald-700' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin</h1>
      <p className="mt-1 text-sm text-slate-500">
        Ringkasan operasional Hotel Arcefa.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className={`inline-flex rounded-xl p-3 ${c.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">
                {c.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {c.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
