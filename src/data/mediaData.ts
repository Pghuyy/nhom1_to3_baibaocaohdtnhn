import type { MediaCategory, MediaItem } from '../types/journey';

export const MEDIA_CATEGORY_LABELS: Record<MediaCategory, string> = {
  'boi-canh': '01. Thực trạng tại Quảng Ninh',
  'chuan-bi': '02. Dấu vết lưu vực & chuẩn bị',
  'hanh-dong': '03. Giải pháp hành động tại chỗ',
  'thanh-qua': '04. Bảo vệ hệ quả lâu dài',
};

export const MEDIA_CATEGORY_SHORT: Record<MediaCategory, string> = {
  'boi-canh': 'Thực trạng',
  'chuan-bi': 'Chuẩn bị',
  'hanh-dong': 'Hành động',
  'thanh-qua': 'Thành quả',
};

/**
 * Bộ khung tư liệu thực địa gắn với tỉnh Quảng Ninh.
 * Quản trị viên đăng nhập trang /admin để cập nhật ảnh/video thực tế lên Supabase Storage
 * cho toàn bộ người xem cùng trải nghiệm.
 */
export const DEFAULT_MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'sample-01',
    title: '01 · Thực trạng cửa xả ven vịnh sau những cơn mưa dốc',
    type: 'image',
    url: '/src/assets/images/editorial_water_pollution_1795690278210.jpg',
    caption:
      'Chỉ sau một cơn mưa rào tháng Bảy, dòng nước từ các khu dân cư bám sườn đồi Hòn Gai – Bãi Cháy mang theo túi ni-lông, cặn dầu mỡ nhà bếp và bùn mịn đổ thẳng xuống mép kè vịnh Hạ Long. Khi thủy triều rút, lớp rác nhựa mắc lại dọc khe đá trở thành lời nhắc trực diện nhất về áp lực đô thị lên dải nước ven bờ Quảng Ninh. (Khung tư liệu mẫu — cập nhật ảnh thực tế qua Quản trị)',
    category: 'boi-canh',
    capturedAt: 'Thực địa · Mùa mưa vùng vịnh',
    location: 'Đường bao biển Hòn Gai – Cửa Lục, Hạ Long, Quảng Ninh',
    order: 0,
    isPublished: true,
    isCover: true,
    isSample: true,
    storageSource: 'sample',
  },
  {
    id: 'sample-02',
    title: '02 · Lần theo mạch nước ngọt từ hồ Yên Lập ra tới biển',
    type: 'image',
    url: '/src/assets/images/editorial_river_watershed_1795690278584.jpg',
    caption:
      'Trước khi ra hiện trường, cả nhóm chuẩn bị găng tay bảo hộ, kẹp thu gom, lọ quan sát độ đục và lập sơ đồ các nhánh suối ngắn dốc của Quảng Ninh. Từ nguồn nước mặt tại hồ Yên Lập, hồ Cao Vân nuôi sống hơn một triệu dân đất liền đến vùng nước lợ cửa sông, mỗi điểm nghẽn rác hay sạt lở bùn khoáng ở thượng nguồn đều phản chiếu ngay xuống vùng vịnh phía dưới. (Khung tư liệu mẫu — cập nhật ảnh chuẩn bị qua Quản trị)',
    category: 'chuan-bi',
    capturedAt: 'Khảo sát · Trước ngày ra quân',
    location: 'Lưu vực hồ Yên Lập – sông Ba Chẽ, tỉnh Quảng Ninh',
    order: 1,
    isPublished: true,
    isCover: false,
    isSample: true,
    storageSource: 'sample',
  },
  {
    id: 'sample-03',
    title: '03 · Hành động tại nguồn: khơi rãnh thoát nước và thu gom mảnh xốp',
    type: 'image',
    url: '/src/assets/images/editorial_clean_water_action_1795690279588.jpg',
    caption:
      'Thay vì chờ nước cuốn rác ra khơi, nhóm tập trung làm sạch song chắn rác ven đường bao biển và nhặt từng mảnh phao xốp trắng vỡ vụn từ hoạt động nuôi trồng thủy sản trôi dạt vào mép đá. Mỗi túi rác được phân loại ngay tại bờ là hàng nghìn hạt vi nhựa được chặn lại trước khi chui vào lớp bùn đáy và đi qua con hàu Vân Đồn, con ngán Quảng Yên. (Khung tư liệu mẫu — cập nhật ảnh hành động qua Quản trị)',
    category: 'hanh-dong',
    capturedAt: 'Hành động · Hiện trường ven vịnh',
    location: 'Bờ kè Bái Tử Long – bãi triều Quảng Yên, Quảng Ninh',
    order: 2,
    isPublished: true,
    isCover: false,
    isSample: true,
    storageSource: 'sample',
  },
  {
    id: 'sample-04',
    title: '04 · Giữ đai rừng ngập mặn Đồng Rui và nguồn nước bền vững',
    type: 'image',
    url: '/src/assets/images/intro_ocean_surface_1795690278004.jpg',
    caption:
      'Khi dải bờ triều được trả lại sự thông thoáng, bộ rễ cây ngập mặn Đồng Rui – Tiên Yên tiếp tục lọc bùn, giữ oxy hòa tan cho vùng vụng kín và bảo vệ bãi giống thủy sản tự nhiên của ngư dân. Hành trình khép lại bằng cam kết cụ thể của học sinh Quảng Ninh: gạn dầu ăn thừa tại bếp, bỏ chai nhựa dùng một lần và giữ sạch dòng chảy quê hương. (Khung tư liệu mẫu — cập nhật ảnh thành quả qua Quản trị)',
    category: 'thanh-qua',
    capturedAt: 'Tổng kết · Cam kết cộng đồng',
    location: 'Rừng ngập mặn Đồng Rui (Tiên Yên) – Vịnh Hạ Long, Quảng Ninh',
    order: 3,
    isPublished: true,
    isCover: false,
    isSample: true,
    storageSource: 'sample',
  },
];
