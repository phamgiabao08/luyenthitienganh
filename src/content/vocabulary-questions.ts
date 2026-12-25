/**
 * Mỗi từ thuộc chủ đề TOEIC một câu hỏi kiểu Part 5. Tự soạn, chưa qua giáo viên duyệt.
 * Mỗi dòng: từ | câu có chỗ trống ___ | đáp án đúng; ba đáp án sai | giải thích
 * Đáp án đúng luôn viết đầu tiên; website tự xáo thứ tự khi hiển thị.
 */
const LINES = `
deadline | The team worked all weekend to meet the ___. | deadline; folder; elevator; receipt | "Meet the deadline" là hoàn thành đúng hạn.
coworker | Ms. Ito asked a ___ to answer her phone while she was away. | coworker; coworking; work; workplace | Sau "a" cần danh từ chỉ người: đồng nghiệp.
supervisor | New staff must report to their ___ at the start of each shift. | supervisor; supervise; supervising; supervisory | Sau "their" cần danh từ chỉ người.
assignment | Mr. Grant's first ___ was to update the client list. | assignment; assign; assigned; assigning | Sau sở hữu cách và "first" cần danh từ.
photocopy | Please attach a ___ of your passport to the form. | photocopy; photographer; stationery; memo | Kèm vào đơn là một bản photo hộ chiếu.
folder | All the contracts are kept in a blue ___ on the shelf. | folder; deadline; coworker; beverage | Hợp đồng được cất trong bìa hồ sơ.
stationery | The office ordered pens, envelopes and other ___. | stationery; stationary; station; stationed | "Stationery" là văn phòng phẩm; "stationary" là đứng yên.
memo | The manager sent a ___ to all staff about the new parking rules. | memo; fare; lease; recipe | Thông báo nội bộ gửi nhân viên là "memo".
upcoming | Tickets for the ___ jazz festival go on sale tomorrow. | upcoming; overdue; defective; spacious | Vé bán ngày mai cho lễ hội "sắp tới".
postpone | Because of the storm, the picnic was ___ until Saturday. | postponed; attached; hired; approved | "Postponed until": hoãn đến.
notify | Employees must ___ their manager if they will be absent. | notify; notice; notification; notifying | Sau "must" cần động từ gốc có tân ngữ chỉ người.
paperwork | New employees must complete some ___ on their first day. | paperwork; document; folder; form | "Some" ở đây đi với danh từ không đếm được "paperwork"; ba từ còn lại đếm được nên phải thêm -s.
agenda | The first item on the ___ is the sales report. | agenda; luggage; invoice; platform | "On the agenda": trong chương trình họp.
conference | More than 500 people registered for the annual ___. | conference; cabinet; correspondence; calendar | Sự kiện thường niên mà người ta đăng ký dự.
headquarters | The company moved its ___ from Boston to Dallas. | headquarters; deadlines; agendas; attendees | Chuyển trụ sở chính từ thành phố này sang thành phố khác.
department | For questions about your bill, contact the billing ___. | department; departure; apartment; departing | "Billing department": bộ phận hóa đơn.
confirm | Please call the hotel to ___ your reservation. | confirm; confirmation; confirmed; confirming | Sau "to" chỉ mục đích cần động từ gốc.
submit | All reports must be ___ by 5 P.M. on Friday. | submitted; submit; submitting; submission | Bị động: "must be" + quá khứ phân từ.
schedule | Despite the rain, the work was finished on ___. | schedule; agenda; calendar; procedure | Cụm cố định "on schedule": đúng tiến độ.
reception | Visitors should sign in at the ___ desk. | reception; receptive; received; receiving | "Reception desk": quầy lễ tân.
calendar | Ms. Boyd marked the date on her ___. | calendar; cabinet; brochure; terminal | Đánh dấu ngày trên lịch.
correspondence | Please send all ___ to our new address. | correspondence; correspond; corresponding; corresponded | Sau "all", làm tân ngữ, cần danh từ: thư từ.
urgent | If the matter is ___, please call me on my cell phone. | urgent; urgently; urgency; urge | Sau "is" cần tính từ.
procedure | All workers must follow the safety ___. | procedures; proceeds; proceeding; proceeded | "Safety procedures": quy trình an toàn.
cabinet | The files are locked in a metal ___. | cabinet; schedule; calendar; memo | Hồ sơ được khóa trong tủ.
approve | The board is expected to ___ the budget this week. | approve; approval; approving; approved | Sau "expected to" cần động từ gốc.
attach | Please see the ___ document for more details. | attached; attach; attaching; attachment | Tài liệu "được đính kèm": quá khứ phân từ.
delegate | Busy managers should ___ routine tasks to their assistants. | delegate; depart; withdraw; dine | "Delegate ... to": giao việc cho.
workplace | The new rules will improve safety in the ___. | workplace; worked; workable; working | Sau "the" cần danh từ: nơi làm việc.
reschedule | Mr. Lin is ill, so we need to ___ his interview for next week. | reschedule; reimburse; renovate; recover | Đổi phỏng vấn sang tuần sau.
applicant | Each ___ must bring two forms of identification. | applicant; application; apply; applied | Người mang giấy tờ là ứng viên, không phải đơn.
résumé | Please e-mail your ___ and a cover letter to Ms. Diaz. | résumé; resume; receipt; review | "Résumé" là sơ yếu lý lịch, gửi kèm thư xin việc.
interview | Successful candidates will be invited to an ___ next week. | interview; interviewer; interviewed; interviewee | Được mời đến dự một buổi phỏng vấn.
hire | The hotel plans to ___ twenty workers for the summer. | hire; hired; hiring; hires | Sau "plans to" cần động từ gốc.
eligible | Employees become ___ for paid vacation after six months. | eligible; legible; edible; reliable | "Eligible for": đủ điều kiện nhận.
bonus | Every worker received a year-end ___ of $500. | bonus; vacancy; pension; trainee | Khoản tiền thưởng cuối năm.
promotion | Ms. Reyes received a ___ to senior manager. | promotion; promote; promoted; promotional | Sau "a" cần danh từ: sự thăng chức.
trainee | Every new ___ works beside an experienced technician. | trainee; trainer; training; trained | Người mới học việc là "trainee".
overtime | Factory workers are paid double for ___ on Sundays. | overtime; overdue; overnight; overview | Làm thêm giờ vào Chủ nhật được trả gấp đôi.
certificate | Participants will receive a ___ at the end of the course. | certificate; certify; certified; certifying | Sau "a" cần danh từ: giấy chứng nhận.
vacancy | The store has a ___ for a part-time cashier. | vacancy; vacation; vacant; vacate | "A vacancy for": một vị trí trống.
resign | Mr. Ellis ___ from his position to start his own business. | resigned; retired; hired; retained | Xin nghỉ để mở công ty riêng: "resign from".
candidate | Of all the ___, Ms. Novak had the most experience. | candidates; candidacy; candidate; candid | "Of all the" đi với danh từ số nhiều.
salary | The position offers a competitive ___ and health insurance. | salary; celery; survey; symptom | "Competitive salary": mức lương hấp dẫn.
payroll | The ___ department makes sure that everyone is paid on time. | payroll; pharmacy; catering; rehearsal | Bộ phận tính lương.
employee | Only full-time ___ may use the company gym. | employees; employers; employment; employ | Người dùng phòng gym công ty là nhân viên.
retire | After thirty-five years with the firm, Mr. Hall will ___ in June. | retire; expire; hire; require | Làm việc 35 năm rồi nghỉ hưu.
pension | Workers who retire at sixty receive a monthly ___. | pension; portion; promotion; permission | Tiền nhận hằng tháng khi nghỉ hưu.
qualification | A degree in accounting is a required ___ for this job. | qualification; qualify; qualified; qualifying | Sau "required" cần danh từ: yêu cầu về trình độ.
internship | Many students complete an ___ before they graduate. | internship; intern; internal; international | Hoàn thành một kỳ thực tập.
invoice | The supplier sent us an ___ for the office chairs. | invoice; interview; itinerary; ingredient | Nhà cung cấp gửi hóa đơn.
shipment | The ___ of new phones will arrive on Tuesday. | shipment; shipper; shipped; ships | Sau "The" và trước "of" cần danh từ: lô hàng.
refund | Customers may return items for a full ___ within thirty days. | refund; refuse; reform; result | "A full refund": hoàn tiền đầy đủ.
receipt | You must show your ___ to exchange an item. | receipt; recipe; reception; recipient | Muốn đổi hàng phải có biên lai.
merchandise | All ___ in the window is on sale this week. | merchandise; merchant; merchants; merchandiser | "All ... is" cần danh từ không đếm được: hàng hóa.
warehouse | Extra products are stored in a ___ near the port. | warehouse; warranty; waiter; workshop | Hàng được cất trong nhà kho.
supplier | We found a new ___ that offers lower prices. | supplier; supply; supplying; supplied | "That offers" cần danh từ chỉ công ty: nhà cung cấp.
inventory | The store closes early today so that staff can count the ___. | inventory; itinerary; injury; invitation | Đếm hàng tồn kho.
defective | Please return any ___ products to the store. | defective; defect; defectively; defects | Trước danh từ "products" cần tính từ.
warranty | The refrigerator comes with a five-year ___. | warranty; vacancy; salary; delivery | Bảo hành năm năm.
discount | Members receive a ten percent ___ on all books. | discount; amount; account; count | Giảm giá mười phần trăm.
exchange | This shirt is too small. Could I ___ it for a larger one? | exchange; expand; expect; express | "Exchange A for B": đổi A lấy B.
purchase | Tickets may be ___ at the front desk. | purchased; purchase; purchasing; purchaser | Bị động sau "may be".
package | Someone at the front desk signed for the ___. | package; passage; platform; plumber | Ký nhận bưu kiện.
retailer | The country's largest clothing ___ will open ten new stores. | retailer; retail; retailing; retailed | Cần danh từ chỉ doanh nghiệp: nhà bán lẻ.
catalog | You can find all our products in the spring ___. | catalog; checkup; coupon; cruise | Sản phẩm được liệt kê trong danh mục.
item | Each ___ on the list must be checked twice. | item; items; itemize; itemized | "Each" đi với danh từ số ít.
delivery | Free ___ is available for orders over $50. | delivery; deliver; delivered; delivers | Sau tính từ "free" cần danh từ.
coupon | Present this ___ to receive 15% off your next meal. | coupon; contract; colleague; currency | Đưa phiếu để được giảm 15%.
stock | I'm sorry, but that color is out of ___. | stock; store; shelf; sale | "Out of stock": hết hàng.
budget | The project was completed under ___, saving the city $10,000. | budget; expense; revenue; salary | "Under budget": dưới mức ngân sách.
accountant | Our ___ prepares the company's tax forms every spring. | accountant; accounting; account; accountable | Cần danh từ chỉ người: kế toán viên.
expense | Travel ___ will be paid by the company. | expenses; expensive; expend; expensively | "Travel expenses": chi phí đi lại.
reimburse | The firm will ___ you for your hotel costs. | reimburse; refresh; renew; remind | "Reimburse someone for": hoàn chi phí cho ai.
profitable | The new café became ___ after only six months. | profitable; profit; profitably; profits | Sau "became" cần tính từ.
revenue | The company's ___ rose by 8 percent last year. | revenue; avenue; venue; menu | Doanh thu tăng 8 phần trăm.
loan | The bank approved a ___ of $20,000 for the new shop. | loan; lane; leak; loss | Ngân hàng duyệt khoản vay.
deposit | A ___ of one month's rent is required to hold the apartment. | deposit; delay; dessert; device | Tiền đặt cọc để giữ căn hộ.
transaction | Each credit card ___ is recorded automatically. | transaction; transition; translation; transit | Giao dịch thẻ tín dụng.
overdue | Your library books are two weeks ___. | overdue; upcoming; overnight; overseas | Sách quá hạn hai tuần.
estimate | The builder gave us an ___ of $3,000 for the repairs. | estimate; estimated; estimating; estate | Sau "an" cần danh từ: bản báo giá.
audit | An outside firm will ___ the company's financial records. | audit; audio; audience; auditor | Sau "will" cần động từ: kiểm toán.
tax | The total price includes an 8 percent sales ___. | tax; taxi; taxable; taxing | "Sales tax": thuế bán hàng.
payment | Your first ___ is due on March 1. | payment; pay; paid; payable | Sau "first" cần danh từ.
account | You can check your ___ balance on our Web site. | account; accountant; accounting; accountable | "Account balance": số dư tài khoản.
profit | The bakery made a ___ of $5,000 in its first month. | profit; profitable; profitably; profiting | "Make a profit": có lãi.
investment | Buying the land turned out to be a wise ___. | investment; investor; invest; invested | Sau tính từ "wise" cần danh từ chỉ việc: khoản đầu tư.
currency | Travelers can exchange foreign ___ at the airport. | currency; current; currently; currents | "Foreign currency": ngoại tệ.
fee | There is no ___ for using the hotel pool. | fee; fare; wage; salary | Tiền trả cho dịch vụ là "fee"; "fare" là tiền vé xe, "wage" và "salary" là lương.
withdraw | Customers may ___ up to $500 a day from the machine. | withdraw; withdrawal; withdrawn; withdrawing | Sau "may" cần động từ gốc.
client | The lawyer met with a new ___ this morning. | client; clinic; cabinet; coupon | Luật sư gặp khách hàng.
contract | Both companies signed the ___ on Friday. | contract; contact; contrast; content | Ký hợp đồng.
negotiate | The two firms are trying to ___ a better price. | negotiate; negotiation; negotiator; negotiable | Sau "trying to" cần động từ gốc.
merger | The ___ between the two banks will be completed in May. | merger; merge; merged; merging | Sau "The" cần danh từ: vụ sáp nhập.
brochure | Our travel ___ contains photographs of every hotel. | brochure; broker; brunch; branch | Tập quảng cáo du lịch có ảnh khách sạn.
campaign | The advertising ___ helped increase sales by 20 percent. | campaign; champion; company; companion | Chiến dịch quảng cáo.
launch | The company will ___ its new tablet in September. | launch; lunch; lease; locate | Ra mắt máy tính bảng mới.
proposal | The committee reviewed Mr. Shah's ___ for a new library. | proposal; propose; proposed; proposing | Sau sở hữu cách cần danh từ.
competitor | Our prices are lower than those of our main ___. | competitor; compete; competitive; competitively | Sau "main" cần danh từ chỉ người, công ty: đối thủ.
feedback | We value your ___ and will use it to improve our service. | feedback; feeding; background; paycheck | Ý kiến phản hồi giúp cải thiện dịch vụ.
questionnaire | Please take a moment to fill out this short ___. | questionnaire; question; questioning; questionable | "Fill out a questionnaire": điền bảng khảo sát.
expand | The restaurant plans to ___ its menu next month. | expand; expend; expire; expose | Mở rộng thực đơn.
customer | Good service keeps ___ coming back. | customers; custom; customary; customize | Khách hàng quay lại.
advertisement | The company placed an ___ in the local newspaper. | advertisement; advertise; advertised; advertiser | Sau "an" cần danh từ: mẫu quảng cáo.
agreement | After three weeks of talks, the two sides reached an ___. | agreement; agree; agreeable; agreeing | "Reach an agreement": đạt thỏa thuận.
survey | A recent ___ showed that most customers prefer paper bags. | survey; surgery; surface; service | Khảo sát cho thấy ý kiến khách hàng.
strategy | The marketing team developed a new ___ to attract young buyers. | strategy; strategic; strategically; strategize | Sau "new" cần danh từ: chiến lược.
brand | The store sells its own ___ of coffee. | brand; bread; branch; brake | "Its own brand": nhãn hiệu riêng.
franchise | Ms. Ortiz bought a fast-food ___ near the airport. | franchise; fragrance; finance; furniture | Mua một cửa hàng nhượng quyền.
partnership | The university works in ___ with several local companies. | partnership; partner; partnered; partners | "In partnership with": hợp tác với.
reservation | I would like to make a ___ for four people at seven o'clock. | reservation; reserve; reserved; reserving | "Make a reservation": đặt chỗ.
departure | Please arrive at the gate thirty minutes before ___. | departure; depart; departed; department | Sau giới từ "before" cần danh từ: giờ khởi hành.
destination | Bali is a popular ___ for families. | destination; destiny; departure; description | Điểm đến được ưa chuộng.
itinerary | Your ___ includes two nights in Rome and one in Venice. | itinerary; inventory; injury; industry | Lịch trình chuyến đi.
luggage | Please do not leave your ___ unattended in the terminal. | luggage; language; lounge; leakage | Đừng để hành lý không có người trông.
fare | Children under five do not have to pay the bus ___. | fare; fair; far; fan | Tiền vé xe buýt là "fare".
delay | We apologize for the ___ in answering your letter. | delay; delayed; daily; display | Sau "the" và trước "in" cần danh từ.
passenger | All ___ must show their tickets before boarding. | passengers; passages; passports; packages | Người lên tàu xuất trình vé là hành khách.
aisle | Would you prefer a window seat or an ___ seat? | aisle; island; item; idle | "Aisle seat": ghế cạnh lối đi.
shuttle | The hotel runs a free ___ to the airport every hour. | shuttle; shelter; shutter; cruise | Xe đưa đón miễn phí.
accommodate | The largest meeting room can ___ up to eighty people. | accommodate; accompany; accomplish; accumulate | Đủ chỗ cho tám mươi người.
cancel | If you need to ___ your appointment, please call us. | cancel; cancellation; canceled; canceling | Sau "need to" cần động từ gốc.
depart | The next train to Oxford will ___ from platform 3. | depart; departure; departing; department | Sau "will" cần động từ gốc.
arrival | On ___, please go directly to the registration desk. | arrival; arrive; arrived; arriving | "On arrival": khi đến nơi.
terminal | International flights leave from the new ___. | terminal; thermal; tenant; ticket | Chuyến bay quốc tế đi từ nhà ga mới.
platform | Passengers for Leeds should wait on ___ 4. | platform; elevator; cabinet; counter | Hành khách chờ tàu ở sân ga.
vacation | Ms. Wood will be on ___ until August 12. | vacation; vacancy; vacate; vacant | "On vacation": đang nghỉ phép.
commute | Many workers ___ from the suburbs to the city every day. | commute; communicate; compute; compete | Đi lại hằng ngày giữa nhà và chỗ làm.
rental | The price includes airfare, hotel and car ___. | rental; rented; renter; rents | "Car rental": thuê xe.
passport | You will need a valid ___ to travel abroad. | passport; password; passenger; passage | Ra nước ngoài cần hộ chiếu còn hạn.
suitcase | He packed two shirts and a jacket in his ___. | suitcase; staircase; bookcase; showcase | Xếp quần áo vào va li.
route | Bus number 12 is following a different ___ because of the parade. | route; root; rate; routine | Xe buýt đi tuyến khác.
overnight | If you order before noon, we can ship it ___. | overnight; overdue; overhead; overweight | Giao hàng qua đêm.
ferry | Visitors can take a ___ to the island. | ferry; fairy; factory; fee | Ra đảo bằng phà.
transit | Two of the glasses were broken in ___. | transit; transition; translation; transaction | "In transit": trong lúc vận chuyển.
baggage | Travelers can pick up their suitcases at the ___ claim area. | baggage; bargain; passage; garbage | "Baggage claim": khu nhận hành lý.
traffic | The taxi was late because of heavy ___. | traffic; tragic; tropic; trade | "Heavy traffic": xe cộ đông đúc.
lobby | Your driver will be waiting for you in the hotel ___. | lobby; hobby; library; luggage | Đợi ở sảnh khách sạn.
cruise | The couple went on a seven-day ___ in the Caribbean. | cruise; crew; course; crowd | "Go on a cruise": đi du ngoạn bằng tàu.
convenient | The hotel is in a ___ location near the station. | convenient; convenience; conveniently; conveniences | Trước danh từ "location" cần tính từ.
banquet | About 200 guests attended the awards ___. | banquet; basket; blanket; budget | "Awards banquet": tiệc trao giải.
beverage | The price of the lunch includes one ___. | beverage; average; leverage; package | Bữa trưa gồm một đồ uống.
cafeteria | Employees can buy an inexpensive lunch in the company ___. | cafeteria; criteria; pharmacy; garage | Nhân viên ăn trưa ở nhà ăn công ty.
cater | A local restaurant will ___ the opening ceremony. | cater; cate; carter; caterer | Cung cấp đồ ăn cho buổi lễ.
chef | The head ___ creates a new menu every season. | chef; chief; shelf; cheap | Người tạo thực đơn là bếp trưởng.
complimentary | All hotel guests receive a ___ breakfast. | complimentary; complementary; complaining; completely | "Complimentary" là miễn phí; "complementary" là bổ sung cho nhau.
ingredient | The soup is made with only five ___. | ingredients; ingredient; instruments; instructors | Sau "five" cần số nhiều: nguyên liệu.
refreshments | Light ___ will be served after the presentation. | refreshments; refresh; refreshing; refreshed | Sau "light" cần danh từ: đồ ăn nhẹ.
vegetarian | The restaurant offers several ___ dishes for guests who do not eat meat. | vegetarian; vegetable; veterinary; valuable | Món chay cho người không ăn thịt.
dine | Guests may ___ in the garden when the weather is good. | dine; dinner; dining; diner | Sau "may" cần động từ gốc.
recipe | The magazine includes a ___ for chocolate cake. | recipe; receipt; recipient; reception | Công thức làm bánh là "recipe".
server | Our ___ recommended the fish of the day. | server; service; serving; served | Người giới thiệu món là người phục vụ.
menu | Several new dishes have been added to the ___. | menu; venue; manual; memo | Món mới được thêm vào thực đơn.
appetizer | We shared a salad as an ___ before the main course. | appetizer; appetite; application; appliance | Món ăn trước món chính là món khai vị.
dessert | For ___, the restaurant offers ice cream or fruit. | dessert; desert; deserve; description | Món tráng miệng có hai chữ s.
buffet | The hotel serves a breakfast ___ from 6 to 10 A.M. | buffet; budget; bucket; ballet | Bữa sáng tự chọn.
portion | The restaurant is known for its large ___. | portions; positions; potions; pensions | Khẩu phần lớn.
waiter | The ___ brought us some water and two menus. | waiter; waiting; wait; waited | Sau "The", làm chủ ngữ, cần danh từ chỉ người.
snack | There is a machine that sells drinks and ___ on each floor. | snacks; socks; stocks; stacks | Máy bán đồ uống và đồ ăn vặt.
delicious | Everyone agreed that the soup was ___. | delicious; deliciously; deliciousness; delicately | Sau "was" cần tính từ.
appointment | Dr. Chen has no free ___ until Thursday. | appointments; appoint; appointed; appointing | Sau "free" cần danh từ: lịch hẹn.
clinic | The dental ___ on Pine Street is open on Saturdays. | clinic; clinical; clinically; client | "Dental clinic": phòng khám răng.
prescription | The doctor wrote a ___ for a stronger medicine. | prescription; description; subscription; prediction | Bác sĩ viết đơn thuốc.
patient | The nurse asked the ___ to wait in the next room. | patient; patience; patiently; patent | Y tá nói với bệnh nhân.
insurance | Does your health ___ cover dental care? | insurance; insure; insured; insurer | "Health insurance": bảo hiểm y tế.
medication | Take this ___ twice a day with food. | medication; medical; medically; meditation | Sau "this" cần danh từ: thuốc.
symptom | Common ___ of a cold include a cough and a sore throat. | symptoms; systems; samples; symbols | Ho và đau họng là triệu chứng.
treatment | The patient is responding well to the ___. | treatment; treat; treated; treatable | Sau "the" cần danh từ: việc điều trị.
fitness | The hotel's ___ center is open twenty-four hours a day. | fitness; fit; fitted; fitting | "Fitness center": phòng tập.
injury | Wear a helmet to protect yourself from serious ___. | injury; injure; injured; injuring | Sau tính từ "serious" cần danh từ.
recover | It took Mr. Boyle two weeks to ___ from the flu. | recover; recovery; recovered; recovering | "It takes time to" + động từ gốc.
physician | Ask your ___ before you start a new diet. | physician; physics; physical; physicist | Hỏi ý kiến bác sĩ.
pharmacy | You can pick up your medicine at the ___ next door. | pharmacy; factory; farmer; laundry | Lấy thuốc ở nhà thuốc.
surgery | He will need ___ on his knee. | surgery; surgical; surgeon; surgically | Cần danh từ chỉ việc: phẫu thuật.
checkup | Dentists recommend a ___ every six months. | checkup; checkout; check-in; checklist | Khám định kỳ sáu tháng một lần.
nutrition | The class teaches parents about ___ and healthy cooking. | nutrition; nutritious; nutritionist; nutritiously | Sau "about" cần danh từ: dinh dưỡng.
vaccine | The flu ___ is available at most clinics in October. | vaccine; vacuum; vacancy; vehicle | "Flu vaccine": vắc xin cúm.
allergy | Please tell us if you have a food ___. | allergy; allergic; energy; agency | "Food allergy": dị ứng thức ăn. "Allergic" là tính từ.
emergency | In case of ___, break the glass and pull the handle. | emergency; emergent; emerging; emerge | "In case of emergency": khi có trường hợp khẩn cấp.
diagnose | Doctors were able to ___ the illness quickly. | diagnose; diagnosis; diagnostic; diagnosed | Sau "able to" cần động từ gốc.
tenant | The new ___ will move into the apartment on June 1. | tenant; tent; talent; tendency | Người chuyển vào căn hộ là người thuê.
lease | The company signed a five-year ___ on the building. | lease; least; leash; leak | Hợp đồng thuê năm năm.
renovate | The owners plan to ___ the old theater. | renovate; renovation; renovated; renovating | Sau "plan to" cần động từ gốc.
maintenance | The pool will be closed on Monday for regular ___. | maintenance; maintain; maintained; maintaining | Sau tính từ "regular" cần danh từ: bảo trì.
elevator | The ___ is broken, so please use the stairs. | elevator; escalate; elevation; evaluator | Thang máy hỏng nên đi cầu thang bộ.
utility | The rent does not include ___ such as water and electricity. | utilities; utilize; utilized; utility | Nêu hai ví dụ nên cần số nhiều: các tiện ích.
spacious | The apartment has a ___ living room. | spacious; space; spaciously; spaces | Trước danh từ cần tính từ.
plumber | We called a ___ to fix the kitchen sink. | plumber; plumbing; painter; planner | Người sửa bồn rửa là thợ ống nước.
leak | Water was coming through a small ___ in the roof. | leak; lake; lick; leap | Nước chảy qua chỗ rò.
appliance | The store sells refrigerators and other kitchen ___. | appliances; applications; applicants; approvals | Tủ lạnh là thiết bị nhà bếp.
occupancy | The hotel's ___ rate reached 95 percent in July. | occupancy; occupant; occupy; occupied | "Occupancy rate": tỷ lệ phòng có khách.
contractor | The building ___ promised to finish the work by May. | contractor; contract; contracting; contraction | Người hứa hoàn thành là nhà thầu.
apartment | They are looking for an ___ with two bedrooms. | apartment; appointment; department; agreement | Căn hộ hai phòng ngủ.
rent | The monthly ___ includes water and heating. | rent; renter; rented; rents | "The monthly" + danh từ số ít, vì động từ là "includes".
landlord | The ___ agreed to paint the apartment before we moved in. | landlord; landscape; landmark; landing | Chủ nhà đồng ý sơn căn hộ.
garage | Guests may park in the underground ___. | garage; garbage; garden; grocery | Đỗ xe ở nhà để xe dưới hầm.
hallway | The manager's office is at the end of the ___. | hallway; highway; holiday; runway | Văn phòng ở cuối hành lang.
furniture | The office bought several pieces of new ___. | furniture; furnitures; furnish; furnished | "Furniture" không đếm được, không thêm -s.
construction | The bridge has been under ___ for two years. | construction; construct; constructive; constructed | "Under construction": đang được xây.
repair | A technician is coming to ___ the photocopier. | repair; repay; repeat; compare | Kỹ thuật viên đến sửa máy.
equipment | The laboratory needs new ___ for the experiment. | equipment; equipments; equip; equipped | "Equipment" không đếm được, không thêm -s.
machinery | Only trained workers may operate heavy ___. | machinery; machine; mechanic; machinist | "Heavy machinery": máy móc hạng nặng; "machine" đếm được nên phải có "a" hoặc -s.
inspect | An officer will ___ the restaurant's kitchen on Monday. | inspect; inspection; inspector; inspecting | Sau "will" cần động từ gốc.
defect | The car was returned because of a ___ in the engine. | defect; defective; defectively; defend | Sau "a" cần danh từ: lỗi.
assemble | The bookcase is easy to ___ and comes with instructions. | assemble; assembly; assembled; assembling | "Easy to" + động từ gốc.
technician | A computer ___ will visit your office this afternoon. | technician; technical; technique; technically | Cần danh từ chỉ người: kỹ thuật viên.
install | Workers will ___ the new windows tomorrow. | install; installment; insist; instruct | Lắp cửa sổ mới.
upgrade | The hotel offered us a free ___ to a larger room. | upgrade; upstairs; update; upright | "Upgrade to": nâng lên hạng cao hơn. "Update" là cập nhật.
manual | Read the ___ carefully before using the machine. | manual; manually; annual; menu | Đọc sách hướng dẫn trước khi dùng máy.
password | For security, change your ___ every three months. | password; passport; passage; pastime | Đổi mật khẩu để an toàn.
specification | The parts were made according to the customer's ___. | specifications; specify; specific; specifically | Sau sở hữu cách cần danh từ: thông số.
efficiently | The new software helps the staff work more ___. | efficiently; efficient; efficiency; efficiencies | Bổ nghĩa cho động từ "work" nên cần trạng từ.
factory | The ___ produces 2,000 bicycles a week. | factory; factor; fraction; ferry | Nơi sản xuất xe đạp là nhà máy.
assembly | Workers on the ___ line must wear gloves. | assembly; assemble; assembled; assembler | "Assembly line": dây chuyền lắp ráp.
software | You need to install the latest ___ before you can open the file. | software; softly; softness; hardware | Cài phần mềm mới nhất. "Hardware" là phần cứng, không cài để mở file.
device | This small ___ can measure the temperature of a room. | device; advice; devise; division | "Device" là thiết bị; "devise" là động từ nghĩ ra.
electronic | Passengers may show an ___ ticket on their phones. | electronic; electrician; electricity; electronically | Trước danh từ "ticket" cần tính từ: vé điện tử.
quality | Our customers expect products of the highest ___. | quality; quantity; qualify; qualified | "Of the highest quality": chất lượng cao nhất.
laboratory | Scientists tested the water in their ___. | laboratory; library; lobby; liberty | Nhà khoa học làm việc trong phòng thí nghiệm.
operate | You must complete a course before you can ___ this machine. | operate; operation; operator; operational | Sau "can" cần động từ gốc.
exhibition | The museum is holding an ___ of local photography. | exhibition; expedition; exhibitor; exhibited | "Hold an exhibition": tổ chức triển lãm. "Exhibitor" là người trưng bày, "expedition" là chuyến thám hiểm.
admission | Museum ___ is free for children under twelve. | admission; admit; admitted; admitting | Cần danh từ làm chủ ngữ: vé vào cửa.
venue | The hotel is a perfect ___ for weddings. | venue; revenue; menu; avenue | Địa điểm tổ chức đám cưới.
attendee | Each ___ received a bag and a program. | attendee; attend; attendance; attending | Người nhận túi là người tham dự.
register | Participants must ___ for the course by Friday. | register; registration; registered; registering | Sau "must" cần động từ gốc.
workshop | Ms. Allen will lead a two-day ___ on public speaking. | workshop; workforce; workload; workplace | Buổi thực hành hai ngày.
presenter | The next ___ will talk about renewable energy. | presenter; presentation; present; presented | Người sẽ nói là người thuyết trình.
audience | The ___ clapped loudly at the end of the show. | audience; audio; audition; audit | Người vỗ tay là khán giả.
performance | The evening ___ begins at 7:30. | performance; performer; perform; performed | Thứ bắt đầu lúc 7:30 là buổi diễn.
donation | The library received a generous ___ of 500 books. | donation; donor; donate; donated | Sau "generous" cần danh từ: khoản quyên góp.
subscribe | Readers can ___ to the magazine for $20 a year. | subscribe; describe; prescribe; inscribe | "Subscribe to": đặt mua dài hạn.
award | The film won an ___ for best music. | award; aware; reward; away | "Win an award": đoạt giải. "Reward" là phần thưởng cho việc làm tốt, và ở đây cần "a" chứ không phải "an".
ticket | You can buy a train ___ from the machine. | ticket; tackle; target; tourist | Mua vé tàu ở máy.
museum | The city's art ___ has a new collection of paintings. | museum; music; menu; gym | Bộ sưu tập tranh ở bảo tàng mỹ thuật.
stage | The dancers walked onto the ___ and bowed. | stage; staff; state; storage | Vũ công bước lên sân khấu.
rehearsal | The actors have one more ___ before opening night. | rehearsal; rehearse; rehearsed; reversal | Sau "one more" cần danh từ: buổi diễn tập.
celebrate | The company will ___ its fiftieth anniversary in May. | celebrate; celebration; celebrity; celebrating | Sau "will" cần động từ gốc.
invitation | We have sent an ___ to every client. | invitation; invite; invited; inviting | Sau "an" cần danh từ: lời mời.
host | Our school will ___ the regional science fair this year. | host; haste; hostile; hosting | "Host the fair": đăng cai hội chợ.
speech | The mayor gave a short ___ at the opening ceremony. | speech; speak; speaker; spoken | "Give a speech": đọc bài phát biểu.
recruit | The company is trying to ___ more engineers this year. | recruit; recruitment; recruiter; recruited | Sau "trying to" cần động từ gốc.
seminar | More than sixty managers attended the ___ on time management. | seminar; summary; similar; semester | Người ta "attend a seminar": dự hội thảo.
instructor | The yoga ___ asked everyone to bring a mat. | instructor; instruction; instruct; instructive | Người yêu cầu mọi người là người hướng dẫn.
shift | Mr. Bell prefers to work the morning ___. | shift; shelf; ship; sheet | "Morning shift": ca sáng.
benefit | Paid vacation is one of the ___ of working here. | benefits; beneficial; benefited; beneficially | "One of the" đi với danh từ số nhiều.
colleague | Ms. Aoki and her ___ will present the report together. | colleagues; colleges; collections; collectors | Người cùng trình bày báo cáo là đồng nghiệp; "colleges" là trường cao đẳng.
absence | During Mr. Diaz's ___, Ms. Park will answer his e-mails. | absence; absent; absently; absentee | Sau sở hữu cách cần danh từ.
evaluate | The committee will ___ each proposal carefully. | evaluate; evaluation; evaluator; evaluating | Sau "will" cần động từ gốc.
expertise | We hired Ms. Tan because of her ___ in digital marketing. | expertise; expert; expertly; experts | Sau "her" cần danh từ chỉ chuyên môn; "expert" là người.
reference | Applicants should include a ___ from a former employer. | reference; refer; referred; referring | Sau "a" cần danh từ: thư giới thiệu.
label | The washing instructions are printed on the ___. | label; level; ladder; lobby | Hướng dẫn giặt in trên nhãn.
cart | A customer is putting vegetables in her shopping ___. | cart; card; care; court | "Shopping cart": xe đẩy mua hàng.
cashier | Please pay the ___ on your way out. | cashier; cash; cashed; catcher | Người nhận tiền là thu ngân.
bargain | At only ten dollars, this jacket is a real ___. | bargain; bakery; baggage; barrier | Áo rẻ như vậy là món hời.
voucher | Guests who waited were given a ___ for a free drink. | voucher; vehicle; visitor; volume | Phiếu đổi đồ uống miễn phí.
grocery | She stopped at the ___ store to buy milk and eggs. | grocery; gallery; geology; geography | Mua sữa và trứng ở cửa hàng tạp hóa.
replace | The technician will ___ the broken screen with a new one. | replace; replacement; replaceable; replacing | Sau "will" cần động từ gốc: "replace A with B".
quantity | The price depends on the ___ of items you order. | quantity; qualify; quantify; quietly | "The quantity of items": số lượng mặt hàng.
ship | All orders are ___ within twenty-four hours. | shipped; ship; shipping; shipment | Bị động: đơn hàng "được gửi".
affordable | The new apartments are both modern and ___. | affordable; afford; affordably; affordability | "Both ... and ..." nối hai tính từ.
balance | You can check your account ___ on our Web site. | balance; ballot; bonus; branch | "Account balance": số dư tài khoản.
debt | It took the company five years to pay off its ___. | debt; doubt; date; depth | "Pay off a debt": trả hết nợ.
income | The family's ___ increased when Ms. Hall found a second job. | income; outcome; incoming; welcome | Có thêm việc nên thu nhập tăng.
financial | The bank offers ___ advice to small businesses. | financial; finance; financially; finances | Trước danh từ "advice" cần tính từ.
statement | Your monthly bank ___ lists all of your payments. | statement; station; state; status | "Bank statement": bản sao kê ngân hàng.
wage | The workers receive an hourly ___ of $18. | wage; wave; page; weight | "Hourly wage": tiền công theo giờ.
bill | Please pay your electricity ___ before the end of the month. | bill; ball; bell; belt | "Electricity bill": hóa đơn tiền điện.
credit | Customers can pay in cash or by ___ card. | credit; edit; create; crowded | "Credit card": thẻ tín dụng.
interest | The bank raised its ___ rate to four percent. | interest; interesting; interested; interview | "Interest rate": lãi suất.
afford | Small companies often cannot ___ to hire a lawyer. | afford; effort; affect; afraid | "Cannot afford to": không đủ tiền để.
market | Sales in the European ___ rose by six percent. | market; marker; marked; mark | "The European market": thị trường châu Âu.
consumer | The new law gives ___ more information about food products. | consumers; consume; consumption; consumed | Người nhận thông tin là người tiêu dùng.
trend | The latest ___ in office design is to use more plants. | trend; trade; train; tread | "The latest trend": xu hướng mới nhất.
release | The company will ___ a new version of the software next week. | release; relax; relate; reply | Phát hành phiên bản mới.
annual | The company's ___ meeting is held every March. | annual; annually; manual; anniversary | Mỗi năm một lần: "annual meeting".
deal | After months of talks, the two airlines finally signed a ___. | deal; dial; dish; detail | "Sign a deal": ký thỏa thuận.
branch | The bank is opening a new ___ in the city center. | branch; brunch; bridge; bench | Ngân hàng mở chi nhánh mới.
distribute | Please ___ copies of the agenda to everyone in the room. | distribute; attribute; contribution; distribution | "Distribute A to B": phát A cho B.
sponsor | Several local businesses agreed to ___ the charity run. | sponsor; sponsorship; sponsored; sponsoring | Sau "agreed to" cần động từ gốc.
innovative | The award is given to companies with the most ___ products. | innovative; innovation; innovate; innovatively | Sau "most" và trước danh từ cần tính từ.
flavor | The chef adds herbs to give the soup more ___. | flavor; favor; flower; labor | Thảo mộc làm súp thêm hương vị.
kitchen | The restaurant's ___ is cleaned every night after closing. | kitchen; chicken; kitten; ticket | Nơi được lau dọn là nhà bếp.
serve | Breakfast is ___ from 6:30 to 10:00 in the main dining room. | served; serve; serving; server | Bị động: bữa sáng "được phục vụ".
tip | It is polite to leave a ___ for the waiter. | tip; tap; top; type | "Leave a tip": để lại tiền boa.
recommend | Several guests ___ the seafood restaurant near the beach. | recommended; recommendation; recommending; recommendable | Câu cần động từ chính đã chia.
order | Would you like to ___ something to drink? | order; offer; odor; older | "Order something to drink": gọi đồ uống.
salad | The lunch special comes with soup or a ___. | salad; salary; sale; solid | Món ăn kèm là rau trộn.
meal | The ticket price includes a hot ___ on the train. | meal; mail; metal; mile | "A hot meal": một bữa ăn nóng.
bake | The shop ___ fresh bread every morning. | bakes; bakery; baker; baking | Câu cần động từ chính, chủ ngữ số ít.
taste | This coffee ___ better than the one we had yesterday. | tastes; tasty; tasteful; tasting | Câu cần động từ chính, chủ ngữ số ít.
exercise | Doctors advise patients to ___ at least three times a week. | exercise; expect; exchange; excuse | Tập thể dục ba lần một tuần.
medicine | This ___ should be taken twice a day after meals. | medicine; medical; medically; medicinal | Sau "This", làm chủ ngữ, cần danh từ.
dentist | Mr. Khan has an appointment with his ___ to have his teeth cleaned. | dentist; dental; density; tourist | Người làm sạch răng là nha sĩ.
disease | Regular exercise lowers the risk of heart ___. | disease; decrease; desire; design | "Heart disease": bệnh tim.
nurse | A ___ will take your temperature before you see the doctor. | nurse; nurses; nursing; nursery | Sau "A" cần danh từ số ít chỉ người.
pain | Take this tablet if the ___ in your knee gets worse. | pain; paint; painful; pan | Sau "the" cần danh từ: cơn đau.
diet | A balanced ___ includes plenty of fruit and vegetables. | diet; date; duty; debt | "Balanced diet": chế độ ăn cân bằng.
examine | The doctor will ___ the patient this afternoon. | examine; examination; examiner; examined | Sau "will" cần động từ gốc.
prevent | Wearing gloves helps ___ injuries to your hands. | prevent; prevention; preventive; preventing | "Help" + động từ gốc.
healthy | The cafeteria now offers more ___ choices, such as salads. | healthy; health; healthily; healthiness | Trước danh từ "choices" cần tính từ.
electrician | We need an ___ to repair the lights in the lobby. | electrician; electricity; electric; electrical | Người sửa đèn là thợ điện.
neighborhood | They moved to a quiet ___ outside the city. | neighborhood; neighbor; neighboring; neighborly | Chuyển đến một khu dân cư, không phải một người hàng xóm.
property | The ___ includes a house and two acres of land. | property; properly; proper; poverty | Nhà và đất là bất động sản.
closet | Extra towels are kept in the hall ___. | closet; closed; closely; closer | Khăn được cất trong tủ.
drawer | The scissors are in the top ___ of my desk. | drawer; drawing; drawn; draw | "Top drawer": ngăn kéo trên cùng.
architect | The ___ presented three designs for the new library. | architect; architecture; architectural; architecturally | Người trình bày thiết kế là kiến trúc sư.
garden | Volunteers planted flowers in the community ___. | garden; garage; guard; garment | Trồng hoa trong vườn.
entrance | Please use the side ___ while the front door is being repaired. | entrance; enter; entered; entertain | Sau "side" cần danh từ: lối vào.
roof | Rain was coming in through a hole in the ___. | roof; proof; room; root | Mưa dột qua lỗ trên mái nhà.
relocate | The firm will ___ its main office to Singapore in May. | relocate; relocation; related; relocating | Sau "will" cần động từ gốc.
component | The factory makes electronic ___ for cars. | components; opponents; compliments; complaints | "Electronic components": linh kiện điện tử.
material | The jacket is made of a light, waterproof ___. | material; materially; maternal; machine | Áo làm bằng vật liệu nhẹ, chống nước.
tool | A set of basic ___ is included with the bookcase. | tools; tolls; towels; tours | Bộ dụng cụ kèm theo kệ sách.
manufacture | The company ___ kitchen appliances in three countries. | manufactures; manufacturer; manufacturing; manufacture | Chủ ngữ số ít, câu cần động từ chính có -s.
battery | The laptop's ___ lasts about eight hours. | battery; bakery; butter; pottery | Pin dùng được tám tiếng.
engineer | An experienced ___ will inspect the bridge next week. | engineer; engine; engineering; engineered | Người kiểm tra cầu là kỹ sư.
production | The factory increased ___ to meet the higher demand. | production; productive; producer; productively | Sau động từ "increased" cần danh từ.
maintain | Regular cleaning helps ___ the machine in good condition. | maintain; maintenance; maintained; maintains | "Help" + động từ gốc.
sample | Visitors to the bakery can try a free ___ of the new bread. | sample; simple; symbol; temple | "A free sample": mẫu dùng thử miễn phí.
protective | All workers must wear ___ clothing in this area. | protective; protect; protection; protectively | Trước danh từ "clothing" cần tính từ.
concert | Tickets for the jazz ___ sold out in one hour. | concert; concern; contact; concept | Vé xem hòa nhạc.
theater | The play will be performed at the ___ on Main Street. | theater; theory; thermal; theme | Vở kịch diễn ở nhà hát.
sculpture | The artist's latest ___ is made of recycled metal. | sculpture; sculptor; scholar; scripture | Tác phẩm làm bằng kim loại là tác phẩm điêu khắc; "sculptor" là người.
photographer | A professional ___ will take pictures at the ceremony. | photographer; photograph; photography; photographic | Người chụp ảnh là nhiếp ảnh gia.
anniversary | The hotel celebrated its fiftieth ___ with a large party. | anniversary; annually; university; annual | "Fiftieth anniversary": kỷ niệm năm mươi năm.
organize | Ms. Webb was asked to ___ the company picnic. | organize; organization; organizer; organized | Sau "asked to" cần động từ gốc.
participate | More than twenty schools will ___ in the competition. | participate; participant; participation; participating | Sau "will" cần động từ gốc: "participate in".
guide | The tour ___ explained the history of the castle. | guide; guidance; guided; guideline | Người giải thích là hướng dẫn viên.
crowd | A large ___ gathered to watch the parade. | crowd; crowded; crown; cloud | "A large crowd": đám đông lớn.
festival | The annual film ___ attracts visitors from many countries. | festival; festive; factory; festively | "Film festival": liên hoan phim.
`;

export type WordQuestion = { sentence: string; options: string[]; why: string };

export const wordQuestions = new Map<string, WordQuestion>(LINES.trim().split("\n").map((line) => {
  const cells = line.split("|").map((c) => c.trim());
  const options = cells[2]?.split(";").map((o) => o.trim()) ?? [];
  if (cells.length !== 4 || options.length !== 4 || !cells[1].includes("___")) throw new Error(`Dòng câu hỏi sai: ${line}`);
  return [cells[0], { sentence: cells[1], options, why: cells[3] }];
}));
