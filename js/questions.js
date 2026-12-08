export const QUESTION_CATEGORIES = [
  { id: "all", label: "🎲 Tất cả chủ đề (Trộn ngẫu nhiên)" },
  { id: "van_hoa", label: "💼 Văn hóa & Sinh tồn công sở" },
  { id: "tieng_anh", label: "📘 Tiếng Anh & Kỹ năng đi làm" },
  { id: "emoji", label: "🧩 Đuổi hình bắt chữ Emoji" },
  { id: "dung_sai", label: "⚡ Đúng / Sai 6 giây chớp nhoáng" },
  { id: "tinh_nham", label: "🧮 Tính nhẩm chia bill & Đố mẹo" }
];

export const SAMPLE_QUESTIONS = [
  // === 1. VĂN HÓA & SINH TỒN CÔNG SỞ (8 câu) ===
  {
    id: "q_vh_001",
    categoryId: "van_hoa",
    category: "Văn hóa công sở",
    type: "standard",
    difficulty: 1,
    question: "Khi sếp nhắn 'Em xem lại giúp anh file này nhé', ý thực sự thường là gì?",
    options: [
      "File ổn rồi, đọc cho vui",
      "File đang có lỗi, cần sửa lại ngay",
      "Anh chưa mở file, tóm tắt giúp anh",
      "Em gửi nhầm file sang nhóm khác rồi"
    ],
    answer_index: 1,
    fun_fact: "'Xem lại giúp anh' là lời cảnh báo dịu dàng trước cơn bão sửa file."
  },
  {
    id: "q_vh_002",
    categoryId: "van_hoa",
    category: "Sinh tồn công sở",
    type: "standard",
    difficulty: 2,
    question: "Câu nói 'Để anh/chị cân nhắc thêm rồi báo lại sau' sau buổi họp thường đồng nghĩa với điều gì?",
    options: [
      "Chắc chắn duyệt ngân sách ngày mai",
      "Khả năng cao là từ chối khéo",
      "Đang chờ tăng gấp đôi quy mô dự án",
      "Sắp thông báo thưởng nóng"
    ],
    answer_index: 1,
    fun_fact: "Nghệ thuật từ chối lịch sự kinh điển nơi công sở."
  },
  {
    id: "q_vh_003",
    categoryId: "van_hoa",
    category: "Văn hóa công sở",
    type: "standard",
    difficulty: 1,
    question: "Trong nhóm chat công ty, tin nhắn 'Họp nhanh 5 phút thôi mọi người ơi' trên thực tế thường kéo dài bao lâu?",
    options: [
      "Đúng 300 giây rồi giải tán",
      "Chưa kịp ngồi xuống đã xong",
      "Từ 30 phút đến 1 tiếng rưỡi",
      "Chỉ nhắn để điểm danh chứ không họp"
    ],
    answer_index: 2,
    fun_fact: "'Họp nhanh 5 phút' là đơn vị đo thời gian co giãn nhất chốn văn phòng."
  },
  {
    id: "q_vh_004",
    categoryId: "van_hoa",
    category: "Sinh tồn công sở",
    type: "standard",
    difficulty: 1,
    question: "Câu hỏi khó nhất hành tinh lúc 11h30 mỗi ngày của dân văn phòng là gì?",
    options: [
      "Quý này tăng trưởng bao nhiêu phần trăm?",
      "Trưa nay ăn gì?",
      "Mật khẩu máy in là gì?",
      "Ai đang cầm điều khiển điều hòa?"
    ],
    answer_index: 1,
    fun_fact: "Mất 30 phút bàn bạc 'Trưa nay ăn gì?' rồi cuối cùng lại gọi đúng quán hôm qua."
  },
  {
    id: "q_vh_005",
    categoryId: "van_hoa",
    category: "Văn hóa công sở",
    type: "standard",
    difficulty: 2,
    question: "Khi khách hàng nói 'Sửa giúp chị một xíu thôi, không đổi nhiều đâu', bạn nên chuẩn bị tâm lý cho việc gì?",
    options: [
      "Chỉ cần sửa đúng 1 dấu phẩy",
      "Khách chuẩn bị thanh toán sớm",
      "Làm lại gần như mới hoàn toàn",
      "Hủy hợp đồng ngay lập tức"
    ],
    answer_index: 2,
    fun_fact: "File thiết kế mang tên 'Final_Chot_Cuoi_V9_SuaXiu.psd' ra đời từ đây."
  },
  {
    id: "q_vh_006",
    categoryId: "van_hoa",
    category: "Văn hóa công sở",
    type: "standard",
    difficulty: 1,
    question: "Thứ gì trong văn phòng luôn khiến 2 phe 'đắp chăn bông' và 'mồ hôi nhễ nhại' tranh cãi bất tận?",
    options: [
      "Nhiệt độ máy lạnh",
      "Màu sắc ghế xoay",
      "Tốc độ thang máy",
      "Hãng nước lọc bình 20 lít"
    ],
    answer_index: 0,
    fun_fact: "25 độ C là ranh giới mong manh giữa hòa bình và nội chiến phòng ban."
  },
  {
    id: "q_vh_007",
    categoryId: "van_hoa",
    category: "Sinh tồn công sở",
    type: "standard",
    difficulty: 2,
    question: "Nhận được tin nhắn chỉ có 2 chữ 'Em ơi...' từ sếp lúc 17h29 chiều thứ Sáu, phản xạ chuẩn nhất là gì?",
    options: [
      "Tắt máy đi về ngay, thứ Hai tính",
      "Hít sâu, nhắn 'Dạ em nghe ạ' và sẵn sàng đón nhiệm vụ",
      "Chặn tin nhắn tạm thời đến sáng mai",
      "Thả biểu tượng mặt cười rồi rời khỏi nhóm"
    ],
    answer_index: 1,
    fun_fact: "Tin nhắn không đầu không đuôi lúc cuối giờ luôn làm nhịp tim tăng vọt."
  },
  {
    id: "q_vh_008",
    categoryId: "van_hoa",
    category: "Văn hóa công sở",
    type: "standard",
    difficulty: 1,
    question: "Khoảnh khắc nào giúp tinh thần toàn công ty đạt mức đoàn kết cao nhất trong tháng?",
    options: [
      "Thông báo cập nhật nội quy đi trễ",
      "Tin nhắn 'ting ting' báo lương đã về tài khoản",
      "Thông báo bảo trì Wi-Fi toàn tòa nhà",
      "Lịch họp giao ban đầu tuần lúc 8h00"
    ],
    answer_index: 1,
    fun_fact: "Ngày lĩnh lương là ngày trà sữa full topping xuất hiện dày đặc nhất."
  },

  // === 2. TIẾNG ANH & KỸ NĂNG ĐI LÀM (8 câu) ===
  {
    id: "q_kn_001",
    categoryId: "tieng_anh",
    category: "Tiếng Anh đi làm",
    type: "standard",
    difficulty: 1,
    question: "Trong email công việc, viết tắt 'EOD' mang ý nghĩa gì?",
    options: [
      "End of Day (Cuối ngày làm việc)",
      "Email of Director (Thư của giám đốc)",
      "Every Other Day (Cách ngày)",
      "Error on Document (Tài liệu bị lỗi)"
    ],
    answer_index: 0,
    fun_fact: "Gửi trước EOD nghĩa là hạn chót khoảng 17h30–18h00 hôm nay."
  },
  {
    id: "q_kn_002",
    categoryId: "tieng_anh",
    category: "Tiếng Anh đi làm",
    type: "standard",
    difficulty: 1,
    question: "Cụm từ viết tắt 'FYI' ở đầu một email công việc có nghĩa là gì?",
    options: [
      "Fix Your Issue (Sửa lỗi của bạn đi)",
      "For Your Information (Gửi bạn để nắm thông tin)",
      "Find Your Invoice (Tìm hóa đơn của bạn)",
      "Finish Your Idea (Hoàn thiện ý tưởng)"
    ],
    answer_index: 1,
    fun_fact: "Email có chữ FYI thường chỉ để cập nhật, bạn không cần phải xử lý gấp."
  },
  {
    id: "q_kn_003",
    categoryId: "tieng_anh",
    category: "Tiếng Anh đi làm",
    type: "standard",
    difficulty: 1,
    question: "Khi đồng nghiệp đặt trạng thái 'OOO' trên Slack hoặc Teams, điều đó có nghĩa là gì?",
    options: [
      "Out Of Office (Nghỉ phép / Không có ở văn phòng)",
      "Online On Order (Đang trực chờ lệnh)",
      "Only One Option (Chỉ còn một phương án)",
      "Overtime On Output (Đang tăng ca)"
    ],
    answer_index: 0,
    fun_fact: "Thấy đồng nghiệp treo OOO thì đừng nhắn giục deadline kẻo mang tiếng ác nhé."
  },
  {
    id: "q_kn_004",
    categoryId: "tieng_anh",
    category: "Tiếng Anh đi làm",
    type: "standard",
    difficulty: 1,
    question: "Cụm viết tắt 'ASAP' mà sếp hay ghi cuối tin nhắn nghĩa là gì?",
    options: [
      "As Slow As Possible (Càng chậm càng tốt)",
      "As Soon As Possible (Càng sớm càng tốt)",
      "Always Send All Papers (Luôn gửi mọi giấy tờ)",
      "After Sunday Afternoon Party (Sau tiệc chiều Chủ nhật)"
    ],
    answer_index: 1,
    fun_fact: "ASAP thường được dịch ngầm là 'làm ngay bây giờ đi em ơi'."
  },
  {
    id: "q_kn_005",
    categoryId: "tieng_anh",
    category: "Kỹ năng văn phòng",
    type: "standard",
    difficulty: 1,
    question: "Quy tắc 20-20-20 giúp giảm mỏi mắt khi nhìn màn hình máy tính nghĩa là gì?",
    options: [
      "Ngủ 20 phút sau mỗi 20 giờ làm việc",
      "Mỗi 20 phút nhìn xa 20 feet (~6m) trong 20 giây",
      "Uống 20ml nước mỗi 20 phút",
      "Chớp mắt 20 lần mỗi 20 giây"
    ],
    answer_index: 1,
    fun_fact: "Đặt nhắc nhở 20 phút giúp mắt thư giãn cơ điều tiết cực kỳ hiệu quả."
  },
  {
    id: "q_kn_006",
    categoryId: "tieng_anh",
    category: "Kỹ năng văn phòng",
    type: "standard",
    difficulty: 2,
    question: "Trong kỹ thuật quản lý thời gian Pomodoro tiêu chuẩn, mỗi phiên làm việc tập trung kéo dài bao lâu?",
    options: [
      "15 phút làm, 15 phút nghỉ",
      "25 phút làm, 5 phút nghỉ",
      "45 phút làm, 20 phút nghỉ",
      "60 phút làm, không cần nghỉ"
    ],
    answer_index: 1,
    fun_fact: "Sau 4 chu kỳ Pomodoro (khoảng 2 tiếng), bạn nên nghỉ dài 15–30 phút."
  },
  {
    id: "q_kn_007",
    categoryId: "tieng_anh",
    category: "Tiếng Anh đi làm",
    type: "standard",
    difficulty: 2,
    question: "Chữ 'KPI' quen thuộc mỗi cuối tháng là viết tắt của cụm từ tiếng Anh nào?",
    options: [
      "Keep People Inside",
      "Key Performance Indicator",
      "Knowledge Process Integration",
      "Key Project Investment"
    ],
    answer_index: 1,
    fun_fact: "Key Performance Indicator là chỉ số đo lường hiệu quả công việc cốt lõi."
  },
  {
    id: "q_kn_008",
    categoryId: "tieng_anh",
    category: "Kỹ năng văn phòng",
    type: "standard",
    difficulty: 2,
    question: "Trong email công việc, nên điền địa chỉ người nhận vào mục 'CC' khi nào?",
    options: [
      "Khi muốn gửi bí mật không cho người khác biết",
      "Khi người đó chỉ cần nắm thông tin, không phải người xử lý chính",
      "Khi muốn đính kèm file nặng trên 25MB",
      "Khi muốn hẹn giờ tự động gửi thư vào ngày mai"
    ],
    answer_index: 1,
    fun_fact: "To dành cho người xử lý trực tiếp, còn CC dành cho người cần theo dõi phối hợp."
  },

  // === 3. ĐUỔI HÌNH BẮT CHỮ EMOJI (8 câu) ===
  {
    id: "q_em_001",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 1,
    question: "Đoán cụm từ công sở quen thuộc qua chuỗi biểu tượng: 🏃‍♂️💨 ⏰ 💼",
    options: [
      "Đi công tác nước ngoài",
      "Chạy deadline",
      "Tập thể dục giờ nghỉ trưa",
      "Đi phỏng vấn xin việc"
    ],
    answer_index: 1,
    fun_fact: "Bộ môn thể thao vua tại mọi văn phòng vào chiều thứ Sáu."
  },
  {
    id: "q_em_002",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 1,
    question: "Chuỗi biểu tượng này mô tả tình huống gì: 🌙 💻 ☕ 😵‍💫",
    options: [
      "Tăng ca đêm (OT)",
      "Đi du lịch nghỉ dưỡng",
      "Uống cà phê sáng sớm",
      "Học nấu ăn tại nhà"
    ],
    answer_index: 0,
    fun_fact: "Combo huyền thoại những đêm trước ngày nghiệm thu dự án."
  },
  {
    id: "q_em_003",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 1,
    question: "Giải mã chuỗi Emoji công sở: 💸 📉 😭 🍜",
    options: [
      "Được tăng lương bất ngờ",
      "Cuối tháng hết tiền ăn mì gói",
      "Mở quán phở gần công ty",
      "Đầu tư chứng khoán thắng lớn"
    ],
    answer_index: 1,
    fun_fact: "Cảnh tượng quen thuộc từ ngày 25 hàng tháng cho đến lúc có lương."
  },
  {
    id: "q_em_004",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 1,
    question: "Đoán hoạt động quen thuộc: 🏠 💻 🩳 📞",
    options: [
      "Đi bơi giờ nghỉ trưa",
      "Làm việc tại nhà (Work From Home)",
      "Mua sắm trực tuyến",
      "Đi gặp đối tác tại nhà hàng"
    ],
    answer_index: 1,
    fun_fact: "Áo sơ mi chỉn chu phía trên, quần đùi mát mẻ phía dưới màn hình họp Zoom."
  },
  {
    id: "q_em_005",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 2,
    question: "Chuỗi Emoji này chỉ vật dụng nào: 🔥 🧯 🚒 👨‍💼",
    options: [
      "Tập huấn phòng cháy",
      "Sếp đi chữa cháy sự cố gấp",
      "Đi ăn lẩu cay cùng phòng",
      "Đổi sang văn phòng mới"
    ],
    answer_index: 1,
    fun_fact: "Khi hệ thống lỗi đúng giờ cao điểm, cả team hóa thân thành lính cứu hỏa."
  },
  {
    id: "q_em_006",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 1,
    question: "Đoán trạng thái công sở qua hình: 😴 🪑 ⏰ 13:30",
    options: [
      "Ngủ trưa quá giờ",
      "Đi làm sớm nhất công ty",
      "Chuẩn bị ra sân bay",
      "Họp tổng kết cuối năm"
    ],
    answer_index: 0,
    fun_fact: "Giấc ngủ trưa 20 phút mang sức mạnh hồi phục ngang 1 ly cà phê sữa đá."
  },
  {
    id: "q_em_007",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 2,
    question: "Giải mã sự kiện công ty: 🚌 🏖️ 🎤 🍻",
    options: [
      "Đào tạo nhân viên mới",
      "Đi du lịch Team Building",
      "Kiểm toán tài chính cuối quý",
      "Chuyển văn phòng cuối tuần"
    ],
    answer_index: 1,
    fun_fact: "Đi về ai cũng khàn giọng nhưng ảnh dìm hàng đồng nghiệp thì đầy máy."
  },
  {
    id: "q_em_008",
    categoryId: "emoji",
    category: "Đuổi hình bắt chữ Emoji",
    type: "emoji",
    difficulty: 2,
    question: "Đoán hành động quen thuộc khi thấy bóng sếp: 🎮 👉 📊 ⚡",
    options: [
      "Đang thuyết trình dự án game",
      "Bấm Boss Key chuyển sang bảng Excel",
      "Gửi báo cáo doanh thu tự động",
      "Chơi cờ vua cùng giám đốc"
    ],
    answer_index: 1,
    fun_fact: "Đừng quên phím Esc trên Đấu Trường KPI luôn sẵn sàng che chắn cho bạn!"
  },

  // === 4. ĐÚNG / SAI 6 GIÂY CHỚP NHOÁNG (8 câu) ===
  {
    id: "q_tf_001",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 1,
    question: "Nhấn tổ hợp phím Ctrl + Shift + T trên trình duyệt sẽ mở lại tab vừa lỡ tay đóng?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 0,
    fun_fact: "Phím tắt cứu nguy mỗi khi lỡ tay tắt nhầm tab tài liệu đang đọc dở."
  },
  {
    id: "q_tf_002",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 1,
    question: "Trên máy tính Windows, nhấn tổ hợp phím Windows + L sẽ khóa màn hình ngay lập tức?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 0,
    fun_fact: "Thói quen vàng mỗi khi rời khỏi bàn làm việc để bảo vệ tài liệu và tránh bị troll."
  },
  {
    id: "q_tf_003",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 2,
    question: "Trong Excel, hàm VLOOKUP có thể tự động tra cứu ngược từ cột bên phải sang cột bên trái?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 1,
    fun_fact: "VLOOKUP chỉ tìm từ trái sang phải; muốn tìm hai chiều bạn cần dùng XLOOKUP hoặc INDEX + MATCH."
  },
  {
    id: "q_tf_004",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 1,
    question: "Trong Excel, nhấn tổ hợp phím Alt + Enter giúp xuống dòng ngay bên trong cùng một ô?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 0,
    fun_fact: "Cực kỳ hữu ích khi muốn trình bày nhiều ý gọn gàng trong một ô báo cáo."
  },
  {
    id: "q_tf_005",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 2,
    question: "Khi gửi email dùng mục BCC, những người trong mục BCC vẫn nhìn thấy địa chỉ email của nhau?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 1,
    fun_fact: "BCC (Blind Carbon Copy) ẩn hoàn toàn danh sách người nhận khỏi tất cả mọi người."
  },
  {
    id: "q_tf_006",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 1,
    question: "Nhấn phím F2 trong Excel cho phép chỉnh sửa trực tiếp nội dung của ô đang chọn mà không cần nhấp đúp chuột?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 0,
    fun_fact: "Dân làm bảng tính chuyên nghiệp dùng F2 giúp tăng tốc độ nhập liệu đáng kể."
  },
  {
    id: "q_tf_007",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 1,
    question: "File định dạng PDF có thể mở xem trực tiếp trên trình duyệt Chrome mà không cần cài thêm phần mềm đọc PDF?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 0,
    fun_fact: "Chrome và Edge đều tích hợp sẵn trình xem PDF cực nhẹ."
  },
  {
    id: "q_tf_008",
    categoryId: "dung_sai",
    category: "Đúng / Sai 6 giây",
    type: "true_false",
    difficulty: 1,
    question: "Nhấn tổ hợp phím Ctrl + Z trong Word hoặc Excel sẽ lặp lại (Redo) thao tác vừa hủy?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 1,
    fun_fact: "Ctrl + Z là hoàn tác (Undo), còn làm lại (Redo) là Ctrl + Y."
  },

  // === 5. TÍNH NHẨM CHIA BILL & ĐỐ MẸO (8 câu) ===
  {
    id: "q_mt_001",
    categoryId: "tinh_nham",
    category: "Tính nhẩm chia bill",
    type: "math",
    difficulty: 2,
    question: "Nhóm 4 người gọi trà sữa tổng 180.000đ, áp mã giảm 20%, thêm 16.000đ phí ship. Mỗi người trả bao nhiêu?",
    options: ["36.000đ", "40.000đ", "44.000đ", "49.000đ"],
    answer_index: 1,
    fun_fact: "180k giảm 20% còn 144k, cộng 16k ship là 160k chia 4 = 40.000đ tròn trĩnh."
  },
  {
    id: "q_mt_002",
    categoryId: "tinh_nham",
    category: "Tính nhẩm chia bill",
    type: "math",
    difficulty: 1,
    question: "5 đồng nghiệp đi ăn cơm trưa hết tổng 275.000đ. Chia đều thì mỗi người chuyển khoản bao nhiêu?",
    options: ["50.000đ", "52.000đ", "55.000đ", "58.000đ"],
    answer_index: 2,
    fun_fact: "250k chia 5 được 50k, dư 25k chia 5 thêm 5k, tổng đúng 55.000đ."
  },
  {
    id: "q_mt_003",
    categoryId: "tinh_nham",
    category: "Tính nhẩm chia bill",
    type: "math",
    difficulty: 2,
    question: "Bill cà phê 3 người là 150.000đ chưa gồm VAT 8%. Tính cả thuế thì mỗi người trả bao nhiêu?",
    options: ["50.000đ", "54.000đ", "56.000đ", "58.000đ"],
    answer_index: 1,
    fun_fact: "8% của 150k là 12k, tổng 162k chia 3 người = 54.000đ."
  },
  {
    id: "q_mt_004",
    categoryId: "tinh_nham",
    category: "Tính nhẩm chia bill",
    type: "math",
    difficulty: 2,
    question: "Quỹ phòng còn 1.000.000đ, mua trái cây hết 280.000đ, số dư mua trà sữa chia đều cho 12 người. Mỗi ly tối đa bao nhiêu?",
    options: ["50.000đ", "55.000đ", "60.000đ", "65.000đ"],
    answer_index: 2,
    fun_fact: "Còn lại 720.000đ chia cho 12 người vừa khít 60.000đ mỗi ly."
  },
  {
    id: "q_dm_001",
    categoryId: "tinh_nham",
    category: "Đố mẹo công sở",
    type: "riddle",
    difficulty: 1,
    question: "Cái gì càng chia sẻ nhiều cho đồng nghiệp thì bạn lại càng có ít đi?",
    options: [
      "Kinh nghiệm làm việc",
      "Mật khẩu Wi-Fi công ty",
      "Số lượng bánh kẹo trên bàn",
      "Niềm vui ngày lĩnh lương"
    ],
    answer_index: 2,
    fun_fact: "Hộp bánh quy trên bàn pantry thường bốc hơi chỉ sau 3 phút mở nắp."
  },
  {
    id: "q_dm_002",
    categoryId: "tinh_nham",
    category: "Đố mẹo công sở",
    type: "riddle",
    difficulty: 1,
    question: "Loại lịch nào khiến dân văn phòng nhìn vào là thấy vui nhất dù chẳng phải ngày sinh nhật?",
    options: [
      "Lịch họp giao ban đầu tuần",
      "Lịch nghỉ lễ kéo dài 4 ngày",
      "Lịch kiểm tra KPI giữa quý",
      "Lịch trực nhật pantry"
    ],
    answer_index: 1,
    fun_fact: "Chưa đến lễ nhưng kế hoạch đi chơi thường đã lên xong từ 2 tháng trước."
  },
  {
    id: "q_dm_003",
    categoryId: "tinh_nham",
    category: "Đố mẹo công sở",
    type: "riddle",
    difficulty: 2,
    question: "Thứ gì ở công ty ai cũng muốn tăng lên, riêng cân nặng sau các buổi liên hoan thì ngược lại?",
    options: [
      "Số lượng email chưa đọc",
      "Mức lương và thưởng cuối năm",
      "Thời gian kẹt xe giờ tan tầm",
      "Số lần máy in bị kẹt giấy"
    ],
    answer_index: 1,
    fun_fact: "Động lực bền bỉ nhất giúp dân văn phòng vượt qua mọi cơn buồn ngủ buổi chiều."
  },
  {
    id: "q_dm_004",
    categoryId: "tinh_nham",
    category: "Đố mẹo công sở",
    type: "riddle",
    difficulty: 2,
    question: "Con gì trong văn phòng chạy cả ngày không mệt, nằm ngay dưới tay bạn nhưng chẳng bao giờ đòi tăng lương?",
    options: [
      "Con chuột máy tính",
      "Con dấu công ty",
      "Con số doanh thu",
      "Con lăn máy in"
    ],
    answer_index: 0,
    fun_fact: "Người bạn đồng hành trung thành nhất suốt 8 tiếng mỗi ngày."
  }
];

export function getQuizSet(count = 8, categoryId = "all") {
  const pool =
    categoryId && categoryId !== "all"
      ? SAMPLE_QUESTIONS.filter((q) => q.categoryId === categoryId)
      : [...SAMPLE_QUESTIONS];

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}