/**
 * Phần chi tiết của từng từ trong vocabulary.ts. Tự soạn, chia sẻ theo CC BY-SA 4.0 cùng file đó.
 *
 * Mỗi dòng: từ | định nghĩa tiếng Anh | câu ví dụ | dịch | cụm từ | họ từ | dễ nhầm với
 * Nhiều mục ngăn bằng dấu chấm phẩy, không có thì ghi "-".
 * Câu ví dụ phải chứa đúng từ gốc, vì được dùng làm bài điền từ.
 */
const LINES = `
work | to do a job, especially for money | I work from Monday to Friday. | Tôi làm việc từ thứ Hai đến thứ Sáu. | work hard; work for a company | worker; workplace | -
need | to have to have something | You need a ticket to enter. | Bạn cần có vé để vào. | need help; need to do | needs; needless | want
want | to wish for something | I want a room with a view. | Tôi muốn một phòng có cảnh đẹp. | want to do; want more | - | need
give | to let someone have something | They give each guest a map. | Họ đưa cho mỗi khách một tấm bản đồ. | give advice; give a speech | giver; given | -
send | to make something go to another place | Please send me the address. | Vui lòng gửi cho tôi địa chỉ. | send an e-mail; send a package | sender | -
buy | to get something by paying for it | Where can I buy a train ticket? | Tôi có thể mua vé tàu ở đâu? | buy a ticket; buy online | buyer | -
meet | to come together with someone | We meet every Monday morning. | Chúng tôi họp mỗi sáng thứ Hai. | meet a client; meet a deadline | meeting | -
help | to make something easier for someone | The staff will help you find a seat. | Nhân viên sẽ giúp bạn tìm chỗ ngồi. | help someone do; ask for help | helpful; helper | -
open | to let people or things go in | Please open the window. | Vui lòng mở cửa sổ. | open a store; open an account | opening; openly | -
wait | to stay until something happens | You can wait in the lobby. | Bạn có thể đợi ở sảnh. | wait for a bus; wait in line | waiting | -
learn | to get new knowledge or a skill | New staff learn the system in a week. | Nhân viên mới học hệ thống trong một tuần. | learn about; learn to do | learner; learning | teach
start | to begin | When does the tour start? | Khi nào chuyến tham quan bắt đầu? | start a business; start work | starter | -
today | on this day | The store closes early today. | Hôm nay cửa hàng đóng cửa sớm. | later today; until today | - | -
yesterday | on the day before this one | The order arrived yesterday. | Đơn hàng đã đến hôm qua. | yesterday morning | - | -
tomorrow | on the day after this one | I will call you tomorrow. | Ngày mai tôi sẽ gọi cho bạn. | tomorrow afternoon | - | -
always | at all times | The office is always clean. | Văn phòng luôn sạch sẽ. | almost always; as always | - | -
usually | in most cases | Lunch usually starts at noon. | Bữa trưa thường bắt đầu lúc trưa. | usually takes | usual; unusual | -
sometimes | on some occasions, but not every time | The bus is sometimes late. | Xe buýt thỉnh thoảng đến trễ. | - | - | sometime
never | not at any time | I have never been to London. | Tôi chưa bao giờ đến London. | almost never; never again | - | -
early | before the usual or planned time | The guests came early. | Khách đến sớm. | arrive early; early morning | earlier; earliest | soon
late | after the expected time | The train was ten minutes late. | Tàu trễ mười phút. | late fee; work late | later; latest; lately | lately
week | a period of seven days | The course lasts one week. | Khóa học kéo dài một tuần. | last week; twice a week | weekly; weekday; weekend | -
month | one of the twelve parts of a year | My lease ends next month. | Hợp đồng thuê của tôi hết hạn tháng sau. | next month; once a month | monthly | -
already | before now | The meeting has already started. | Cuộc họp đã bắt đầu rồi. | have already done | - | all ready
here | in this place | Is there a bank near here? | Gần đây có ngân hàng nào không? | right here; around here | - | hear
near | not far from | Do not smoke near the door. | Đừng hút thuốc gần cửa ra vào. | near the station | nearby; nearly | nearly
between | in the space that separates two things | The shop is between the bank and the café. | Cửa hàng nằm giữa ngân hàng và quán cà phê. | between two cities | - | among
behind | at the back of | The parking area is behind the hotel. | Bãi đỗ xe ở phía sau khách sạn. | behind schedule; behind the desk | - | -
under | below something | The box is under the desk. | Cái hộp ở dưới bàn. | under construction; under the table | - | -
across | from one side to the other side of | They walked across the bridge. | Họ đi bộ qua cầu. | across the street; across the country | - | cross
left | the side opposite to right | The elevator is on your left. | Thang máy ở bên trái bạn. | turn left; on the left | - | -
corner | the point where two sides or streets meet | Wait for me at the corner. | Đợi tôi ở góc đường nhé. | street corner; around the corner | - | -
street | a road in a town with buildings | The street is closed today. | Hôm nay con đường bị chặn. | main street; across the street | - | -
floor | one level of a building | The gym is on the second floor. | Phòng gym ở tầng hai. | ground floor; sweep the floor | flooring | flour
door | the part you open to enter a room | The door is locked. | Cửa đã khóa. | front door; knock on the door | doorway | -
map | a drawing that shows where places are | There is a map near the entrance. | Có một tấm bản đồ gần lối vào. | city map; read a map | - | -
new | recently made or not used before | The new store opens on Friday. | Cửa hàng mới khai trương vào thứ Sáu. | brand new; new employee | newly; news | -
large | big in size or amount | We received a large order. | Chúng tôi nhận được một đơn hàng lớn. | large number; large company | largely; enlarge | -
small | not big | They run a small business. | Họ điều hành một doanh nghiệp nhỏ. | small business; small change | - | -
easy | not hard to do | The form is easy to fill out. | Mẫu đơn này dễ điền. | easy to use; easy access | easily; ease | -
difficult | hard to do or understand | It is difficult to park downtown. | Khó đỗ xe ở trung tâm. | difficult decision; difficult to find | difficulty | -
cheap | costing little money | This is a cheap place to eat. | Đây là chỗ ăn rẻ. | cheap flight; cheap price | cheaply | -
expensive | costing a lot of money | The hotel was too expensive for us. | Khách sạn đó quá đắt với chúng tôi. | expensive equipment | expense; expensively; inexpensive | -
busy | having a lot to do | The restaurant is busy on weekends. | Nhà hàng đông khách vào cuối tuần. | busy schedule; busy street | busily | -
ready | prepared for something | Are you ready to order? | Quý khách đã sẵn sàng gọi món chưa? | get ready; ready to use | readily; readiness | already
important | having great value or effect | It is important to be on time. | Đúng giờ là điều quan trọng. | important meeting; very important | importance; importantly | -
clean | not dirty | Please keep the kitchen clean. | Vui lòng giữ nhà bếp sạch sẽ. | keep clean; clean clothes | cleaner; cleanly; cleaning | -
free | costing nothing, or not busy | Are you free on Thursday? | Thứ Năm bạn có rảnh không? | free of charge; free time | freely; freedom | -
deadline | the latest time by which something must be done | We cannot miss the deadline. | Chúng ta không thể trễ hạn chót. | meet a deadline; extend the deadline | - | -
coworker | a person you share a job or office with | My coworker is on vacation. | Đồng nghiệp của tôi đang đi nghỉ. | former coworker | work; worker | -
supervisor | a person who is in charge of other employees | The supervisor checks each shift. | Người giám sát kiểm tra từng ca. | immediate supervisor; report to a supervisor | supervise; supervision; supervisory | -
assignment | a piece of work given to someone | This assignment is due next week. | Nhiệm vụ này phải xong tuần sau. | complete an assignment | assign; assigned | -
photocopy | a copy of a page made by a machine | Bring a photocopy of your ID. | Hãy mang theo bản photo giấy tờ tùy thân. | make a photocopy | photocopier; copy | photograph
folder | a cover for keeping papers together | Put the receipts in this folder. | Hãy để biên lai vào bìa này. | shared folder; open a folder | fold | -
stationery | paper, pens and other writing supplies | The stationery is in the top drawer. | Văn phòng phẩm ở ngăn kéo trên cùng. | office stationery; order stationery | - | stationary
memo | a short written note sent inside a company | Did you read the memo about parking? | Bạn đã đọc thông báo về việc đỗ xe chưa? | send a memo; internal memo | memorandum | -
upcoming | happening soon | Tickets for the upcoming concert are sold out. | Vé cho buổi hòa nhạc sắp tới đã bán hết. | upcoming event; upcoming project | - | -
postpone | to move an event to a later time | We may have to postpone the launch. | Có thể chúng ta phải hoãn buổi ra mắt. | postpone a meeting; postpone until | postponement | cancel
notify | to tell someone officially about something | We will notify you by e-mail. | Chúng tôi sẽ báo cho bạn qua email. | notify someone of | notification; notice | -
paperwork | the written part of a job, such as forms and reports | I have a lot of paperwork to finish. | Tôi còn nhiều giấy tờ phải làm xong. | complete the paperwork; do paperwork | - | -
agenda | a list of things to discuss at a meeting | Please send me the agenda before noon. | Vui lòng gửi tôi chương trình họp trước buổi trưa. | meeting agenda; on the agenda | - | -
conference | a large formal meeting on a subject | The annual conference is in June. | Hội nghị thường niên diễn ra vào tháng Sáu. | conference room; attend a conference | confer | -
headquarters | the main office of a company | They moved their headquarters to Seoul. | Họ chuyển trụ sở chính đến Seoul. | company headquarters; at headquarters | - | -
department | one of the parts of a company or store | Which department do you work in? | Bạn làm ở phòng ban nào? | sales department; department manager | departmental | apartment
confirm | to say that something is definite or true | I am calling to confirm my reservation. | Tôi gọi để xác nhận chỗ đã đặt. | confirm an order; confirm that | confirmation; confirmed | -
submit | to give a document to someone in charge | You can submit the form online. | Bạn có thể nộp đơn trực tuyến. | submit a report; submit an application | submission | -
schedule | a plan of when things will happen | The new schedule starts in May. | Lịch mới bắt đầu từ tháng Năm. | on schedule; work schedule | scheduled; reschedule | -
reception | the desk where visitors are welcomed | Sign in at the reception desk. | Hãy ghi tên ở quầy lễ tân. | reception desk; wedding reception | receptionist; receive; receptive | -
calendar | a page or program that shows the days of the year | Check the calendar for holidays. | Hãy xem lịch để biết ngày nghỉ. | mark your calendar; calendar year | - | -
correspondence | letters and e-mails between people | Please reply to all correspondence promptly. | Vui lòng trả lời mọi thư từ nhanh chóng. | business correspondence | correspond; correspondent | -
urgent | needing attention right away | Is this request urgent? | Yêu cầu này có gấp không? | urgent matter; urgent need | urgently; urgency | -
procedure | the correct way of doing something, step by step | The procedure takes ten minutes. | Quy trình này mất mười phút. | follow a procedure; standard procedure | proceed; procedural | process
cabinet | a piece of furniture with doors or drawers | Lock the cabinet before you leave. | Hãy khóa tủ trước khi về. | filing cabinet; kitchen cabinet | - | -
approve | to officially agree to something | Did they approve your request? | Họ đã duyệt yêu cầu của bạn chưa? | approve a budget; approve of | approval; approved; disapprove | prove
attach | to join or add one thing to another | Do not forget to attach your photo. | Đừng quên đính kèm ảnh của bạn. | attach a file; attach a label | attachment; attached | -
delegate | to give part of your work to someone else | Try to delegate more of your work. | Hãy thử giao bớt việc của bạn. | delegate a task; delegate to | delegation | -
workplace | the place where people do their jobs | Safety in the workplace is important. | An toàn ở nơi làm việc rất quan trọng. | workplace safety; in the workplace | work; worker | -
reschedule | to change the time of a planned event | I need to reschedule my appointment. | Tôi cần đổi lịch hẹn. | reschedule a meeting; reschedule for | schedule | -
applicant | a person who asks for a job | The best applicant speaks three languages. | Ứng viên tốt nhất nói được ba thứ tiếng. | job applicant; successful applicant | apply; application; applicable | application
résumé | a list of your education and work experience | Please attach your résumé to the form. | Vui lòng đính kèm sơ yếu lý lịch vào đơn. | update your résumé; submit a résumé | - | resume
interview | a meeting where someone is asked questions for a job | Her interview is at two o'clock. | Buổi phỏng vấn của cô ấy lúc hai giờ. | job interview; schedule an interview | interviewer; interviewee | -
hire | to give someone a job | We plan to hire two drivers. | Chúng tôi dự định tuyển hai tài xế. | hire staff; newly hired | hiring | fire
eligible | having the right to do or get something | You are eligible for a discount. | Bạn đủ điều kiện được giảm giá. | eligible for; eligible to | eligibility; ineligible | legible
bonus | extra money added to someone's pay | The bonus is paid in December. | Tiền thưởng được trả vào tháng Mười hai. | annual bonus; receive a bonus | - | -
promotion | a move to a better job, or a special sales offer | He was happy about his promotion. | Anh ấy vui vì được thăng chức. | get a promotion; sales promotion | promote; promotional | -
trainee | a person who is learning to do a job | Each trainee works with an experienced nurse. | Mỗi người học việc làm cùng một y tá có kinh nghiệm. | management trainee | train; trainer; training | trainer
overtime | time worked beyond normal hours | Staff are paid extra for overtime. | Nhân viên được trả thêm cho giờ làm thêm. | work overtime; overtime pay | - | -
certificate | an official paper that proves something | Please bring your birth certificate. | Vui lòng mang theo giấy khai sinh. | gift certificate; training certificate | certify; certified; certification | -
vacancy | a job or room that is not filled | The hotel has no vacancy tonight. | Tối nay khách sạn hết phòng. | job vacancy; fill a vacancy | vacant; vacate | -
resign | to leave a job by choice | She decided to resign in March. | Cô ấy quyết định xin nghỉ việc vào tháng Ba. | resign from; resign as | resignation | retire
invoice | a list of goods with the amount to be paid | We will send the invoice by e-mail. | Chúng tôi sẽ gửi hóa đơn qua email. | pay an invoice; send an invoice | - | receipt
shipment | goods sent together to a place | The shipment will arrive on Tuesday. | Lô hàng sẽ đến vào thứ Ba. | receive a shipment; track a shipment | ship; shipping; shipper | -
refund | money given back to a customer | Customers may ask for a refund. | Khách hàng có thể yêu cầu hoàn tiền. | full refund; request a refund | refundable; nonrefundable | -
receipt | a paper that shows you have paid | Would you like a receipt? | Quý khách có lấy biên lai không? | keep a receipt; original receipt | receive; recipient | recipe
merchandise | things that are for sale | The store sells sports merchandise. | Cửa hàng bán hàng thể thao. | display merchandise; quality merchandise | merchant; merchandiser | -
warehouse | a large building for storing goods | The warehouse is near the port. | Nhà kho ở gần cảng. | warehouse manager; store in a warehouse | - | -
supplier | a company that provides goods | Our supplier raised its prices. | Nhà cung cấp của chúng tôi đã tăng giá. | main supplier; change suppliers | supply; supplies | -
inventory | all the goods a store has | The inventory is updated every night. | Hàng tồn kho được cập nhật mỗi tối. | check inventory; take inventory | - | -
defective | having a fault and not working well | Return the defective part to us. | Hãy trả lại linh kiện bị lỗi cho chúng tôi. | defective product; defective item | defect; defectively | effective
warranty | a written promise to repair a product | The warranty covers all parts. | Bảo hành áp dụng cho mọi linh kiện. | under warranty; extended warranty | warrant | -
discount | a lower price than usual | Students receive a discount on tickets. | Sinh viên được giảm giá vé. | offer a discount; at a discount | discounted | -
exchange | to give one thing and get another | You may exchange the shoes within a week. | Bạn có thể đổi giày trong vòng một tuần. | exchange for; exchange business cards | exchangeable | -
budget | a plan for how money will be spent | We have a small budget for travel. | Chúng tôi có ngân sách nhỏ cho đi lại. | annual budget; over budget | budgetary | -
accountant | a person whose job is to keep money records | The accountant found a mistake. | Kế toán viên phát hiện một sai sót. | hire an accountant | account; accounting | -
expense | money that you spend on something | Rent is our largest expense. | Tiền thuê là chi phí lớn nhất của chúng tôi. | travel expenses; expense report | expensive; expend; expenditure | -
reimburse | to pay back money that someone has spent | We reimburse staff for meals. | Chúng tôi hoàn tiền ăn cho nhân viên. | reimburse someone for | reimbursement | -
profitable | making more money than it costs | It was a profitable year for the company. | Đó là một năm có lãi của công ty. | highly profitable; profitable business | profit; profitably; profitability | -
revenue | the money a company receives | Online sales bring in most of our revenue. | Bán hàng trực tuyến mang lại phần lớn doanh thu. | annual revenue; increase revenue | - | profit
loan | money that you borrow and must pay back | The bank approved the loan. | Ngân hàng đã duyệt khoản vay. | apply for a loan; bank loan | - | -
deposit | money paid first to hold something | The deposit will be returned later. | Tiền đặt cọc sẽ được trả lại sau. | pay a deposit; security deposit | depositor | -
transaction | one act of buying, selling or paying | The transaction takes a few seconds. | Giao dịch mất vài giây. | complete a transaction; cash transaction | transact | -
overdue | not paid or done by the expected time | The library books are overdue. | Sách thư viện đã quá hạn. | overdue payment; long overdue | due | -
estimate | a guess of what something will cost | This is only an estimate. | Đây chỉ là con số ước tính. | cost estimate; rough estimate | estimation; estimated; overestimate | -
audit | an official check of a company's money records | The audit showed no problems. | Cuộc kiểm toán không phát hiện vấn đề gì. | annual audit; tax audit | auditor | -
client | a person who pays for a professional service | The client was pleased with the design. | Khách hàng hài lòng với bản thiết kế. | meet with a client; major client | clientele | customer
contract | a legal agreement between two sides | Read the contract before you sign it. | Hãy đọc hợp đồng trước khi ký. | sign a contract; under contract | contractor; contractual | contact
negotiate | to discuss something in order to agree | We hope to negotiate a better deal. | Chúng tôi hy vọng đàm phán được thỏa thuận tốt hơn. | negotiate a contract; negotiate with | negotiation; negotiator; negotiable | -
merger | the joining of two companies into one | Workers are worried about the merger. | Người lao động lo lắng về việc sáp nhập. | merger between; announce a merger | merge | -
brochure | a thin book with information or advertising | Pick up a free brochure at the desk. | Hãy lấy tập giới thiệu miễn phí ở quầy. | travel brochure; print a brochure | - | -
campaign | a planned set of activities with one goal | The campaign will run for six weeks. | Chiến dịch sẽ kéo dài sáu tuần. | advertising campaign; launch a campaign | campaigner | -
launch | to introduce a new product | They will launch a new phone this fall. | Họ sẽ ra mắt điện thoại mới vào mùa thu. | launch a product; launch party | - | lunch
proposal | a plan offered for others to consider | Her proposal was only two pages long. | Bản đề xuất của cô ấy chỉ dài hai trang. | submit a proposal; reject a proposal | propose; proposed | -
competitor | a company that sells the same kind of thing | The new store is a serious competitor. | Cửa hàng mới là một đối thủ đáng gờm. | main competitor; ahead of competitors | compete; competition; competitive | -
feedback | opinions about how good something is | Your feedback helps us improve. | Ý kiến của bạn giúp chúng tôi cải thiện. | customer feedback; provide feedback | - | -
questionnaire | a list of questions to get information | The questionnaire takes five minutes. | Bảng khảo sát mất năm phút. | fill out a questionnaire | question; questionable | -
expand | to become or make larger | The company wants to expand into Asia. | Công ty muốn mở rộng sang châu Á. | expand a business; expand rapidly | expansion; expansive | expend
reservation | an arrangement to keep a seat or room for you | Do you have a reservation? | Quý khách đã đặt chỗ chưa? | make a reservation; cancel a reservation | reserve; reserved | -
departure | the act of leaving a place | Check in two hours before departure. | Hãy làm thủ tục trước giờ khởi hành hai tiếng. | departure gate; time of departure | depart | arrival
destination | the place someone is going to | Paris is a popular destination. | Paris là điểm đến được ưa chuộng. | final destination; tourist destination | - | -
itinerary | a plan of a trip with dates and places | I will e-mail you the itinerary. | Tôi sẽ gửi lịch trình cho bạn qua email. | travel itinerary; change an itinerary | - | -
luggage | the bags you take on a trip | How much luggage do you have? | Bạn có bao nhiêu hành lý? | carry luggage; piece of luggage | - | -
fare | the money you pay to ride a bus, train or plane | The fare went up last month. | Tiền vé đã tăng tháng trước. | bus fare; one-way fare | - | fair
delay | a time when something happens later than planned | There is a short delay on line 2. | Tuyến số 2 bị chậm một chút. | flight delay; without delay | delayed | -
passenger | a person who rides but does not drive | One passenger left a bag on the bus. | Một hành khách để quên túi trên xe buýt. | airline passenger; passenger seat | - | -
aisle | a space for walking between rows | The milk is in aisle 4. | Sữa ở lối số 4. | aisle seat; block the aisle | - | island
shuttle | a bus that goes back and forth on a short route | Take the shuttle to Terminal 1. | Hãy đi xe đưa đón đến nhà ga số 1. | airport shuttle; shuttle service | - | -
accommodate | to have enough space for people | This bus can accommodate forty people. | Xe này chở được bốn mươi người. | accommodate guests; accommodate a request | accommodation; accommodating | -
cancel | to decide that something will not happen | You can cancel online at any time. | Bạn có thể hủy trực tuyến bất cứ lúc nào. | cancel an order; cancel a flight | cancellation; canceled | postpone
depart | to leave a place at the start of a trip | The bus will depart in five minutes. | Xe buýt sẽ khởi hành sau năm phút. | depart from; depart for | departure | -
arrival | the act of reaching a place | The arrival time is 6:40. | Giờ đến là 6:40. | on arrival; arrival gate | arrive | departure
terminal | a building where trips begin or end | The terminal has many shops. | Nhà ga có nhiều cửa hàng. | airport terminal; bus terminal | terminate | -
platform | the place in a station where you get on a train | Please stand back from the platform edge. | Vui lòng đứng xa mép sân ga. | train platform; platform number | - | -
vacation | time away from work for rest or travel | We took a vacation in July. | Chúng tôi đã đi nghỉ vào tháng Bảy. | on vacation; paid vacation | - | vacancy
commute | to travel between home and work | I commute by bus every day. | Tôi đi làm bằng xe buýt mỗi ngày. | commute to work; long commute | commuter | -
rental | something you pay to use for a short time | The rental must be returned by noon. | Đồ thuê phải trả trước buổi trưa. | car rental; rental agreement | rent; renter | -
passport | a document you need to enter other countries | She renewed her passport last week. | Cô ấy đã gia hạn hộ chiếu tuần trước. | valid passport; show your passport | - | -
suitcase | a case with a handle for carrying clothes | He packed a small suitcase. | Anh ấy xếp một va li nhỏ. | pack a suitcase; heavy suitcase | - | -
route | the way from one place to another | The bus route has changed. | Tuyến xe buýt đã thay đổi. | bus route; alternative route | routing | root
overnight | during or through the night | The package was sent overnight. | Gói hàng được gửi qua đêm. | stay overnight; overnight delivery | night; nightly | -
ferry | a boat that carries people over water | The last ferry leaves at nine. | Chuyến phà cuối rời bến lúc chín giờ. | take a ferry; ferry terminal | - | -
transit | the movement of people or goods | The box was damaged in transit. | Chiếc hộp bị hỏng khi vận chuyển. | public transit; in transit | transition | -
baggage | bags that a traveler takes along | Each passenger may bring one piece of baggage. | Mỗi hành khách được mang một kiện hành lý. | baggage claim; baggage allowance | bag | -
traffic | the cars and trucks moving on a road | We were late because of traffic. | Chúng tôi đến trễ vì kẹt xe. | heavy traffic; traffic jam | - | -
lobby | the large room just inside the entrance of a building | The lobby is being painted. | Sảnh đang được sơn. | hotel lobby; wait in the lobby | - | -
cruise | a holiday trip on a large ship | The cruise lasts seven days. | Chuyến du ngoạn kéo dài bảy ngày. | river cruise; cruise ship | cruiser | -
convenient | easy to use or reach, saving time | Is Tuesday convenient for you? | Thứ Ba có tiện cho bạn không? | convenient location; convenient time | conveniently; convenience; inconvenient | convince
banquet | a large formal dinner | The company holds a banquet every year. | Công ty tổ chức tiệc lớn mỗi năm. | awards banquet; banquet hall | - | -
beverage | any kind of drink | Choose a hot or cold beverage. | Hãy chọn đồ uống nóng hoặc lạnh. | alcoholic beverage; food and beverage | - | -
cafeteria | a restaurant where people serve themselves | The cafeteria closes at three. | Nhà ăn đóng cửa lúc ba giờ. | company cafeteria; school cafeteria | - | -
cater | to provide food for an event | We cater weddings and office parties. | Chúng tôi phục vụ đồ ăn cho đám cưới và tiệc công ty. | cater an event; cater to | caterer; catering | -
chef | the main cook in a restaurant | The chef trained in France. | Bếp trưởng được đào tạo ở Pháp. | head chef; assistant chef | - | chief
complimentary | given without charge | We offer complimentary coffee. | Chúng tôi phục vụ cà phê miễn phí. | complimentary breakfast; complimentary ticket | compliment | complementary
ingredient | one of the foods used to make a dish | The main ingredient is rice. | Nguyên liệu chính là gạo. | fresh ingredients; key ingredient | - | -
refreshments | light food and drinks at an event | Please enjoy the refreshments in the hall. | Mời quý vị dùng đồ ăn nhẹ ở sảnh. | light refreshments; serve refreshments | refresh; refreshing | -
vegetarian | containing no meat, or eating no meat | The vegetarian menu is on the back. | Thực đơn chay ở mặt sau. | vegetarian dish; vegetarian meal | vegetable | -
dine | to eat dinner, often in a formal way | Guests can dine on the terrace. | Khách có thể dùng bữa ngoài sân. | dine out; dine with | diner; dining; dinner | -
recipe | instructions for cooking a dish | Follow the recipe step by step. | Hãy làm theo công thức từng bước. | recipe for; secret recipe | - | receipt
server | a person who brings food to your table | Ask your server for the dessert menu. | Hãy hỏi người phục vụ thực đơn tráng miệng. | friendly server; computer server | serve; service | -
appointment | an arranged time to see someone | Call the office to make an appointment. | Hãy gọi văn phòng để hẹn lịch. | make an appointment; miss an appointment | appoint | -
clinic | a place where people get medical care | The clinic is next to the pharmacy. | Phòng khám ở cạnh nhà thuốc. | dental clinic; local clinic | clinical; clinician | -
prescription | a doctor's written order for medicine | You need a prescription for this drug. | Bạn cần có đơn thuốc để mua thuốc này. | fill a prescription; write a prescription | prescribe | subscription
patient | a person who is getting medical care | The patient is resting now. | Bệnh nhân đang nghỉ ngơi. | see a patient; patient records | patience; patiently | -
insurance | an agreement that pays you if something bad happens | Our insurance covers fire damage. | Bảo hiểm của chúng tôi chi trả thiệt hại do cháy. | health insurance; insurance company | insure; insurer; insured | assurance
medication | a drug used to treat an illness | Take the medication with food. | Hãy uống thuốc cùng thức ăn. | take medication; pain medication | medicine; medical; medicate | -
symptom | a sign that someone is ill | A cough is a common symptom of a cold. | Ho là triệu chứng thường gặp của cảm lạnh. | common symptom; symptom of | symptomatic | -
treatment | medical care for an illness or injury | He is getting treatment for his back. | Anh ấy đang điều trị lưng. | receive treatment; treatment for | treat; treatable | -
fitness | the state of being strong and healthy | Walking improves your fitness. | Đi bộ giúp cải thiện thể lực. | fitness center; physical fitness | fit; unfit | -
injury | harm done to the body | The player has a knee injury. | Cầu thủ bị chấn thương đầu gối. | serious injury; prevent injury | injure; injured | -
recover | to get well again | It took her a month to recover. | Cô ấy mất một tháng để hồi phục. | recover from; fully recover | recovery | cover
physician | a medical doctor | The physician checked his heart. | Bác sĩ đã kiểm tra tim của ông ấy. | family physician; consult a physician | - | physicist
tenant | a person who pays to live in or use a building | The new tenant moves in on Sunday. | Người thuê mới dọn vào hôm Chủ nhật. | new tenant; tenant agreement | tenancy | -
lease | a contract to use a building or car for some time | We signed a two-year lease. | Chúng tôi đã ký hợp đồng thuê hai năm. | sign a lease; renew a lease | leaseholder | release
renovate | to repair and improve an old building | They plan to renovate the kitchen. | Họ dự định sửa sang nhà bếp. | renovate a building; newly renovated | renovation; renovated | innovate
maintenance | work done to keep something in good condition | The pool is closed for maintenance. | Hồ bơi đóng cửa để bảo trì. | regular maintenance; maintenance crew | maintain | -
elevator | a machine that carries people between floors | The elevator is out of order. | Thang máy bị hỏng. | take the elevator; elevator button | elevate; elevation | escalator
utility | a service such as electricity or water | The utility company sent a bill. | Công ty điện nước đã gửi hóa đơn. | utility bill; public utility | utilize; utilization | -
spacious | having a lot of room | The new office is bright and spacious. | Văn phòng mới sáng và rộng rãi. | spacious room; spacious apartment | space; spaciousness | -
plumber | a person who repairs water pipes | Call a plumber if the pipe breaks. | Hãy gọi thợ ống nước nếu ống bị vỡ. | call a plumber | plumbing | -
leak | a hole that lets water or gas out | The technician fixed a gas leak. | Kỹ thuật viên đã sửa chỗ rò khí. | water leak; repair a leak | leaky; leakage | lick
appliance | a machine used in the home | Turn off each appliance before you leave. | Hãy tắt từng thiết bị trước khi đi. | kitchen appliance; electrical appliance | - | application
occupancy | the act of living in or using a building or room | The maximum occupancy is fifty people. | Sức chứa tối đa là năm mươi người. | maximum occupancy; occupancy rate | occupy; occupant; occupied | -
contractor | a person or company hired to do building work | The contractor finished ahead of time. | Nhà thầu đã hoàn thành trước hạn. | building contractor; hire a contractor | contract | -
equipment | the tools or machines needed for a job | Turn off the equipment at night. | Hãy tắt thiết bị vào ban đêm. | office equipment; piece of equipment | equip; equipped | -
machinery | large machines, especially in a factory | The machinery is checked every month. | Máy móc được kiểm tra mỗi tháng. | heavy machinery; operate machinery | machine; machinist | -
inspect | to look at something carefully to check it | Officials will inspect the building today. | Hôm nay các quan chức sẽ kiểm tra tòa nhà. | inspect a factory; inspect for damage | inspection; inspector | expect
defect | a fault in the way something is made | A small defect can stop the machine. | Một lỗi nhỏ có thể làm máy dừng. | product defect; repair a defect | defective | -
assemble | to put the parts of something together | It takes an hour to assemble the shelf. | Mất một tiếng để lắp cái kệ. | assemble furniture; easy to assemble | assembly; assembler | resemble
technician | a person who repairs or works with machines | The technician will arrive at ten. | Kỹ thuật viên sẽ đến lúc mười giờ. | lab technician; computer technician | technical; technique; technically | -
install | to put a machine or program in place for use | We will install new lights on Friday. | Chúng tôi sẽ lắp đèn mới vào thứ Sáu. | install software; install equipment | installation; installer; installed | -
upgrade | a change to a newer or better version | The upgrade is free for members. | Nâng cấp miễn phí cho thành viên. | software upgrade; free upgrade | upgraded | -
manual | a book that tells you how to use something | The manual is available online. | Sách hướng dẫn có trên mạng. | user manual; training manual | manually | -
password | a secret word used to open an account | I forgot my password again. | Tôi lại quên mật khẩu rồi. | reset a password; strong password | - | -
specification | an exact detail of how something must be made | Each specification is listed on page 3. | Từng thông số được ghi ở trang 3. | product specifications; meet specifications | specify; specific; specifically | -
efficiently | in a way that wastes no time or energy | The team works quickly and efficiently. | Nhóm làm việc nhanh và hiệu quả. | work efficiently; run efficiently | efficient; efficiency; inefficient | effectively
exhibition | a public show of art or products | The exhibition opens next Friday. | Triển lãm mở cửa thứ Sáu tới. | art exhibition; hold an exhibition | exhibit; exhibitor | -
admission | permission to enter, or its price | Admission includes a guided tour. | Vé vào cửa đã gồm hướng dẫn tham quan. | free admission; admission fee | admit; admittance | -
venue | the place where an event happens | We need a larger venue for the show. | Chúng tôi cần một địa điểm rộng hơn cho buổi diễn. | event venue; choose a venue | - | menu
attendee | a person who goes to an event | One attendee asked about parking. | Một người tham dự đã hỏi về chỗ đỗ xe. | conference attendee | attend; attendance; attendant | attendant
register | to put your name on an official list | Please register before May 1. | Vui lòng đăng ký trước ngày 1 tháng Năm. | register for; register online | registration; registered | -
workshop | a class where people learn by doing | The workshop is limited to twelve people. | Buổi thực hành giới hạn mười hai người. | attend a workshop; training workshop | - | -
presenter | a person who gives a talk | Each presenter has twenty minutes. | Mỗi người thuyết trình có hai mươi phút. | guest presenter | present; presentation | -
audience | the people who watch or listen to a show | The audience was very quiet. | Khán giả rất im lặng. | large audience; target audience | - | -
performance | a show, or how well someone does a job | Sales performance improved this year. | Kết quả bán hàng năm nay đã tốt hơn. | live performance; performance review | perform; performer | -
donation | money or goods given to help others | She made a donation to the hospital. | Cô ấy đã quyên góp cho bệnh viện. | make a donation; generous donation | donate; donor | -
subscribe | to pay regularly to receive something | Thousands of people subscribe to the magazine. | Hàng nghìn người đặt mua tạp chí này. | subscribe to | subscription; subscriber | describe
award | a prize for doing something well | The award was given to a young designer. | Giải thưởng được trao cho một nhà thiết kế trẻ. | win an award; award ceremony | awarded | reward
`;

type Details = {
  definition: string; example: { en: string; vi: string };
  collocations: string[]; family: string[]; confusedWith: string[];
};

const list = (cell: string) => (cell === "-" ? [] : cell.split(";").map((c) => c.trim()).filter(Boolean));

export const details = new Map<string, Details>(LINES.trim().split("\n").map((line) => {
  const cells = line.split("|").map((c) => c.trim());
  if (cells.length !== 7 || cells.some((c) => !c)) throw new Error(`Dòng chi tiết từ vựng sai: ${line}`);
  const [word, definition, en, vi, collocations, family, confused] = cells;
  return [word, { definition, example: { en, vi }, collocations: list(collocations), family: list(family), confusedWith: list(confused) }];
}));
