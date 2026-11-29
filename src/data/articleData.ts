import type { Article, ArticlePartCode } from '../types/journey';

export const ARTICLE_TOPICS: {
  partNumber: 1 | 2 | 3 | 4 | 5;
  code: ArticlePartCode;
  title: string;
  short: string;
}[] = [
  {
    partNumber: 1,
    code: 'moi-truong',
    title: 'Vai trò của môi trường',
    short: 'Phần 1 · Vai trò môi trường',
  },
  {
    partNumber: 2,
    code: 'nguon-nuoc',
    title: 'Vai trò của nguồn nước',
    short: 'Phần 2 · Vai trò nguồn nước',
  },
  {
    partNumber: 3,
    code: 'thuc-trang',
    title: 'Thực trạng hiện nay',
    short: 'Phần 3 · Thực trạng Quảng Ninh',
  },
  {
    partNumber: 4,
    code: 'hau-qua',
    title: 'Hậu quả đối với Quảng Ninh',
    short: 'Phần 4 · Hậu quả',
  },
  {
    partNumber: 5,
    code: 'giai-phap',
    title: 'Giải pháp tại Quảng Ninh',
    short: 'Phần 5 · Giải pháp',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'part-1-moi-truong',
    partNumber: 1,
    partCode: 'moi-truong',
    topicTitle: 'Vai trò của môi trường',
    title: 'Mạch nối giữa núi đá vôi, rừng đầu nguồn và vịnh biển ở Quảng Ninh',
    subtitle:
      'Vì sao môi trường Quảng Ninh không phải khung cảnh tĩnh lặng ngoài cửa sổ lớp học, mà là hệ thống bảo hiểm sống còn của cả vùng Đông Bắc',
    summary:
      'Phân tích cấu trúc địa hình dốc đặc trưng của tỉnh Quảng Ninh từ dãy Yên Tử – Bình Liêu xuống rừng ngập mặn Đồng Rui và vịnh Hạ Long, làm rõ ba vai trò nền tảng và ngưỡng chịu tải của tự nhiên địa phương.',
    readTimeMinutes: 9,
    imageUrl: '/src/assets/images/editorial_river_watershed_1795690278584.jpg',
    imageCaption:
      'Thảm thực vật đầu nguồn và vùng ven vịnh tạo thành lá chắn sinh thái liên hoàn tại Quảng Ninh.',
    sections: [
      {
        heading: '1. Một tỉnh vừa có rừng biên giới vừa mở ra vịnh di sản',
        paragraphs: [
          'Ít có địa phương nào tại Việt Nam mang cấu trúc sinh thái nén chặt và giàu độ tương phản như Quảng Ninh. Chỉ trong một dải đất hẹp theo chiều Bắc – Nam, địa hình chuyển tiếp liên tục từ những sống núi cao vùng Bình Liêu, Ba Chẽ, dãy Yên Tử – Đông Triều, qua các thung lũng than Uông Bí – Hòn Gai – Cẩm Phả rồi đổ thẳng xuống hàng nghìn đảo đá vôi của vịnh Hạ Long, vịnh Bái Tử Long và vùng biển đảo Vân Đồn, Cô Tô.',
          'Chính độ dốc tự nhiên ấy khiến mọi yếu tố môi trường ở Quảng Ninh liên kết với nhau chặt chẽ hơn bất kỳ nơi nào khác. Một trận mưa lớn trút xuống triền núi Yên Tử hay rừng phòng hộ Ba Chẽ chỉ mất vài giờ để dồn xuống hệ thống sông suối ngắn dốc rồi chảy thẳng ra vịnh Cửa Lục hoặc bờ biển Cẩm Phả. Không khí, đất rừng, nền địa chất đá vôi và mặt biển không tồn tại tách rời; chúng vận hành như một cơ thể thống nhất mà mỗi thay đổi ở sườn đồi phía trên đều lập tức để lại dấu vết ở mép nước phía dưới.',
          'Với học sinh lớn lên giữa Hạ Long, Uông Bí, Cẩm Phả hay Tiên Yên, môi trường không phải bức tranh phong cảnh chỉ mở ra vào dịp tham quan cuối kỳ. Đó là luồng gió mang hơi muối làm dịu cái nóng hầm hập của mặt đường nhựa tháng Sáu, là tán rừng thông và keo giữ đất đá không sạt xuống khu dân cư mỗi mùa mưa bão, và là tầng đất – nước nuôi dưỡng từng bữa cơm gia đình.',
        ],
      },
      {
        heading: '2. Không gian sinh tồn và bộ máy điều hòa khí hậu bản địa',
        paragraphs: [
          'Vai trò dễ nhận thấy nhất của môi trường Quảng Ninh là tạo dựng không gian sinh tồn an toàn trước thời tiết cực đoan của vùng duyên hải Bắc Bộ. Tỉnh nằm trên hành lang đón gió mùa Đông Bắc vào mùa đông và chịu ảnh hưởng trực tiếp của bão, áp thấp nhiệt đới từ Biển Đông vào mùa hạ – thu. Nếu không có dải núi đá vôi trùng điệp ngoài khơi vịnh Hạ Long và Bái Tử Long làm bức tường chắn sóng tự nhiên, những khu đô thị ven bờ như Bãi Cháy, Hòn Gai, Cẩm Phả sẽ hứng trọn sức tàn phá trực diện của triều cường và sóng lớn.',
          'Ở vùng chuyển tiếp giữa đất liền và biển, các cánh rừng ngập mặn tại Đồng Rui (Tiên Yên), Đầm Hà, Hải Hà và ven sông Bạch Đằng đóng vai trò như một bộ giảm xóc sinh học. Bộ rễ đan dày của cây trang, cây đước, cây vẹt giữ lại lớp bùn mịn, triệt tiêu tới hơn một nửa năng lượng sóng vỗ bờ và ngăn mặn xâm nhập sâu vào đồng ruộng khu vực Quảng Yên, Đông Triều.',
          'Trên đất liền, những mảng xanh còn lại ở khu bảo tồn thiên nhiên Đồng Sơn – Kỳ Thượng hay rừng quốc gia Yên Tử lại giữ chức năng điều hòa vi khí hậu. Tán rừng hấp thụ bức xạ mặt trời, nhả hơi ẩm và lọc bụi mịn phát sinh từ giao thông, bến cảng cũng như hoạt động công nghiệp nặng, giữ cho nhiệt độ mùa hè ở các phường trung tâm không bị đẩy lên mức cực đoan như hiệu ứng đảo nhiệt bê tông thuần túy.',
        ],
        highlight:
          'Dải rừng phòng hộ phía Tây Bắc và đai rừng ngập mặn ven biển chính là hai cánh tay ôm giữ bình yên cho cả nhịp sống đô thị – công nghiệp – du lịch của Quảng Ninh.',
      },
      {
        heading: '3. Kho tài nguyên vật chất gắn liền với sinh kế nhiều thế hệ',
        paragraphs: [
          'Từ hơn một thế kỷ nay, nền kinh tế Quảng Ninh gắn với những món quà vật chất từ môi trường tự nhiên: bể than Đông Bắc nằm sâu dưới lòng đất, đất sét làm vật liệu xây dựng ở Đông Triều, đá vôi và cảnh quan karst độc nhất vô nhị trên vịnh Hạ Long, cùng ngư trường phong phú quanh Cô Tô, Vân Đồn, Móng Cái.',
          'Tuy nhiên, nhìn môi trường thuần túy như một kho nguyên liệu để đào xới và bán đi là cách tiếp cận cũ kỹ đã bộc lộ giới hạn. Giá trị lâu dài của môi trường Quảng Ninh nằm ở nguồn vốn sinh thái tái tạo được: một cánh rừng ngập mặn khỏe mạnh tại Đồng Rui tạo ra bãi giống tự nhiên cho cua biển, sá sùng, tôm rảo và sò huyết — những nguồn thu nhập nuôi sống hàng nghìn hộ dân ven biển qua nhiều đời mà không phải đánh đổi bằng sự cạn kiệt đất đai.',
          'Tương tự, giá trị hàng tỷ đô la mỗi năm của ngành du lịch Quảng Ninh không đến từ những khối bê tông khách sạn đơn lẻ, mà dựa trực tiếp vào độ trong của nước vịnh, hình dáng nguyên vẹn của các hang động đá vôi và bầu không khí biển trong lành. Môi trường tự nhiên ở đây chính là "vốn gốc" sinh lời cho toàn bộ đời sống kinh tế – xã hội của tỉnh.',
        ],
      },
      {
        heading: '4. Chức năng tự làm sạch và ngưỡng chịu tải mong manh của vùng mỏ – biển',
        paragraphs: [
          'Bên cạnh việc che chở và nuôi sống con người, môi trường tự nhiên còn âm thầm thực hiện chức năng tiếp nhận và chuyển hóa chất thải. Bãi triều ngập mặn ven vịnh Cửa Lục hay khu vực Quảng Yên hoạt động như một nhà máy xử lý sinh học tự nhiên khổng lồ: rễ cây và hệ vi sinh vật trong bùn đáy hấp thụ bớt đạm, lân dư thừa từ dòng chảy nông nghiệp, giữ lại hạt lơ lửng trước khi nước hòa vào biển khơi.',
          'Nhưng tự nhiên không có chiếc dạ dày vô đáy. Vì phần lớn sông suối Quảng Ninh ngắn và dốc, lại chảy qua nhiều khu đô thị bám sát bờ vịnh và các vùng khai thác khoáng sản, tốc độ pha loãng ở những vụng biển kín gió có giới hạn rất rõ ràng. Khi lượng nước thải hữu cơ, bùn than, dầu mỡ tàu thuyền và rác nhựa vượt quá sức chịu tải sinh thái, cơ chế tự làm sạch lập tức gãy nhịp.',
          'Sự đổi thay ít khi báo trước bằng tiếng còi báo động. Một bãi triều có thể chịu đựng áp lực âm thầm suốt nhiều năm liền trước khi hệ động vật đáy sụt giảm đột ngột, mùi hôi bốc lên lúc triều rút và màu nước không còn trong xanh nữa. Hiểu đúng vai trò và giới hạn của môi trường Quảng Ninh là bước đầu tiên để thế hệ trẻ không nhìn mảnh đất mình đang sống bằng sự vô tâm quen mắt.',
        ],
      },
    ],
    references: [
      'Cổng thông tin điện tử tỉnh Quảng Ninh – Địa lý tự nhiên và đa dạng sinh học vùng Đông Bắc.',
      'Luật Bảo vệ môi trường Việt Nam (72/2020/QH14) – Nguyên tắc bảo vệ sức tải môi trường.',
      'Nghiên cứu giá trị dịch vụ hệ sinh thái rừng ngập mặn Đồng Rui (Tiên Yên, Quảng Ninh).',
    ],
  },
  {
    id: 'part-2-nguon-nuoc',
    partNumber: 2,
    partCode: 'nguon-nuoc',
    topicTitle: 'Vai trò của nguồn nước',
    title: 'Từ hồ Yên Lập đến vịnh Hạ Long: Mạng lưới nước định hình sự sống Quảng Ninh',
    subtitle:
      'Giải mã nghịch lý của một tỉnh giáp biển, nhiều mưa mùa hạ nhưng vẫn đối mặt nguy cơ thiếu nước ngọt cục bộ vào mùa khô',
    summary:
      'Khảo sát vai trò sống còn của hệ thống sông ngắn dốc (Ba Chẽ, Tiên Yên, Đá Bạc, Mông Dương), các hồ chứa lớn (Yên Lập, Cao Vân, Trúc Bài Sơn), mạch nước ngầm vùng núi đá vôi và vùng nước lợ – mặn ven vịnh.',
    readTimeMinutes: 9,
    imageUrl: '/src/assets/images/intro_ocean_surface_1795690278004.jpg',
    imageCaption:
      'Từ nước ngọt đầu nguồn tới mặt biển vịnh Hạ Long, mọi tầng nước tại Quảng Ninh đều liên thông trực tiếp.',
    sections: [
      {
        heading: '1. Đặc thù "sông ngắn, dốc mạnh" và bài toán giữ từng giọt nước ngọt',
        paragraphs: [
          'Khác với vùng đồng bằng sông Hồng có sông lớn chảy chậm và bồi đắp phù sa quanh năm, mạng lưới sông ngòi nội tỉnh Quảng Ninh như sông Ba Chẽ, sông Tiên Yên, sông Đá Bạc, sông Mông Dương hay sông Ka Long đều mang đặc điểm ngắn, lòng hẹp và độ dốc lớn. Nguồn nước bắt nguồn từ dãy núi phía Bắc và Tây Bắc tỉnh, đổ xuống đồng bằng ven biển hẹp rồi thoát ra biển rất nhanh.',
          'Đặc điểm thủy văn này tạo nên một thử thách khắc nghiệt: vào mùa mưa từ tháng 5 đến tháng 9, nước lũ lên nhanh, mang theo bùn đất tràn qua các tuyến đường giao thông và khu dân cư chân đồi; nhưng bước sang mùa khô từ tháng 11 đến tháng 4 năm sau, dòng chảy tự nhiên sụt giảm rất mạnh, nhiều suối đầu nguồn gần như trơ đá cuội trong khi thủy triều mặn lại lấn sâu vào cửa sông.',
          'Vì vậy, ở Quảng Ninh, nước ngọt không tự nhiên nằm chờ sẵn để con người mở vòi là có. Toàn tỉnh phải dựa vào một hệ thống hồ chứa nhân tạo và hồ thủy lợi chiến lược như hồ Yên Lập (Quảng Yên – Hạ Long), hồ Cao Vân (Cẩm Phả – Hạ Long), hồ Khe Chè (Đông Triều), hồ Chúc Bài Sơn (Hải Hà) để "gửi tiết kiệm" nước mưa mùa hạ cho suốt nửa năm khô hanh còn lại.',
        ],
      },
      {
        heading: '2. Hồ chứa, mạch ngầm vùng mỏ và an ninh sinh hoạt của hơn một triệu dân',
        paragraphs: [
          'Mỗi buổi sáng học sinh ở Bãi Cháy, Hòn Gai hay Cẩm Phả rửa mặt, uống nước lọc trước khi đến trường, dòng nước ấy đã đi qua một hành trình dài từ những hồ chứa đầu nguồn như Yên Lập hay Cao Vân, qua trạm bơm, bể lắng lọc của nhà máy nước sạch trước khi đến từng vòi nước gia đình. Nếu chất lượng nước thô trong hồ bị xáo trộn bởi bùn đất rửa trôi từ đồi trọc hay hóa chất nông nghiệp từ vùng phụ cận, áp lực lập tức dồn thẳng lên hệ thống cấp nước toàn đô thị.',
          'Bên cạnh nước mặt, nước ngầm tại Quảng Ninh giữ một vị trí đặc biệt nhạy cảm vì gắn liền với tầng địa chất đá vôi karst và các vỉa than vùng Đông Bắc. Nhiều khu vực nông thôn miền núi, vùng cao Bình Liêu, Ba Chẽ và đặc biệt là các xã đảo như Quan Lạn, Minh Châu (Vân Đồn) hay Cô Tô phụ thuộc đáng kể vào tầng chứa nước ngầm nông và các hồ chứa nhỏ trên đảo để duy trì nước sinh hoạt.',
          'Khi bề mặt đất đô thị bị bê tông hóa nhanh, nước mưa ít thấm xuống đất để bổ cập cho mạch ngầm mà trượt tuột xuống cống thoát nước ra vịnh. Cùng lúc đó, việc khai thác nước ngầm quá mức hoặc làm biến đổi dòng thấm tự nhiên quanh các moong khai trường dễ khiến mực nước ngầm hạ thấp và mở đường cho nước biển mặn xâm nhập vào tầng chứa nước ngọt ven bờ.',
        ],
        highlight:
          'Với địa hình dốc sát biển của Quảng Ninh, một giọt nước mưa không giữ lại được trên đồi rừng hay hồ chứa sẽ mất dấu ngoài biển chỉ trong vài giờ.',
      },
      {
        heading: '3. Nước lợ và nước mặn ven vịnh: Nền tảng cho sinh kế biển và du lịch',
        paragraphs: [
          'Nếu nước ngọt giữ cho đô thị, nông nghiệp Đông Triều – Quảng Yên và các nhà máy công nghiệp vận hành, thì vùng nước lợ cửa sông và nước mặn vịnh Hạ Long – Bái Tử Long – Vân Đồn lại là không gian sống của một hệ sinh thái biển giàu giá trị bậc nhất miền Bắc. Sự pha trộn hài hòa giữa nước ngọt từ sông Bạch Đằng, sông Diễn Vọng, sông Tiên Yên với nước biển Biển Đông tạo nên độ mặn và nguồn dinh dưỡng tự nhiên lý tưởng.',
          'Chính môi trường nước vùng triều và ven đảo ấy nuôi dưỡng hàng trăm loài thủy hải sản đặc trưng như hàu Thái Bình Dương ở Vân Đồn – Quảng Yên, sá sùng ở Quan Lạn – Minh Châu, ngán ở Quảng Yên, tu hài, cá song, ghẹ xanh và các rạn san hô tầng nông. Hàng chục nghìn lao động miền biển Quảng Ninh gắn bát cơm hằng ngày của gia đình vào sự ổn định lý hóa của khối nước này.',
          'Hơn thế nữa, mặt nước xanh ngọc đặc trưng của vịnh Hạ Long là lý do du khách từ khắp thế giới tìm đến Quảng Ninh. Chỉ cần độ trong giảm sút, rác nổi dày lên hoặc xuất hiện váng dầu ở khu vực bến cảng Tuần Châu, Hạ Long, cả thương hiệu du lịch di sản mà tỉnh gây dựng nhiều thập kỷ sẽ bị tổn thương trực tiếp.',
        ],
      },
      {
        heading: '4. Nước là sợi dây nối sức khỏe cá nhân với kỷ luật cộng đồng',
        paragraphs: [
          'Ở cấp độ sinh học cá nhân, nước chiếm khoảng hai phần ba cơ thể mỗi người, quyết định sức khỏe tiêu hóa, khả năng học tập và sức đề kháng. Tổ chức Y tế Thế giới từ lâu đã chỉ ra mối liên hệ trực tiếp giữa chất lượng nước sinh hoạt với tỷ lệ bệnh đường ruột, bệnh ngoài da và chi phí y tế của hộ gia đình.',
          'Ở Quảng Ninh, sợi dây nối ấy mang sắc thái địa phương rất rõ: nước từ hồ Yên Lập chảy về vòi nhà dân; nước thải sinh hoạt từ nhà dân qua cống dốc đổ về vịnh Cửa Lục hoặc bờ biển Bãi Cháy – Hòn Gai; rồi nguồn hải sản từ chính vùng vịnh ấy lại quay trở về mâm cơm buổi tối. Không có khái niệm "nước bẩn của người khác". Bảo vệ nguồn nước ở Quảng Ninh thực chất là giữ sạch vòng tuần hoàn ngay dưới chân mình.',
        ],
      },
    ],
    references: [
      'Sở Tài nguyên và Môi trường tỉnh Quảng Ninh – Quy hoạch tài nguyên nước tỉnh Quảng Ninh.',
      'Trung tâm Dự báo Khí tượng Thủy văn Quảng Ninh – Đặc điểm thủy văn hệ thống sông ngắn dốc Đông Bắc.',
      'Tài liệu quản lý lưu vực hồ Yên Lập và vịnh Cửa Lục.',
    ],
  },
  {
    id: 'part-3-thuc-trang',
    partNumber: 3,
    partCode: 'thuc-trang',
    topicTitle: 'Thực trạng hiện nay tại Quảng Ninh',
    title: 'Áp lực bốn phía lên nguồn nước Quảng Ninh trong nhịp tăng trưởng nóng',
    subtitle:
      'Nhìn thẳng vào những nguồn thải thực tế từ đô thị bám vịnh, vùng mỏ than, cảng biển – tàu du lịch và nuôi trồng thủy sản trên vịnh',
    summary:
      'Tổng hợp bức tranh hiện trạng nguồn nước tại Quảng Ninh hiện nay qua bốn nhóm nguồn áp lực chính, chỉ ra vì sao các dải nước ven bờ và kênh thoát nước đô thị đang chịu sức ép lớn nhất.',
    readTimeMinutes: 10,
    imageUrl: '/src/assets/images/editorial_water_pollution_1795690278210.jpg',
    imageCaption:
      'Khu vực cửa cống và mép nước ven vịnh thường tích tụ rác nhựa, váng dầu và cặn bùn sau mưa lớn.',
    sections: [
      {
        heading: '1. Nước thải đô thị bám dọc dải ven biển Hạ Long – Cẩm Phả – Uông Bí',
        paragraphs: [
          'Nếu đứng dọc đường bao biển Trần Quốc Nghiễn hay quanh vịnh Cửa Lục vào cuối một buổi chiều mưa rào tháng Bảy, người quan sát dễ nhận ra một nghịch lý rất đặc trưng của đô thị Quảng Ninh: chỉ cách mặt nước vịnh xanh thẫm vài bước chân qua hàng rào kè đá là những miệng cống thoát nước đang dồn thẳng dòng chảy từ sườn đồi xuống biển. Trong hai thập kỷ qua, dải đô thị kéo dài từ Đông Triều, Uông Bí qua Hạ Long, Cẩm Phả tới Móng Cái tăng trưởng nhanh vượt bậc, kéo theo mật độ chung cư, khách sạn, nhà hàng hải sản và chợ dân sinh dày đặc bám sát đường bờ.',
          'Dù tỉnh đã đầu tư nhiều trạm xử lý nước thải tập trung ở Hạ Long và các đô thị trọng điểm, mạng lưới thu gom tại không ít khu dân cư cũ nằm trên triền đồi dốc vẫn còn tình trạng nước mưa đi chung với nước thải sinh hoạt. Khi mưa lớn bất thường đổ xuống các phường ven đồi ở Hòn Gai, Bãi Cháy hay Cẩm Phả, hệ thống cống bị quá tải cục bộ khiến dòng nước mang theo dầu mỡ nhà bếp, chất tẩy rửa chứa phốt phát, cặn hữu cơ và rác sinh hoạt tràn qua cửa xả đổ thẳng ra dải nước ven vịnh.',
          'Khi thủy triều rút xuống để lộ chân kè đá, dấu vết để lại không chỉ là mùi hôi nồng nhẹ ở góc cống mà còn là những vệt bọt xà phòng, túi ni-lông, hộp xốp đựng đồ ăn nhanh và vỏ chai nhựa mắc kẹt dọc khe đá chắn sóng. Áp lực ô nhiễm ấy không nằm ở đâu xa; nó diễn ra hằng ngày ngay sát lối đi bộ và không gian sinh hoạt của chính người dân thành phố biển.',
        ],
      },
      {
        heading: '2. Dư chấn từ khai thác than, cảng biển và dòng chảy bùn khoáng',
        paragraphs: [
          'Là trung tâm công nghiệp khai khoáng trọng điểm của cả nước, các vùng Đông Triều, Uông Bí, Hòn Gai và Cẩm Phả mang trên mình hàng chục bãi thải đất đá lớn và khai trường than lâu năm. Trong hơn một thập kỷ gần đây, ngành than Quảng Ninh đã từng bước thu hẹp khai thác lộ thiên gần đô thị, chuyển mạnh sang hầm lò và xây dựng hàng loạt trạm xử lý nước thải mỏ công suất lớn, giúp chấm dứt phần lớn cảnh suối đen kịt bụi than như trước đây.',
          'Tuy nhiên, thực tế thủy văn vùng mỏ vẫn tiềm ẩn rủi ro mỗi khi thời tiết cực đoan. Nước thấm qua các tầng đá chứa khoáng vật sunfua trong mỏ thường có độ pH thấp, giàu sắt, mangan và chất rắn lơ lửng; khi gặp những đợt mưa bão kéo dài nhiều ngày như các trận mưa lũ lịch sử từng xảy ra tại Quảng Ninh, dòng chảy mặt từ sườn bãi thải cao tầng vẫn có nguy cơ cuốn trôi bùn đất mịn làm đục cục bộ các nhánh suối như suối Lộ Phong, sông Mông Dương trước khi đổ ra vịnh Bái Tử Long.',
          'Song song với khai khoáng, vịnh Cửa Lục và vùng ven bờ đang cùng lúc tiếp nhận lưu lượng vận tải thủy rất lớn qua cảng Cái Lân, cảng Cẩm Phả cùng các khu công nghiệp (Cái Lân, Việt Hưng, Hải Yên, Đông Mai) và cơ sở đóng, sửa chữa tàu. Nếu việc kiểm soát nước đáy tàu nhiễm dầu, nước rửa boong và nước thải công nghiệp lơi lỏng dù chỉ tại một vài điểm xả, lớp váng dầu mỏng sẽ nhanh chóng loang rộng vào những ngày lặng gió.',
        ],
        highlight:
          'Dải nước sát bờ Quảng Ninh đang đứng ở giao điểm nhạy cảm: phía trên là sườn đồi đô thị và bãi thải vùng mỏ, phía dưới là cảng biển, tàu du lịch và vùng vịnh kín gió.',
      },
      {
        heading: '3. Rác thải nhựa và di chứng từ phao xốp nuôi trồng thủy sản trên vịnh',
        paragraphs: [
          'Một trong những câu chuyện môi trường điển hình nhất của vùng biển Quảng Ninh những năm qua là cuộc vật lộn với rác thải nhựa và phao xốp nuôi biển. Trong suốt thời gian dài, hàng nghìn bè nuôi hàu, nuôi cá ở Vân Đồn, Cẩm Phả, Quảng Yên và Đầm Hà sử dụng phao xốp trắng (EPS) để nâng lồng bè vì giá rẻ và dễ kiếm.',
          'Dưới nắng gắt mùa hạ, gió mùa Đông Bắc và sóng vỗ liên tục, những khối xốp ấy nhanh chóng bị lão hóa, giòn vỡ thành hàng triệu hạt nhỏ li ti trôi dạt vào từng hang hốc chân đảo đá vôi, bãi tắm và mắc dày đặc dưới tán rừng ngập mặn. Dù tỉnh Quảng Ninh đã triển khai chiến dịch quyết liệt thay thế hàng triệu quả phao xốp bằng phao nhựa HDPE bền chắc hơn, lượng mảnh xốp vụn tồn lưu cùng dây thừng nilon, lưới rách và chai lọ trôi nổi vẫn tiếp tục bị sóng đẩy vào bờ trong nhiều năm tiếp theo.',
          'Cùng với đó, thói quen dùng đồ nhựa một lần trong sinh hoạt thường ngày, chợ dân sinh và một bộ phận hoạt động dịch vụ trên bờ – dưới tàu khiến lượng rác nhựa nhẹ dễ dàng theo gió và rãnh thoát nước trôi ra mặt vịnh, âm thầm phân rã dưới tác động của tia cực tím và muối biển.',
        ],
      },
      {
        heading: '4. Ô nhiễm diện nông nghiệp và sự thu hẹp của vùng đệm rừng ngập mặn',
        paragraphs: [
          'Rời khu vực đô thị – cảng biển về phía các vùng sản xuất nông nghiệp và thủy sản như Đông Triều, Quảng Yên, Tiên Yên, Đầm Hà, nguồn nước lại chịu sức ép từ ô nhiễm diện phân tán. Dư lượng phân đạm, phân lân, thuốc bảo vệ thực vật từ đồng ruộng, vườn cây ăn quả hay nước thải giàu chất hữu cơ tháo ra từ các đầm nuôi tôm công nghiệp theo kênh thủy lợi chảy dần ra cửa sông.',
          'Điều đáng suy nghĩ là trong quá trình san lấp mở rộng hạ tầng ven biển và quai đê lấn triều trước đây, một phần diện tích bãi triều và rừng ngập mặn tự nhiên — vốn đóng vai trò như "dải bọt biển lọc nước" giữa đất liền và vịnh — bị thu hẹp. Khi lớp rễ cây ngập mặn thưa dần, dòng chảy mang theo phù sa, chất hữu cơ và vi nhựa không còn trạm trung chuyển làm sạch tự nhiên nữa mà đi thẳng vào các vụng nước nông ven bờ.',
          'Nhìn tổng thể bốn nguồn áp lực — nước thải đô thị dốc, bùn khoáng và cảng biển, phao xốp – rác nhựa nuôi biển, và dòng chảy nông nghiệp – thủy sản — có thể thấy thách thức nguồn nước Quảng Ninh mang tính liên hoàn, đòi hỏi cách nhìn trung thực và giải pháp đồng bộ từ cả cộng đồng lẫn quản lý.',
        ],
      },
    ],
    references: [
      'Báo cáo Hiện trạng môi trường tỉnh Quảng Ninh giai đoạn gần đây – Sở Tài nguyên và Môi trường.',
      'Ban Quản lý vịnh Hạ Long – Đề án tổng thể chuyển đổi vật liệu nổi thân thiện môi trường và quản lý rác thải nhựa trên vịnh.',
      'Tài liệu quan trắc chất lượng nước ven bờ vịnh Cửa Lục – Hạ Long – Bái Tử Long.',
    ],
  },
  {
    id: 'part-4-hau-qua',
    partNumber: 4,
    partCode: 'hau-qua',
    topicTitle: 'Hậu quả đối với Quảng Ninh',
    title: 'Hóa đơn vô hình: Khi nước vịnh đục đi, người Quảng Ninh mất gì đầu tiên?',
    subtitle:
      'Từ sự ngạt thở của sinh vật biển vùng triều đến rủi ro sức khỏe, mùa khô ở vùng đảo và uy tín điểm đến di sản',
    summary:
      'Phân tích sâu các hệ lụy dây chuyền nếu áp lực ô nhiễm và suy thoái nguồn nước ở Quảng Ninh không được kiểm soát: suy giảm oxy hòa tan cục bộ, vi nhựa trong hải sản vịnh, thiếu nước ngọt ở vùng cao – hải đảo và tổn thất kinh tế – văn hóa.',
    readTimeMinutes: 10,
    imageUrl: '/src/assets/images/editorial_water_pollution_1795690278210.jpg',
    imageCaption:
      'Rác nhựa và phú dưỡng cục bộ trực tiếp thu hẹp không gian sống của thủy sinh vật ven bờ Quảng Ninh.',
    sections: [
      {
        heading: '1. Phú dưỡng cục bộ và những vùng "nghẹt thở" trong tùng áng kín gió',
        paragraphs: [
          'Vịnh Hạ Long và vịnh Bái Tử Long nổi tiếng với hàng nghìn đảo đá vôi đan xen tạo thành vô số tùng, áng và vụng biển kín sóng. Chính cấu trúc địa hình kỳ vĩ từng che chở cho tàu thuyền tránh bão ấy lại khiến tốc độ trao đổi nước ở các vụng sát bờ diễn ra chậm hơn rất nhiều so với vùng biển mở ngoài khơi.',
          'Khi nước thải sinh hoạt giàu nitơ, phốt pho từ khu dân cư ven bờ hoặc nước thải hữu cơ từ đầm nuôi thủy sản đổ vào các vụng kín vào những ngày nắng gắt tháng Bảy – tháng Tám, tảo phù du lập tức sinh sôi ồ ạt. Chỉ sau vài ngày oi bức, mặt nước có thể chuyển từ màu xanh ngọc sang xanh rêu sẫm hoặc nâu đục, cản trở ánh nắng xuyên xuống tầng đáy.',
          'Hệ quả nguy hiểm nhất xảy ra khi lớp tảo dày đặc ấy chết đi và chìm xuống nền bùn đáy: vi khuẩn phân hủy chúng hút cạn lượng oxy hòa tan (DO) trong nước. Những loài cá tầng đáy, ghẹ, ốc, giun biển và các thảm cỏ biển, san hô non bị đẩy vào trạng thái thiếu oxy cấp tính ngay trong nước, khiến nhiều bãi triều ven kè từng giàu sức sống dần biến thành vùng bùn đen nghèo kiệt sinh vật.',
        ],
      },
      {
        heading: '2. Vi nhựa và độc chất âm thầm đi vòng qua hải sản về mâm cơm địa phương',
        paragraphs: [
          'Với người dân Quảng Ninh, hải sản tươi sống từ vùng vịnh là niềm tự hào ẩm thực và là nguồn đạm quen thuộc trong bữa cơm hằng ngày. Thế nhưng, chuỗi thức ăn ven bờ lại chính là con đường trực tiếp nhất đưa những thứ con người thải ra quay ngược trở lại cơ thể mình.',
          'Hầu hết các loài nhuyễn thể hai mảnh vỏ đặc sản của tỉnh như hàu Thái Bình Dương ở Vân Đồn, ngán Quảng Yên, ngao hay vẹm xanh đều là sinh vật ăn lọc: mỗi ngày một cá thể lọc hàng chục lít nước biển để giữ lại sinh vật phù du. Nếu dòng nước ven bờ mang theo hạt vi nhựa vỡ ra từ phao xốp trắng, sợi nhựa tổng hợp từ rác thải hay vết kim loại nặng, dư lượng dầu mỡ từ cảng tàu, chúng sẽ tích tụ âm thầm trong mô tiêu hóa của các loài này.',
          'Qua cơ chế khuếch đại sinh học, cá lớn hơn ăn nhiều sinh vật nhỏ mang tạp chất khiến nồng độ chất ô nhiễm tăng dần theo từng bậc dinh dưỡng. Những tác động từ phơi nhiễm vi nhựa và hóa chất liều nhỏ kéo dài không bộc lộ ngay trong một bữa ăn, nhưng về lâu dài làm tăng nguy cơ rối loạn nội tiết, ảnh hưởng chức năng gan thận và sức khỏe cộng đồng ngay tại địa phương.',
        ],
        highlight:
          'Mỗi mảnh phao xốp hay túi ni-lông thả xuống mép vịnh hôm nay không biến mất; nó chỉ chia nhỏ ra để đi vòng qua con hàu, con cá rồi trở lại bàn ăn của con người.',
      },
      {
        heading: '3. Cơn khát mùa khô trên các xã đảo và thiệt hại kinh tế trực diện của ngư dân',
        paragraphs: [
          'Suy thoái nguồn nước tại Quảng Ninh còn gửi về những "hóa đơn" tài chính rất rõ ràng. Trên đất liền, mỗi khi nước thô tại sông suối hay hồ chứa như hồ Yên Lập, hồ Cao Vân bị tăng độ đục, sắt hoặc hàm lượng hữu cơ sau mưa lũ rửa trôi từ đất trống đồi trọc và khu dân cư, các nhà máy cấp nước buộc phải tăng lượng hóa chất keo tụ, khử trùng và chi phí lọc màng — gánh nặng đó cuối cùng phản ánh trực tiếp vào chi phí sinh hoạt của xã hội.',
          'Nhóm cộng đồng dễ tổn thương nhất là cư dân các đảo Cô Tô, Quan Lạn, Minh Châu, Bản Sen (Vân Đồn) và vùng núi cao Ba Chẽ, Bình Liêu. Vào những năm El Nino khiến mùa khô kéo dài, hồ chứa nhỏ trên đảo cạn xuống mực chết trong khi tầng nước ngầm mỏng ven biển đứng trước nguy cơ nhiễm mặn. Không ít thời điểm, người dân và cơ sở du lịch trên đảo phải mua nước ngọt chở bằng xà lan từ đất liền với giá thành đắt đỏ gấp nhiều lần.',
          'Với hàng nghìn hộ ngư dân nuôi cá lồng bè trên vịnh Cửa Lục, Bái Tử Long và Vân Đồn, chất lượng nước chính là toàn bộ gia sản. Chỉ cần một đợt tảo độc nở hoa làm tụt oxy hòa tan, một sự cố tràn dầu hay dòng bùn khoáng bất thường sau bão lớn, cả bè cá song, cá giò tích cóp suốt một hai năm có thể chết trắng qua một đêm, để lại khoản nợ lớn cho nhiều gia đình miền biển.',
        ],
      },
      {
        heading: '4. Thử thách uy tín Di sản Thế giới và sợi dây gắn bó của thế hệ trẻ',
        paragraphs: [
          'Bên cạnh con số thiệt hại về thủy sản hay chi phí cấp nước, Quảng Ninh còn đối diện với rủi ro vô hình nhưng vô cùng đắt giá: tổn thương hình ảnh của Di sản Thiên nhiên Thế giới Vịnh Hạ Long. Một du khách quốc tế hay trong nước vượt hàng trăm, hàng nghìn cây số để ngắm sắc nước ngọc bích giữa núi đá vôi sẽ khó có thể quên cảm giác hụt hẫng nếu bắt gặp dải rác nhựa hay váng dầu dập dềnh ngay cạnh mạn tàu.',
          'Ở một góc nhìn gần gũi hơn, nhiều học sinh lớn lên giữa thành phố biển hôm nay lại ngần ngại không dám bước xuống những bãi triều gần nhà vì nước đục, rác dạt và bùn hôi cạnh miệng cống. Khi thế hệ trẻ mất dần sự thân thuộc với mặt nước quê hương, chúng ta không chỉ mất đi một không gian sống trong lành mà còn đánh mất sợi dây tình cảm tự nhiên thôi thúc con người bảo vệ mảnh đất mình sinh ra.',
        ],
      },
    ],
    references: [
      'UNESCO World Heritage Centre – Báo cáo tình trạng bảo tồn Di sản Thiên nhiên Thế giới Vịnh Hạ Long.',
      'Viện Tài nguyên và Môi trường Biển – Đánh giá rủi ro phú dưỡng và rác thải nhựa tại vịnh ven bờ Bắc Bộ.',
      'Báo cáo phòng chống hạn hán, xâm nhập mặn vùng hải đảo tỉnh Quảng Ninh.',
    ],
  },
  {
    id: 'part-5-giai-phap',
    partNumber: 5,
    partCode: 'giai-phap',
    topicTitle: 'Giải pháp tại Quảng Ninh',
    title: 'Từ chảo dầu căn bếp Hạ Long đến vành đai rừng ngập mặn Đồng Rui',
    subtitle:
      'Bản đồ hành động thực tế cho học sinh, hộ gia đình và cộng đồng tỉnh Quảng Ninh để giữ dòng nước sạch bền vững',
    summary:
      'Đề xuất hệ thống giải pháp cụ thể bám sát điều kiện địa phương Quảng Ninh: hành động tại nguồn trong gia đình và trường học THPT, bảo tồn và nhân rộng rừng ngập mặn, chuyển đổi vật liệu xanh trên vịnh và giám sát cộng đồng minh bạch.',
    readTimeMinutes: 10,
    imageUrl: '/src/assets/images/editorial_clean_water_action_1795690279588.jpg',
    imageCaption:
      'Giải pháp bền vững tại Quảng Ninh là sự kết hợp giữa kỷ luật từ mỗi hộ dân, trường học và phục hồi lá chắn sinh thái ven vịnh.',
    sections: [
      {
        heading: '1. Chặn dầu mỡ, hóa chất và rác nhựa ngay từ bếp nhà và cổng trường Quảng Ninh',
        paragraphs: [
          'Vì phần lớn đô thị Quảng Ninh nằm trên sườn đồi đổ dốc thẳng xuống vịnh biển, quãng đường từ bồn rửa bát hay miệng cống trước nhà tới mặt nước vịnh ngắn hơn rất nhiều so với vùng đồng bằng rộng lớn. Điều đó có nghĩa tuyến phòng vệ nhanh nhất và thực chất nhất không nằm ngoài khơi, mà bắt đầu ngay trong từng căn bếp ở Hòn Gai, Bãi Cháy, Cẩm Phả, Uông Bí, Quảng Yên hay Đông Triều.',
          'Thay vì trút thẳng chảo dầu ăn thừa hoặc nước xốt đặc xuống bồn rửa, mỗi hộ gia đình có thể thực hiện thói quen ba bước đơn giản: để nguội dầu thừa, dùng giấy lau sạch lớp dầu bám chảo trước khi rửa, và chắt phần dầu thừa vào chai nhựa kín để giao cho điểm thu gom tái chế nhiên liệu sinh học. Song song đó, tuyệt đối không xả khăn ướt sợi tổng hợp, tăm bông, thuốc hết hạn hay pin hỏng vào đường thoát nước và rác sinh hoạt thông thường.',
          'Tại các trường THPT trên địa bàn tỉnh Quảng Ninh, một nhóm học sinh hoàn toàn có thể tạo ra thay đổi đo đếm được trong học kỳ: thay thế chai nhựa dùng một lần bằng bình nước cá nhân, lập nhóm kiểm tra vòi nước rò rỉ ở khu vệ sinh trường học mỗi tuần, và phối hợp cùng Đoàn phường khơi sạch rác nhựa mắc quanh các song chắn rác ven đường bao biển trước mỗi đợt mưa lớn để rác không bị nước dốc cuốn tuột xuống vịnh.',
        ],
      },
      {
        heading: '2. Giữ "bộ lọc sinh học" từ rừng đầu nguồn tới vành đai ngập mặn Đồng Rui',
        paragraphs: [
          'Không có công nghệ xử lý cơ khí nào vừa rẻ vừa bền bỉ bằng hệ sinh thái rừng tự nhiên của chính Quảng Ninh. Bảo vệ nghiêm ngặt diện tích rừng phòng hộ đầu nguồn tại Ba Chẽ, Tiên Yên, Bình Liêu và vành đai cây xanh quanh các hồ chứa chiến lược như hồ Yên Lập, hồ Cao Vân, hồ Chúc Bài Sơn chính là giải pháp gốc để chống xói mòn đất đỏ vào mùa mưa và giữ nguồn nước ổn định suốt mùa khô.',
          'Ở vùng cửa sông – ven vịnh, giữ nguyên vẹn những cánh rừng ngập mặn tại Đồng Rui (Tiên Yên), Đầm Hà, Hải Hà, Quảng Yên và trồng phục hồi dải cây ngập mặn quanh vịnh Cửa Lục cần được xem là một phần hạ tầng xanh thiết yếu của tỉnh. Hệ rễ chằng chịt của cây trang, cây đước vừa giữ bùn mịn, hấp thụ bớt đạm – lân dư thừa trước khi nước ra vịnh, vừa tạo vườn ươm tự nhiên cho tôm, cua, cá giống sinh sôi.',
          'Trong quy hoạch mở rộng đô thị và khu công nghiệp mới, việc bảo toàn các hành lang thấm nước tự nhiên, hồ điều hòa và bề mặt thấm thay vì đổ bê tông kín mít sườn đồi sẽ giảm đáng kể ngập úng cục bộ lẫn áp lực tràn cống mỗi khi mưa lớn.',
        ],
        highlight:
          'Mỗi mét vuông rừng ngập mặn giữ được ở Tiên Yên hay Quảng Yên chính là một bộ lọc sinh học miễn phí làm việc ngày đêm cho vùng vịnh di sản.',
      },
      {
        heading: '3. Kỷ luật xanh trong vùng mỏ, cảng biển và nghề nuôi trồng trên vịnh',
        paragraphs: [
          'Chiến lược chuyển đổi mô hình phát triển từ "nâu" sang "xanh" của Quảng Ninh chỉ thực sự chạm tới từng dòng nước khi các tiêu chuẩn môi trường được duy trì nhất quán ở cả ba khu vực sản xuất trọng điểm: khai trường than, bến cảng và vùng nuôi biển.',
          'Tại các vùng mỏ Hòn Gai, Cẩm Phả, Uông Bí, Đông Triều, nước thải hầm lò sau khi qua trạm xử lý đạt quy chuẩn cần tiếp tục được đẩy mạnh tái sử dụng tuần hoàn cho việc phun sương dập bụi đường vận tải, sàng tuyển than và tưới phủ xanh các bãi thải đất đá, vừa chặn bùn rửa trôi vừa tiết kiệm nước ngọt tự nhiên. Tại cảng Cái Lân, Cẩm Phả và các bến tàu du lịch Hạ Long – Tuần Châu, quy trình bắt buộc thu gom nước đáy tàu nhiễm dầu, nước thải đen – xám lên bờ xử lý tập trung phải được kiểm soát nghiêm bằng nhật ký hành trình và thiết bị giám sát.',
          'Trên các ngư trường Vân Đồn, Cẩm Phả và Đầm Hà, việc hoàn tất thay thế phao xốp bằng vật liệu nổi HDPE có tuổi thọ cao, đi kèm thu gom triệt để mảnh xốp cũ mắc kẹt trong hốc đá và quy hoạch mật độ lồng bè phù hợp với sức tải từng vụng biển sẽ giúp người dân giữ sinh kế bền vững mà không phải trả giá bằng chính môi trường nước nuôi sống mình.',
        ],
      },
      {
        heading: '4. Giám sát bằng công nghệ số và nếp sống văn minh của người trẻ Quảng Ninh',
        paragraphs: [
          'Hệ thống quan trắc tự động của tỉnh sẽ trở nên sắc bén hơn rất nhiều khi có thêm sự đồng hành trung thực từ cộng đồng cư dân ven biển. Với một chiếc điện thoại thông minh, học sinh và người dân Quảng Ninh có thể chụp ảnh, ghi lại tọa độ vị trí và thời điểm khi phát hiện cống thoát nước chảy váng dầu bất thường, nguồn nước suối đổi màu lạ hoặc bãi rác tự phát sát mép vịnh để gửi ngay về đường dây nóng môi trường hoặc ứng dụng phản ánh hiện trường của địa phương.',
          'Nhưng điều quyết định nhất vẫn là sự bền bỉ sau khi dự án học tập trên lớp khép lại. Khi mỗi thành viên trở về gia đình ở Hạ Long, Cẩm Phả hay Uông Bí, kiên trì giữ thói quen không đổ dầu thừa xuống bồn rửa, mang túi vải đi chợ, từ chối hộp xốp – ống hút nhựa khi dạo biển Bãi Cháy, Quan Lạn, Cô Tô — lúc ấy hành trình BLUE TRACE mới thực sự sống tiếp bên ngoài màn hình để gìn giữ sắc xanh nguyên bản của quê hương Quảng Ninh.',
        ],
      },
    ],
    references: [
      'Đề án chuyển đổi mô hình phát triển từ "nâu" sang "xanh" và bảo vệ môi trường tỉnh Quảng Ninh.',
      'Ban Quản lý Vịnh Hạ Long – Bộ quy tắc ứng xử "Vịnh Hạ Long không rác thải nhựa".',
      'Chương trình Hoạt động trải nghiệm, hướng nghiệp THPT – Dự án BLUE TRACE, Nhóm 1, Tổ 3.',
    ],
  },
];
