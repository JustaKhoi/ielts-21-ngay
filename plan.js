// Lộ trình 21 ngày. [ngày, tên, bài ngữ pháp bổ trợ, bài viết bổ trợ ở web Luyện viết]
// NC = Tổng ôn ngữ pháp nâng cao, P2 = Ngữ pháp qua những câu quen thuộc phần 2. Bổ trợ là gợi ý, kiểm lại khi soạn từng ngày.
const WEEKS=[['Tuần 1','Xác định và sửa lỗi'],['Tuần 2','Phát triển ý và độ chính xác'],['Tuần 3','Luyện tập dưới áp lực']];
const PLAN=[
[1,'Xác định điểm xuất phát','P2 bài 17','t2-07'],
[2,'Luận đề và mạch lập luận','P2 bài 29','s-intro'],
[3,'Bằng chứng trong Reading','NC bài 3, 4','s-body'],
[4,'Độ trôi chảy trong Speaking','P2 bài 24',''],
[5,'Lỗi dịch và collocation','NC bài 17, 18',''],
[6,'Đặc điểm chính trong Task 1','NC bài 19, 24','s-overview, t1-01, t1-03'],
[7,'Đánh giá cuối tuần 1','P2 bài 17 đến 20',''],
[8,'Phát triển ý trong Task 2','P2 bài 29, NC bài 8','s-body, t2-01'],
[9,'Chức năng đoạn văn','NC bài 4, 10','s-body'],
[10,'Ngân hàng câu chuyện','P2 bài 21 đến 23',''],
[11,'Ngữ pháp trong lập luận','NC bài 20, 21','s-counter'],
[12,'Độ chính xác trong Task 1','NC bài 7, 19','s-map, s-process, t1-13'],
[13,'Góc nhìn rộng trong Part 3','NC bài 8, 23',''],
[14,'Đánh giá có bấm giờ','NC bài tập tổng hợp',''],
[15,'Reading có bấm giờ','NC bài 11, 12',''],
[16,'Writing có bấm giờ','NC bài 1, 2','t2-02'],
[17,'Thi thử Speaking','P2 bài 25, 26',''],
[18,'Luyện tập theo lỗi ưu tiên','Theo lỗi trong sổ',''],
[19,'Một chủ đề, ba kỹ năng','NC bài 22',''],
[20,'Thi thử IELTS','',''],
[21,'Đánh giá cuối lộ trình','NC bài tập tổng hợp','']];
// Nhóm kỹ năng, dùng để tô màu nhạt. FOCUS: kỹ năng chính của từng ngày, từ Ngày 1 đến 21.
const FAM={hoc:'Kiến thức, từ vựng',nhan:'Đọc và nghe',ra:'Viết và nói',chot:'Tổng hợp'};
const HUE={learn:'hoc',gr:'hoc',pair:'hoc',ph:'hoc',review:'hoc',read:'nhan',listen:'nhan',write:'ra',speak:'ra',log:'chot'};
const FOCUS='chot ra nhan ra hoc ra chot ra nhan ra hoc ra ra chot nhan ra ra chot chot chot chot'.split(' ');
const STEPS=[['learn','Bài học'],['read','Đọc'],['listen','Nghe chép'],['pair','Cùng nghĩa'],['ph','Cụm từ'],['gr','Ngữ pháp'],['write','Viết'],['speak','Nói'],['log','Chốt lỗi']];
