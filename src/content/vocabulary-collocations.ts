/**
 * Bộ collocation: những cụm từ hay đi cùng nhau trong công việc và trong đề TOEIC. Dự án tự soạn, chưa có người duyệt.
 *
 * Mỗi dòng: cụm từ, có *dấu sao* quanh từ hay bị dùng sai | nghĩa | câu ví dụ | dịch | ba từ sai cho câu kiểu Part 5
 * Câu ví dụ phải chứa đúng cả cụm: dùng để đọc audio, làm bài điền từ và câu kiểu Part 5.
 * Không đổi mã chủ đề hoặc cụm đã phát hành: tiến độ ôn tập được lưu theo "cum-tu-mã/cụm-từ".
 */
export const COLLOCATION_TOPICS: [slug: string, title: string, summary: string, lines: string][] = [
  ["hop-va-lich", "Họp và lịch làm việc", "Đặt lịch, dời họp, đúng hạn.", `
*meet* a deadline | kịp thời hạn | We worked late to meet a deadline. | Chúng tôi làm muộn để kịp thời hạn. | reach, catch, arrive
*miss* a deadline | trễ thời hạn | If you miss a deadline, tell your manager at once. | Nếu trễ thời hạn, hãy báo ngay cho quản lý. | lose, fail, drop
*extend* a deadline | gia hạn thời hạn | The client agreed to extend a deadline by one week. | Khách hàng đồng ý gia hạn thêm một tuần. | expand, widen, increase
*hold* a meeting | tổ chức cuộc họp | We hold a meeting every Monday morning. | Chúng tôi họp vào mỗi sáng thứ Hai. | take, do, keep
*attend* a meeting | dự họp | All managers must attend a meeting at three. | Mọi quản lý phải dự họp lúc ba giờ. | assist, participate, present
*call off* a meeting | hủy cuộc họp | They had to call off a meeting because of the storm. | Họ phải hủy cuộc họp vì cơn bão. | call up, call on, call out
*chair* a meeting | chủ trì cuộc họp | Ms. Tran will chair a meeting of the board. | Cô Tran sẽ chủ trì cuộc họp hội đồng. | seat, desk, stand
*set* a date | ấn định ngày | We need to set a date for the interview. | Chúng ta cần ấn định ngày phỏng vấn. | do, build, place
*make* an appointment | đặt lịch hẹn | You should make an appointment before you visit. | Bạn nên đặt lịch hẹn trước khi đến. | do, say, build
*keep* an appointment | đến đúng hẹn | Please call us if you cannot keep an appointment. | Xin gọi cho chúng tôi nếu bạn không đến đúng hẹn được. | stay, save, remain
*on* short notice | báo gấp, sát giờ | Thank you for coming on short notice. | Cảm ơn bạn đã đến dù được báo gấp. | in, by, with
*postpone* a meeting | dời cuộc họp sang sau | We may have to postpone a meeting until next week. | Có thể chúng tôi phải dời cuộc họp sang tuần sau. | expose, compose, suppose
*arrive* early | đến sớm | Please arrive early to find a seat. | Xin đến sớm để có chỗ ngồi. | reach, approach, enter
*at* the last minute | vào phút chót | The speaker canceled at the last minute. | Diễn giả hủy vào phút chót. | in, on, to
*take* minutes | ghi biên bản | Could you take minutes at the next meeting? | Bạn ghi biên bản cuộc họp tới được không? | do, get, have
*reach* an agreement | đạt được thỏa thuận | Both sides hope to reach an agreement today. | Hai bên mong đạt được thỏa thuận hôm nay. | arrive, touch, go
*raise* a question | nêu câu hỏi | May I raise a question about the budget? | Tôi xin nêu một câu hỏi về ngân sách được không? | rise, lift, grow
a *tight* schedule | lịch dày đặc | We are working on a tight schedule this month. | Tháng này chúng tôi làm việc với lịch dày đặc. | thick, small, narrow
*fully* booked | kín chỗ, hết chỗ | The conference room is fully booked this week. | Tuần này phòng họp kín lịch. | strongly, widely, deeply
*free* up time | dành ra thời gian | This tool will free up time for other tasks. | Công cụ này sẽ giúp dành ra thời gian cho việc khác. | empty, clean, loose
*take* a break | nghỉ giải lao | Let's take a break for ten minutes. | Mình nghỉ giải lao mười phút nhé. | make, do, set
*cover* a topic | bàn về một chủ đề | We can cover a topic or two before lunch. | Trước bữa trưa mình có thể bàn một hai chủ đề. | hide, wrap, close
*until* further notice | cho đến khi có thông báo mới | The pool is closed until further notice. | Hồ bơi đóng cửa cho đến khi có thông báo mới. | by, since, during
*work* overtime | làm thêm giờ | Some employees had to work overtime last week. | Tuần trước vài nhân viên phải làm thêm giờ. | make, go, take
*double-check* the time | kiểm tra lại giờ | Please double-check the time of your flight. | Xin kiểm tra lại giờ bay của bạn. | double-look, double-see, double-watch
`],
  ["cong-viec", "Công việc và dự án", "Nhận việc, chia việc và hoàn thành.", `
*carry out* a plan | thực hiện kế hoạch | The team will carry out a plan to reduce waste. | Nhóm sẽ thực hiện kế hoạch giảm rác thải. | carry on, carry over, carry off
*take on* a project | nhận một dự án | We cannot take on a project of this size. | Chúng tôi không nhận được dự án cỡ này. | take off, take after, take down
*play* a role | đóng vai trò | Suppliers play a role in our success. | Nhà cung cấp đóng vai trò trong thành công của chúng tôi. | make, do, act
*make* progress | tiến triển | We expect to make progress on the design this week. | Chúng tôi mong thiết kế có tiến triển trong tuần này. | do, get, take
*do* business | làm ăn, kinh doanh | It is a pleasure to do business with you. | Rất vui được làm ăn với bạn. | make, take, act
*do* research | nghiên cứu, tìm hiểu | You should do research before you invest. | Bạn nên tìm hiểu trước khi đầu tư. | make, take, give
*take* responsibility for | chịu trách nhiệm về | Managers must take responsibility for safety. | Quản lý phải chịu trách nhiệm về an toàn. | make, do, catch
be *in charge* of | phụ trách | Mr. Lim will be in charge of the new branch. | Ông Lim sẽ phụ trách chi nhánh mới. | on charge, at charge, by charge
*assign* a task | giao một việc | The system can assign a task to any employee. | Hệ thống có thể giao việc cho bất kỳ nhân viên nào. | resign, design, sign
*complete* a form | điền xong mẫu đơn | Visitors must complete a form at the front desk. | Khách phải điền mẫu đơn ở quầy lễ tân. | compete, complain, compose
*give* a presentation | thuyết trình | She will give a presentation on new products. | Cô ấy sẽ thuyết trình về sản phẩm mới. | say, tell, speak
*submit* a report | nộp báo cáo | Please submit a report by Friday noon. | Xin nộp báo cáo trước trưa thứ Sáu. | admit, permit, commit
*draw up* a list | lập danh sách | I will draw up a list of possible suppliers. | Tôi sẽ lập danh sách các nhà cung cấp tiềm năng. | draw out, draw in, draw back
*set up* a team | lập một nhóm | The company will set up a team to study the problem. | Công ty sẽ lập một nhóm để nghiên cứu vấn đề. | set off, set aside, set back
*put* off a decision | hoãn quyết định | We cannot put off a decision any longer. | Chúng ta không thể hoãn quyết định thêm nữa. | get, take, turn
*pay* attention to | chú ý đến | Please pay attention to the safety signs. | Xin chú ý đến các biển an toàn. | make, do, spend
work *under* pressure | làm việc dưới áp lực | Nurses must work under pressure every day. | Y tá phải làm việc dưới áp lực mỗi ngày. | below, beneath, down
*heavy* workload | khối lượng công việc lớn | He has a heavy workload at the end of the year. | Cuối năm anh ấy có khối lượng công việc lớn. | strong, fat, thick
*top* priority | ưu tiên hàng đầu | Safety is our top priority. | An toàn là ưu tiên hàng đầu của chúng tôi. | upper, tall, above
*common* goal | mục tiêu chung | Both departments share a common goal. | Hai phòng có chung một mục tiêu. | usual, general, together
*team* effort | nỗ lực tập thể | The success of the event was a team effort. | Thành công của sự kiện là nỗ lực tập thể. | teams, teamed, crowd
*daily* operations | hoạt động hằng ngày | She manages the daily operations of the store. | Cô ấy quản lý hoạt động hằng ngày của cửa hàng. | day, today, days
*work* closely with | phối hợp chặt chẽ với | Our designers work closely with the engineers. | Nhà thiết kế của chúng tôi phối hợp chặt chẽ với kỹ sư. | job, worker, employ
*meet* expectations | đáp ứng kỳ vọng | The results did not meet expectations. | Kết quả không đáp ứng kỳ vọng. | arrive, touch, greet
*lend* a hand | giúp một tay | Could you lend a hand with these chairs? | Bạn giúp một tay với mấy cái ghế này được không? | borrow, rent, loan
`],
  ["giao-tiep", "Trao đổi và liên lạc", "Email, điện thoại, góp ý, xin lỗi.", `
*make* a phone call | gọi điện thoại | I need to make a phone call before we leave. | Tôi cần gọi điện trước khi mình đi. | do, say, speak
*return* a call | gọi lại | She will return a call within one hour. | Cô ấy sẽ gọi lại trong vòng một giờ. | turn, remind, bring
*leave* a message | để lại lời nhắn | Please leave a message after the tone. | Xin để lại lời nhắn sau tiếng bíp. | let, stay, forget
*take* a message | ghi lại lời nhắn | He is out. Can I take a message? | Anh ấy đi vắng. Tôi ghi lại lời nhắn nhé? | do, make, catch
*reply* to an e-mail | trả lời email | I always reply to an e-mail on the same day. | Tôi luôn trả lời email ngay trong ngày. | answer, contact, call
*attach* a file | đính kèm tập tin | Do not forget to attach a file with your photos. | Đừng quên đính kèm tập tin ảnh của bạn. | attack, attract, attend
*clear up* a misunderstanding | giải tỏa hiểu lầm | A short call can clear up a misunderstanding. | Một cuộc gọi ngắn có thể giải tỏa hiểu lầm. | clear off, clear out, clear in
*get* in touch with | liên hệ với | Please get in touch with our office in Hanoi. | Xin liên hệ với văn phòng của chúng tôi ở Hà Nội. | make, do, take
*make* a suggestion | đưa ra gợi ý | I would like to make a suggestion about the menu. | Tôi muốn đưa ra một gợi ý về thực đơn. | do, say, tell
*give* feedback | góp ý, phản hồi | Customers can give feedback on our Web site. | Khách hàng có thể góp ý trên trang web của chúng tôi. | make, do, say
*ask* a question | đặt câu hỏi | Feel free to ask a question at any time. | Bạn cứ đặt câu hỏi bất cứ lúc nào. | say, make, tell
*ask for* permission | xin phép | You must ask for permission to take photographs. | Bạn phải xin phép mới được chụp ảnh. | ask to, ask at, ask on
*make* an announcement | ra thông báo | The director will make an announcement this afternoon. | Chiều nay giám đốc sẽ ra thông báo. | do, say, speak
*offer* an apology | gửi lời xin lỗi | We would like to offer an apology for the delay. | Chúng tôi xin gửi lời xin lỗi vì sự chậm trễ. | suggest, tell, say
*express* interest in | bày tỏ sự quan tâm đến | Several companies express interest in the building. | Vài công ty bày tỏ sự quan tâm đến tòa nhà. | press, impress, say
*express* concern about | bày tỏ lo ngại về | Many residents express concern about the noise. | Nhiều cư dân bày tỏ lo ngại về tiếng ồn. | speak, talk, press
*share* information | chia sẻ thông tin | The two offices share information every day. | Hai văn phòng chia sẻ thông tin mỗi ngày. | divide, separate, cut
*provide* details | cung cấp chi tiết | The brochure will provide details about each tour. | Tờ giới thiệu sẽ cung cấp chi tiết về từng tour. | prevent, protect, produce
*for* your reference | để bạn tham khảo | I am sending you a copy for your reference. | Tôi gửi bạn một bản để tham khảo. | to, by, at
*contact* information | thông tin liên hệ | Please check that your contact information is correct. | Xin kiểm tra thông tin liên hệ của bạn có đúng không. | contract, connect, contain
*pass on* a message | chuyển lời nhắn | I will pass on a message to Mr. Dale. | Tôi sẽ chuyển lời nhắn cho ông Dale. | pass out, pass by, pass away
*look forward* to | mong đợi | We look forward to seeing you in June. | Chúng tôi mong được gặp bạn vào tháng Sáu. | look over, look after, look into
*break* the news | báo tin (thường là tin không vui) | She had to break the news about the closure. | Cô ấy phải báo tin về việc đóng cửa. | cut, crash, smash
*have* a conversation | trò chuyện | We should have a conversation about your plans. | Mình nên trò chuyện về kế hoạch của bạn. | do, say, talk
*brief* summary | bản tóm tắt ngắn | Here is a brief summary of the report. | Đây là bản tóm tắt ngắn của báo cáo. | little, low, narrow
`],
  ["tuyen-dung", "Tuyển dụng và nhân sự", "Xin việc, phỏng vấn, lương thưởng.", `
*apply for* a position | ứng tuyển một vị trí | You can apply for a position online. | Bạn có thể ứng tuyển trực tuyến. | apply by, apply on, apply with
*fill* a vacancy | tuyển người vào chỗ trống | We hope to fill a vacancy in the sales team. | Chúng tôi mong tuyển được người vào chỗ trống ở đội bán hàng. | feel, pour, load
*conduct* an interview | tiến hành phỏng vấn | Two managers will conduct an interview with each candidate. | Hai quản lý sẽ phỏng vấn từng ứng viên. | conclude, contact, construct
*hire* new staff | tuyển nhân viên mới | The hotel plans to hire new staff before summer. | Khách sạn dự định tuyển nhân viên mới trước mùa hè. | rent, lease, buy
*job* opening | vị trí đang tuyển | There is a job opening in the marketing department. | Phòng tiếp thị đang có một vị trí tuyển người. | work, labor, task
*cover* letter | thư xin việc | Please send your cover letter and résumé. | Xin gửi thư xin việc và sơ yếu lý lịch. | front, paper, top
*relevant* experience | kinh nghiệm liên quan | Applicants need three years of relevant experience. | Ứng viên cần ba năm kinh nghiệm liên quan. | relative, relevance, reluctant
*meet* the requirements | đáp ứng yêu cầu | Only six people meet the requirements. | Chỉ sáu người đáp ứng yêu cầu. | arrive, join, greet
*letter of* recommendation | thư giới thiệu | She asked her professor for a letter of recommendation. | Cô ấy xin giáo sư một thư giới thiệu. | letter by, letter with, letter at
*accept* an offer | nhận lời đề nghị | He decided to accept an offer from a bank. | Anh ấy quyết định nhận lời đề nghị của một ngân hàng. | except, expect, agree
*turn down* an offer | từ chối lời đề nghị | It was hard to turn down an offer like that. | Thật khó từ chối một lời đề nghị như vậy. | turn up, turn over, turn out
*competitive* salary | mức lương hấp dẫn | The company offers a competitive salary. | Công ty đưa ra mức lương hấp dẫn. | competing, competition, competitor
*annual* leave | nghỉ phép năm | Employees receive twenty days of annual leave. | Nhân viên có hai mươi ngày nghỉ phép năm. | annually, anniversary, annuals
*flexible* working hours | giờ làm việc linh hoạt | The company offers flexible working hours. | Công ty có giờ làm việc linh hoạt. | flexibly, flexibility, bending
*get* a promotion | được thăng chức | She hopes to get a promotion next year. | Cô ấy mong năm sau được thăng chức. | do, make, go
*give* notice | báo trước khi nghỉ việc | You must give notice one month before you leave. | Bạn phải báo trước một tháng trước khi nghỉ việc. | say, make, do
*job* satisfaction | sự hài lòng trong công việc | Good training improves job satisfaction. | Đào tạo tốt giúp tăng sự hài lòng trong công việc. | working, labored, hired
*on-the-job* training | đào tạo tại chỗ | All new drivers receive on-the-job training. | Mọi tài xế mới đều được đào tạo tại chỗ. | in-the-job, by-the-job, at-the-job
*performance* review | đánh giá hiệu quả công việc | Your performance review is on Thursday. | Buổi đánh giá hiệu quả công việc của bạn là thứ Năm. | perform, performer, performing
a wide *range* of skills | nhiều kỹ năng đa dạng | The job requires a wide range of skills. | Công việc đòi hỏi nhiều kỹ năng đa dạng. | line, row, distance
*work* experience | kinh nghiệm làm việc | List your work experience on the second page. | Hãy ghi kinh nghiệm làm việc ở trang hai. | worker, works, worked
*employee* benefits | phúc lợi cho nhân viên | Employee benefits include free health checks. | Phúc lợi cho nhân viên gồm khám sức khỏe miễn phí. | employ, employs, employed
*highly* qualified | có trình độ cao | We need a highly qualified engineer. | Chúng tôi cần một kỹ sư có trình độ cao. | high, tall, heavily
*take* early retirement | nghỉ hưu sớm | Mr. Olsen plans to take early retirement. | Ông Olsen dự định nghỉ hưu sớm. | make, do, bring
*gain* experience | tích lũy kinh nghiệm | An internship is a good way to gain experience. | Thực tập là cách tốt để tích lũy kinh nghiệm. | win, grow, raise
`],
  ["mua-ban", "Mua bán và đơn hàng", "Đặt hàng, giá cả, hoàn tiền.", `
*place* an order | đặt hàng | You can place an order by phone or online. | Bạn có thể đặt hàng qua điện thoại hoặc trên mạng. | set, lay, lie
*cancel* an order | hủy đơn hàng | Customers may cancel an order within one day. | Khách có thể hủy đơn hàng trong vòng một ngày. | erase, conceal, counsel
*fill* an order | xử lý, giao đủ đơn hàng | It takes two days to fill an order of this size. | Mất hai ngày để giao đủ một đơn hàng cỡ này. | full, feel, load
*in* high demand | đang được mua nhiều | These phones are in high demand. | Những chiếc điện thoại này đang được mua nhiều. | on, at, by
*out of* stock | hết hàng | The blue shirts are out of stock. | Áo sơ mi xanh đã hết hàng. | off, without, away from
*make* a purchase | mua hàng | You must make a purchase to park here. | Bạn phải mua hàng mới được đỗ xe ở đây. | do, buy, get
*for* sale | để bán, rao bán | The house next door is for sale. | Ngôi nhà bên cạnh đang rao bán. | to, by, at
*ask for* a refund | yêu cầu hoàn tiền | You may ask for a refund within thirty days. | Bạn có thể yêu cầu hoàn tiền trong vòng ba mươi ngày. | ask to, ask on, ask at
*issue* a refund | hoàn tiền | The store will issue a refund to your card. | Cửa hàng sẽ hoàn tiền vào thẻ của bạn. | publish, print, insure
*full* refund | hoàn tiền toàn bộ | Members receive a full refund if they cancel early. | Hội viên được hoàn tiền toàn bộ nếu hủy sớm. | fill, filled, fully
*offer* a discount | giảm giá | Many shops offer a discount to students. | Nhiều cửa hàng giảm giá cho sinh viên. | suggest, propose, advise
*bulk* order | đơn hàng số lượng lớn | We give a lower price for a bulk order. | Chúng tôi có giá thấp hơn cho đơn hàng số lượng lớn. | fat, thick, heavy
*reasonable* price | giá hợp lý | They sell good furniture at a reasonable price. | Họ bán đồ nội thất tốt với giá hợp lý. | reason, reasoned, reasonably
*in* good condition | còn tốt | The used desks are in good condition. | Những chiếc bàn cũ vẫn còn tốt. | on, at, by
*at* no extra cost | không tính thêm tiền | Breakfast is included at no extra cost. | Đã gồm bữa sáng, không tính thêm tiền. | in, on, by
*compare* prices | so sánh giá | It is wise to compare prices before you buy. | Nên so sánh giá trước khi mua. | compete, complete, compose
*pay* in cash | trả bằng tiền mặt | Most customers still pay in cash. | Phần lớn khách vẫn trả bằng tiền mặt. | buy, spend, cost
*pay by* credit card | trả bằng thẻ tín dụng | You can pay by credit card at the counter. | Bạn có thể trả bằng thẻ tín dụng ở quầy. | pay in, pay from, pay at
*special* offer | ưu đãi đặc biệt | This special offer ends on Sunday. | Ưu đãi đặc biệt này kết thúc vào Chủ nhật. | especially, specially, specialist
*proof* of purchase | giấy tờ chứng minh đã mua hàng | Bring proof of purchase if you want an exchange. | Hãy mang giấy tờ chứng minh đã mua hàng nếu muốn đổi. | prove, proven, proving
*under* warranty | còn bảo hành | The printer is still under warranty. | Máy in vẫn còn bảo hành. | on, at, below
*exchange* an item for | đổi một món lấy | You may exchange an item for a different size. | Bạn có thể đổi một món lấy cỡ khác. | chance, turn, extend
*shop* around | xem nhiều nơi để so giá | Take time to shop around for the best price. | Hãy dành thời gian xem nhiều nơi để có giá tốt nhất. | buy, sell, store
*best-selling* product | sản phẩm bán chạy nhất | This lamp is our best-selling product. | Chiếc đèn này là sản phẩm bán chạy nhất của chúng tôi. | best-sold, best-sale, best-sell
*reduced* price | giá đã giảm | Last year's models are sold at a reduced price. | Mẫu năm ngoái được bán với giá đã giảm. | reduction, reducing, fewer
`],
  ["tien", "Tiền bạc và ngân sách", "Chi phí, thanh toán, đầu tư.", `
*within* budget | trong ngân sách | The new office was completed within budget. | Văn phòng mới hoàn thành trong ngân sách. | among, between, during
*over* budget | vượt ngân sách | The film went over budget by two million dollars. | Bộ phim vượt ngân sách hai triệu đô la. | upon, across, beside
*cut* costs | cắt giảm chi phí | We must cut costs without losing quality. | Chúng ta phải cắt giảm chi phí mà không giảm chất lượng. | break, tear, split
*cover* the cost of | chi trả chi phí của | The company will cover the cost of your hotel. | Công ty sẽ chi trả tiền khách sạn của bạn. | wrap, hide, close
*make* a payment | thanh toán | You can make a payment at any branch. | Bạn có thể thanh toán ở bất kỳ chi nhánh nào. | do, take, build
*make* a profit | có lãi | It took three years to make a profit. | Mất ba năm mới có lãi. | do, build, win
*suffer* a loss | chịu lỗ | The airline may suffer a loss this year. | Năm nay hãng bay có thể chịu lỗ. | offer, differ, hurt
*open* an account | mở tài khoản | You need two documents to open an account. | Bạn cần hai giấy tờ để mở tài khoản. | begin, unlock, launch
*take out* a loan | vay tiền | They had to take out a loan to buy the machine. | Họ phải vay tiền để mua chiếc máy. | take off, take over, take up
*pay back* a loan | trả nợ vay | It will take ten years to pay back a loan like this. | Mất mười năm để trả hết một khoản vay như thế này. | pay for, pay in, pay to
*set* aside money | để dành tiền | Try to set aside money every month. | Hãy cố để dành tiền mỗi tháng. | sit, let, make
*raise* money for | gây quỹ cho | The concert will raise money for the hospital. | Buổi hòa nhạc sẽ gây quỹ cho bệnh viện. | rise, arise, lift
*save* money | tiết kiệm tiền | Turning off the lights helps us save money. | Tắt đèn giúp chúng ta tiết kiệm tiền. | safe, rescue, safety
*travel* expenses | chi phí đi lại | Send your travel expenses to the finance team. | Hãy gửi chi phí đi lại cho phòng tài chính. | traveled, traveler, voyage
*keep* receipts | giữ hóa đơn | Please keep receipts for all meals. | Xin giữ hóa đơn của mọi bữa ăn. | stay, remain, last
*outstanding* balance | số dư nợ chưa trả | Your outstanding balance is ninety dollars. | Số nợ chưa trả của bạn là chín mươi đô la. | standing, understanding, outside
*due* date | ngày đến hạn | The due date for this bill is May 1. | Ngày đến hạn của hóa đơn này là 1 tháng 5. | owe, owing, debt
*late* fee | phí trả trễ | There is a late fee of ten dollars. | Có phí trả trễ mười đô la. | lately, later, behind
*financial* support | hỗ trợ tài chính | The city gives financial support to small shops. | Thành phố hỗ trợ tài chính cho các cửa hàng nhỏ. | finance, financially, financed
*annual* report | báo cáo thường niên | The figures are in the annual report. | Các số liệu nằm trong báo cáo thường niên. | annually, yearlong, anniversary
*approve* a budget | duyệt ngân sách | The board will approve a budget next week. | Tuần sau hội đồng sẽ duyệt ngân sách. | prove, approach, appoint
*allocate* funds | phân bổ kinh phí | We will allocate funds for staff training. | Chúng tôi sẽ phân bổ kinh phí cho đào tạo nhân viên. | locate, educate, allow
*transfer* money | chuyển tiền | You can transfer money with your phone. | Bạn có thể chuyển tiền bằng điện thoại. | transport, translate, transform
*tax* return | tờ khai thuế | An accountant prepared her tax return. | Kế toán đã làm tờ khai thuế cho cô ấy. | fee, toll, bill
*worth* the money | đáng đồng tiền | The new machine was worth the money. | Chiếc máy mới đáng đồng tiền. | value, cost, valuable
`],
  ["hop-dong", "Hợp đồng và quy định", "Ký kết, tuân thủ, giấy phép.", `
*sign* a contract | ký hợp đồng | Read everything before you sign a contract. | Hãy đọc kỹ mọi thứ trước khi ký hợp đồng. | signal, design, assign
*renew* a contract | gia hạn hợp đồng | They decided to renew a contract with our firm. | Họ quyết định gia hạn hợp đồng với công ty chúng tôi. | refresh, repair, remind
*break* a contract | vi phạm hợp đồng | There is a penalty if you break a contract. | Nếu vi phạm hợp đồng sẽ bị phạt. | damage, crash, cut
*negotiate* a deal | đàm phán một thỏa thuận | He flew to Seoul to negotiate a deal. | Anh ấy bay đến Seoul để đàm phán. | negotiation, negotiable, talk
*terms and* conditions | điều khoản và điều kiện | Please read the terms and conditions carefully. | Xin đọc kỹ các điều khoản và điều kiện. | times and, words and, turns and
*comply* with | tuân thủ | All restaurants must comply with health rules. | Mọi nhà hàng phải tuân thủ quy định vệ sinh. | obey, follow, reply
*breach* of contract | sự vi phạm hợp đồng | The late delivery was a breach of contract. | Việc giao trễ là vi phạm hợp đồng. | break, broken, beach
*follow* the instructions | làm theo hướng dẫn | Follow the instructions on the box. | Hãy làm theo hướng dẫn trên hộp. | go, chase, fill
*against* the rules | trái quy định | Smoking here is against the rules. | Hút thuốc ở đây là trái quy định. | opposite, versus, contrary
*strict* policy | chính sách nghiêm ngặt | The museum has a strict policy on photographs. | Bảo tàng có chính sách nghiêm ngặt về chụp ảnh. | strictly, narrow, thick
*come into* effect | có hiệu lực | The new law will come into effect in January. | Luật mới sẽ có hiệu lực vào tháng Một. | come on, come up, come over
*obtain* a permit | xin được giấy phép | Builders must obtain a permit before they start. | Bên xây dựng phải xin được giấy phép trước khi khởi công. | contain, maintain, retain
*valid* until | có hiệu lực đến | This ticket is valid until midnight. | Vé này có hiệu lực đến nửa đêm. | value, validate, truly
*legal* advice | tư vấn pháp lý | You should seek legal advice first. | Trước tiên bạn nên xin tư vấn pháp lý. | law, legally, lawyer
*written* permission | sự cho phép bằng văn bản | You need written permission to enter the site. | Bạn cần sự cho phép bằng văn bản để vào công trường. | wrote, writing, write
*confidential* information | thông tin mật | Never send confidential information by e-mail. | Đừng bao giờ gửi thông tin mật qua email. | confident, confidence, confidently
*mutual* agreement | thỏa thuận của cả hai bên | The contract ended by mutual agreement. | Hợp đồng kết thúc theo thỏa thuận của cả hai bên. | both, together, mutually
*violate* a rule | vi phạm quy tắc | Drivers who violate a rule must pay a fine. | Tài xế vi phạm quy tắc phải nộp phạt. | hurt, destroy, isolate
*pay* a fine | nộp phạt | He had to pay a fine for parking there. | Anh ấy phải nộp phạt vì đỗ xe ở đó. | do, spend, buy
*subject* to change | có thể thay đổi | Prices are subject to change. | Giá có thể thay đổi. | object, likely, possible
*required* by law | luật bắt buộc | Seat belts are required by law. | Luật bắt buộc thắt dây an toàn. | requiring, requires, requirement
*resolve* a dispute | giải quyết tranh chấp | A lawyer helped them resolve a dispute over rent. | Một luật sư giúp họ giải quyết tranh chấp tiền thuê. | revolve, dissolve, result
*sole* responsibility | trách nhiệm của riêng một bên | Repairs are the sole responsibility of the owner. | Việc sửa chữa là trách nhiệm của riêng chủ nhà. | lonely, alone, solely
*take* legal action | kiện, dùng biện pháp pháp lý | The firm may take legal action against the supplier. | Công ty có thể kiện nhà cung cấp. | make, do, give
*under* the terms of | theo điều khoản của | Under the terms of the lease, pets are not allowed. | Theo điều khoản hợp đồng thuê, không được nuôi thú cưng. | below, on, at
`],
  ["khach-hang", "Dịch vụ khách hàng", "Khiếu nại, hỗ trợ, làm hài lòng khách.", `
*make* a complaint | khiếu nại | Call this number if you want to make a complaint. | Hãy gọi số này nếu bạn muốn khiếu nại. | do, say, complain
*handle* a complaint | xử lý khiếu nại | New staff learn how to handle a complaint politely. | Nhân viên mới học cách xử lý khiếu nại lịch sự. | hand, catch, touch
*customer* satisfaction | sự hài lòng của khách hàng | Our goal is complete customer satisfaction. | Mục tiêu của chúng tôi là khách hàng hoàn toàn hài lòng. | custom, customary, customize
*loyal* customer | khách hàng trung thành | A loyal customer often brings friends. | Khách hàng trung thành thường dẫn theo bạn bè. | royal, loyalty, legal
*potential* customer | khách hàng tiềm năng | He called every potential customer on the list. | Anh ấy gọi từng khách hàng tiềm năng trong danh sách. | potentially, possibly, probably
*regular* customer | khách quen | Ms. Bell is a regular customer of our bakery. | Cô Bell là khách quen của tiệm bánh chúng tôi. | regularly, regulation, always
*meet* the needs of | đáp ứng nhu cầu của | We changed the design to meet the needs of older users. | Chúng tôi đổi thiết kế để đáp ứng nhu cầu của người lớn tuổi. | arrive, reach, greet
*provide* a service | cung cấp dịch vụ | We provide a service that saves you time. | Chúng tôi cung cấp dịch vụ giúp bạn tiết kiệm thời gian. | prove, provoke, proceed
*improve* the quality of | nâng cao chất lượng của | The training will improve the quality of our work. | Khóa đào tạo sẽ nâng cao chất lượng công việc của chúng tôi. | approve, prove, impress
*apologize* for the inconvenience | xin lỗi vì sự bất tiện | We apologize for the inconvenience. | Chúng tôi xin lỗi vì sự bất tiện này. | sorry, excuse, pardon
*solve* a problem | giải quyết vấn đề | Our team can solve a problem in minutes. | Đội của chúng tôi có thể giải quyết vấn đề trong vài phút. | dissolve, involve, evolve
*reach* out to | chủ động liên hệ với | Do not hesitate to reach out to our help desk. | Đừng ngại liên hệ với bộ phận hỗ trợ của chúng tôi. | arrive, touch, catch
*respond* to a request | đáp lại yêu cầu | We respond to a request within one day. | Chúng tôi đáp lại yêu cầu trong vòng một ngày. | answer, response, contact
*feel* free to | cứ tự nhiên | Feel free to look around the shop. | Bạn cứ tự nhiên xem quanh cửa hàng. | touch, make, sense
*technical* support | hỗ trợ kỹ thuật | Technical support is available around the clock. | Hỗ trợ kỹ thuật có suốt ngày đêm. | technique, technically, technician
*prompt* reply | câu trả lời nhanh chóng | Thank you for your prompt reply. | Cảm ơn bạn đã trả lời nhanh chóng. | promptly, sudden, immediately
*warm* welcome | sự đón tiếp nồng nhiệt | Guests always receive a warm welcome. | Khách luôn được đón tiếp nồng nhiệt. | hot, warmly, heated
*friendly* service | dịch vụ thân thiện | The café is known for its friendly service. | Quán cà phê nổi tiếng nhờ dịch vụ thân thiện. | friend, friends, friendship
*build* trust | xây dựng lòng tin | Honest answers help to build trust. | Câu trả lời thật thà giúp xây dựng lòng tin. | construct, do, produce
*exceed* expectations | vượt mong đợi | We always try to exceed expectations. | Chúng tôi luôn cố gắng vượt mong đợi. | succeed, proceed, access
*fill out* a survey | trả lời khảo sát | Guests are asked to fill out a survey. | Khách được mời trả lời khảo sát. | fill up, fill over, fill down
*positive* review | nhận xét tốt | The restaurant received a positive review. | Nhà hàng nhận được nhận xét tốt. | positively, position, positivity
*go* the extra mile | nỗ lực hơn mức mong đợi | Our staff will go the extra mile for guests. | Nhân viên của chúng tôi sẽ nỗ lực hết mình vì khách. | walk, take, do
*waiting* list | danh sách chờ | We can put your name on the waiting list. | Chúng tôi có thể ghi tên bạn vào danh sách chờ. | waited, waiter, waits
*do* a favor | giúp một việc | Could you do a favor for me? | Bạn giúp tôi một việc được không? | make, take, bring
`],
  ["van-chuyen", "Vận chuyển và kho hàng", "Giao hàng, đóng gói, thông quan.", `
*on* delivery | khi giao hàng | You can pay on delivery. | Bạn có thể trả tiền khi giao hàng. | in, by, to
*track* a package | theo dõi gói hàng | Use this number to track a package. | Dùng số này để theo dõi gói hàng. | trick, truck, hunt
*overnight* delivery | giao hàng qua đêm | Overnight delivery costs twenty dollars more. | Giao hàng qua đêm đắt hơn hai mươi đô la. | tonight, nights, overhead
*sign for* a package | ký nhận gói hàng | Someone must sign for a package this large. | Phải có người ký nhận gói hàng lớn thế này. | sign up, sign in, sign off
*handle* with care | nhẹ tay, cẩn thận khi cầm | The box says "handle with care." | Trên hộp ghi "nhẹ tay". | catch, hand, bring
*damaged* goods | hàng bị hư hỏng | We do not charge for damaged goods. | Chúng tôi không tính tiền hàng bị hư hỏng. | damaging, damage, hurt
*clear* customs | thông quan | The machines will clear customs tomorrow. | Ngày mai máy móc sẽ thông quan. | clean, free, open
*shipping* costs | phí vận chuyển | Shipping costs depend on the weight. | Phí vận chuyển phụ thuộc vào cân nặng. | shipped, shipper, sailing
*estimated* arrival time | giờ đến dự kiến | The estimated arrival time is six o'clock. | Giờ đến dự kiến là sáu giờ. | estimating, estimation, guessing
*in* transit | đang trên đường vận chuyển | Your order is in transit. | Đơn hàng của bạn đang trên đường vận chuyển. | on, at, by
*load* a truck | chất hàng lên xe tải | It takes an hour to load a truck. | Mất một tiếng để chất hàng lên một chiếc xe tải. | lead, lend, land
*take* inventory | kiểm kê hàng | We take inventory twice a year. | Chúng tôi kiểm kê hàng hai lần một năm. | make, look, get
*storage* space | chỗ chứa đồ | We need more storage space for these files. | Chúng ta cần thêm chỗ chứa cho đống hồ sơ này. | stored, store, storing
*heavy* traffic | giao thông đông đúc | The driver was late because of heavy traffic. | Tài xế đến trễ vì giao thông đông đúc. | strong, big, thick
*take* a detour | đi đường vòng | Trucks must take a detour through the village. | Xe tải phải đi đường vòng qua làng. | do, bring, go
*fragile* items | đồ dễ vỡ | Wrap all fragile items in paper. | Hãy gói mọi món dễ vỡ bằng giấy. | fragilely, fragility, weakly
*return* address | địa chỉ người gửi | Write your return address on the back. | Hãy ghi địa chỉ người gửi ở mặt sau. | returned, back, turning
*door-to-door* service | dịch vụ giao tận cửa | The company offers door-to-door service. | Công ty có dịch vụ giao tận cửa. | door-by-door, door-in-door, door-at-door
*run* out of | hết, cạn | We may run out of boxes this week. | Tuần này chúng ta có thể hết thùng. | walk, go, fall
*reschedule* a delivery | đổi lịch giao hàng | Call us to reschedule a delivery. | Hãy gọi cho chúng tôi để đổi lịch giao hàng. | research, retire, resign
*short* supply | nguồn cung khan hiếm | Fresh fruit is in short supply this winter. | Mùa đông này trái cây tươi khan hiếm. | small, little, thin
*protective* packaging | bao bì bảo vệ | Glass must be sent in protective packaging. | Đồ thủy tinh phải được gửi trong bao bì bảo vệ. | protect, protection, protector
*pick up* an order | đến lấy đơn hàng | You can pick up an order after four. | Sau bốn giờ bạn có thể đến lấy đơn hàng. | pick on, pick out, pick at
*local* supplier | nhà cung cấp địa phương | We buy our vegetables from a local supplier. | Chúng tôi mua rau từ một nhà cung cấp địa phương. | locally, location, locate
*prepare* a shipment | chuẩn bị lô hàng | They need two hours to prepare a shipment. | Họ cần hai tiếng để chuẩn bị một lô hàng. | repair, compare, prefer
`],
  ["tiep-thi", "Tiếp thị và quảng cáo", "Ra mắt sản phẩm, thương hiệu, thị trường.", `
*launch* a product | ra mắt sản phẩm | They will launch a product for travelers in May. | Tháng Năm họ sẽ ra mắt một sản phẩm cho người đi du lịch. | lunch, throw, shoot
*advertising* campaign | chiến dịch quảng cáo | The advertising campaign starts on Monday. | Chiến dịch quảng cáo bắt đầu vào thứ Hai. | advertised, advertiser, advertise
*target* audience | đối tượng khách nhắm đến | Our target audience is young parents. | Đối tượng chúng tôi nhắm đến là các cha mẹ trẻ. | goal, purpose, aim
*market* research | nghiên cứu thị trường | Market research shows that people want smaller cars. | Nghiên cứu thị trường cho thấy mọi người muốn xe nhỏ hơn. | marketed, shop, marketer
*attract* attention | thu hút sự chú ý | Bright colors attract attention. | Màu sáng thu hút sự chú ý. | attack, attach, attend
*attract* customers | thu hút khách | We need new ideas to attract customers. | Chúng ta cần ý tưởng mới để thu hút khách. | contract, extract, subtract
*brand* awareness | mức độ nhận biết thương hiệu | The sponsorship increased our brand awareness. | Việc tài trợ làm tăng mức độ nhận biết thương hiệu của chúng tôi. | branded, label, sign
*conduct* a survey | tiến hành khảo sát | We will conduct a survey of our readers. | Chúng tôi sẽ tiến hành khảo sát độc giả. | conclude, construct, connect
*enter* a market | thâm nhập thị trường | It is difficult to enter a market with strong rivals. | Khó thâm nhập một thị trường có đối thủ mạnh. | come, go, walk
*gain* popularity | ngày càng được ưa chuộng | Electric bicycles continue to gain popularity. | Xe đạp điện tiếp tục được ưa chuộng hơn. | grow, make, do
*free* sample | mẫu dùng thử miễn phí | Every visitor receives a free sample. | Mỗi khách đến đều nhận một mẫu dùng thử miễn phí. | freely, freedom, empty
*limited* time | thời gian có hạn | This price is available for a limited time. | Giá này chỉ áp dụng trong thời gian có hạn. | limit, limiting, limitation
*build* a reputation | gây dựng danh tiếng | It takes years to build a reputation. | Mất nhiều năm để gây dựng danh tiếng. | do, put, invent
*sponsor* an event | tài trợ sự kiện | Local companies often sponsor an event like this. | Công ty địa phương thường tài trợ những sự kiện như thế này. | spend, respond, correspond
*wide* selection | nhiều lựa chọn đa dạng | The shop has a wide selection of teas. | Cửa hàng có nhiều loại trà đa dạng. | long, tall, thick
*trade* fair | hội chợ thương mại | We met them at a trade fair in Berlin. | Chúng tôi gặp họ ở một hội chợ thương mại tại Berlin. | traded, trader, trades
*social* media | mạng xã hội | The hotel shares photos on social media. | Khách sạn chia sẻ ảnh trên mạng xã hội. | society, socially, sociable
*eye-catching* design | thiết kế bắt mắt | The poster has an eye-catching design. | Tấm áp phích có thiết kế bắt mắt. | eye-taking, eye-holding, eye-getting
*competitive* edge | lợi thế cạnh tranh | Fast delivery gives us a competitive edge. | Giao hàng nhanh cho chúng ta lợi thế cạnh tranh. | compete, competitor, competing
*boost* sales | thúc đẩy doanh số | The new packaging should boost sales. | Bao bì mới chắc sẽ thúc đẩy doanh số. | boast, rise, climb
*generate* interest | tạo sự quan tâm | The video helped to generate interest in the course. | Đoạn phim giúp tạo sự quan tâm đến khóa học. | operate, celebrate, imitate
*grand* opening | lễ khai trương | Hundreds of people came to the grand opening. | Hàng trăm người đến lễ khai trương. | tall, wide, grandly
*promote* a brand | quảng bá thương hiệu | They hired an actor to promote a brand of coffee. | Họ thuê diễn viên để quảng bá một thương hiệu cà phê. | prevent, proceed, propose
*place* an advertisement | đăng quảng cáo | You can place an advertisement in the newspaper. | Bạn có thể đăng quảng cáo trên báo. | set, lay, stand
*positive* image | hình ảnh tốt đẹp | Helping the community creates a positive image. | Giúp đỡ cộng đồng tạo nên hình ảnh tốt đẹp. | positively, position, positivity
`],
  ["du-lich", "Du lịch và công tác", "Vé, khách sạn, sân bay.", `
*book* a flight | đặt vé máy bay | It is cheaper to book a flight early. | Đặt vé máy bay sớm thì rẻ hơn. | note, write, sign
*catch* a train | bắt tàu, kịp tàu | I have to catch a train at seven. | Tôi phải bắt chuyến tàu lúc bảy giờ. | hold, grasp, touch
*miss* a flight | lỡ chuyến bay | Leave early so that you do not miss a flight. | Hãy đi sớm để không lỡ chuyến bay. | lose, fail, mistake
*board* a plane | lên máy bay | Passengers may now board a plane at gate six. | Hành khách có thể lên máy bay ở cổng sáu. | broad, border, mount
*business* trip | chuyến công tác | She is on a business trip to Osaka. | Cô ấy đang đi công tác ở Osaka. | busy, businessman, businesslike
*make* a reservation | đặt chỗ | I would like to make a reservation for four people. | Tôi muốn đặt chỗ cho bốn người. | do, take, put
*confirm* a reservation | xác nhận đặt chỗ | Please call to confirm a reservation. | Xin gọi để xác nhận đặt chỗ. | conform, inform, confuse
*round-trip* ticket | vé khứ hồi | A round-trip ticket costs ninety dollars. | Vé khứ hồi giá chín mươi đô la. | around-trip, circle-trip, round-travel
*aisle* seat | ghế cạnh lối đi | I would prefer an aisle seat. | Tôi thích ghế cạnh lối đi hơn. | corridor, hall, road
*carry-on* luggage | hành lý xách tay | You may bring one piece of carry-on luggage. | Bạn được mang một kiện hành lý xách tay. | carry-in, take-on, bring-on
*claim* baggage | nhận hành lý | Passengers can claim baggage on the lower level. | Hành khách nhận hành lý ở tầng dưới. | clean, climb, clam
*go through* security | qua cửa an ninh | It took half an hour to go through security. | Mất nửa tiếng để qua cửa an ninh. | go over, go along, go for
*rent* a car | thuê xe | You can rent a car at the airport. | Bạn có thể thuê xe ở sân bay. | lend, loan, rental
*direct* flight | chuyến bay thẳng | There is a direct flight to Sydney. | Có chuyến bay thẳng đến Sydney. | directly, direction, director
*check* into a hotel | nhận phòng khách sạn | You can check into a hotel after two o'clock. | Sau hai giờ bạn có thể nhận phòng khách sạn. | look, note, count
*travel* itinerary | lịch trình chuyến đi | Here is your travel itinerary for Paris. | Đây là lịch trình chuyến đi Paris của bạn. | traveled, traveler, voyager
*tourist* attraction | điểm thu hút khách du lịch | The tower is a popular tourist attraction. | Tòa tháp là điểm thu hút khách du lịch nổi tiếng. | touring, toured, tours
*guided* tour | tour có hướng dẫn viên | The guided tour lasts two hours. | Tour có hướng dẫn viên kéo dài hai tiếng. | guide, guiding, guidance
*window* seat | ghế cạnh cửa sổ | She always asks for a window seat. | Cô ấy luôn xin ghế cạnh cửa sổ. | glass, windowed, windy
*due* to bad weather | do thời tiết xấu | The ferry was canceled due to bad weather. | Phà bị hủy do thời tiết xấu. | because, reason, cause
*within* walking distance | trong khoảng cách đi bộ được | The station is within walking distance. | Nhà ga ở trong khoảng cách đi bộ được. | among, between, into
*see* the sights | ngắm cảnh, tham quan | We had one free day to see the sights. | Chúng tôi có một ngày rảnh để đi tham quan. | look, stare, glance
*travel* light | đi với ít hành lý | I always travel light on short trips. | Đi ngắn ngày tôi luôn mang ít hành lý. | trip, journey, tour
*valid* passport | hộ chiếu còn hạn | You need a valid passport to enter the country. | Bạn cần hộ chiếu còn hạn để nhập cảnh. | value, validity, valued
*in* the event of | trong trường hợp có | In the event of fire, use the stairs. | Trong trường hợp có cháy, hãy dùng cầu thang. | at, by, on
`],
  ["san-xuat", "Sản xuất và bảo trì", "Máy móc, chất lượng, an toàn.", `
*operate* a machine | vận hành máy | You need training to operate a machine like this. | Bạn cần được đào tạo mới vận hành được loại máy như thế này. | cooperate, perform, act
*in* working order | hoạt động tốt | The old printer is still in working order. | Chiếc máy in cũ vẫn hoạt động tốt. | on, at, by
*wear* a helmet | đội mũ bảo hộ | Everyone must wear a helmet on the site. | Ai cũng phải đội mũ bảo hộ trong công trường. | dress, put, worn
*meet* safety standards | đạt tiêu chuẩn an toàn | All toys must meet safety standards. | Mọi đồ chơi phải đạt tiêu chuẩn an toàn. | arrive, touch, greet
*prevent* accidents | ngăn ngừa tai nạn | Clear signs help prevent accidents. | Biển báo rõ ràng giúp ngăn ngừa tai nạn. | present, provide, pretend
*up* to date | cập nhật, mới nhất | Keep the safety records up to date. | Hãy luôn cập nhật sổ sách an toàn. | on, in, by
*protective* clothing | quần áo bảo hộ | Workers must wear protective clothing. | Công nhân phải mặc quần áo bảo hộ. | protection, protect, protector
*take* precautions | có biện pháp phòng ngừa | Take precautions when you use this chemical. | Hãy có biện pháp phòng ngừa khi dùng hóa chất này. | do, bring, get
*routine* maintenance | bảo trì định kỳ | The site is closed for routine maintenance. | Trang web tạm đóng để bảo trì định kỳ. | routinely, route, usually
*perform* maintenance | thực hiện bảo trì | We perform maintenance on Sundays. | Chúng tôi thực hiện bảo trì vào Chủ nhật. | reform, inform, conform
*replace* a part | thay linh kiện | The technician had to replace a part. | Kỹ thuật viên phải thay một linh kiện. | misplace, displace, reply
*power* failure | mất điện | A power failure stopped production for an hour. | Mất điện làm ngừng sản xuất một tiếng. | powerful, force, strength
*energy* efficiency | hiệu quả sử dụng năng lượng | New windows will improve energy efficiency. | Cửa sổ mới sẽ cải thiện hiệu quả sử dụng năng lượng. | energetic, energize, energetically
*reduce* waste | giảm lãng phí, giảm rác thải | We print less paper to reduce waste. | Chúng tôi in ít giấy hơn để giảm lãng phí. | produce, introduce, decline
*increase* production | tăng sản lượng | The factory plans to increase production. | Nhà máy dự định tăng sản lượng. | rise, arise, climb
*at* full capacity | hết công suất | The plant is running at full capacity. | Nhà máy đang chạy hết công suất. | in, on, to
*shut down* a machine | tắt máy | Press this button to shut down a machine. | Nhấn nút này để tắt máy. | shut out, shut in, shut up
*install* software | cài phần mềm | You need a password to install software. | Bạn cần mật khẩu để cài phần mềm. | instill, instruct, insult
*run* a test | chạy thử, làm kiểm tra | Engineers will run a test on the new brakes. | Kỹ sư sẽ chạy thử phanh mới. | walk, go, play
*detect* a problem | phát hiện sự cố | Sensors can detect a problem early. | Cảm biến có thể phát hiện sự cố sớm. | protect, direct, defect
*wear and* tear | hao mòn do sử dụng | The warranty does not cover wear and tear. | Bảo hành không áp dụng cho hao mòn do sử dụng. | worn and, wearing and, use and
*cutting-edge* technology | công nghệ tiên tiến nhất | The laboratory uses cutting-edge technology. | Phòng thí nghiệm dùng công nghệ tiên tiến nhất. | cut-edge, cutting-side, sharp-edge
*user* manual | sách hướng dẫn sử dụng | The user manual explains each button. | Sách hướng dẫn sử dụng giải thích từng nút. | use, usage, using
*state-of-the-art* equipment | thiết bị hiện đại nhất | The clinic has state-of-the-art equipment. | Phòng khám có thiết bị hiện đại nhất. | state-of-art-the, state-in-the-art, stage-of-the-art
*emergency* exit | lối thoát hiểm | Do not block the emergency exit. | Đừng chặn lối thoát hiểm. | emerging, urgent, urgency
`],
  ["so-lieu", "Số liệu và xu hướng", "Tăng, giảm, so sánh, dự báo.", `
*sharp* increase | sự tăng mạnh | There was a sharp increase in visitors. | Lượng khách tăng mạnh. | strongly, sharply, hard
*steady* growth | tăng trưởng đều | The company has seen steady growth. | Công ty tăng trưởng đều. | ready, steadily, study
*slight* decrease | sự giảm nhẹ | We noticed a slight decrease in costs. | Chúng tôi thấy chi phí giảm nhẹ. | slightly, thin, lightly
*significant* change | thay đổi đáng kể | There has been a significant change in the market. | Thị trường đã có thay đổi đáng kể. | significantly, significance, signify
*rise* by ten percent | tăng mười phần trăm | Prices will rise by ten percent. | Giá sẽ tăng mười phần trăm. | raise, arise, lift
*nearly* double | tăng gần gấp đôi | Exports will nearly double by next year. | Đến năm sau xuất khẩu sẽ tăng gần gấp đôi. | near, nearby, nearest
*sales* figures | số liệu bán hàng | The sales figures were better than expected. | Số liệu bán hàng tốt hơn dự kiến. | sell, sold, seller
*reach* a peak | đạt đỉnh | Demand will reach a peak in July. | Nhu cầu sẽ đạt đỉnh vào tháng Bảy. | arrive, come, go
*on* average | trung bình | On average, we receive fifty calls a day. | Trung bình mỗi ngày chúng tôi nhận năm mươi cuộc gọi. | in, at, by
*compared* to last year | so với năm ngoái | Profits are up compared to last year. | Lợi nhuận tăng so với năm ngoái. | comparing, compare, comparison
a large *number* of | một số lượng lớn | A large number of people applied for the job. | Rất nhiều người đã ứng tuyển công việc này. | amount, sum, deal
a great *deal* of | rất nhiều (không đếm được) | The move took a great deal of time. | Việc chuyển nhà mất rất nhiều thời gian. | number, many, figure
*the majority* of | phần lớn | The majority of our guests come from Asia. | Phần lớn khách của chúng tôi đến từ châu Á. | the most, the major, the more
*growing* demand | nhu cầu ngày càng tăng | There is growing demand for organic food. | Nhu cầu thực phẩm hữu cơ ngày càng tăng. | growth, grown, grow
*meet* demand | đáp ứng nhu cầu thị trường | We hired more staff to meet demand. | Chúng tôi tuyển thêm người để đáp ứng nhu cầu. | arrive, greet, touch
*market* trend | xu hướng thị trường | The report describes a new market trend. | Báo cáo mô tả một xu hướng thị trường mới. | marketed, marketer, shopper
*long-term* goal | mục tiêu dài hạn | Our long-term goal is to open ten stores. | Mục tiêu dài hạn của chúng tôi là mở mười cửa hàng. | long-timer, length-term, longly
*previous* year | năm trước đó | Sales doubled in the previous year. | Doanh số đã tăng gấp đôi trong năm trước đó. | previously, before, ago
*first* quarter | quý một | The first quarter was very successful. | Quý một rất thành công. | one, firstly, once
*record* profits | lợi nhuận kỷ lục | The airline announced record profits. | Hãng bay công bố lợi nhuận kỷ lục. | recorder, recording, recordable
*exact* figure | con số chính xác | I do not have the exact figure with me. | Tôi không mang theo con số chính xác. | exactly, exam, truly
*rough* estimate | ước tính sơ bộ | Can you give me a rough estimate? | Bạn cho tôi một ước tính sơ bộ được không? | roughly, raw, tough
*economic* growth | tăng trưởng kinh tế | Economic growth was slow last year. | Năm ngoái tăng trưởng kinh tế chậm. | economy, economics, economist
*in* total | tổng cộng | In total, 340 people took part. | Tổng cộng có 340 người tham gia. | on, by, at
*at* least | ít nhất | You must be at least eighteen years old. | Bạn phải ít nhất mười tám tuổi. | in, on, by
`],
  ["quyet-dinh", "Quyết định và giải quyết", "Cân nhắc, lựa chọn, xử lý vấn đề.", `
*make* a decision | ra quyết định | We have to make a decision by noon. | Chúng ta phải ra quyết định trước trưa. | do, say, build
*reach* a decision | đi đến quyết định | The committee could not reach a decision. | Ủy ban không đi đến được quyết định. | arrive, catch, touch
*take* into account | tính đến, xét đến | You must take into account the cost of fuel. | Bạn phải tính đến chi phí nhiên liệu. | make, get, put
*take* action | hành động | The city must take action before the winter. | Thành phố phải hành động trước mùa đông. | make, do, give
*take* steps to | có biện pháp để | We will take steps to protect your data. | Chúng tôi sẽ có biện pháp để bảo vệ dữ liệu của bạn. | make, walk, do
*make* a mistake | mắc lỗi | Anyone can make a mistake. | Ai cũng có thể mắc lỗi. | do, take, fail
*correct* an error | sửa lỗi | You can correct an error before you press "send." | Bạn có thể sửa lỗi trước khi nhấn "gửi". | collect, connect, right
*take* measures | áp dụng biện pháp | The city will take measures against noise. | Thành phố sẽ áp dụng biện pháp chống tiếng ồn. | do, give, bring
*make* an effort | nỗ lực | Please make an effort to arrive early. | Xin cố gắng đến sớm. | do, take, get
*make* a difference | tạo nên khác biệt | Small changes can make a difference. | Những thay đổi nhỏ có thể tạo nên khác biệt. | do, take, get
*make* a choice | lựa chọn | It is time to make a choice. | Đã đến lúc lựa chọn. | do, choose, get
*make* arrangements | thu xếp | We will make arrangements for your visit. | Chúng tôi sẽ thu xếp cho chuyến thăm của bạn. | do, take, bring
*make* an exception | cho một ngoại lệ | We can make an exception this time. | Lần này chúng tôi có thể cho một ngoại lệ. | do, take, get
*make* room for | dành chỗ cho | We moved the desk to make room for a sofa. | Chúng tôi dời bàn để dành chỗ cho ghế sofa. | do, take, place
*give* priority to | ưu tiên cho | We give priority to urgent cases. | Chúng tôi ưu tiên cho các trường hợp khẩn cấp. | make, do, say
*take* a chance | thử vận may, chấp nhận rủi ro | They decided to take a chance on a new designer. | Họ quyết định thử vận may với một nhà thiết kế mới. | make, do, bring
*run* the risk of | có nguy cơ | If we wait, we run the risk of losing the client. | Nếu chờ, chúng ta có nguy cơ mất khách hàng. | go, walk, make
*reach* a compromise | đạt được thỏa hiệp | Both teams managed to reach a compromise. | Hai nhóm đã đạt được thỏa hiệp. | arrive, touch, catch
*rule out* a possibility | loại trừ một khả năng | We cannot rule out a possibility like that. | Chúng ta không thể loại trừ một khả năng như vậy. | rule up, rule off, rule down
*face* a challenge | đối mặt với thử thách | Small shops face a challenge from online stores. | Các cửa hàng nhỏ đối mặt với thử thách từ cửa hàng trực tuyến. | head, mouth, look
*find* a solution | tìm ra giải pháp | I am sure that we will find a solution. | Tôi chắc rằng chúng ta sẽ tìm ra giải pháp. | found, look, discovery
*weigh* the options | cân nhắc các lựa chọn | Take a week to weigh the options. | Hãy dành một tuần để cân nhắc các lựa chọn. | weight, wait, scale
*have* an impact on | có ảnh hưởng đến | The new road will have an impact on traffic. | Con đường mới sẽ ảnh hưởng đến giao thông. | do, give, take
*draw* a conclusion | rút ra kết luận | It is too early to draw a conclusion. | Còn quá sớm để rút ra kết luận. | paint, pull, bring
*change* your mind | đổi ý | Call us if you change your mind. | Hãy gọi cho chúng tôi nếu bạn đổi ý. | turn, exchange, move
`],
  ["gioi-tu", "Đi với giới từ", "Tính từ, động từ và giới từ theo sau.", `
responsible *for* | chịu trách nhiệm về, lo việc | She is responsible for training new staff. | Cô ấy lo việc đào tạo nhân viên mới. | of, to, with
familiar *with* | quen thuộc với, biết rõ | Are you familiar with this program? | Bạn có quen với chương trình này không? | of, for, on
interested *in* | quan tâm đến | We are interested in your proposal. | Chúng tôi quan tâm đến đề xuất của bạn. | on, for, at
eligible *for* | đủ điều kiện nhận | Part-time staff are eligible for a discount. | Nhân viên bán thời gian đủ điều kiện được giảm giá. | with, of, at
capable *of* | có khả năng | The machine is capable of printing on glass. | Chiếc máy có khả năng in trên kính. | to, for, in
aware *of* | biết, nhận thức được | Are you aware of the new rules? | Bạn có biết quy định mới không? | for, with, to
similar *to* | giống với, tương tự | This model is similar to the old one. | Mẫu này giống mẫu cũ. | with, as, from
different *from* | khác với | The final design is different from the first one. | Thiết kế cuối cùng khác với bản đầu tiên. | of, by, with
satisfied *with* | hài lòng với | Were you satisfied with the service? | Bạn có hài lòng với dịch vụ không? | of, for, at
pleased *with* | vui, hài lòng vì | The director is pleased with the results. | Giám đốc hài lòng với kết quả. | of, for, to
dependent *on* | phụ thuộc vào | The town is dependent on tourism. | Thị trấn phụ thuộc vào du lịch. | of, from, with
famous *for* | nổi tiếng nhờ | The region is famous for its cheese. | Vùng này nổi tiếng nhờ phô mai. | with, of, by
consist *of* | gồm có | The course will consist of six lessons. | Khóa học sẽ gồm sáu bài. | in, from, with
depend *on* | tùy thuộc vào | The price will depend on the size. | Giá sẽ tùy thuộc vào kích thước. | of, from, in
participate *in* | tham gia vào | Everyone can participate in the contest. | Ai cũng có thể tham gia cuộc thi. | at, on, to
concentrate *on* | tập trung vào | I cannot concentrate on my work with this noise. | Ồn thế này tôi không thể tập trung vào công việc. | in, at, to
result *in* | dẫn đến | The delay may result in higher costs. | Sự chậm trễ có thể dẫn đến chi phí cao hơn. | on, to, for
refer *to* | tham khảo, xem | Please refer to page nine. | Xin xem trang chín. | at, on, for
belong *to* | thuộc về | These keys belong to Ms. Adams. | Những chìa khóa này là của cô Adams. | of, for, with
recover *from* | hồi phục sau | It took months to recover from the flood. | Mất nhiều tháng để hồi phục sau trận lụt. | of, by, with
specialize *in* | chuyên về | They specialize in office furniture. | Họ chuyên về đồ nội thất văn phòng. | on, at, for
benefit *from* | hưởng lợi từ | Small businesses will benefit from the new law. | Doanh nghiệp nhỏ sẽ hưởng lợi từ luật mới. | of, with, to
prevent leaks *from* | ngăn rò rỉ không cho | This tape will prevent leaks from spreading. | Loại băng dính này sẽ ngăn chỗ rò rỉ lan rộng. | to, for, with
congratulate someone *on* | chúc mừng ai về | It is polite to congratulate someone on a promotion. | Chúc mừng ai đó được thăng chức là phép lịch sự. | to, at, in
access *to* | quyền vào, quyền sử dụng | Members have access to the pool. | Hội viên được sử dụng hồ bơi. | of, at, in
`],
  ["trang-tu", "Trạng từ đi cùng", "Trạng từ nào đi với từ nào.", `
*highly* recommend | rất khuyến khích | We highly recommend the chocolate cake. | Chúng tôi rất khuyên bạn thử bánh sô-cô-la. | high, tall, heavily
*highly* successful | rất thành công | It was a highly successful event. | Đó là một sự kiện rất thành công. | high, deeply, tightly
*strongly* suggest | đặc biệt đề nghị | I strongly suggest that you book early. | Tôi đặc biệt đề nghị bạn đặt sớm. | strong, heavily, thickly
*widely* available | có bán ở nhiều nơi | The medicine is widely available. | Loại thuốc này có bán ở nhiều nơi. | wide, broad, width
*readily* available | có sẵn, dễ tìm | Spare parts are readily available. | Phụ tùng thay thế luôn có sẵn. | ready, quick, early
*easily* accessible | dễ tiếp cận | The office is easily accessible by bus. | Văn phòng dễ đến bằng xe buýt. | easy, ease, easier
*conveniently* located | nằm ở vị trí thuận tiện | The hotel is conveniently located near the port. | Khách sạn nằm ở vị trí thuận tiện gần cảng. | convenient, convenience, comfortable
*reasonably* priced | có giá phải chăng | The meals are reasonably priced. | Các bữa ăn có giá phải chăng. | reasonable, reason, cheap
*completely* free | hoàn toàn miễn phí | The first lesson is completely free. | Buổi học đầu tiên hoàn toàn miễn phí. | complete, completed, very
*carefully* read | đọc kỹ | You should carefully read the label. | Bạn nên đọc kỹ nhãn. | careful, care, caring
*closely* monitor | theo dõi sát | Doctors closely monitor the patient. | Bác sĩ theo dõi sát bệnh nhân. | close, closing, near
*temporarily* closed | tạm thời đóng cửa | The library is temporarily closed. | Thư viện tạm thời đóng cửa. | temporary, temperate, contemporary
*currently* unavailable | hiện không có | This product is currently unavailable. | Sản phẩm này hiện không có. | current, currency, present
*recently* opened | mới mở | We visited a recently opened restaurant. | Chúng tôi đến một nhà hàng mới mở. | recent, later, newness
*newly* renovated | mới được cải tạo | All rooms are newly renovated. | Mọi phòng đều mới được cải tạo. | new, news, newer
*clearly* explain | giải thích rõ | Please clearly explain the reason for your visit. | Xin giải thích rõ lý do bạn đến. | clear, clean, clearing
*directly* contact | liên hệ trực tiếp | You may directly contact the seller. | Bạn có thể liên hệ trực tiếp với người bán. | direct, direction, director
*officially* open | chính thức mở cửa | The museum will officially open in March. | Bảo tàng sẽ chính thức mở cửa vào tháng Ba. | official, office, officer
*primarily* responsible | chịu trách nhiệm chính | He is primarily responsible for the accounts. | Anh ấy chịu trách nhiệm chính về sổ sách. | primary, prime, firsthand
*extremely* busy | cực kỳ bận | December is an extremely busy month. | Tháng Mười Hai là tháng cực kỳ bận. | extreme, extremity, much
*relatively* small | tương đối nhỏ | It is a relatively small company. | Đó là một công ty tương đối nhỏ. | relative, relation, related
*exactly* the same | giống hệt nhau | The two copies are exactly the same. | Hai bản giống hệt nhau. | exact, very, exactness
*immediately* after | ngay sau | Lunch will be served immediately after the talk. | Bữa trưa sẽ được phục vụ ngay sau buổi nói chuyện. | immediate, sooner, fast
*consistently* high | luôn ở mức cao | The quality has been consistently high. | Chất lượng luôn ở mức cao. | consistent, consist, constant
*properly* trained | được đào tạo bài bản | Only properly trained staff may use this tool. | Chỉ nhân viên được đào tạo bài bản mới được dùng dụng cụ này. | proper, property, properness
`],
];
