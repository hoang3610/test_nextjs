'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Phone, MapPin, X, Headphones } from 'lucide-react';

/**
 * Widget liên hệ nổi góc dưới phải:
 * - Nút Messenger riêng bên dưới
 * - Nút mở/đóng popup gồm: Gọi ngay, Chat Zalo, Thông tin cửa hàng
 */
export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hotline = process.env.NEXT_PUBLIC_HOTLINE || '0904243335';
  const zaloPhone = process.env.NEXT_PUBLIC_ZALO_PHONE || hotline;
  const messengerId = process.env.NEXT_PUBLIC_MESSENGER_ID || '';

  // Đóng popup khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
    >
      {/* Khu vực nút toggle + popup menu */}
      <div className="relative flex flex-col items-end">
        {isOpen && (
          <div className="absolute bottom-3 right-14 w-72 max-w-[calc(100vw-5.5rem)] rounded-2xl bg-white dark:bg-gray-800 shadow-[0_8px_30px_rgba(0,0,0,0.16)] border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Nút đóng nhỏ ở góc phải trên */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng menu liên hệ"
              className="absolute top-2.5 right-2.5 z-10 p-1 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {/* 1. Gọi ngay */}
              <a
                href={`tel:${hotline}`}
                className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700/60 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600 text-white shadow-sm">
                  <Phone className="w-5 h-5 fill-current" />
                </span>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-100 pr-5">
                  Gọi ngay cho chúng tôi
                </span>
              </a>

              {/* 2. Chat Zalo */}
              <a
                href={`https://zalo.me/${zaloPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700/60 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0068FF] text-white shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.03 2 11c0 2.75 1.38 5.21 3.55 6.86L4.6 21.5c-.12.46.34.85.77.65l3.82-1.76c.89.22 1.84.34 2.81.34 5.52 0 10-4.03 10-9S17.52 2 12 2z" />
                    <text
                      x="12"
                      y="13.5"
                      textAnchor="middle"
                      fontSize="6.2"
                      fontWeight="700"
                      fill="#0068FF"
                      fontFamily="sans-serif"
                    >
                      Zalo
                    </text>
                  </svg>
                </span>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  Chat với chúng tôi qua Zalo
                </span>
              </a>

              {/* 3. Thông tin cửa hàng */}
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700/60 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-white shadow-sm">
                  <MapPin className="w-5 h-5" />
                </span>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  Thông tin cửa hàng
                </span>
              </Link>
            </div>
          </div>
        )}

        {/* Nút chính mở/đóng popup */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Đóng hỗ trợ' : 'Mở hỗ trợ'}
          aria-expanded={isOpen}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1464F4] text-white border-2 border-white shadow-lg hover:bg-blue-700 transition-all active:scale-95"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Headphones className="w-6 h-6" />}
        </button>
      </div>

      {/* Nút Messenger */}
      <a
        href={messengerId ? `https://m.me/${messengerId}` : 'https://m.me/'}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat qua Messenger"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0084FF] text-white shadow-lg hover:scale-105 transition-transform active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.913 1.454 5.512 3.726 7.21V22l3.405-1.869c.909.252 1.872.388 2.869.388 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2zm1.004 12.463-2.548-2.718-4.97 2.718 5.468-5.805 2.61 2.718 4.908-2.718-5.468 5.805z" />
        </svg>
      </a>
    </div>
  );
}
