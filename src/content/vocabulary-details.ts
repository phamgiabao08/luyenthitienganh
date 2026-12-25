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
candidate | a person who is being considered for a job | The best candidate had ten years of experience. | Ứng viên giỏi nhất có mười năm kinh nghiệm. | job candidate; qualified candidate | candidacy | -
salary | the fixed money a worker is paid each month or year | Her salary went up by five percent. | Lương của cô ấy tăng năm phần trăm. | annual salary; starting salary | salaried | celery
payroll | the list of workers and the money each one is paid | Questions about payroll go to Ms. Tran. | Câu hỏi về bảng lương xin gửi cô Tran. | on the payroll; payroll department | - | -
employee | a person who works for a company | One employee was absent today. | Hôm nay có một nhân viên vắng mặt. | full-time employee; new employee | employ; employer; employment | employer
retire | to stop working because of age | Many people retire at sixty-five. | Nhiều người nghỉ hưu ở tuổi sáu mươi lăm. | retire from; retire early | retirement; retired; retiree | resign
pension | money paid regularly to someone who no longer works | Her pension starts in June. | Lương hưu của bà ấy bắt đầu từ tháng Sáu. | pension plan; receive a pension | pensioner | -
qualification | a skill or type of experience that makes someone right for a job | A driver's license is a basic qualification for the job. | Bằng lái xe là yêu cầu cơ bản của công việc. | professional qualification | qualify; qualified; unqualified | -
internship | a period of training at a company for a student | She found an internship at a bank. | Cô ấy tìm được chỗ thực tập ở ngân hàng. | summer internship; paid internship | intern | -
purchase | to buy something | We plan to purchase a new van. | Chúng tôi dự định mua xe tải nhỏ mới. | purchase online; purchase order | purchaser; purchasing | -
package | a box or bag that is sent or delivered | Please sign for the package. | Vui lòng ký nhận bưu kiện. | send a package; package tour | packaging; pack | -
retailer | a business that sells goods directly to the public | The retailer opened four new stores. | Nhà bán lẻ đã mở bốn cửa hàng mới. | online retailer; major retailer | retail | -
catalog | a book or list of goods you can buy | You will find the price in the catalog. | Bạn sẽ thấy giá trong danh mục. | online catalog; product catalog | - | -
item | one thing in a list or group of things | Each item has a price tag. | Mỗi món hàng đều có nhãn giá. | sale item; item number | itemize; itemized | -
delivery | the act of bringing goods to a place | We offer free delivery on large orders. | Chúng tôi giao hàng miễn phí cho đơn lớn. | free delivery; delivery date | deliver | -
coupon | a piece of paper that lets you pay less | The coupon expires on Friday. | Phiếu giảm giá hết hạn vào thứ Sáu. | discount coupon; use a coupon | - | -
stock | goods that a store has ready to sell | The blue shirts are out of stock. | Áo sơ mi xanh đã hết hàng. | in stock; out of stock | - | -
tax | money that people must pay to the government | The new tax starts in January. | Thuế mới áp dụng từ tháng Một. | income tax; sales tax | taxation; taxable | -
payment | an amount of money that is paid | Your payment is due today. | Hôm nay là hạn thanh toán của bạn. | make a payment; monthly payment | pay; payable; payer | -
account | an arrangement with a bank to keep your money there | The money is in my account. | Tiền đã vào tài khoản của tôi. | bank account; open an account | accountant; accounting | amount
profit | money a business keeps after paying its costs | Profit fell in the second quarter. | Lợi nhuận giảm trong quý hai. | make a profit; net profit | profitable; profitability | revenue
investment | money put into something to earn more money | They made a large investment in the plant. | Họ đầu tư lớn vào nhà máy. | make an investment; safe investment | invest; investor | -
currency | the money used in a country | The local currency is the peso. | Tiền tệ địa phương là đồng peso. | foreign currency; currency exchange | - | current
fee | money paid for a service | The entrance fee is ten dollars. | Phí vào cửa là mười đô la. | membership fee; late fee | - | fare
withdraw | to take money out of a bank | You can withdraw cash at any machine. | Bạn có thể rút tiền ở bất kỳ máy nào. | withdraw cash; withdraw from | withdrawal | -
customer | a person who buys things from a store | Each customer receives a free bag. | Mỗi khách hàng được tặng một cái túi. | customer service; regular customer | custom | client
advertisement | a notice or short film that tries to sell something | The advertisement will appear on Sunday. | Quảng cáo sẽ xuất hiện vào Chủ nhật. | job advertisement; place an advertisement | advertise; advertiser; advertising | -
agreement | an arrangement that two sides accept | They signed the agreement last week. | Họ đã ký thỏa thuận tuần trước. | sign an agreement; reach an agreement | agree; agreeable; disagree | -
survey | a set of questions asked to many people | More than half of the staff answered the survey. | Hơn nửa số nhân viên đã trả lời khảo sát. | conduct a survey; survey results | surveyor | -
strategy | a careful plan for reaching a goal | The strategy worked well in Europe. | Chiến lược này hiệu quả ở châu Âu. | marketing strategy; business strategy | strategic; strategically | -
brand | a type of product made by one company | Which brand of tea do you prefer? | Bạn thích nhãn hiệu trà nào? | brand name; leading brand | branded; branding | -
franchise | the right to run a store under a company's name | It costs a lot to open a franchise. | Mở cửa hàng nhượng quyền tốn nhiều tiền. | open a franchise; fast-food franchise | franchisee | -
partnership | a relationship in which two companies work together | The partnership helped both companies grow. | Quan hệ hợp tác giúp cả hai công ty phát triển. | in partnership with; business partnership | partner | -
menu | a list of the food a restaurant serves | The menu changes every week. | Thực đơn thay đổi mỗi tuần. | on the menu; lunch menu | - | -
appetizer | a small dish eaten before the main meal | Would you like an appetizer first? | Quý khách có dùng món khai vị trước không? | order an appetizer | appetite; appetizing | -
dessert | sweet food eaten at the end of a meal | We had fruit for dessert. | Chúng tôi ăn trái cây tráng miệng. | for dessert; dessert menu | - | desert
buffet | a meal where people take food from a long table | The lunch buffet costs fifteen dollars. | Bữa trưa tự chọn giá mười lăm đô la. | breakfast buffet; buffet table | - | -
portion | the amount of food served to one person | I would like a small portion, please. | Cho tôi một phần nhỏ thôi. | large portion; portion of | - | -
waiter | a man who serves food in a restaurant | Ask the waiter for the bill. | Hãy nhờ người phục vụ tính tiền. | head waiter | wait; waitress | -
snack | a small amount of food eaten between meals | I usually have a snack at three. | Tôi thường ăn vặt lúc ba giờ. | light snack; snack bar | - | -
delicious | having a very good taste | They serve delicious bread here. | Ở đây có bánh mì ngon. | delicious meal; taste delicious | deliciously | -
pharmacy | a store where medicine is sold | Is there a pharmacy near here? | Gần đây có nhà thuốc không? | local pharmacy; go to the pharmacy | pharmacist | -
surgery | medical treatment in which a doctor cuts the body | He is resting after surgery. | Anh ấy đang nghỉ ngơi sau phẫu thuật. | have surgery; heart surgery | surgeon; surgical | -
checkup | a general examination by a doctor or dentist | I have a dental checkup at nine. | Tôi có hẹn khám răng lúc chín giờ. | annual checkup; dental checkup | check | -
nutrition | the food your body needs to be healthy | The label gives nutrition information. | Nhãn có ghi thông tin dinh dưỡng. | nutrition facts; proper nutrition | nutritious; nutritionist; nutrient | -
vaccine | a substance that protects people from a disease | The clinic ran out of the flu vaccine. | Phòng khám đã hết vắc xin cúm. | flu vaccine; receive a vaccine | vaccinate; vaccination | -
allergy | a condition that makes you ill when you eat or touch something | She has an allergy to nuts. | Cô ấy bị dị ứng các loại hạt. | food allergy; allergy to | allergic | -
emergency | a sudden and dangerous situation | Call this number in case of emergency. | Hãy gọi số này khi có trường hợp khẩn cấp. | emergency exit; emergency room | emergent | -
diagnose | to find out what illness someone has | It can take time to diagnose this disease. | Có thể mất thời gian để chẩn đoán bệnh này. | diagnose with; diagnose a problem | diagnosis; diagnostic | -
apartment | a set of rooms to live in, inside a larger building | Our apartment is on the top floor. | Căn hộ của chúng tôi ở tầng trên cùng. | rent an apartment; apartment building | - | department
rent | money paid regularly to live in a place | The landlord raised the rent. | Chủ nhà đã tăng tiền thuê. | pay the rent; monthly rent | rental; renter | -
landlord | a person who owns a building and lets others live there for money | Call the landlord about the broken window. | Hãy gọi chủ nhà về cửa sổ bị vỡ. | contact the landlord | - | -
garage | a place where cars are kept or repaired | My car is in the garage. | Xe của tôi ở trong nhà để xe. | parking garage; garage door | - | -
hallway | a long narrow space with doors to rooms | Do not leave boxes in the hallway. | Đừng để thùng đồ ở hành lang. | down the hallway; narrow hallway | hall | highway
furniture | things such as tables, chairs and beds | We bought new furniture for the office. | Chúng tôi mua đồ nội thất mới cho văn phòng. | office furniture; piece of furniture | furnish; furnished | -
construction | the work of building houses, roads or bridges | The road is closed for construction. | Con đường đóng để thi công. | under construction; construction site | construct; constructive; constructor | -
repair | to fix something that is broken | Can you repair my watch? | Bạn sửa đồng hồ của tôi được không? | repair a car; repair shop | repairable | -
factory | a building where goods are made in large numbers | About 300 people work at the factory. | Khoảng 300 người làm việc ở nhà máy. | factory worker; car factory | - | -
assembly | the process of putting parts together | The assembly takes about an hour. | Việc lắp ráp mất khoảng một tiếng. | assembly line; assembly instructions | assemble; assembler | -
software | programs that tell a computer what to do | Please update the software tonight. | Vui lòng cập nhật phần mềm tối nay. | install software; software update | - | hardware
device | a small machine made for a particular purpose | This device measures heat. | Thiết bị này đo nhiệt độ. | mobile device; electronic device | - | advice
electronic | using small parts that control electricity, as computers do | An electronic ticket will be sent to you. | Vé điện tử sẽ được gửi cho bạn. | electronic mail; electronic equipment | electronics; electronically | electric
quality | how good or bad something is | We never change the quality of our food. | Chúng tôi không bao giờ thay đổi chất lượng món ăn. | high quality; quality control | qualitative | quantity
laboratory | a room where scientists do tests | Food is not allowed in the laboratory. | Không được mang đồ ăn vào phòng thí nghiệm. | research laboratory; laboratory test | - | -
operate | to use and control a machine | It takes two people to operate the crane. | Cần hai người để vận hành cần cẩu. | operate a machine; operate a business | operation; operator; operational | -
ticket | a piece of paper that lets you enter or travel | Keep your ticket until the end of the trip. | Hãy giữ vé đến hết chuyến đi. | buy a ticket; ticket office | - | -
museum | a building where art or old things are shown | We visited the science museum. | Chúng tôi đã tham quan bảo tàng khoa học. | art museum; museum guide | - | -
stage | the raised floor where actors or singers perform | The lights above the stage are new. | Đèn phía trên sân khấu là đèn mới. | on stage; stage lights | staging | -
rehearsal | a practice before a show | Everyone must attend the rehearsal. | Mọi người phải có mặt ở buổi diễn tập. | dress rehearsal; attend a rehearsal | rehearse | -
celebrate | to do something special for a happy event | They will celebrate with a big party. | Họ sẽ ăn mừng bằng một bữa tiệc lớn. | celebrate an anniversary; celebrate success | celebration; celebratory | -
invitation | a request to come to an event | The invitation says seven o'clock. | Thiệp mời ghi bảy giờ. | send an invitation; accept an invitation | invite; inviting | -
host | to provide the place and services for an event | The company will host a dinner for its clients. | Công ty sẽ tổ chức bữa tối cho khách hàng. | host an event; host a party | hostess | -
speech | a talk given to a group of people | His speech lasted ten minutes. | Bài phát biểu của ông ấy kéo dài mười phút. | give a speech; opening speech | speak; speaker | -
read | to look at words and understand them | Please read the notice before you sign. | Vui lòng đọc thông báo trước khi ký. | read a book; read aloud | reader; reading | -
write | to put words on paper or a screen | Did you write the address down? | Bạn đã viết địa chỉ xuống chưa? | write a letter; write down | writer; writing; written | -
ask | to say something because you want information | May I ask a question? | Tôi hỏi một câu được không? | ask a question; ask for help | - | -
answer | to reply to a question or a call | Nobody could answer the question. | Không ai trả lời được câu hỏi. | answer the phone; answer a question | - | -
carry | to hold something and take it somewhere | I can carry that bag for you. | Tôi có thể xách túi đó giúp bạn. | carry a bag; carry out | carrier | -
sit | to rest on a chair or seat | Please sit down and wait. | Mời ngồi và chờ một lát. | sit down; sit at a table | - | seat
stand | to be on your feet | Some passengers had to stand on the bus. | Vài hành khách phải đứng trên xe buýt. | stand up; stand in line | standing | -
look | to turn your eyes toward something | They look at the menu together. | Họ cùng nhau nhìn thực đơn. | look at; look for | - | see
often | many times | How often do you travel for work? | Bạn đi công tác thường xuyên thế nào? | how often; very often | - | -
now | at this moment | I am leaving now. | Bây giờ tôi đi đây. | right now; from now on | - | -
soon | in a short time from the present | I hope to see you soon. | Tôi mong sớm gặp bạn. | as soon as; very soon | sooner | early
again | one more time | Can you say that again? | Bạn nói lại lần nữa được không? | once again; try again | - | against
weekend | Saturday and Sunday | The museum is free every weekend. | Bảo tàng miễn phí mỗi cuối tuần. | on the weekend; last weekend | week; weekly | weekday
morning | the early part of the day, before noon | The meeting is on Monday morning. | Cuộc họp vào sáng thứ Hai. | in the morning; good morning | - | -
hour | a period of sixty minutes | We waited for an hour. | Chúng tôi đã đợi một tiếng. | half an hour; business hours | hourly | our
recently | not long ago | The road was recently repaired. | Con đường mới được sửa gần đây. | until recently; more recently | recent | -
above | in a higher place than | The shelf above the desk is full. | Cái kệ phía trên bàn đã đầy. | above the door; above average | - | over
below | in a lower place than | The temperature fell below zero. | Nhiệt độ xuống dưới không độ. | below zero; the floor below | - | -
inside | in or into a place or container | Please wait inside the office. | Vui lòng đợi bên trong văn phòng. | inside the box; look inside | - | -
outside | not in a building or room | There is a bench outside the shop. | Có một cái ghế dài bên ngoài cửa hàng. | outside the building; go outside | outsider | -
front | the part that faces forward | Please sign on the front of the card. | Vui lòng ký ở mặt trước của thẻ. | in front of; front desk | - | -
building | a structure with walls and a roof | The building has twelve floors. | Tòa nhà có mười hai tầng. | office building; apartment building | build; builder | -
window | an opening in a wall with glass in it | Please close the window. | Vui lòng đóng cửa sổ. | open the window; window seat | - | -
bridge | something built so that people can cross a river or road | The new bridge opens in June. | Cây cầu mới thông xe vào tháng Sáu. | cross a bridge; under the bridge | - | -
empty | with nothing or no one in it | The room was empty when we arrived. | Căn phòng trống khi chúng tôi đến. | empty seat; empty box | emptiness | -
full | holding as much or as many as possible | The glass is full of water. | Cái ly đầy nước. | full of; full name | fully; fill | -
heavy | weighing a lot | Be careful, the door is heavy. | Cẩn thận, cánh cửa nặng đấy. | heavy box; heavy traffic | heavily | -
quiet | making little or no noise | Please be quiet during the test. | Vui lòng giữ yên lặng trong lúc kiểm tra. | quiet room; keep quiet | quietly | quite
tall | having great height | He is tall and has short hair. | Anh ấy cao và tóc ngắn. | tall building; how tall | - | high
bright | full of light | The bright lights hurt my eyes. | Đèn sáng quá làm tôi chói mắt. | bright color; bright light | brightly; brightness | -
warm | a little hot, in a pleasant way | Bring a warm coat. | Hãy mang theo áo khoác ấm. | warm weather; keep warm | warmly; warmth | -
correct | with no mistakes | All of her answers were correct. | Mọi câu trả lời của cô ấy đều đúng. | correct answer; correct address | correctly; correction; incorrect | collect
recruit | to find new people to join a company | It is hard to recruit good drivers. | Khó tuyển được tài xế giỏi. | recruit staff; recruit volunteers | recruitment; recruiter | -
seminar | a class or meeting where a small group studies a subject | About thirty people attended the seminar. | Khoảng ba mươi người dự hội thảo. | attend a seminar; training seminar | - | -
instructor | a person who teaches a skill | Our instructor has taught here for ten years. | Người hướng dẫn của chúng tôi đã dạy ở đây mười năm. | driving instructor; fitness instructor | instruct; instruction; instructive | -
shift | a period of work in a factory, hospital or store | She works the night shift. | Cô ấy làm ca đêm. | night shift; work a shift | - | -
benefit | something good that you get, such as insurance from a job | Every full-time worker receives this benefit. | Mọi nhân viên toàn thời gian đều được hưởng phúc lợi này. | employee benefits; benefit from | beneficial; beneficiary | profit
colleague | a person you work with | A colleague will take my place this week. | Một đồng nghiệp sẽ thay tôi tuần này. | former colleague; senior colleague | - | college
absence | the state of not being present | Mr. Hill led the meeting in her absence. | Ông Hill chủ trì cuộc họp khi cô ấy vắng mặt. | in the absence of; leave of absence | absent; absentee | -
evaluate | to decide how good something is | We need to evaluate the new system. | Chúng ta cần đánh giá hệ thống mới. | evaluate performance; evaluate a plan | evaluation; evaluator | -
expertise | special knowledge or skill | We need someone with expertise in design. | Chúng tôi cần người có chuyên môn về thiết kế. | area of expertise; technical expertise | expert; expertly | -
reference | a letter about your skills written by someone who knows you | Each applicant must provide a reference. | Mỗi ứng viên phải nộp một thư giới thiệu. | letter of reference; reference number | refer; referral | preference
label | a small piece of paper on a product that gives information | Read the label before you wash the shirt. | Hãy đọc nhãn trước khi giặt áo. | price label; warning label | labeled | -
cart | a basket on wheels that you push in a store | Return the cart when you are done. | Hãy trả xe đẩy khi dùng xong. | shopping cart; push a cart | - | card
cashier | a person who takes money from customers | The cashier gave me the wrong change. | Thu ngân thối nhầm tiền cho tôi. | pay the cashier; store cashier | cash | -
bargain | something sold for less than its usual price | You can find a bargain at the street market. | Bạn có thể tìm được món hời ở chợ đường phố. | bargain price; find a bargain | bargaining | -
voucher | a ticket that can be used in place of money | This voucher is worth twenty dollars. | Phiếu này trị giá hai mươi đô la. | gift voucher; travel voucher | - | -
grocery | food and other things for the home | He carried two grocery bags. | Anh ấy xách hai túi thực phẩm. | grocery store; grocery list | groceries; grocer | -
replace | to put a new thing where an old one was | It is time to replace the carpet. | Đã đến lúc thay thảm. | replace a part; replace with | replacement; replaceable | -
quantity | how much or how many there is | We bought a large quantity of paper. | Chúng tôi mua một số lượng lớn giấy. | large quantity; in quantity | - | quality
ship | to send goods to a customer | Can you ship this package today? | Hôm nay bạn gửi gói hàng này được không? | ship an order; ship overseas | shipment; shipping | -
affordable | not costing too much for most people | It is hard to find affordable housing here. | Khó tìm nhà ở giá phải chăng ở đây. | affordable price; affordable housing | afford; affordability | -
balance | the amount of money left in a bank account | The balance is shown at the bottom of the page. | Số dư được ghi ở cuối trang. | account balance; check your balance | balanced | -
debt | money that you owe | He wants to pay his debt by June. | Anh ấy muốn trả nợ trước tháng Sáu. | in debt; pay off a debt | debtor | -
income | money that a person earns | Most of their income comes from the farm. | Phần lớn thu nhập của họ đến từ nông trại. | annual income; income tax | - | outcome
financial | about money | We need financial advice. | Chúng tôi cần tư vấn tài chính. | financial report; financial problem | finance; financially | -
statement | a printed list of the money going in and out of an account | The statement shows every payment. | Bản sao kê ghi mọi khoản thanh toán. | bank statement; make a statement | state | -
wage | money paid for each hour or day of work | Workers asked for a higher wage. | Công nhân yêu cầu tiền công cao hơn. | hourly wage; minimum wage | - | salary
bill | a piece of paper that says how much you must pay | Could we have the bill, please? | Cho chúng tôi xin hóa đơn. | pay a bill; phone bill | billing | -
credit | a way of buying now and paying later | They bought the car on credit. | Họ mua xe trả góp. | credit card; on credit | creditor; creditable | -
interest | extra money paid on money that is borrowed or saved | The interest on the loan is high. | Tiền lãi của khoản vay cao. | interest rate; pay interest | interested; interesting | -
afford | to have enough money to buy something | Many families cannot afford this school. | Nhiều gia đình không đủ tiền cho con học trường này. | can afford; afford to buy | affordable; affordability | effort
market | the people who want to buy a certain product | They hope to enter the Asian market. | Họ hy vọng thâm nhập thị trường châu Á. | stock market; on the market | marketing; marketable | -
consumer | a person who buys and uses goods | The law protects the consumer. | Luật này bảo vệ người tiêu dùng. | consumer goods; consumer demand | consume; consumption | customer
trend | the general direction in which things are changing | Working from home is a growing trend. | Làm việc tại nhà là xu hướng đang tăng. | current trend; market trend | trendy | -
release | to make something available to the public | The studio plans to release the film in May. | Hãng phim dự định phát hành phim vào tháng Năm. | release a product; press release | - | relieve
annual | happening once every year | The annual picnic is on Saturday. | Buổi dã ngoại hằng năm vào thứ Bảy. | annual meeting; annual report | annually | manual
deal | a business arrangement | It was a good deal for both sides. | Đó là thỏa thuận có lợi cho cả hai bên. | make a deal; close a deal | dealer | -
branch | one of the local offices of a company | Visit the branch nearest to you. | Hãy đến chi nhánh gần bạn nhất. | branch manager; local branch | - | brunch
distribute | to give things out to many people or places | We distribute our products in ten countries. | Chúng tôi phân phối sản phẩm ở mười nước. | distribute to; distribute copies | distribution; distributor | contribute
sponsor | to pay for an event in return for advertising | We are looking for a company to sponsor the event. | Chúng tôi đang tìm công ty tài trợ sự kiện. | sponsor an event; sponsor a team | sponsorship | -
innovative | new, original and clever | It is an innovative way to save water. | Đó là cách tiết kiệm nước sáng tạo. | innovative product; innovative idea | innovate; innovation; innovator | -
flavor | the taste of a food or drink | Lemon adds flavor to the fish. | Chanh làm tăng hương vị cho món cá. | rich flavor; add flavor | flavorful; flavored | favor
kitchen | a room where food is prepared | The kitchen is next to the dining room. | Nhà bếp ở cạnh phòng ăn. | kitchen staff; in the kitchen | - | chicken
serve | to give food or drink to someone | They serve coffee after dinner. | Họ phục vụ cà phê sau bữa tối. | serve food; serve customers | server; service; serving | -
tip | extra money given to a waiter or driver | A tip is not included in the price. | Giá chưa gồm tiền boa. | leave a tip; give a tip | - | -
recommend | to say that something is good and worth trying | I recommend the fish. | Tôi gợi ý món cá. | highly recommend; recommend doing | recommendation | -
order | to ask for food or goods | I would like to order a sandwich. | Tôi muốn gọi một bánh kẹp. | order online; order food | - | -
salad | a cold dish of raw vegetables | I will have a salad and some water. | Cho tôi một món rau trộn và nước. | fruit salad; green salad | - | -
meal | food eaten at one time, such as lunch | The price includes one meal a day. | Giá đã gồm một bữa ăn mỗi ngày. | hot meal; skip a meal | - | -
bake | to cook in an oven | Bake the cake for thirty minutes. | Nướng bánh trong ba mươi phút. | bake bread; bake a cake | baker; bakery; baked | -
taste | to have a certain flavor | Does it taste too sweet? | Nó có ngọt quá không? | taste good; taste like | tasty; tasteful | test
exercise | to move your body to stay strong and well | Many employees exercise during lunch. | Nhiều nhân viên tập thể dục vào giờ trưa. | exercise regularly; exercise outdoors | - | -
medicine | something you take when you are ill to get better | Keep all medicine away from children. | Để mọi loại thuốc xa tầm tay trẻ em. | take medicine; cough medicine | medical; medication; medicinal | -
dentist | a doctor who takes care of teeth | The dentist said my teeth were fine. | Nha sĩ nói răng tôi tốt. | see a dentist; go to the dentist | dental; dentistry | -
disease | an illness that affects people, animals or plants | The disease spreads quickly. | Căn bệnh lây lan nhanh. | heart disease; prevent disease | - | -
nurse | a person trained to care for people who are ill | Ask the nurse for some water. | Hãy xin y tá ít nước. | head nurse; school nurse | nursing; nursery | -
pain | the feeling you have when part of your body hurts | The pain went away after an hour. | Cơn đau hết sau một tiếng. | back pain; in pain | painful; painless; painfully | -
diet | the food that a person usually eats | You need more fruit in your diet. | Bạn cần thêm trái cây trong chế độ ăn. | balanced diet; on a diet | dietary; dietitian | -
examine | to look at someone or something carefully | Experts will examine the painting. | Các chuyên gia sẽ xem xét kỹ bức tranh. | examine a patient; examine closely | examination; examiner; exam | -
prevent | to stop something from happening | This lid will prevent accidents. | Cái nắp này giúp ngăn ngừa tai nạn. | prevent from; prevent disease | prevention; preventive | -
healthy | good for your body, or not ill | She eats well and stays healthy. | Cô ấy ăn uống tốt và luôn khỏe mạnh. | healthy food; stay healthy | health; healthily; unhealthy | -
electrician | a person who puts in and repairs wires and lights | Call an electrician to fix the switch. | Hãy gọi thợ điện sửa công tắc. | call an electrician; licensed electrician | electric; electrical; electricity | -
neighborhood | an area of a town where people live | There are many cafés in this neighborhood. | Khu này có nhiều quán cà phê. | quiet neighborhood; in the neighborhood | neighbor; neighboring | -
property | land or buildings that someone owns | He sold the property last spring. | Ông ấy đã bán bất động sản đó mùa xuân năm ngoái. | private property; property manager | - | properly
closet | a small room or space for keeping clothes | The bedroom has a large closet. | Phòng ngủ có tủ âm tường lớn. | walk-in closet; storage closet | - | closed
drawer | a box in a desk that slides in and out | Please close the drawer. | Vui lòng đóng ngăn kéo. | desk drawer; bottom drawer | draw | -
architect | a person who designs houses and other structures | A famous architect designed the library. | Một kiến trúc sư nổi tiếng đã thiết kế thư viện. | hire an architect; landscape architect | architecture; architectural | -
garden | a piece of land where flowers or vegetables are grown | The hotel has a beautiful garden. | Khách sạn có khu vườn đẹp. | flower garden; in the garden | gardener; gardening | -
entrance | the door or gate where you go in | Meet me at the entrance at noon. | Gặp tôi ở lối vào lúc trưa nhé. | main entrance; entrance fee | enter; entry | exit
roof | the top covering of a house | The house has a red roof. | Ngôi nhà có mái đỏ. | on the roof; roof repair | roofing | room
relocate | to move to a new place | Our company plans to relocate next year. | Công ty chúng tôi dự định chuyển địa điểm năm sau. | relocate to; relocate an office | relocation; location | -
component | one of the parts of a machine | A small component was missing. | Thiếu một linh kiện nhỏ. | key component; electronic component | - | -
material | what something is made of | This material is easy to clean. | Vật liệu này dễ lau chùi. | raw material; building material | - | -
tool | something held in the hand to do a job | A hammer is a useful tool. | Búa là một dụng cụ hữu ích. | power tool; tool box | - | -
manufacture | to make goods in large amounts, using machines | The two companies manufacture car parts. | Hai công ty sản xuất phụ tùng ô tô. | manufacture goods; manufacture cars | manufacturer; manufacturing | -
battery | a thing that gives electricity to a phone or toy | The battery in my phone is dead. | Điện thoại của tôi hết pin. | battery life; charge a battery | - | -
engineer | a person who designs machines, roads or bridges | She is a software engineer. | Cô ấy là kỹ sư phần mềm. | chief engineer; civil engineer | engineering; engine | -
production | the process of making goods | Car production rose last year. | Sản lượng ô tô tăng năm ngoái. | production line; mass production | produce; product; productive; producer | -
maintain | to keep something in good condition | Two workers maintain the elevators. | Hai công nhân bảo trì thang máy. | maintain equipment; maintain a building | maintenance | contain
sample | a small amount that shows what the rest is like | You may take a free sample. | Bạn có thể lấy một mẫu dùng thử miễn phí. | free sample; test a sample | sampling | simple
protective | used to keep someone or something safe | The phone comes with a protective case. | Điện thoại có kèm ốp bảo vệ. | protective clothing; protective gear | protect; protection; protector | -
concert | a show where music is played | We have two tickets for the concert. | Chúng tôi có hai vé xem hòa nhạc. | outdoor concert; concert hall | - | -
theater | a place where plays or films are shown | The old theater will be rebuilt. | Nhà hát cũ sẽ được xây lại. | movie theater; go to the theater | theatrical | -
sculpture | a work of art made from stone, wood or metal | The sculpture is made of glass. | Tác phẩm điêu khắc làm bằng thủy tinh. | stone sculpture; modern sculpture | sculptor | -
photographer | a person whose job is to take pictures | We hired a photographer for the wedding. | Chúng tôi thuê nhiếp ảnh gia cho đám cưới. | professional photographer | photograph; photography; photographic | -
anniversary | a day when people remember something that happened in an earlier year | They had dinner on their anniversary. | Họ ăn tối vào ngày kỷ niệm. | wedding anniversary; celebrate an anniversary | - | -
organize | to plan and prepare an event | Who will organize the party? | Ai sẽ tổ chức bữa tiệc? | organize a meeting; organize files | organizer; organization; organized | -
participate | to take part in something | All staff are invited to participate in the survey. | Toàn bộ nhân viên được mời tham gia khảo sát. | participate in; actively participate | participant; participation | -
guide | a person who shows visitors around | Follow the guide with the blue flag. | Hãy đi theo hướng dẫn viên cầm cờ xanh. | tour guide; travel guide | guidance; guided | -
crowd | a large number of people in one place | The crowd cheered loudly. | Đám đông reo hò ầm ĩ. | large crowd; draw a crowd | crowded | -
festival | a time with special events, music or food | The town holds a music festival each summer. | Thị trấn tổ chức lễ hội âm nhạc mỗi mùa hè. | film festival; music festival | festive | -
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
