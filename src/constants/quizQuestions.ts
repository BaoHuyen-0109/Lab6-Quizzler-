import { Question } from '../models/Question';

/**
 * Default list of true/false questions for Lab 6 Quizzler.
 */
export const QUIZ_QUESTIONS: readonly Question[] = [
  new Question('Việt Nam có đường biên giới với Campuchia.', true),
  new Question('Thủ đô của Việt Nam là Thành phố Hồ Chí Minh.', false),
  new Question('Sông Mê Kông chảy qua vùng Đồng bằng sông Cửu Long của Việt Nam.', true),
  new Question('Mặt Trời quay quanh Trái Đất.', false),
  new Question('Nước tinh khiết sôi ở 100°C tại áp suất khí quyển tiêu chuẩn (1 atm).', true),
  new Question('Cá voi là một loài cá.', false),
  new Question('Vịnh Hạ Long nằm ở tỉnh Quảng Ninh của Việt Nam.', true),
  new Question('Một năm nhuận theo dương lịch có 365 ngày.', false),
  new Question('Đỉnh Fansipan là đỉnh núi cao nhất Việt Nam.', true),
  new Question('Âm thanh có thể truyền đi trong môi trường chân không.', false),
  new Question('Tim của người bình thường có 4 ngăn.', true),
  new Question('Kim cương được cấu tạo từ nguyên tố Carbon.', true),
];
