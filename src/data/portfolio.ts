export const owner = {
  fullName: 'Hoàng Thị Hồng Trà',
  studentId: '25041812',
  className: '25C8',
  major: 'Ngôn Ngữ và Văn Hóa Trung Quốc',
  university: 'ĐHNN-ĐHQGHN',
  birthDate: '17/06/2007',
  email: 'htra6566@gmail.com',
  phone: '0373291467',
  avatarUrl: '/avatar.jpg',
  googleDriveUrl: '[GOOGLE_DRIVE_URL]',
  googleFormUrl: '[GOOGLE_FORM_URL]',
  socialUrl: '[SOCIAL_URL]',
} as const;

export function getInitials(name: string): string {
  if (!name || name.startsWith('[')) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function isPlaceholder(value: string): boolean {
  return !value || value.startsWith('[') || value.trim() === '';
}

export const summaryCards = [
  {
    id: 'experience',
    title: 'Trải nghiệm cá nhân',
    icon: 'Sparkles',
    content: 'Quá trình xây dựng Portfolio giúp em hệ thống hóa lại những nội dung đã học và nhìn thấy sự liên kết giữa các chủ đề trong môn học. Thay vì chỉ lưu từng bài tập riêng lẻ, em đã học cách tổ chức chúng thành một sản phẩm có cấu trúc và mục tiêu rõ ràng.',
  },
  {
    id: 'knowledge',
    title: 'Kiến thức nổi bật',
    icon: 'BookOpen',
    content: 'Em hiểu rõ hơn về cách quản lý dữ liệu, tìm kiếm và đánh giá thông tin, xây dựng prompt, sử dụng công cụ hợp tác trực tuyến, sáng tạo nội dung với AI và bảo đảm liêm chính học thuật.',
  },
  {
    id: 'skills',
    title: 'Kỹ năng đã phát triển',
    icon: 'Zap',
    content: '',
    skills: [
      'Quản lý tệp tin',
      'Tìm kiếm học thuật',
      'Đánh giá nguồn',
      'Viết prompt',
      'Làm việc nhóm',
      'Thiết kế nội dung số',
      'Kiểm chứng kết quả AI',
      'Trình bày sản phẩm trực tuyến',
    ],
  },
  {
    id: 'highlight',
    title: 'Điều tâm đắc nhất',
    icon: 'Heart',
    content: 'Điều em tâm đắc nhất là AI chỉ phát huy hiệu quả khi người dùng xác định đúng mục tiêu, cung cấp ngữ cảnh rõ ràng và chủ động kiểm tra kết quả.',
  },
  {
    id: 'challenges',
    title: 'Khó khăn và cách khắc phục',
    icon: 'Shield',
    content: 'Khó khăn lớn nhất là lựa chọn thông tin cần trình bày, chuẩn hóa minh chứng và bảo đảm giao diện nhất quán trên nhiều kích thước màn hình. Em khắc phục bằng cách lập kế hoạch nội dung, chia công việc thành từng bước và kiểm tra website thường xuyên.',
  },
  {
    id: 'future',
    title: 'Định hướng tiếp theo',
    icon: 'Compass',
    content: 'Sau học phần, em muốn tiếp tục cải thiện kỹ năng sử dụng AI có trách nhiệm, nâng cao khả năng tìm kiếm thông tin và phát triển Portfolio thành nơi lưu trữ các dự án học tập trong tương lai.',
  },
] as const;

export interface Reference {
  author: string;
  year: string;
  title: string;
  source: string;
  url?: string;
  accessDate?: string;
}

export const references: Reference[] = [
  // Thêm tài liệu tham khảo tại đây
  // Ví dụ:
  // {
  //   author: 'Nguyễn Văn A',
  //   year: '2025',
  //   title: 'Tên tài liệu',
  //   source: 'Tên nguồn',
  //   url: 'https://example.com',
  //   accessDate: '01/07/2026',
  // },
];

export const portfolioYear = '2026';
export const courseName = 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo';
