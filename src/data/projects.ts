export type ProjectStatus = 'completed' | 'in-progress' | 'missing';

export interface ProjectDetail {
  heading: string;
  content: string;
  type?: 'text' | 'list' | 'table' | 'image' | 'code';
  items?: string[];
  placeholder?: string;
}

export interface Project {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  status: ProjectStatus;
  skills: string[];
  gradientFrom: string;
  gradientTo: string;
  iconName: string;
  driveUrl: string;
  pdfUrl: string;
  details: ProjectDetail[];
}

export const projects: Project[] = [
  {
    id: 1,
    label: 'Bài tập 1 · Chương 1',
    title: 'Máy tính và các thiết bị ngoại vi',
    subtitle: 'Thao tác cơ bản với tệp tin và thư mục',
    description: 'Xây dựng cấu trúc thư mục tối ưu, áp dụng quy tắc đặt tên tệp rõ ràng và rèn luyện khả năng quản lý dữ liệu cá nhân.',
    status: 'completed',
    skills: ['Quản lý tệp tin', 'Đặt tên tệp', 'Tổ chức thư mục', 'Ảnh chụp minh họa'],
    gradientFrom: '#3B82F6',
    gradientTo: '#60A5FA',
    iconName: 'FolderOpen',
    driveUrl: 'https://drive.google.com/drive/folders/1_G8bF3OLJNNb74EPkizBchAUE0_4JBdA',
    pdfUrl: 'https://drive.google.com/drive/folders/1_G8bF3OLJNNb74EPkizBchAUE0_4JBdA',
    details: [
      { heading: 'Mục tiêu bài tập', content: '', type: 'list', items: ['Xây dựng cấu trúc thư mục tối ưu.', 'Áp dụng quy tắc đặt tên tệp rõ ràng và nhất quán.', 'Rèn luyện khả năng quản lý dữ liệu cá nhân.', 'Trình bày ảnh chụp minh họa cấu trúc thư mục.'] },
      { heading: 'Công cụ sử dụng', content: '', placeholder: '[Điền công cụ đã sử dụng]' },
      { heading: 'Cấu trúc thư mục đề xuất', content: '', type: 'image', placeholder: '[ẢNH_CẤU_TRÚC_THƯ_MỤC]' },
      { heading: 'Quy tắc đặt tên tệp', content: '', placeholder: '[Điền quy tắc đặt tên tệp]' },
      { heading: 'Quá trình thực hiện', content: '', placeholder: '[Điền quá trình thực hiện]' },
      { heading: 'Ảnh minh chứng', content: '', type: 'image', placeholder: '[ẢNH_MINH_CHỨNG_BÀI_1]' },
      { heading: 'Sản phẩm cuối cùng', content: '', placeholder: '[Điền mô tả sản phẩm]' },
      { heading: 'Điều em học được', content: '', placeholder: '[Điền những điều em học được]' },
      { heading: 'Tự đánh giá', content: '', placeholder: '[Điền tự đánh giá]' },
    ],
  },
  {
    id: 2,
    label: 'Bài tập 2 · Chương 2',
    title: 'Khai thác dữ liệu và thông tin',
    subtitle: 'Tìm kiếm và đánh giá thông tin học thuật',
    description: 'Sử dụng toán tử tìm kiếm nâng cao, tìm nguồn tin phù hợp và đánh giá độ tin cậy của các nguồn thông tin.',
    status: 'completed',
    skills: ['Tìm kiếm nâng cao', 'Đánh giá nguồn', 'Toán tử Boolean', 'Trích dẫn'],
    gradientFrom: '#6366F1',
    gradientTo: '#818CF8',
    iconName: 'Search',
    driveUrl: 'https://docs.google.com/document/d/1XqG7VOo7IfWbtpvr7wc0oUelT35pyd0Sjyy1E4c5h2s/edit?usp=drivesdk',
    pdfUrl: 'https://docs.google.com/document/d/1XqG7VOo7IfWbtpvr7wc0oUelT35pyd0Sjyy1E4c5h2s/edit?usp=drivesdk',
    details: [
      { heading: 'Câu hỏi hoặc chủ đề tìm kiếm', content: '', placeholder: '[Điền câu hỏi nghiên cứu]' },
      { heading: 'Từ khóa chính', content: '', placeholder: '[Điền các từ khóa]' },
      { heading: 'Các toán tử tìm kiếm đã sử dụng', content: '', placeholder: '[Điền toán tử tìm kiếm]' },
      { heading: 'Quá trình lọc kết quả', content: '', placeholder: '[Điền quá trình lọc]' },
      { heading: 'Bảng đánh giá nguồn', content: '', type: 'table', placeholder: '[BẢNG_ĐÁNH_GIÁ_NGUỒN]' },
      { heading: 'Nguồn được lựa chọn', content: '', placeholder: '[Điền nguồn đã chọn]' },
      { heading: 'Kết luận', content: '', placeholder: '[Điền kết luận]' },
      { heading: 'Trích dẫn tài liệu tham khảo', content: '', placeholder: '[Điền trích dẫn]' },
      { heading: 'Tự đánh giá', content: '', placeholder: '[Điền tự đánh giá]' },
    ],
  },
  {
    id: 3,
    label: 'Bài tập 2 · Chương 3',
    title: 'Tổng quan về trí tuệ nhân tạo',
    subtitle: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    description: 'So sánh prompt ban đầu với prompt cải tiến, phân tích sự khác biệt giữa hai kết quả AI.',
    status: 'completed',
    skills: ['Prompt engineering', 'Phân tích AI', 'So sánh kết quả', 'Tư duy phản biện'],
    gradientFrom: '#8B5CF6',
    gradientTo: '#A78BFA',
    iconName: 'Bot',
    driveUrl: 'https://docs.google.com/document/d/175NrSQTLe-9ptf74L_GKNxjlxoMCfud3u1S8vpsffL0/edit?usp=drivesdk',
    pdfUrl: 'https://docs.google.com/document/d/175NrSQTLe-9ptf74L_GKNxjlxoMCfud3u1S8vpsffL0/edit?usp=drivesdk',
    details: [
      { heading: 'Tác vụ học tập được lựa chọn', content: '', placeholder: '[Điền tác vụ học tập]' },
      { heading: 'Prompt ban đầu', content: '', type: 'code', placeholder: '[PROMPT_BAN_ĐẦU]' },
      { heading: 'Kết quả từ prompt ban đầu', content: '', placeholder: '[Điền kết quả]' },
      { heading: 'Vấn đề cần cải thiện', content: '', placeholder: '[Điền vấn đề]' },
      { heading: 'Prompt cải tiến', content: '', type: 'code', placeholder: '[PROMPT_CẢI_TIẾN]' },
      { heading: 'Kết quả từ prompt cải tiến', content: '', placeholder: '[Điền kết quả]' },
      { heading: 'Bảng so sánh', content: '', type: 'table', placeholder: '[Điền bảng so sánh]' },
      { heading: 'Kết luận', content: '', placeholder: '[Điền kết luận]' },
      { heading: 'Giới hạn của AI', content: '', placeholder: '[Điền nhận xét về giới hạn]' },
      { heading: 'Tự đánh giá', content: '', placeholder: '[Điền tự đánh giá]' },
    ],
  },
  {
    id: 4,
    label: 'Bài tập 3 · Chương 4',
    title: 'Giao tiếp và hợp tác trong môi trường số',
    subtitle: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    description: 'Sử dụng công cụ quản lý công việc nhóm, phân công nhiệm vụ, theo dõi tiến độ và phối hợp trực tuyến.',
    status: 'completed',
    skills: ['Làm việc nhóm', 'Quản lý dự án', 'Giao tiếp trực tuyến', 'Phân công nhiệm vụ'],
    gradientFrom: '#22D3EE',
    gradientTo: '#67E8F9',
    iconName: 'Users',
    driveUrl: 'https://docs.google.com/document/d/1QmS7jNng8MSL1uqpOqKo9cRM6CrAjdjoXpGBDwNwFIs/edit?usp=drivesdk',
    pdfUrl: 'https://docs.google.com/document/d/1QmS7jNng8MSL1uqpOqKo9cRM6CrAjdjoXpGBDwNwFIs/edit?usp=drivesdk',
    details: [
      { heading: 'Mục tiêu dự án nhóm', content: '', placeholder: '[Điền mục tiêu]' },
      { heading: 'Thành viên và vai trò', content: '', type: 'table', placeholder: '[Điền bảng thành viên]' },
      { heading: 'Công cụ được sử dụng', content: '', type: 'list', items: [], placeholder: '[Điền danh sách công cụ]' },
      { heading: 'Bảng phân công', content: '', type: 'table', placeholder: '[Điền bảng phân công]' },
      { heading: 'Timeline', content: '', placeholder: '[Điền timeline]' },
      { heading: 'Quy trình trao đổi', content: '', placeholder: '[Điền quy trình]' },
      { heading: 'Minh chứng hoạt động nhóm', content: '', type: 'image', placeholder: '[ẢNH_BẢNG_QUẢN_LÝ_DỰ_ÁN]' },
      { heading: 'Kết quả', content: '', placeholder: '[Điền kết quả]' },
      { heading: 'Khó khăn và cách xử lý', content: '', placeholder: '[Điền khó khăn]' },
      { heading: 'Tự đánh giá đóng góp cá nhân', content: '', placeholder: '[Điền tự đánh giá]' },
    ],
  },
  {
    id: 5,
    label: 'Bài tập 2 · Chương 5',
    title: 'Sáng tạo nội dung số',
    subtitle: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    description: 'Xây dựng sản phẩm nội dung số hoàn chỉnh với sự hỗ trợ của AI, ghi lại prompt, công cụ và các bước chỉnh sửa.',
    status: 'completed',
    skills: ['AI tạo sinh', 'Sáng tạo nội dung', 'Thiết kế số', 'Bản quyền nội dung'],
    gradientFrom: '#F472B6',
    gradientTo: '#F9A8D4',
    iconName: 'Palette',
    driveUrl: 'https://docs.google.com/document/d/199uhvY5tF5jfJYJ9lRnZ56VKB7QT4bIu/edit?usp=drivesdk&ouid=104822437334662982436&rtpof=true&sd=true',
    pdfUrl: 'https://docs.google.com/document/d/199uhvY5tF5jfJYJ9lRnZ56VKB7QT4bIu/edit?usp=drivesdk&ouid=104822437334662982436&rtpof=true&sd=true',
    details: [
      { heading: 'Ý tưởng ban đầu', content: '', placeholder: '[Điền ý tưởng]' },
      { heading: 'Đối tượng hướng tới', content: '', placeholder: '[Điền đối tượng]' },
      { heading: 'Công cụ AI đã dùng', content: '', type: 'list', items: [], placeholder: '[Điền công cụ AI]' },
      { heading: 'Prompt', content: '', type: 'code', placeholder: '[Điền prompt đã sử dụng]' },
      { heading: 'Bản nháp do AI hỗ trợ', content: '', placeholder: '[Điền mô tả bản nháp]' },
      { heading: 'Các chỉnh sửa của cá nhân', content: '', placeholder: '[Điền chỉnh sửa]' },
      { heading: 'Sản phẩm cuối cùng', content: '', type: 'image', placeholder: '[ẢNH_SẢN_PHẨM_BÀI_5]' },
      { heading: 'Bản quyền và nguồn tài nguyên', content: '', placeholder: '[Điền thông tin bản quyền]' },
      { heading: 'Đánh giá kết quả', content: '', placeholder: '[Điền đánh giá]' },
      { heading: 'Tự đánh giá', content: '', placeholder: '[Điền tự đánh giá]' },
    ],
  },
  {
    id: 6,
    label: 'Bài tập 4 · Chương 6',
    title: 'An toàn và liêm chính học thuật trong môi trường số',
    subtitle: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    description: 'Tìm hiểu rủi ro khi sử dụng AI, xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm.',
    status: 'completed',
    skills: ['Liêm chính học thuật', 'An toàn thông tin', 'Đạo đức AI', 'Tư duy phản biện'],
    gradientFrom: '#10B981',
    gradientTo: '#34D399',
    iconName: 'ShieldCheck',
    driveUrl: 'https://drive.google.com/file/d/1HX3N7_4vzl0ZzH0xhBtRX4eJ0-NkvtbX/view?usp=drivesdk',
    pdfUrl: 'https://drive.google.com/file/d/1HX3N7_4vzl0ZzH0xhBtRX4eJ0-NkvtbX/view?usp=drivesdk',
    details: [
      { heading: 'Những vấn đề đạo đức khi dùng AI', content: '', placeholder: '[Điền phân tích]' },
      { heading: 'Rủi ro về thông tin sai lệch', content: '', placeholder: '[Điền phân tích]' },
      { heading: 'Rủi ro về dữ liệu cá nhân', content: '', placeholder: '[Điền phân tích]' },
      { heading: 'Liêm chính học thuật', content: '', placeholder: '[Điền phân tích]' },
      { heading: 'Bộ nguyên tắc cá nhân', content: '', type: 'list', items: ['Em luôn kiểm tra lại thông tin do AI cung cấp.', 'Em không sử dụng AI để gian lận hoặc thay thế toàn bộ tư duy cá nhân.', 'Em không nhập thông tin cá nhân hoặc dữ liệu nhạy cảm vào công cụ AI.', 'Em ghi nhận việc sử dụng AI khi bài tập yêu cầu.', 'Em trích dẫn nguồn gốc tài liệu học thuật.', 'Em chịu trách nhiệm với sản phẩm cuối cùng của mình.'] },
      { heading: 'Tình huống áp dụng', content: '', placeholder: '[Điền tình huống]' },
      { heading: 'Cam kết sử dụng AI có trách nhiệm', content: '', placeholder: '[Điền cam kết]' },
      { heading: 'Tài liệu tham khảo', content: '', placeholder: '[Điền trích dẫn]' },
      { heading: 'Tự đánh giá', content: '', placeholder: '[Điền tự đánh giá]' },
    ],
  },
];

export function getStatusLabel(status: ProjectStatus): string {
  switch (status) {
    case 'completed': return 'Đã hoàn thành';
    case 'in-progress': return 'Đang cập nhật';
    case 'missing': return 'Chưa có minh chứng';
  }
}
