/**
 * Từ vựng theo chủ đề.
 * Chọn từ dựa trên New General Service List 1.2 và TOEIC Service List 1.2 (Browne, Culligan, Phillips),
 * giấy phép CC BY-SA 4.0, https://www.newgeneralservicelist.com. Chủ đề dựa trên sổ tay thí sinh TOEIC của ETS.
 * Nghĩa, phiên âm và câu ví dụ do dự án tự soạn; riêng file này được chia sẻ lại theo CC BY-SA 4.0.
 *
 * Định nghĩa tiếng Anh, câu ví dụ thứ hai, cụm từ và họ từ nằm ở vocabulary-details.ts.
 * Mỗi dòng: từ | từ loại | phiên âm Mỹ | nghĩa | câu ví dụ | dịch câu ví dụ
 * Không đổi `slug` hoặc từ đã phát hành: tiến độ ôn tập của người học được lưu theo "slug/từ".
 */
import { details } from "./vocabulary-details";
import { type WordQuestion, wordQuestions } from "./vocabulary-questions";

export type Word = {
  id: string; word: string; pos: string; ipa: string; meaning: string;
  /** Định nghĩa ngắn bằng tiếng Anh. */
  definition: string;
  /** Hai câu ví dụ trở lên. */
  examples: { en: string; vi: string }[];
  /** Cụm từ hay đi cùng. */
  collocations: string[];
  /** Họ từ, phục vụ câu hỏi từ loại ở Part 5. */
  family: string[];
  confusedWith: string[];
  /** Câu kiểu Part 5; đáp án đúng đứng đầu. Chỉ có ở chủ đề TOEIC. */
  question?: WordQuestion;
};
export type Topic = { slug: string; title: string; summary: string; level: "basic" | "toeic"; words: Word[] };

const POS: Record<string, string> = {
  n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ", prep: "giới từ", conj: "liên từ",
};

function topic(level: Topic["level"], slug: string, title: string, summary: string, lines: string): Topic {
  const words = lines.trim().split("\n").map((line) => {
    const cells = line.split("|").map((c) => c.trim());
    if (cells.length !== 6 || cells.some((c) => !c) || !POS[cells[1]]) throw new Error(`Dòng từ vựng sai: ${line}`);
    const [word, pos, ipa, meaning, example, translation] = cells;
    const extra = details.get(word);
    if (!extra) throw new Error(`Thiếu chi tiết cho từ: ${word}`);
    return {
      id: `${slug}/${word}`, word, pos: POS[pos], ipa: `/${ipa}/`, meaning,
      definition: extra.definition,
      examples: [{ en: example, vi: translation }, extra.example],
      collocations: extra.collocations, family: extra.family, confusedWith: extra.confusedWith,
      question: wordQuestions.get(word),
    };
  });
  return { slug, title, summary, level, words };
}

export const TOPICS: Topic[] = [
  topic("basic", "dong-tu-hang-ngay", "Động từ dùng hằng ngày", "Những hành động gặp trong hầu hết mọi câu chuyện.", `
work | v | wɜːrk | làm việc | She works in a bank. | Cô ấy làm việc ở ngân hàng.
need | v | niːd | cần | We need two more chairs. | Chúng tôi cần thêm hai cái ghế.
want | v | wɑːnt | muốn | He wants a cup of coffee. | Anh ấy muốn một tách cà phê.
give | v | ɡɪv | đưa, cho | Please give me your phone number. | Vui lòng cho tôi số điện thoại của bạn.
send | v | send | gửi | I send ten e-mails a day. | Tôi gửi mười email mỗi ngày.
buy | v | baɪ | mua | They buy fruit at the market. | Họ mua trái cây ở chợ.
meet | v | miːt | gặp | Let's meet at three o'clock. | Chúng ta gặp nhau lúc ba giờ nhé.
help | v | help | giúp đỡ | Can you help me with this box? | Bạn giúp tôi cái hộp này được không?
open | v | ˈoʊpən | mở, mở cửa | The store opens at nine. | Cửa hàng mở cửa lúc chín giờ.
wait | v | weɪt | chờ | Please wait here for a moment. | Vui lòng chờ ở đây một lát.
learn | v | lɜːrn | học | I am learning English. | Tôi đang học tiếng Anh.
start | v | stɑːrt | bắt đầu | The meeting starts at ten. | Cuộc họp bắt đầu lúc mười giờ.
`),
  topic("basic", "thoi-gian", "Thời gian và tần suất", "Nói khi nào và bao lâu một lần, chìa khóa để chọn đúng thì.", `
today | adv | təˈdeɪ | hôm nay | I am busy today. | Hôm nay tôi bận.
yesterday | adv | ˈjestərdeɪ | hôm qua | We called you yesterday. | Hôm qua chúng tôi đã gọi cho bạn.
tomorrow | adv | təˈmɔːroʊ | ngày mai | The package will arrive tomorrow. | Gói hàng sẽ đến vào ngày mai.
always | adv | ˈɔːlweɪz | luôn luôn | He always comes on time. | Anh ấy luôn đến đúng giờ.
usually | adv | ˈjuːʒuəli | thường thường | I usually walk to work. | Tôi thường đi bộ đi làm.
sometimes | adv | ˈsʌmtaɪmz | thỉnh thoảng | She sometimes works at home. | Cô ấy thỉnh thoảng làm việc ở nhà.
never | adv | ˈnevər | không bao giờ | They never close on Sundays. | Họ không bao giờ đóng cửa vào Chủ nhật.
early | adv | ˈɜːrli | sớm | Please arrive early. | Vui lòng đến sớm.
late | adj | leɪt | muộn, trễ | Sorry, I am late. | Xin lỗi, tôi đến muộn.
week | n | wiːk | tuần | The store is closed this week. | Tuần này cửa hàng đóng cửa.
month | n | mʌnθ | tháng | We pay rent every month. | Chúng tôi trả tiền thuê nhà mỗi tháng.
already | adv | ɔːlˈredi | đã rồi | I have already eaten. | Tôi đã ăn rồi.
`),
  topic("basic", "noi-chon", "Nơi chốn và đường đi", "Vị trí của người và vật, rất hay gặp trong tranh và câu hỏi Where.", `
here | adv | hɪr | ở đây | Please sign here. | Vui lòng ký ở đây.
near | prep | nɪr | gần | The hotel is near the station. | Khách sạn ở gần nhà ga.
between | prep | bɪˈtwiːn | ở giữa (hai vật) | The bank is between two shops. | Ngân hàng nằm giữa hai cửa hàng.
behind | prep | bɪˈhaɪnd | phía sau | The car is behind the building. | Chiếc xe ở phía sau tòa nhà.
under | prep | ˈʌndər | bên dưới | Your bag is under the table. | Túi của bạn ở dưới bàn.
across | prep | əˈkrɔːs | bên kia, ngang qua | The café is across the street. | Quán cà phê ở bên kia đường.
left | n | left | bên trái | Turn to the left. | Hãy rẽ sang bên trái.
corner | n | ˈkɔːrnər | góc | There is a store on the corner. | Có một cửa hàng ở góc đường.
street | n | striːt | con đường | Our office is on Main Street. | Văn phòng chúng tôi ở đường Main.
floor | n | flɔːr | tầng, sàn nhà | The office is on the third floor. | Văn phòng ở tầng ba.
door | n | dɔːr | cửa ra vào | Please close the door. | Vui lòng đóng cửa.
map | n | mæp | bản đồ | Look at the map. | Hãy nhìn vào bản đồ.
`),
  topic("basic", "tinh-tu-co-ban", "Tính từ cơ bản", "Mô tả người, vật và tình huống.", `
new | adj | nuː | mới | We have a new manager. | Chúng tôi có một quản lý mới.
large | adj | lɑːrdʒ | lớn, rộng | It is a large room. | Đó là một căn phòng rộng.
small | adj | smɔːl | nhỏ | I need a small bag. | Tôi cần một cái túi nhỏ.
easy | adj | ˈiːzi | dễ | The test was easy. | Bài kiểm tra dễ.
difficult | adj | ˈdɪfɪkəlt | khó | This question is difficult. | Câu hỏi này khó.
cheap | adj | tʃiːp | rẻ | The tickets are cheap. | Vé rẻ.
expensive | adj | ɪkˈspensɪv | đắt | That phone is too expensive. | Cái điện thoại đó đắt quá.
busy | adj | ˈbɪzi | bận rộn | Mr. Lee is busy now. | Ông Lee bây giờ đang bận.
ready | adj | ˈredi | sẵn sàng | Your order is ready. | Đơn hàng của bạn đã sẵn sàng.
important | adj | ɪmˈpɔːrtnt | quan trọng | This is an important letter. | Đây là một lá thư quan trọng.
clean | adj | kliːn | sạch sẽ | The rooms are clean. | Các phòng sạch sẽ.
free | adj | friː | miễn phí, rảnh | Parking is free for guests. | Khách được đỗ xe miễn phí.
`),
  topic("toeic", "van-phong", "Văn phòng", "Họp hành, thư từ, thiết bị và quy trình trong công sở.", `
deadline | n | ˈdedlaɪn | hạn chót | The deadline for the report is Friday. | Hạn chót nộp báo cáo là thứ Sáu.
coworker | n | ˈkoʊwɜːrkər | đồng nghiệp | A coworker helped me with the slides. | Một đồng nghiệp đã giúp tôi làm slide.
supervisor | n | ˈsuːpərvaɪzər | người giám sát, cấp trên | Ask your supervisor to sign the form. | Hãy nhờ cấp trên của bạn ký đơn.
assignment | n | əˈsaɪnmənt | nhiệm vụ được giao | Her first assignment was a short survey. | Nhiệm vụ đầu tiên của cô ấy là một khảo sát ngắn.
photocopy | n | ˈfoʊtoʊkɑːpi | bản photo | Please make a photocopy of this page. | Vui lòng photo trang này.
folder | n | ˈfoʊldər | bìa hồ sơ, thư mục | The contracts are in the blue folder. | Các hợp đồng ở trong bìa màu xanh.
stationery | n | ˈsteɪʃəneri | văn phòng phẩm | We order stationery once a month. | Chúng tôi đặt văn phòng phẩm mỗi tháng một lần.
memo | n | ˈmemoʊ | thông báo nội bộ | The memo explains the new schedule. | Thông báo nội bộ giải thích lịch mới.
upcoming | adj | ˈʌpkʌmɪŋ | sắp tới | Let's discuss the upcoming conference. | Hãy bàn về hội nghị sắp tới.
postpone | v | poʊˈspoʊn | hoãn lại | They postponed the meeting until Monday. | Họ hoãn cuộc họp đến thứ Hai.
notify | v | ˈnoʊtɪfaɪ | thông báo cho | Please notify us of any changes. | Vui lòng báo cho chúng tôi nếu có thay đổi.
paperwork | n | ˈpeɪpərwɜːrk | giấy tờ, thủ tục | The paperwork takes about an hour. | Thủ tục giấy tờ mất khoảng một tiếng.
agenda | n | əˈdʒendə | chương trình họp | The first item on the agenda is the budget. | Mục đầu tiên trong chương trình họp là ngân sách.
conference | n | ˈkɑːnfərəns | hội nghị | About 200 people attended the conference. | Khoảng 200 người đã dự hội nghị.
headquarters | n | ˈhedkwɔːrtərz | trụ sở chính | The headquarters is in Chicago. | Trụ sở chính ở Chicago.
department | n | dɪˈpɑːrtmənt | phòng ban | She works in the sales department. | Cô ấy làm ở phòng kinh doanh.
confirm | v | kənˈfɜːrm | xác nhận | Please confirm the time of the meeting. | Vui lòng xác nhận giờ họp.
submit | v | səbˈmɪt | nộp, gửi | Submit your report by Friday. | Hãy nộp báo cáo trước thứ Sáu.
schedule | n | ˈskedʒuːl | lịch làm việc | My schedule is full this week. | Tuần này lịch của tôi kín.
reception | n | rɪˈsepʃn | quầy lễ tân; tiệc chiêu đãi | Leave the package at reception. | Hãy để gói hàng ở quầy lễ tân.
calendar | n | ˈkælɪndər | lịch | I added the event to my calendar. | Tôi đã thêm sự kiện vào lịch.
correspondence | n | ˌkɔːrəˈspɑːndəns | thư từ qua lại | All correspondence is kept for five years. | Mọi thư từ được lưu trong năm năm.
urgent | adj | ˈɜːrdʒənt | khẩn cấp | I have an urgent message for Mr. Park. | Tôi có tin nhắn khẩn cho ông Park.
procedure | n | prəˈsiːdʒər | quy trình | Follow the safety procedure carefully. | Hãy làm đúng quy trình an toàn.
cabinet | n | ˈkæbɪnət | tủ đựng hồ sơ | The files are in the metal cabinet. | Hồ sơ ở trong tủ kim loại.
approve | v | əˈpruːv | phê duyệt | The director must approve the plan. | Giám đốc phải phê duyệt kế hoạch.
attach | v | əˈtætʃ | đính kèm | I will attach the file to this e-mail. | Tôi sẽ đính kèm tệp vào email này.
delegate | v | ˈdelɪɡeɪt | giao việc cho người khác | Good managers delegate simple tasks. | Quản lý giỏi biết giao những việc đơn giản.
workplace | n | ˈwɜːrkpleɪs | nơi làm việc | We want a safe workplace for everyone. | Chúng tôi muốn một nơi làm việc an toàn cho mọi người.
reschedule | v | ˌriːˈskedʒuːl | đổi lịch | Can we reschedule our call? | Chúng ta đổi lịch cuộc gọi được không?
`),
  topic("toeic", "nhan-su", "Nhân sự", "Tuyển dụng, lương thưởng, đào tạo và thăng tiến.", `
applicant | n | ˈæplɪkənt | ứng viên | Each applicant must bring two references. | Mỗi ứng viên phải mang theo hai thư giới thiệu.
résumé | n | ˈrezəmeɪ | sơ yếu lý lịch | Send your résumé by e-mail. | Hãy gửi sơ yếu lý lịch qua email.
interview | n | ˈɪntərvjuː | buổi phỏng vấn | The interview lasted thirty minutes. | Buổi phỏng vấn kéo dài ba mươi phút.
hire | v | ˈhaɪər | tuyển dụng | The company hired ten engineers. | Công ty đã tuyển mười kỹ sư.
eligible | adj | ˈelɪdʒəbl | đủ điều kiện | Full-time staff are eligible for a bonus. | Nhân viên toàn thời gian đủ điều kiện nhận thưởng.
bonus | n | ˈboʊnəs | tiền thưởng | Everyone received a year-end bonus. | Mọi người đều nhận thưởng cuối năm.
promotion | n | prəˈmoʊʃn | sự thăng chức; khuyến mãi | She got a promotion after two years. | Cô ấy được thăng chức sau hai năm.
trainee | n | ˌtreɪˈniː | người được đào tạo | The trainees will tour the factory. | Các học viên sẽ tham quan nhà máy.
overtime | n | ˈoʊvərtaɪm | giờ làm thêm | He worked overtime to finish the project. | Anh ấy làm thêm giờ để xong dự án.
certificate | n | sərˈtɪfɪkət | giấy chứng nhận | You will receive a certificate at the end. | Bạn sẽ nhận giấy chứng nhận khi kết thúc.
vacancy | n | ˈveɪkənsi | vị trí trống; phòng trống | There is a vacancy in the sales team. | Đội kinh doanh có một vị trí trống.
resign | v | rɪˈzaɪn | từ chức, xin nghỉ việc | Mr. Cole resigned last month. | Ông Cole đã xin nghỉ việc tháng trước.
candidate | n | ˈkændɪdət | ứng viên, người được xem xét | Three candidates passed the first round. | Ba ứng viên đã qua vòng đầu.
salary | n | ˈsæləri | lương (tháng, năm) | The salary is paid at the end of the month. | Lương được trả vào cuối tháng.
payroll | n | ˈpeɪroʊl | bảng lương | Fifty people are on the payroll. | Có năm mươi người trong bảng lương.
employee | n | ɪmˈplɔɪiː | nhân viên | Every employee has a name badge. | Mỗi nhân viên đều có thẻ tên.
retire | v | rɪˈtaɪər | nghỉ hưu | Ms. Ford will retire next year. | Bà Ford sẽ nghỉ hưu vào năm sau.
pension | n | ˈpenʃn | lương hưu | He receives a pension from the company. | Ông ấy nhận lương hưu từ công ty.
qualification | n | ˌkwɑːlɪfɪˈkeɪʃn | trình độ, bằng cấp | List your qualifications on the form. | Hãy ghi bằng cấp của bạn vào đơn.
internship | n | ˈɪntɜːrnʃɪp | kỳ thực tập | The internship lasts three months. | Kỳ thực tập kéo dài ba tháng.
`),
  topic("toeic", "mua-hang", "Mua hàng và vận chuyển", "Đặt hàng, hóa đơn, giao hàng, đổi trả.", `
invoice | n | ˈɪnvɔɪs | hóa đơn | The invoice shows the total amount. | Hóa đơn ghi tổng số tiền.
shipment | n | ˈʃɪpmənt | lô hàng gửi đi | The shipment left the port on Monday. | Lô hàng rời cảng hôm thứ Hai.
refund | n | ˈriːfʌnd | tiền hoàn lại | You can get a full refund within thirty days. | Bạn được hoàn tiền đầy đủ trong ba mươi ngày.
receipt | n | rɪˈsiːt | biên lai | Keep your receipt in case of problems. | Hãy giữ biên lai phòng khi có vấn đề.
merchandise | n | ˈmɜːrtʃəndaɪs | hàng hóa | All summer merchandise is on sale. | Tất cả hàng hóa mùa hè đang giảm giá.
warehouse | n | ˈwerhaʊs | nhà kho | The boxes are stored in the warehouse. | Các thùng hàng được cất trong nhà kho.
supplier | n | səˈplaɪər | nhà cung cấp | We changed our paper supplier. | Chúng tôi đã đổi nhà cung cấp giấy.
inventory | n | ˈɪnvəntɔːri | hàng tồn kho | We check the inventory every week. | Chúng tôi kiểm tra hàng tồn kho mỗi tuần.
defective | adj | dɪˈfektɪv | bị lỗi | Defective items can be exchanged. | Hàng bị lỗi có thể được đổi.
warranty | n | ˈwɔːrənti | bảo hành | The printer has a two-year warranty. | Máy in được bảo hành hai năm.
discount | n | ˈdɪskaʊnt | giảm giá | Members get a ten percent discount. | Thành viên được giảm giá mười phần trăm.
exchange | v | ɪksˈtʃeɪndʒ | đổi | I'd like to exchange this shirt. | Tôi muốn đổi cái áo này.
purchase | v | ˈpɜːrtʃəs | mua | You can purchase tickets online. | Bạn có thể mua vé trực tuyến.
package | n | ˈpækɪdʒ | gói hàng, bưu kiện | A package arrived for you this morning. | Sáng nay có một bưu kiện gửi cho bạn.
retailer | n | ˈriːteɪlər | nhà bán lẻ | They are the largest shoe retailer in Asia. | Họ là nhà bán lẻ giày lớn nhất châu Á.
catalog | n | ˈkætəlɔːɡ | danh mục hàng | Our new catalog has two hundred items. | Danh mục mới của chúng tôi có hai trăm mặt hàng.
item | n | ˈaɪtəm | món hàng, mục | This item is no longer available. | Món hàng này không còn nữa.
delivery | n | dɪˈlɪvəri | việc giao hàng | Delivery takes two to three days. | Giao hàng mất hai đến ba ngày.
coupon | n | ˈkuːpɑːn | phiếu giảm giá | Show this coupon at the checkout. | Hãy đưa phiếu giảm giá này ở quầy thu ngân.
stock | n | stɑːk | hàng có sẵn; cổ phiếu | That size is not in stock. | Cỡ đó hiện không có hàng.
`),
  topic("toeic", "tai-chinh", "Tài chính và ngân sách", "Ngân hàng, kế toán, chi phí, thuế.", `
budget | n | ˈbʌdʒɪt | ngân sách | The project is within budget. | Dự án nằm trong ngân sách.
accountant | n | əˈkaʊntənt | kế toán viên | Our accountant prepares the tax forms. | Kế toán của chúng tôi chuẩn bị hồ sơ thuế.
expense | n | ɪkˈspens | chi phí | Travel expenses must be approved. | Chi phí đi lại phải được duyệt.
reimburse | v | ˌriːɪmˈbɜːrs | hoàn trả chi phí | The company will reimburse you for the taxi. | Công ty sẽ hoàn lại tiền taxi cho bạn.
profitable | adj | ˈprɑːfɪtəbl | có lãi | The new store is already profitable. | Cửa hàng mới đã có lãi.
revenue | n | ˈrevənuː | doanh thu | Revenue increased by five percent. | Doanh thu tăng năm phần trăm.
loan | n | loʊn | khoản vay | They took out a loan to buy the building. | Họ vay một khoản để mua tòa nhà.
deposit | n | dɪˈpɑːzɪt | tiền đặt cọc; tiền gửi | A deposit is required to hold the room. | Cần đặt cọc để giữ phòng.
transaction | n | trænˈzækʃn | giao dịch | Each transaction is recorded. | Mỗi giao dịch đều được ghi lại.
overdue | adj | ˌoʊvərˈduː | quá hạn | Your payment is two weeks overdue. | Khoản thanh toán của bạn đã quá hạn hai tuần.
estimate | n | ˈestɪmət | bản ước tính, báo giá | The plumber gave us an estimate. | Thợ sửa ống nước đã đưa chúng tôi bản báo giá.
audit | n | ˈɔːdɪt | cuộc kiểm toán | The annual audit begins next week. | Cuộc kiểm toán hằng năm bắt đầu tuần tới.
tax | n | tæks | thuế | The price does not include tax. | Giá chưa gồm thuế.
payment | n | ˈpeɪmənt | khoản thanh toán | We accept payment by card or cash. | Chúng tôi nhận thanh toán bằng thẻ hoặc tiền mặt.
account | n | əˈkaʊnt | tài khoản | I'd like to open a savings account. | Tôi muốn mở tài khoản tiết kiệm.
profit | n | ˈprɑːfɪt | lợi nhuận | The company made a small profit. | Công ty có lãi chút ít.
investment | n | ɪnˈvestmənt | khoản đầu tư | The building was a good investment. | Tòa nhà là một khoản đầu tư tốt.
currency | n | ˈkɜːrənsi | tiền tệ | You can exchange currency at the airport. | Bạn có thể đổi tiền ở sân bay.
fee | n | fiː | phí | There is a small fee for parking. | Có thu một khoản phí nhỏ để đỗ xe.
withdraw | v | wɪðˈdrɔː | rút (tiền); rút lui | She wants to withdraw two hundred dollars. | Cô ấy muốn rút hai trăm đô la.
`),
  topic("toeic", "kinh-doanh", "Hợp đồng và tiếp thị", "Đàm phán, sáp nhập, quảng cáo và khách hàng.", `
client | n | ˈklaɪənt | khách hàng (dịch vụ) | We have a lunch with a client today. | Hôm nay chúng tôi ăn trưa với khách hàng.
contract | n | ˈkɑːntrækt | hợp đồng | Both sides signed the contract. | Hai bên đã ký hợp đồng.
negotiate | v | nɪˈɡoʊʃieɪt | đàm phán | They negotiated a lower price. | Họ đã đàm phán được giá thấp hơn.
merger | n | ˈmɜːrdʒər | sự sáp nhập | The merger will create a larger airline. | Việc sáp nhập sẽ tạo ra một hãng bay lớn hơn.
brochure | n | broʊˈʃʊr | tập quảng cáo | The brochure describes our tours. | Tập quảng cáo mô tả các chuyến du lịch của chúng tôi.
campaign | n | kæmˈpeɪn | chiến dịch | The advertising campaign was a success. | Chiến dịch quảng cáo đã thành công.
launch | v | lɔːntʃ | ra mắt | We will launch the product in May. | Chúng tôi sẽ ra mắt sản phẩm vào tháng Năm.
proposal | n | prəˈpoʊzl | bản đề xuất | The director accepted our proposal. | Giám đốc đã chấp nhận đề xuất của chúng tôi.
competitor | n | kəmˈpetɪtər | đối thủ cạnh tranh | Our main competitor lowered its prices. | Đối thủ chính của chúng tôi đã giảm giá.
feedback | n | ˈfiːdbæk | ý kiến phản hồi | Customer feedback has been positive. | Phản hồi của khách hàng rất tích cực.
questionnaire | n | ˌkwestʃəˈner | bảng câu hỏi khảo sát | Please complete this short questionnaire. | Vui lòng điền bảng khảo sát ngắn này.
expand | v | ɪkˈspænd | mở rộng | The bakery plans to expand next year. | Tiệm bánh dự định mở rộng vào năm sau.
customer | n | ˈkʌstəmər | khách hàng | The customer asked for a smaller size. | Khách hàng hỏi cỡ nhỏ hơn.
advertisement | n | ˌædvərˈtaɪzmənt | quảng cáo | I saw your advertisement in the newspaper. | Tôi thấy quảng cáo của bạn trên báo.
agreement | n | əˈɡriːmənt | thỏa thuận | The two sides reached an agreement. | Hai bên đã đạt được thỏa thuận.
survey | n | ˈsɜːrveɪ | cuộc khảo sát | The survey asks about our service. | Khảo sát hỏi về dịch vụ của chúng tôi.
strategy | n | ˈstrætədʒi | chiến lược | We need a new sales strategy. | Chúng tôi cần chiến lược bán hàng mới.
brand | n | brænd | nhãn hiệu | This brand is popular with young people. | Nhãn hiệu này được giới trẻ ưa chuộng.
franchise | n | ˈfræntʃaɪz | nhượng quyền, cửa hàng nhượng quyền | He owns a coffee shop franchise. | Anh ấy sở hữu một quán cà phê nhượng quyền.
partnership | n | ˈpɑːrtnərʃɪp | quan hệ hợp tác | Our partnership began ten years ago. | Chúng tôi bắt đầu hợp tác mười năm trước.
`),
  topic("toeic", "du-lich", "Du lịch và đi lại", "Sân bay, nhà ga, khách sạn, đặt chỗ và trễ chuyến.", `
reservation | n | ˌrezərˈveɪʃn | việc đặt chỗ | I have a reservation for two nights. | Tôi đã đặt phòng hai đêm.
departure | n | dɪˈpɑːrtʃər | sự khởi hành | The departure time has changed. | Giờ khởi hành đã thay đổi.
destination | n | ˌdestɪˈneɪʃn | điểm đến | Our final destination is Seoul. | Điểm đến cuối cùng của chúng tôi là Seoul.
itinerary | n | aɪˈtɪnəreri | lịch trình chuyến đi | The itinerary includes a city tour. | Lịch trình có một chuyến tham quan thành phố.
luggage | n | ˈlʌɡɪdʒ | hành lý | You may leave your luggage at the front desk. | Bạn có thể gửi hành lý ở quầy lễ tân.
fare | n | fer | tiền vé | The bus fare is two dollars. | Tiền vé xe buýt là hai đô la.
delay | n | dɪˈleɪ | sự chậm trễ | We apologize for the delay. | Chúng tôi xin lỗi vì sự chậm trễ.
passenger | n | ˈpæsɪndʒər | hành khách | All passengers must show a ticket. | Mọi hành khách phải xuất trình vé.
aisle | n | aɪl | lối đi giữa hai hàng ghế | I'd prefer an aisle seat. | Tôi thích ghế cạnh lối đi hơn.
shuttle | n | ˈʃʌtl | xe đưa đón | A free shuttle runs every twenty minutes. | Xe đưa đón miễn phí chạy mỗi hai mươi phút.
accommodate | v | əˈkɑːmədeɪt | có đủ chỗ cho; đáp ứng | The hall can accommodate 300 people. | Hội trường đủ chỗ cho 300 người.
cancel | v | ˈkænsl | hủy | The flight was canceled because of snow. | Chuyến bay bị hủy vì tuyết.
depart | v | dɪˈpɑːrt | khởi hành | Trains depart every hour. | Tàu khởi hành mỗi giờ.
arrival | n | əˈraɪvl | sự đến nơi | Please call us on arrival. | Vui lòng gọi cho chúng tôi khi đến nơi.
terminal | n | ˈtɜːrmɪnl | nhà ga (sân bay, bến xe) | Our flight leaves from Terminal 2. | Chuyến bay của chúng tôi đi từ nhà ga số 2.
platform | n | ˈplætfɔːrm | sân ga | The train is waiting at platform 5. | Tàu đang đợi ở sân ga số 5.
vacation | n | veɪˈkeɪʃn | kỳ nghỉ | He is on vacation until Monday. | Anh ấy đi nghỉ đến thứ Hai.
commute | v | kəˈmjuːt | đi làm hằng ngày | Many employees commute by train. | Nhiều nhân viên đi làm bằng tàu.
rental | n | ˈrentl | việc thuê, đồ thuê | The price includes car rental. | Giá đã gồm tiền thuê xe.
passport | n | ˈpæspɔːrt | hộ chiếu | Your passport must be valid for six months. | Hộ chiếu của bạn phải còn hạn sáu tháng.
suitcase | n | ˈsuːtkeɪs | va li | My suitcase is too heavy. | Va li của tôi nặng quá.
route | n | ruːt | tuyến đường | This is the fastest route to the airport. | Đây là đường nhanh nhất ra sân bay.
overnight | adv | ˌoʊvərˈnaɪt | qua đêm | We stayed overnight in Denver. | Chúng tôi ở lại Denver qua đêm.
ferry | n | ˈferi | phà | The ferry crosses the river twice a day. | Phà qua sông hai lần mỗi ngày.
transit | n | ˈtrænzɪt | sự vận chuyển, quá cảnh | The city has good public transit. | Thành phố có giao thông công cộng tốt.
baggage | n | ˈbæɡɪdʒ | hành lý | Baggage may be checked at the counter. | Hành lý có thể ký gửi tại quầy.
traffic | n | ˈtræfɪk | giao thông, xe cộ | Traffic is heavy in the morning. | Buổi sáng xe cộ đông đúc.
lobby | n | ˈlɑːbi | sảnh | Let's meet in the hotel lobby. | Gặp nhau ở sảnh khách sạn nhé.
cruise | n | kruːz | chuyến du ngoạn bằng tàu | They booked a cruise for their holiday. | Họ đặt chuyến du ngoạn bằng tàu cho kỳ nghỉ.
convenient | adj | kənˈviːniənt | thuận tiện | The hotel is convenient for the station. | Khách sạn thuận tiện đi ra nhà ga.
`),
  topic("toeic", "an-uong", "Ăn uống", "Nhà hàng, tiệc chiêu đãi và bữa trưa công việc.", `
banquet | n | ˈbæŋkwɪt | tiệc lớn | The awards banquet is on Saturday. | Tiệc trao giải diễn ra vào thứ Bảy.
beverage | n | ˈbevərɪdʒ | đồ uống | Beverages are included in the price. | Giá đã bao gồm đồ uống.
cafeteria | n | ˌkæfəˈtɪriə | nhà ăn tự phục vụ | Lunch is served in the cafeteria. | Bữa trưa được phục vụ ở nhà ăn.
cater | v | ˈkeɪtər | cung cấp đồ ăn cho sự kiện | A local restaurant will cater the event. | Một nhà hàng địa phương sẽ phục vụ đồ ăn cho sự kiện.
chef | n | ʃef | bếp trưởng | The chef changes the menu every season. | Bếp trưởng đổi thực đơn mỗi mùa.
complimentary | adj | ˌkɑːmplɪˈmentri | miễn phí (tặng kèm) | Guests receive a complimentary breakfast. | Khách được tặng bữa sáng miễn phí.
ingredient | n | ɪnˈɡriːdiənt | nguyên liệu | We only use fresh ingredients. | Chúng tôi chỉ dùng nguyên liệu tươi.
refreshments | n | rɪˈfreʃmənts | đồ ăn nhẹ và nước uống | Refreshments will be served at noon. | Đồ ăn nhẹ sẽ được phục vụ lúc trưa.
vegetarian | adj | ˌvedʒəˈteriən | chay, ăn chay | Do you have any vegetarian dishes? | Bạn có món chay nào không?
dine | v | daɪn | dùng bữa | They dined with the visitors last night. | Tối qua họ dùng bữa với khách.
recipe | n | ˈresəpi | công thức nấu ăn | This soup is an old family recipe. | Món súp này là công thức gia truyền.
server | n | ˈsɜːrvər | người phục vụ; máy chủ | Our server brought the bill. | Người phục vụ đã mang hóa đơn tới.
menu | n | ˈmenjuː | thực đơn | May I see the menu, please? | Cho tôi xem thực đơn được không?
appetizer | n | ˈæpɪtaɪzər | món khai vị | We ordered soup as an appetizer. | Chúng tôi gọi súp làm món khai vị.
dessert | n | dɪˈzɜːrt | món tráng miệng | The dessert comes with ice cream. | Món tráng miệng có kèm kem.
buffet | n | bəˈfeɪ | tiệc tự chọn | A breakfast buffet is served until ten. | Bữa sáng tự chọn phục vụ đến mười giờ.
portion | n | ˈpɔːrʃn | khẩu phần, phần | The portions here are very large. | Khẩu phần ở đây rất lớn.
waiter | n | ˈweɪtər | nam phục vụ bàn | The waiter is taking their order. | Người phục vụ đang ghi món cho họ.
snack | n | snæk | đồ ăn vặt | Snacks are sold in the lobby. | Đồ ăn vặt được bán ở sảnh.
delicious | adj | dɪˈlɪʃəs | ngon | The fish was delicious. | Món cá rất ngon.
`),
  topic("toeic", "suc-khoe", "Sức khỏe", "Phòng khám, bảo hiểm y tế, đơn thuốc.", `
appointment | n | əˈpɔɪntmənt | cuộc hẹn | I have an appointment with the dentist. | Tôi có hẹn với nha sĩ.
clinic | n | ˈklɪnɪk | phòng khám | The clinic is open on weekends. | Phòng khám mở cửa cuối tuần.
prescription | n | prɪˈskrɪpʃn | đơn thuốc | Take this prescription to the pharmacy. | Hãy mang đơn thuốc này đến nhà thuốc.
patient | n | ˈpeɪʃnt | bệnh nhân | The doctor sees twenty patients a day. | Bác sĩ khám hai mươi bệnh nhân mỗi ngày.
insurance | n | ɪnˈʃʊrəns | bảo hiểm | Does your insurance cover this visit? | Bảo hiểm của bạn có chi trả lần khám này không?
medication | n | ˌmedɪˈkeɪʃn | thuốc | This medication may cause sleepiness. | Thuốc này có thể gây buồn ngủ.
symptom | n | ˈsɪmptəm | triệu chứng | Her symptoms started on Tuesday. | Các triệu chứng của cô ấy bắt đầu từ thứ Ba.
treatment | n | ˈtriːtmənt | sự điều trị | The treatment takes six weeks. | Việc điều trị mất sáu tuần.
fitness | n | ˈfɪtnəs | thể lực, sự khỏe khoắn | The hotel has a fitness center. | Khách sạn có phòng tập thể hình.
injury | n | ˈɪndʒəri | chấn thương | Safety gloves help prevent injuries. | Găng tay bảo hộ giúp tránh chấn thương.
recover | v | rɪˈkʌvər | hồi phục | He is recovering from surgery. | Anh ấy đang hồi phục sau phẫu thuật.
physician | n | fɪˈzɪʃn | bác sĩ | Please consult your physician first. | Vui lòng hỏi ý kiến bác sĩ của bạn trước.
pharmacy | n | ˈfɑːrməsi | nhà thuốc | The pharmacy is across from the clinic. | Nhà thuốc ở đối diện phòng khám.
surgery | n | ˈsɜːrdʒəri | ca phẫu thuật | Her surgery is scheduled for Monday. | Ca phẫu thuật của cô ấy được xếp vào thứ Hai.
checkup | n | ˈtʃekʌp | buổi khám tổng quát | You should have a checkup every year. | Bạn nên khám tổng quát mỗi năm.
nutrition | n | nuˈtrɪʃn | dinh dưỡng | Good nutrition is important for children. | Dinh dưỡng tốt rất quan trọng với trẻ em.
vaccine | n | vækˈsiːn | vắc xin | The vaccine is free for staff. | Vắc xin được tiêm miễn phí cho nhân viên.
allergy | n | ˈælərdʒi | dị ứng | Tell the waiter about any food allergy. | Hãy báo người phục vụ nếu bạn dị ứng thức ăn.
emergency | n | ɪˈmɜːrdʒənsi | trường hợp khẩn cấp | In an emergency, use the stairs. | Khi khẩn cấp, hãy dùng cầu thang bộ.
diagnose | v | ˌdaɪəɡˈnoʊs | chẩn đoán | The test helps doctors diagnose the problem. | Xét nghiệm giúp bác sĩ chẩn đoán vấn đề.
`),
  topic("toeic", "nha-o", "Nhà ở và tòa nhà", "Thuê nhà, sửa chữa, xây dựng, tiện ích.", `
tenant | n | ˈtenənt | người thuê nhà | The tenants pay for electricity. | Người thuê nhà trả tiền điện.
lease | n | liːs | hợp đồng thuê | The lease ends in December. | Hợp đồng thuê kết thúc vào tháng Mười hai.
renovate | v | ˈrenəveɪt | cải tạo, sửa sang | They are renovating the lobby. | Họ đang sửa sang sảnh.
maintenance | n | ˈmeɪntənəns | sự bảo trì | The elevator is closed for maintenance. | Thang máy đóng để bảo trì.
elevator | n | ˈelɪveɪtər | thang máy | Take the elevator to the fifth floor. | Hãy đi thang máy lên tầng năm.
utility | n | juːˈtɪləti | tiện ích (điện, nước) | Utilities are not included in the rent. | Tiền điện nước không gồm trong tiền thuê.
spacious | adj | ˈspeɪʃəs | rộng rãi | The apartment has a spacious kitchen. | Căn hộ có gian bếp rộng rãi.
plumber | n | ˈplʌmər | thợ sửa ống nước | The plumber fixed the leak. | Thợ sửa ống nước đã sửa chỗ rò.
leak | n | liːk | chỗ rò rỉ | There is a leak in the ceiling. | Trần nhà có chỗ rò nước.
appliance | n | əˈplaɪəns | thiết bị gia dụng | All kitchen appliances are new. | Mọi thiết bị nhà bếp đều mới.
occupancy | n | ˈɑːkjəpənsi | việc sử dụng phòng, nhà | The building is ready for occupancy. | Tòa nhà đã sẵn sàng để vào ở.
contractor | n | ˈkɑːntræktər | nhà thầu | The contractor will start work on Monday. | Nhà thầu sẽ bắt đầu thi công vào thứ Hai.
apartment | n | əˈpɑːrtmənt | căn hộ | The apartment has two bedrooms. | Căn hộ có hai phòng ngủ.
rent | n | rent | tiền thuê nhà | The rent is due on the first. | Tiền thuê nhà phải trả vào ngày mùng một.
landlord | n | ˈlændlɔːrd | chủ nhà cho thuê | The landlord fixed the heater. | Chủ nhà đã sửa máy sưởi.
garage | n | ɡəˈrɑːʒ | nhà để xe | The garage has space for two cars. | Nhà để xe đủ chỗ cho hai chiếc.
hallway | n | ˈhɔːlweɪ | hành lang | The restroom is down the hallway. | Nhà vệ sinh ở cuối hành lang.
furniture | n | ˈfɜːrnɪtʃər | đồ nội thất | The furniture will be delivered tomorrow. | Đồ nội thất sẽ được giao ngày mai.
construction | n | kənˈstrʌkʃn | việc xây dựng | Construction will finish in the spring. | Việc xây dựng sẽ xong vào mùa xuân.
repair | v | rɪˈper | sửa chữa | It will cost a lot to repair the roof. | Sửa mái nhà sẽ tốn nhiều tiền.
`),
  topic("toeic", "san-xuat", "Sản xuất và công nghệ", "Nhà máy, kiểm tra chất lượng, máy tính và phòng thí nghiệm.", `
equipment | n | ɪˈkwɪpmənt | thiết bị | The new equipment saves time. | Thiết bị mới giúp tiết kiệm thời gian.
machinery | n | məˈʃiːnəri | máy móc | Only trained staff may use the machinery. | Chỉ nhân viên đã đào tạo được dùng máy móc.
inspect | v | ɪnˈspekt | kiểm tra kỹ | We inspect every product by hand. | Chúng tôi kiểm tra từng sản phẩm bằng tay.
defect | n | ˈdiːfekt | khuyết điểm, lỗi | The team found a small defect. | Nhóm đã tìm thấy một lỗi nhỏ.
assemble | v | əˈsembl | lắp ráp | The desks are easy to assemble. | Những chiếc bàn này dễ lắp ráp.
technician | n | tekˈnɪʃn | kỹ thuật viên | A technician will repair the copier. | Kỹ thuật viên sẽ sửa máy photo.
install | v | ɪnˈstɔːl | lắp đặt, cài đặt | Please install the latest version. | Vui lòng cài phiên bản mới nhất.
upgrade | n | ˈʌpɡreɪd | sự nâng cấp | The system upgrade starts at midnight. | Việc nâng cấp hệ thống bắt đầu lúc nửa đêm.
manual | n | ˈmænjuəl | sách hướng dẫn | Read the manual before you begin. | Hãy đọc sách hướng dẫn trước khi bắt đầu.
password | n | ˈpæswɜːrd | mật khẩu | Change your password every three months. | Hãy đổi mật khẩu ba tháng một lần.
specification | n | ˌspesɪfɪˈkeɪʃn | thông số kỹ thuật | The parts match our specifications. | Các linh kiện đúng thông số của chúng tôi.
efficiently | adv | ɪˈfɪʃntli | một cách hiệu quả | The new line runs more efficiently. | Dây chuyền mới chạy hiệu quả hơn.
factory | n | ˈfæktri | nhà máy | The factory makes car parts. | Nhà máy sản xuất phụ tùng ô tô.
assembly | n | əˈsembli | sự lắp ráp | Some assembly is required. | Cần tự lắp ráp một phần.
software | n | ˈsɔːftwer | phần mềm | The software is easy to use. | Phần mềm này dễ dùng.
device | n | dɪˈvaɪs | thiết bị (nhỏ) | Please turn off all electronic devices. | Vui lòng tắt mọi thiết bị điện tử.
electronic | adj | ɪˌlekˈtrɑːnɪk | điện tử | We sell electronic goods. | Chúng tôi bán hàng điện tử.
quality | n | ˈkwɑːləti | chất lượng | The quality of the cloth is excellent. | Chất lượng vải rất tốt.
laboratory | n | ˈlæbrətɔːri | phòng thí nghiệm | Samples are tested in the laboratory. | Các mẫu được kiểm tra trong phòng thí nghiệm.
operate | v | ˈɑːpəreɪt | vận hành | Do you know how to operate this machine? | Bạn có biết vận hành máy này không?
`),
  topic("toeic", "su-kien", "Giải trí và sự kiện", "Triển lãm, hội thảo, vé và khách tham dự.", `
exhibition | n | ˌeksɪˈbɪʃn | triển lãm | The exhibition runs through June. | Triển lãm kéo dài hết tháng Sáu.
admission | n | ədˈmɪʃn | vé vào cửa, sự cho vào | Admission is free on Sundays. | Chủ nhật vào cửa miễn phí.
venue | n | ˈvenjuː | địa điểm tổ chức | The venue is close to the airport. | Địa điểm tổ chức gần sân bay.
attendee | n | əˌtenˈdiː | người tham dự | Each attendee will get a name tag. | Mỗi người tham dự sẽ nhận bảng tên.
register | v | ˈredʒɪstər | đăng ký | You can register online. | Bạn có thể đăng ký trực tuyến.
workshop | n | ˈwɜːrkʃɑːp | buổi thực hành, hội thảo nhỏ | The workshop covers basic design. | Buổi thực hành dạy thiết kế cơ bản.
presenter | n | prɪˈzentər | người thuyết trình | The first presenter is Dr. Kim. | Người thuyết trình đầu tiên là Tiến sĩ Kim.
audience | n | ˈɔːdiəns | khán giả | The audience asked many questions. | Khán giả đã hỏi nhiều câu.
performance | n | pərˈfɔːrməns | buổi biểu diễn; hiệu suất | The evening performance is sold out. | Buổi diễn tối đã bán hết vé.
donation | n | doʊˈneɪʃn | khoản quyên góp | The museum accepts donations. | Bảo tàng nhận tiền quyên góp.
subscribe | v | səbˈskraɪb | đăng ký nhận định kỳ | Subscribe to our newsletter for updates. | Hãy đăng ký bản tin để nhận tin mới.
award | n | əˈwɔːrd | giải thưởng | The film won three awards. | Bộ phim đã đoạt ba giải thưởng.
ticket | n | ˈtɪkɪt | vé | Each ticket costs twelve dollars. | Mỗi vé giá mười hai đô la.
museum | n | mjuˈziːəm | bảo tàng | The museum is closed on Mondays. | Bảo tàng đóng cửa thứ Hai.
stage | n | steɪdʒ | sân khấu | The singer walked onto the stage. | Ca sĩ bước lên sân khấu.
rehearsal | n | rɪˈhɜːrsl | buổi diễn tập | The final rehearsal is on Thursday. | Buổi diễn tập cuối vào thứ Năm.
celebrate | v | ˈselɪbreɪt | ăn mừng, kỷ niệm | We will celebrate our tenth anniversary. | Chúng tôi sẽ kỷ niệm mười năm thành lập.
invitation | n | ˌɪnvɪˈteɪʃn | lời mời, thiệp mời | Thank you for the invitation to dinner. | Cảm ơn lời mời dùng bữa tối.
host | v | hoʊst | đăng cai, tổ chức | Our city will host the games. | Thành phố chúng ta sẽ đăng cai đại hội.
speech | n | spiːtʃ | bài phát biểu | The president gave a short speech. | Chủ tịch đọc một bài phát biểu ngắn.
`),
];

export const WORDS = TOPICS.flatMap((t) => t.words);

export type Accent = "us" | "uk";

/** Đường dẫn file phát âm trong public/audio. */
export function audioPath(word: Word, accent: Accent = "us") {
  const name = word.id.replace("/", "-").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return `/audio/${accent === "uk" ? "words-uk" : "words"}/${name}.mp3`;
}

/** Audio đọc câu ví dụ đầu tiên của từ. */
export function sentencePath(word: Word) {
  return audioPath(word).replace("/words/", "/sentences/");
}

/** Số từ trong một bài học nhỏ. */
const LESSON_SIZE = 10;

/** Chia chủ đề thành các bài 10 đến 15 từ. */
export function lessonsOf(topic: Topic): Word[][] {
  const count = Math.max(1, Math.floor(topic.words.length / LESSON_SIZE));
  const size = Math.ceil(topic.words.length / count);
  return Array.from({ length: count }, (_, i) => topic.words.slice(i * size, (i + 1) * size));
}
