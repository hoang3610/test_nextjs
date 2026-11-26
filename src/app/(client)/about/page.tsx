import React from 'react';
import Image from 'next/image'; // 1. Import component Image
import { Metadata } from 'next';

// 2. Thêm Metadata cho SEO (Thay thế thẻ <Helmet> bên React thường)
export const metadata: Metadata = {
  title: 'Về Chúng Tôi | NUVORA',
  description: 'Câu chuyện hình thành và đội ngũ phát triển của NUVORA.',
};

// --- Mock Data (Giữ nguyên) ---
const teamMembers = [
  {
    name: 'Nguyễn Tiến Thịnh',
    role: 'Giáo Viên Hướng Dẫn',
    imageUrl: 'https://res.cloudinary.com/dbetucswi/image/upload/v1795625338/photo_2026-11-25_23-48-08.jpg',
    bio: '38 tuổi. Người hướng dẫn, đồng hành và hỗ trợ các thành viên trong quá trình học tập và phát triển.',
  },
  {
    name: 'Nguyễn Vũ Thuỳ Linh',
    role: 'Trưởng nhóm',
    imageUrl: 'https://res.cloudinary.com/dbetucswi/image/upload/v1795677152/1795676247374_5584411232053647375_5584411232053647375_73add0c07822e57ce543c542cf1090fd.jpg',
    bio: '17 tuổi. Phụ trách điều phối hoạt động, kết nối và dẫn dắt các thành viên trong nhóm.',
  },
  {
    name: 'Phạm Phú Gia',
    role: 'Thành viên',
    imageUrl: 'https://res.cloudinary.com/dbetucswi/image/upload/v1795625338/photo_2026-11-25_23-48-10.jpg',
    bio: '17 tuổi. Thành viên của nhóm, cùng tham gia các hoạt động và đóng góp vào sự phát triển chung.',
  },
  {
    name: 'Nguyễn Minh Hằng',
    role: 'Thành viên',
    imageUrl: 'https://res.cloudinary.com/dbetucswi/image/upload/v1795625339/photo_2026-11-25_23-48-13.jpg',
    bio: '17 tuổi. Thành viên của nhóm, cùng tham gia các hoạt động và đóng góp vào sự phát triển chung.',
  },
  {
    name: 'Mai Hồng Ân',
    role: 'Thành viên',
    imageUrl: 'https://res.cloudinary.com/dbetucswi/image/upload/v1795625338/photo_2026-11-25_23-48-11.jpg',
    bio: '17 tuổi. Thành viên của nhóm, cùng tham gia các hoạt động và đóng góp vào sự phát triển chung.',
  },
  {
    name: 'Trương Nguyễn Như Phúc',
    role: 'Thành viên',
    imageUrl: 'https://res.cloudinary.com/dbetucswi/image/upload/v1795625338/photo_2026-11-25_23-48-14.jpg',
    bio: '17 tuổi. Thành viên của nhóm, cùng tham gia các hoạt động và đóng góp vào sự phát triển chung.',
  },
];

// 3. Đây là Server Component mặc định (Không cần 'use client' vì không có state/hook)
const AboutPage = () => {
  return (
    <div className="py-12 dark:bg-gray-900 container mx-auto px-4">
      {/* --- 1. Hero Section --- */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Về Chúng Tôi
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
          Hành trình tạo nên phong cách và chất lượng tại NUVORA.
        </p>
      </div>

      {/* --- 2. Our Story Section --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Câu chuyện của chúng tôi</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            NUVORA được thành lập từ năm 2026 với một mục tiêu đơn giản...
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Từ những ngày đầu tiên, chúng tôi đã không ngừng nỗ lực...
          </p>
        </div>
        <div className="order-1 md:order-2 relative h-64 md:h-96 w-full">
          {/* Thay img bằng Image */}
          <Image 
            src="https://res.cloudinary.com/dbetucswi/image/upload/v1795625338/photo_2026-11-25_23-48-04.jpg" 
            alt="Our Story" 
            fill // Tự động fill đầy thẻ cha (cần thẻ cha có relative)
            className="rounded-lg shadow-xl object-cover"
            sizes="(max-width: 768px) 100vw, 50vw" // Giúp load ảnh đúng kích thước thiết bị
          />
        </div>
      </div>

      {/* --- 3. Meet Our Team Section --- */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gặp gỡ đội ngũ</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Những con người làm nên thành công của NUVORA.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center">
              {/* Thay img bằng Image */}
              <div className="relative w-32 h-32 mb-4">
                <Image 
                  src={member.imageUrl} 
                  alt={member.name} 
                  fill
                  className="rounded-full object-cover"
                  sizes="128px"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{member.name}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">{member.role}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- 4. Our Values Section (Giữ nguyên SVG) --- */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">Giá trị cốt lõi</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* ... (Phần SVG icon giữ nguyên code cũ vì nó là vector, không cần sửa) ... */}
            <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Chất lượng</h3>
                <p className="text-gray-600 dark:text-gray-300">Cam kết sản phẩm đạt tiêu chuẩn cao nhất.</p>
            </div>
            {/* Các items khác tương tự */}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;