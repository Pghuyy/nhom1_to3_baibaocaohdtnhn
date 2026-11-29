import type { LocalContextConfig, QuizQuestion } from '../types/journey';

export function buildQuizQuestions(localContext: LocalContextConfig): QuizQuestion[] {
  return [
    {
      id: 'q1-role',
      topicNumber: 1,
      topicLabel: 'Vai trò của môi trường & nguồn nước',
      question:
        'Vì sao tại tỉnh Quảng Ninh, việc bảo vệ rừng phòng hộ đầu nguồn và đai rừng ngập mặn ven biển lại quyết định trực tiếp chất lượng nguồn nước ngọt lẫn nước vịnh?',
      options: [
        'Vì rừng chỉ tạo cảnh quan du lịch, không ảnh hưởng tới dòng chảy hay độ đục của nước.',
        'Vì mạng lưới sông suối Quảng Ninh ngắn và dốc; thảm rừng giúp giữ nước mưa bổ cập hồ chứa mùa khô và lọc bùn đất, chất dinh dưỡng trước khi đổ ra vịnh.',
        'Vì nước ngọt dễ khai thác trên đất liền hoàn toàn tách biệt với vùng biển ven bờ.',
        'Vì mọi dòng nước tự nhiên đều có khả năng tự làm sạch tức thì dù lượng chất thải lớn đến đâu.',
      ],
      correctIndex: 1,
      explanation:
        'Sông ngòi Quảng Ninh có đặc thù ngắn và dốc (sông Ba Chẽ, Tiên Yên, Đá Bạc, Mông Dương). Rừng đầu nguồn giữ nước cho các hồ như Yên Lập, Cao Vân vào mùa khô, còn rừng ngập mặn Đồng Rui – Quảng Yên đóng vai trò bộ lọc sinh học bảo vệ vùng vịnh.',
    },
    {
      id: 'q2-local',
      topicNumber: 2,
      topicLabel: 'Thực trạng nguồn nước tại Quảng Ninh',
      isLocalEditable: true,
      question: `Khi quan sát thực tế tại ${localContext.locationName} (${localContext.waterBodyName}), dấu hiệu nào phản ánh sớm nhất áp lực ô nhiễm lên dòng nước quanh khu dân cư?`,
      options: [
        'Mặt nước luôn giữ nguyên độ trong suốt và không bao giờ xuất hiện mùi lạ sau mưa lớn.',
        'Rác thải nhựa, mảnh phao xốp tích tụ dọc bờ kè và cửa cống, nước đổi màu đục bất thường, có váng dầu hoặc mùi hôi khi mực nước xuống thấp.',
        'Các loài cá bản địa tự nhiên sinh sôi dày đặc hơn ở những khu vực gần miệng cống xả thải.',
        'Thủy triều lên xuống theo chu kỳ tự nhiên không liên quan đến nước thải đô thị.',
      ],
      correctIndex: 1,
      explanation: `Ghi nhận thực địa (${localContext.locationName}): ${localContext.localObservation} Việc quan sát rác nhựa, phao xốp, váng dầu và độ đục tại cửa cống giúp nhận diện sớm áp lực lên thủy vực.`,
    },
    {
      id: 'q3-causes',
      topicNumber: 3,
      topicLabel: 'Nguyên nhân gây áp lực lên nguồn nước',
      question:
        'Nhóm nguyên nhân nào hiện nay gây áp lực tổng hợp rõ rệt nhất lên dải nước ven bờ và kênh thoát nước đô thị tại Quảng Ninh?',
      options: [
        'Nước mưa sạch tự nhiên rơi xuống mặt vịnh Hạ Long vào mùa hạ.',
        'Sự quang hợp ban ngày của thực vật thủy sinh bản địa.',
        'Nước thải sinh hoạt đô thị ven biển chưa xử lý triệt để, rác thải nhựa – phao xốp thủy sản, váng dầu tàu thuyền và dòng rửa trôi bùn khoáng sau mưa lớn.',
        'Hiện tượng thủy triều lên xuống định kỳ theo chu kỳ Mặt Trăng.',
      ],
      correctIndex: 2,
      explanation:
        'Áp lực nước tại Quảng Ninh đến từ nhiều phía: nước thải sinh hoạt khu dân cư bám vịnh, nước rửa trôi từ vùng khai khoáng – công nghiệp khi mưa lớn, phao xốp/rác nhựa nuôi biển và váng dầu giao thông thủy.',
    },
    {
      id: 'q4-consequences',
      topicNumber: 4,
      topicLabel: 'Hậu quả của suy thoái nguồn nước',
      question:
        'Hiện tượng phú dưỡng (dư thừa nitơ, phốt pho từ nước thải) và vi nhựa tích tụ trong các vụng biển kín gió ở vịnh Hạ Long – Bái Tử Long gây hệ lụy gì?',
      options: [
        'Giúp nước vịnh trong xanh hơn và tăng oxy hòa tan suốt cả ngày lẫn đêm.',
        'Gây tảo nở hoa làm cạn oxy hòa tan khi phân hủy khiến thủy sinh vật ngạt thở, đồng thời vi nhựa và độc tố tích lũy qua hàu, cá quay ngược vào chuỗi thức ăn.',
        'Chỉ làm đổi màu bề mặt vài giờ mà không ảnh hưởng tới ngư dân hay du lịch.',
        'Giúp các xã đảo như Cô Tô, Vân Đồn tự động có thêm nước ngọt vào mùa khô.',
      ],
      correctIndex: 1,
      explanation:
        'Trong các vụng biển kín ít trao đổi nước, phú dưỡng làm tụt giảm oxy hòa tan (DO) gây chết thủy sinh tầng đáy, còn vi nhựa từ phao xốp và rác thải dễ tích tụ trong sinh vật ăn lọc như hàu, ngao.',
    },
    {
      id: 'q5-solutions',
      topicNumber: 5,
      topicLabel: 'Giải pháp tại Quảng Ninh',
      question:
        'Với vai trò là học sinh THPT tại Quảng Ninh, tổ hợp hành động nào mang lại giá trị thực chất và bền vững nhất để bảo vệ nguồn nước quê hương?',
      options: [
        'Chỉ chờ đợi các đợt tổng vệ sinh lớn mỗi năm một lần mới tham gia.',
        'Không đổ dầu ăn thừa và hóa chất xuống cống, mang bình nước cá nhân, giữ sạch rãnh thoát nước trước mùa mưa, bảo vệ rừng ngập mặn và phản ánh điểm xả thải bất thường.',
        'Thu gom rác ven vịnh rồi đốt trực tiếp sát bờ kè để đỡ công vận chuyển.',
        'Dùng thật nhiều hóa chất tẩy rửa mạnh để át mùi hôi của cống thoát nước.',
      ],
      correctIndex: 1,
      explanation:
        'Vì đô thị Quảng Ninh dốc sát biển, chặn dầu mỡ – hóa chất – rác nhựa ngay tại gia đình và trường học kết hợp bảo vệ rừng ngập mặn và giám sát cộng đồng là tuyến phòng vệ thiết thực nhất.',
    },
  ];
}
