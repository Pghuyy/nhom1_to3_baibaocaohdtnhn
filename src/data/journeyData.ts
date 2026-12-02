export interface PracticalActionItem {
  id: string;
  scope: 'Cá nhân' | 'Gia đình' | 'Nhà trường' | 'Cộng đồng';
  title: string;
  description: string;
}

export const PROJECT_CONTENT = {
  brand: 'BLUE TRACE',
  title: 'HÀNH TRÌNH BẢO VỆ MÔI TRƯỜNG NƯỚC',
  subtitle: 'Dự án hoạt động trải nghiệm của nhóm 1, tổ 3',
  introHeroImage: '/src/assets/images/intro_ocean_surface_1795690278004.jpg',
  introMessage:
    'Mỗi giọt nước đều mang theo dấu vết của những lựa chọn hôm nay. Hãy đi cùng chúng tôi từ hiện trường thực tế đến tri thức khoa học tại Quảng Ninh và suy ngẫm hành động.',
  introCta: 'BẮT ĐẦU HÀNH TRÌNH',
  journalTransitionQuote:
    'Bạn đã nhìn thấy những hành động thực tế. Nhưng bạn hiểu được bao nhiêu về việc bảo vệ môi trường nước?',
  journalTransitionSubnote:
    'Hãy tiếp tục bước sang thử thách 5 câu hỏi nhanh để kiểm chứng góc nhìn khoa học và thực tiễn tại địa phương.',
  journalTransitionCta: 'KHÁM PHÁ PHẦN TIẾP THEO',
  quizCompleteCta: 'KHÁM PHÁ PHẦN TIẾP THEO',
  libraryCompleteCta: 'QUAY VỀ DASHBOARD',
  dashboardOverview:
    'BLUE TRACE là hành trình trải nghiệm tương tác kết hợp phóng sự tư liệu thực tế, thử thách nhận thức và 5 phần tri thức chuyên sâu về bảo vệ môi trường và nguồn nước tỉnh Quảng Ninh.',
  dashboardCoreMessage:
    'Bảo vệ nguồn nước Quảng Ninh không bắt đầu từ những khẩu hiệu lớn lao, mà từ sự trung thực khi nhìn thẳng vào dòng chảy quanh mình và sự bền bỉ trong từng thói quen hằng ngày.',
  dashboardClosingQuote:
    'Nước không giữ lại lời hứa; nước chỉ phản chiếu những gì con người để lại. Khi bạn thay đổi một thói quen nhỏ hôm nay, vịnh biển và sông suối quê hương ngày mai sẽ giữ được sự trong lành.',
};

export const PRACTICAL_ACTIONS: PracticalActionItem[] = [
  {
    id: 'act-oil',
    scope: 'Gia đình',
    title: 'Thu gom dầu ăn thừa, không đổ xuống bồn rửa',
    description:
      'Ngăn dầu mỡ kết mảng trong đường ống dốc đô thị và hạn chế hình thành lớp màng làm giảm oxy hòa tan khi chảy ra kênh rạch và vịnh biển.',
  },
  {
    id: 'act-plastic',
    scope: 'Cá nhân',
    title: 'Mang bình nước cá nhân, từ chối chai nhựa dùng một lần',
    description:
      'Giảm rác thải nhựa trôi xuống miệng cống đường bao biển và bãi tắm — nguồn phát sinh trực tiếp vi nhựa trong hệ sinh thái thủy sinh.',
  },
  {
    id: 'act-chemical',
    scope: 'Gia đình',
    title: 'Phân loại pin cũ, thuốc hết hạn và hóa chất tẩy rửa',
    description:
      'Không thải bỏ chất tẩy rửa đậm đặc hay pin hỏng lẫn vào rác sinh hoạt để ngăn kim loại nặng thấm xuống mạch nước ngầm và hồ chứa.',
  },
  {
    id: 'act-school',
    scope: 'Nhà trường',
    title: 'Kiểm tra, khóa vòi nước rò rỉ và giữ sạch rãnh thoát nước trường học',
    description:
      'Chủ động tiết kiệm nguồn nước sạch dẫn từ hồ chứa đầu nguồn và không để rác rơi vào mương thoát nước sân trường trước mùa mưa.',
  },
  {
    id: 'act-community',
    scope: 'Cộng đồng',
    title: 'Tham gia làm sạch bờ kè, rừng ngập mặn và báo cáo điểm xả thải',
    description:
      'Đồng hành cùng Đoàn trường, địa phương dọn rác ven bờ vịnh, bảo vệ đai rừng ngập mặn và ghi nhận kịp thời các điểm nước thải bất thường.',
  },
  {
    id: 'act-detergent',
    scope: 'Gia đình',
    title: 'Ưu tiên sản phẩm tẩy rửa phân hủy sinh học, dùng đúng liều lượng',
    description:
      'Hạn chế lượng phốt phát và chất tẩy hóa học dư thừa theo nước giặt rửa đi qua cống rãnh ra cửa sông và vùng nước ven vịnh.',
  },
];
