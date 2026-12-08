export const SAMPLE_QUESTIONS = [
  {
    id: "q_vh_001",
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
    id: "q_em_002",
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
    id: "q_tf_003",
    category: "Đúng / Sai 5 giây",
    type: "true_false",
    difficulty: 1,
    question: "Nhấn phím tắt Ctrl + Shift + T trên trình duyệt sẽ mở lại tab vừa lỡ tay đóng?",
    options: ["ĐÚNG", "SAI"],
    answer_index: 0,
    fun_fact: "Phím tắt cứu nguy mỗi khi lỡ tay tắt nhầm tab tài liệu đang đọc dở."
  },
  {
    id: "q_kn_004",
    category: "Tiếng Anh đi làm",
    type: "standard",
    difficulty: 2,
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
    id: "q_mt_005",
    category: "Tính nhẩm chia bill",
    type: "math",
    difficulty: 2,
    question: "Nhóm 4 người gọi trà sữa tổng 180.000đ, áp mã giảm 20%, thêm 16.000đ phí ship. Mỗi người trả bao nhiêu?",
    options: ["36.000đ", "40.000đ", "44.000đ", "49.000đ"],
    answer_index: 1,
    fun_fact: "180k giảm 20% còn 144k, cộng 16k ship là 160k chia 4 = 40.000đ tròn trĩnh."
  },
  {
    id: "q_sk_006",
    category: "Sức khỏe văn phòng",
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
    id: "q_dm_007",
    category: "Đố mẹo công sở",
    type: "riddle",
    difficulty: 2,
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
    id: "q_vh_008",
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
  }
];

export function getQuizSet(count = 8) {
  const shuffled = [...SAMPLE_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
