import { groups } from "../../scripts/bank";
import { chooseBlanks, type DictationSentence, type DictationWord, splitSentences, tokenize } from "../lib/dictation";
import { WORDS } from "./vocabulary";
import { type Accent, accentOf, speakerVoice } from "./voices";

/** Bài chép chính tả lấy từ lời thoại Part 3 và Part 4 trong ngân hàng câu hỏi. Mỗi câu có file audio riêng, tạo bằng scripts/make-audio.py. */
const TITLES: Record<string, string> = {
  "p3-01": "Chiếc bàn giao trễ", "p3-02": "Xếp lịch đón khách hàng", "p3-03": "Lần đầu đến phòng khám", "p3-04": "Góp ý về lớp nấu ăn",
  "p3-05": "Máy pha cà phê bị hỏng", "p3-06": "Có nên nhận công trình thư viện", "p3-07": "Đến khách sạn sớm", "p3-08": "Tiệc chia tay về hưu",
  "p3-09": "Chọn tour tham quan", "p3-10": "Máy in lại kêu", "p3-11": "Đổi lịch khám răng", "p3-12": "Mua quà cưới", "p3-13": "Bài báo về mũ bảo hiểm",
  "p3-14": "Sửa xe và thay lốp", "p3-15": "Máy bay hay tàu hỏa", "p3-16": "Bánh ghi sai chữ", "p3-17": "Tìm văn phòng mới", "p3-18": "Tham quan khu vườn",
  "p3-19": "Đồng phục sai cỡ", "p3-20": "Kết quả khảo sát khách hàng", "p3-21": "Kết quả xét nghiệm", "p3-22": "Mất hợp đồng quảng cáo", "p3-23": "Đăng ký lớp chụp ảnh",
  "p3-24": "Sơ đồ chỗ ngồi", "p3-25": "Phỏng vấn xin việc", "p3-26": "Xem căn hộ",
  "p3-27": "Trả sách trễ hạn", "p3-28": "Tìm thêm ghế", "p3-29": "Đổi chuyến bay", "p3-30": "Chai nước bị rò", "p3-31": "Cây xanh cho sảnh",
  "p3-32": "Đường đến bảo tàng", "p3-33": "Dã ngoại công ty", "p3-34": "Máy điều hòa kêu to", "p3-35": "Tài khoản bị khóa", "p3-36": "Bảng hiệu tiệm bánh",
  "p3-37": "Bài báo khen nhà hàng", "p3-38": "Cắt nước sáng thứ Năm", "p3-39": "Đi xem văn phòng",
  "p3-40": "Quên khăn trên xe buýt", "p3-41": "Thiếu nấm cho thực đơn", "p3-42": "Hội trường mất tiếng", "p3-43": "Phỏng vấn ở phòng tập", "p3-44": "Công trường chờ cửa sổ",
  "p3-45": "Bài báo quá dài", "p3-46": "Lấy kính mới", "p3-47": "Kiểm kê ngày thứ Bảy", "p3-48": "Đón đoàn khách Tanaka", "p3-49": "Tiền nước tăng gấp đôi",
  "p3-50": "Gửi quà đi Lisbon", "p3-51": "Chọn buổi hội thảo", "p3-52": "Đổi vé hòa nhạc",
  "p3-53": "Chờ bàn ở nhà hàng", "p3-54": "Tài liệu cho thực tập sinh", "p3-55": "Tàu không dừng ở Fulton", "p3-56": "Đổi màu biểu tượng", "p3-57": "Tiệm bánh sắp đóng cửa",
  "p3-58": "Xe sửa xong sớm", "p3-59": "Kế hoạch nhà hát cộng đồng", "p3-60": "Giao nhầm hoa cưới", "p3-61": "Căn hộ trên trường nhạc", "p3-62": "Phòng cho câu lạc bộ cờ",
  "p3-63": "Xe buýt đi dã ngoại", "p3-64": "Mua sơn tường", "p3-65": "Làm sạch tranh cũ",
  "p3-66": "Đổi chiếc đèn hỏng", "p3-67": "Chốt số khách ăn trưa", "p3-68": "Đăng ký chạy bán marathon", "p3-69": "Chờ kết quả xét nghiệm", "p3-70": "Biển hiệu ghi sai giờ",
  "p3-71": "Đi nhờ xe đi làm", "p3-72": "Xem nhà cần sửa", "p3-73": "Quay phim ở hải đăng", "p3-74": "Ứng dụng tốn pin", "p3-75": "Đứng nhầm cổng lâu đài",
  "p3-76": "Chọn cây cho sân hẹp", "p3-77": "Chuyến tàu bị hủy", "p3-78": "Lịch sơn văn phòng",
  "p3-79": "Hiệu thuốc hết hàng", "p3-80": "Xưởng làm đàn vĩ cầm", "p3-81": "Trần phòng tắm bị dột", "p3-82": "Họp trong nửa thời gian", "p3-83": "Túi ngủ quá mỏng",
  "p3-84": "Lời mời đến Lisbon", "p3-85": "Bỏ phiếu cho bánh ngon nhất", "p3-86": "Ngày chuyển văn phòng", "p3-87": "Báo cáo về cây cầu", "p3-88": "Kỷ niệm bốn mươi năm",
  "p3-89": "Tìm hành lý từ Zurich", "p3-90": "Kết quả khảo sát nhân viên", "p3-91": "Tấm thiệp nhầm lời chúc",
  "p3-92": "Vết cà phê trên áo vest", "p3-93": "Đặt tên cho nhà hàng", "p3-94": "Mượn xe đạp thành phố", "p3-95": "Ảnh túi bị sai màu", "p3-96": "Mời giáo sư lên radio",
  "p3-97": "Quà cho hội chợ việc làm", "p3-98": "Khu vườn của trường", "p3-99": "Sofa không vừa thang máy", "p3-100": "Bài phát biểu nghỉ hưu", "p3-101": "Chèo thuyền xem hải cẩu",
  "p3-102": "Phòng thiết kế đổi tầng", "p3-103": "Gửi tiền mừng tốt nghiệp", "p3-104": "Việc buổi tối ở bảo tàng",
  "p3-105": "Giao thiếu tám chiếc ghế", "p3-106": "Tài liệu đào tạo chờ sơ đồ", "p3-107": "Phỏng vấn quản lý nhà hàng", "p3-108": "Nhập nhầm mã đặt chỗ", "p3-109": "Máy đóng gói lãng phí bìa",
  "p3-110": "Đổi lịch bác sĩ Ellis", "p3-111": "Giá tiệc trao giải tăng", "p3-112": "Cập nhật phần mềm tối Chủ nhật", "p3-113": "Khách thiếu chỗ đỗ xe", "p3-114": "Thuê xe đi cắm trại",
  "p3-115": "Diễn giả đổi phòng", "p3-116": "Chọn nơi nghỉ dưỡng công ty", "p3-117": "Hóa đơn thợ điện tính nhầm",
  "p3-118": "Danh thiếp sai số điện thoại", "p3-119": "Vì sao nhân viên nghỉ việc", "p3-120": "Áo khoác hỏng dây kéo", "p3-121": "Tài trợ nghiên cứu pin", "p3-122": "Nhường phòng họp",
  "p3-123": "Khóa tiếng Tây Ban Nha buổi tối", "p3-124": "Thăm nhà cung cấp chai", "p3-125": "Vườn trên sân thượng", "p3-126": "Chuyến bay bị hủy vì đình công", "p3-127": "Phòng pháp chế chuyển chỗ",
  "p3-128": "Đặt cơm hộp cho cuộc họp", "p3-129": "Chọn buổi tập huấn chung", "p3-130": "Hóa đơn hội nghị tính dư",
  "p3-131": "Đèn tầng ba bị hỏng", "p3-132": "Con số trong bài báo", "p3-133": "Đăng ký phòng tập", "p3-134": "Chọn người cho nhà kho", "p3-135": "Xe đến trung tâm triển lãm",
  "p3-136": "Giao gạch sai kích thước", "p3-137": "Khách bỏ giỏ hàng", "p3-138": "Đổi cổng ra máy bay", "p3-139": "Thuê lều cho ngày hội", "p3-140": "Sửa máy in",
  "p3-141": "Tặng vợ khóa làm bánh", "p3-142": "Đổi thứ tự tham quan nhà máy", "p3-143": "Căn hộ gần trường đại học",
  "p3-144": "Chỗ để xe ngày đầu đi làm", "p3-145": "Bản dịch sách hướng dẫn", "p3-146": "Hết hạn dùng thử máy cà phê", "p3-147": "Chiếc bánh giao nhầm chỗ", "p3-148": "Chụp ảnh trong nhà kính",
  "p3-149": "Gửi xà phòng đi Canada", "p3-150": "Chọn biểu tượng công ty", "p3-151": "Hóa đơn tiền điện tăng", "p3-152": "Căn bếp mới xong trễ", "p3-153": "Chuyến tàu đi Brighton",
  "p3-154": "Chọn cỡ quảng cáo", "p3-155": "Hai phòng đổi tầng", "p3-156": "Thiếu mười hộp bút",
  "p3-157": "Thử ghế văn phòng mới", "p3-158": "Máy thuyết minh nhầm tiếng", "p3-159": "Hộ chiếu sắp hết hạn", "p3-160": "Nếm món cho tiệc kỷ niệm", "p3-161": "Phiên dịch viên bị ốm",
  "p3-162": "Cửa hàng trực tuyến trắng trang", "p3-163": "Cây cảnh bị gió lạnh", "p3-164": "Bìa tạp chí in sai tên", "p3-165": "Tối thứ Bảy thiếu người", "p3-166": "Xe buýt ra bến cảng",
  "p3-167": "Thuê phòng chứa đồ", "p3-168": "Cùng bà đi thủy cung", "p3-169": "Sơ đồ chụp ảnh cả phòng",
  "p3-170": "Xe đạp chắn lối đi", "p3-171": "Cà chua chưa chín", "p3-172": "Con chó thành con mèo", "p3-173": "Hồ bơi khách sạn đóng cửa", "p3-174": "Gian hàng cạnh nhà vệ sinh",
  "p3-175": "Quà chia tay Gloria", "p3-176": "Ba múi giờ, một cuộc gọi", "p3-177": "May áo khoác cho khách sạn", "p3-178": "Khu vườn cho ong", "p3-179": "Chỗ sạc ô tô điện",
  "p3-180": "Đặt cà phê cho cuộc họp", "p3-181": "Nhiếp ảnh gia gãy tay", "p3-182": "Nhầm chỗ ở chợ thủ công",
  "p3-183": "Lấy máy tính đã sửa", "p3-184": "Đặt hai người, đến bốn", "p3-185": "Lễ hội vào cửa miễn phí", "p3-186": "Trường dạy chó", "p3-187": "Xe chở học sinh bị hỏng",
  "p3-188": "Bảng chấm công mới", "p3-189": "Ảnh cũ trong hộp giày", "p3-190": "Bản vẽ căn bếp", "p3-191": "Máy tính cập nhật giữa đêm", "p3-192": "Đau răng cần khám gấp",
  "p3-193": "Hoa mừng em bé", "p3-194": "Tour đi bộ phố cổ", "p3-195": "Thùng đồ để nhầm chỗ",
  "p3-196": "Có nên gia hạn hợp đồng vệ sinh", "p3-197": "Hàng kẹt ở hải quan", "p3-198": "Hạn đăng ký bảo hiểm", "p3-199": "Hai bảng số liệu không khớp", "p3-200": "Gia hạn thuê xe ở Denver",
  "p3-201": "Đổi giờ diễn giả hội nghị", "p3-202": "Chọn phần mềm tính lương", "p3-203": "Biển hiệu chờ duyệt", "p3-204": "Bảo hiểm cho xe giao hàng", "p3-205": "Khách đòi đổi điều khoản",
  "p3-206": "Tìm việc làm kho", "p3-207": "Đổi lịch bảo trì dây chuyền", "p3-208": "Đơn nội thất thiếu một món",
  "p3-209": "Ít đề cử giải thưởng nhân viên", "p3-210": "Hóa đơn trả hai lần", "p3-211": "Hai phương án thiết kế sảnh", "p3-212": "Thiếu người thử sữa chua", "p3-213": "Chuyến đi thưởng nhân viên giỏi",
  "p3-214": "Phần mềm vẽ hết bản quyền", "p3-215": "Tập dùng máy tính tiền mới", "p3-216": "Thông cáo về vụ sáp nhập", "p3-217": "Sinh viên thực tập mùa hè", "p3-218": "Lỡ gian hàng hội sách",
  "p3-219": "Hai phòng đổi số điện thoại", "p3-220": "Hóa đơn khăn ga khách sạn", "p3-221": "Giao hàng ở khu doanh nghiệp",
  "p3-222": "Thư giới thiệu cho Dennis", "p3-223": "Chứng chỉ sơ cứu hết hạn", "p3-224": "Tiệm trang sức vỡ kính", "p3-225": "Tàu chở xe đạp gặp bão", "p3-226": "Gia hạn thuê tầng hai",
  "p3-227": "Tiền bản quyền bài hát", "p3-228": "Quỹ hưu trí của công ty", "p3-229": "Chọn hộp cho trà xanh", "p3-230": "Dầu ô liu tăng giá", "p3-231": "Xin thêm người cho nhóm",
  "p3-232": "Lắp Internet văn phòng mới", "p3-233": "Gửi hợp đồng đi Madrid", "p3-234": "Mượn xe chở cửa mẫu",
  "p3-235": "Mua hay thuê xe nâng", "p3-236": "Xe giao hàng làm ồn", "p3-237": "Người làm hộp quà nghỉ hưu", "p3-238": "Khách sạn hết phòng", "p3-239": "Biểu tượng giống tiệm bánh",
  "p3-240": "Nhãn giá sai loại tiền", "p3-241": "Mưa đúng ngày đi thuyền", "p3-242": "Quán cà phê vắng vì sửa đường", "p3-243": "Cúp khắc sai tên", "p3-244": "Phần mềm khai chi phí",
  "p3-245": "Vay tiền mua xe bán đồ ăn", "p3-246": "Ngày đầu làm ở kho", "p3-247": "Thuê xe cho dàn hợp xướng",
  "p3-248": "Tài trợ giải marathon", "p3-249": "Báo cáo in nhầm bản cũ", "p3-250": "Hóa đơn điện thoại từ Thụy Sĩ", "p3-251": "Tặng máy tính cũ cho trường", "p3-252": "Đến nhầm ngày hẹn",
  "p3-253": "Tiền phạt đỗ xe giao hàng", "p3-254": "Còn lại hai ứng viên", "p3-255": "Thực đơn dịch sai", "p3-256": "Mất điện ở tiệm kem", "p3-257": "Chờ chương cuối cuốn sách",
  "p3-258": "Gói tập huấn ở khách sạn", "p3-259": "Hẹn phỏng vấn cho tạp chí", "p3-260": "Sinh viên thăm xưởng thuyền",
  "p3-261": "Lắp pin mặt trời trên mái kho", "p3-262": "Hồ sơ bị ngập nước", "p3-263": "Cho thuê bếp căng tin", "p3-264": "Hủy phần mềm trễ hạn", "p3-265": "Tác giả kẹt trên tàu",
  "p3-266": "Ai mở thùng rác khách sạn", "p3-267": "Chọn nhạc cho tiệc mùa hè", "p3-268": "Phí ngân hàng quá cao", "p3-269": "Xe đưa nhân viên về đêm", "p3-270": "Tòa nhà đóng cửa thứ Sáu",
  "p3-271": "Kiểm tra bình chữa cháy", "p3-272": "Khóa xe đạp đứng thứ ba", "p3-273": "Thùng gỗ cho bức tượng",
  "p3-274": "Tên sản phẩm gây cười", "p3-275": "Phòng tiệc đặt trùng ngày", "p3-276": "Ảnh bìa đã có người dùng", "p3-277": "Bán xe tải cũ trên mạng", "p3-278": "Gối cho bệnh viện",
  "p3-279": "Họp cổ đông trùng chung kết", "p3-280": "Trò chơi cho trẻ em", "p3-281": "Thực tập sinh sợ điện thoại", "p3-282": "Dầu ô liu không có nhãn", "p3-283": "Robot lau nhà dùng thử",
  "p3-284": "Giá phòng tập cho công ty", "p3-285": "Bàn đứng cho người cao", "p3-286": "Chọn ngày chụp ngoài trời",
  "p3-287": "Gọi nhầm để đặt pizza", "p3-288": "Đổi giờ, cửa không mở", "p3-289": "Khách thử giày rồi mua trên mạng", "p3-290": "Cửa mở lúc hai giờ sáng", "p3-291": "Vẽ tranh lên tường nhà máy",
  "p3-292": "Lời chê nhầm khách sạn", "p3-293": "Nhạc chờ điện thoại", "p3-294": "Mượn máy xay cà phê", "p3-295": "Khách bị ghi trùng tên", "p3-296": "Quy định lương hưu khó hiểu",
  "p3-297": "Rửa xe cho công ty", "p3-298": "Thùng ghế giao nhầm nhà", "p3-299": "Máy sưởi cho phòng chờ",
  "p4-01": "Tàu đổi sân ga", "p4-02": "Tin nhắn về căn hộ", "p4-03": "Quầy tự thanh toán", "p4-04": "Trung tâm cộng đồng nghỉ lễ", "p4-05": "Lễ trao giải doanh nghiệp xanh",
  "p4-06": "Đổi phòng lớp học", "p4-07": "Tin giao thông buổi sáng", "p4-08": "Nhà hàng mở bữa sáng", "p4-09": "Quảng cáo giao đồ tận nhà", "p4-10": "Bảo tàng đồng hồ",
  "p4-11": "Khuyến mãi ở siêu thị", "p4-12": "Thực đơn in sai giá", "p4-13": "Tham quan nhà máy sô-cô-la", "p4-14": "Khánh thành cây cầu", "p4-15": "Cần người giúp kho hàng",
  "p4-16": "Chương trình về họp hành", "p4-17": "Hủy chuyến phà", "p4-18": "Bài nói chia tay công ty", "p4-19": "Văn phòng luật chuyển địa chỉ", "p4-20": "Ngày đầu đào tạo",
  "p4-21": "Dẫn khách qua cầu", "p4-22": "Hết loại giấy vàng", "p4-23": "Chương trình làm vườn", "p4-24": "Cách chấm công mới", "p4-25": "Tổng đài nhà hát",
  "p4-26": "Doanh số theo khu vực", "p4-27": "Rô-bốt lau cửa sổ", "p4-28": "Cơ trưởng thông báo", "p4-29": "Giải nhà thiết kế trẻ", "p4-30": "Sửa xe đạp",
  "p4-31": "Khu vườn cây đóng cửa sớm", "p4-32": "Pin máy tính bị phồng", "p4-33": "Chuyến tàu ngược sông", "p4-34": "Thêm quầy an ninh", "p4-35": "Từ kế toán thành thợ bánh",
  "p4-36": "Ngày đầu của tiếp viên", "p4-37": "Thời tiết ven biển", "p4-38": "Bản đồ trên điện thoại", "p4-39": "Nếm thử cà phê", "p4-40": "Lịch kiểm tra thang máy",
  "p4-41": "Đổi phòng đào tạo", "p4-42": "Chuyến bay trễ vì tuyết", "p4-43": "Dịch vụ dán nhãn đồ", "p4-44": "Trồng cây bên sông", "p4-45": "Đổi người dẫn chương trình sáng",
  "p4-46": "Có nên đặt thêm ô", "p4-47": "Phòng khám nghỉ lễ", "p4-48": "Nhà làm thủy tinh", "p4-49": "Khai trương cửa hàng", "p4-50": "Xe cam đổ trên cao tốc",
  "p4-51": "Dặn dò trước chuyến sông băng", "p4-52": "Bức thư sau khung ảnh", "p4-53": "Bữa tối trong lọ thủy tinh", "p4-54": "Máy in lạc đường", "p4-55": "Chung kết nhà sáng chế trẻ",
  "p4-56": "Làm sạch đường ống nước", "p4-57": "Học nhạc lúc lớn tuổi", "p4-58": "Khi khách hàng tức giận", "p4-59": "Những cuốn sách bí ẩn", "p4-60": "Trình diễn nấu ăn đổi giờ",
  "p4-61": "Đi chợ cùng Silvio", "p4-62": "Chiếc áo khoác để quên", "p4-63": "Thay cửa sổ cũ", "p4-64": "Tuần đầu của thực tập sinh", "p4-65": "Chú chó ở nhà ga",
  "p4-66": "Vì sao bánh mì bán chậm", "p4-67": "Diễn viên kẹt thang máy", "p4-68": "Thiệp mời ghi sai thứ", "p4-69": "Hái dâu ở Sunny Acres", "p4-70": "Lời chào của cơ trưởng",
  "p4-71": "Đêm cuối liên hoan phim", "p4-72": "Khoản mua đáng ngờ", "p4-73": "Cho mượn đèn dùng thử", "p4-74": "Thực đơn trưa tám phút", "p4-75": "Món quà đáng nhớ nhất",
  "p4-76": "Giữ lại vườn táo", "p4-77": "Buổi học vẽ đầu tiên", "p4-78": "Cuộc thi bơi đổi chỗ", "p4-79": "Phân loại quần áo cũ", "p4-80": "Thử nghiệm giấy gói sô-cô-la",
  "p4-81": "Tổng đài ngân hàng ngày lễ", "p4-82": "Tiết kiệm điện ở công ty", "p4-83": "Tham quan nhà máy nội thất", "p4-84": "Vé máy bay đi Singapore", "p4-85": "Công ty quần áo đóng cửa hàng",
  "p4-86": "Đổi người hướng dẫn hội thảo", "p4-87": "Phần mềm xử lý biên lai", "p4-88": "Vinh danh quản lý khách sạn", "p4-89": "Đổi thứ tự giao hàng", "p4-90": "Doanh số quý một theo khu vực",
  "p4-91": "Tàu dừng ở Milton", "p4-92": "Ký hợp đồng thuê sớm", "p4-93": "Nâng vật nặng đúng cách", "p4-94": "Dặn dò trước giờ mở gian hàng", "p4-95": "Thư viện mở đến nửa đêm",
  "p4-96": "Tin về văn phòng mới", "p4-97": "Gửi hóa đơn qua mạng", "p4-98": "Quỹ học bổng chín năm", "p4-99": "Xếp phòng ở khách sạn", "p4-100": "Khách tìm đến trang web",
  "p4-101": "Đổi lịch thu gom rác", "p4-102": "Khách sạn thành xưởng học", "p4-103": "Phòng đồ thất lạc", "p4-104": "Người liên hệ cho khách ở Turin", "p4-105": "Xe có chỗ bị gỉ",
  "p4-106": "Thử chuông và diễn tập", "p4-107": "Lưu giữ hồ sơ giấy", "p4-108": "Triển lãm ảnh công trường", "p4-109": "Quy định từng tầng thư viện", "p4-110": "Vì sao khách bỏ đi",
  "p4-111": "Bữa tối trên tàu Silver Star", "p4-112": "Bốn bậc lên sân khấu", "p4-113": "Tập lắng nghe khách", "p4-114": "Dự báo mưa đêm", "p4-115": "Ứng dụng cần chữ to hơn",
  "p4-116": "Loa ghi lại cuộc họp", "p4-117": "Thăm nhà máy sô-cô-la", "p4-118": "Hai công ty sáp nhập", "p4-119": "Dọn sạch bờ biển", "p4-120": "Đặt vé nhà hát cho nhóm",
  "p4-121": "Bác sĩ dời lịch hẹn", "p4-122": "Bốn chiếc lọ giữ tiền", "p4-123": "Nhà bếp trong lâu đài", "p4-124": "Ngày hội thể thao công ty", "p4-125": "Chuyển văn phòng cuối tuần",
  "p4-126": "Robot trong nhà kho", "p4-127": "Cây cầu cũ bị nứt", "p4-128": "Chiếc áo khoác của Albert", "p4-129": "Lớp thủy tinh dời ngày", "p4-130": "Điểm thân thiện của cửa hàng",
  "p4-131": "Đọc đồng hồ nước", "p4-132": "Nuôi ong trên mái nhà", "p4-133": "Phòng tranh sắp đóng cửa", "p4-134": "Phòng yên tĩnh", "p4-135": "Bữa trưa cho cả nhóm",
  "p4-136": "Lời chào từ buồng lái", "p4-137": "Phân loại thực phẩm", "p4-138": "Ý tưởng hay nhất năm", "p4-139": "Bốn đường mòn núi Crow", "p4-140": "Chi phí hội nghị",
  "p4-141": "Chiếc bông tai để quên", "p4-142": "Người thợ đồng hồ trẻ", "p4-143": "Nếm phô mai ở cửa hàng", "p4-144": "Phiên dịch ở hội nghị", "p4-145": "Thư cảm ơn viết tay",
  "p4-146": "Sáu cây trên quảng trường", "p4-147": "Quầy tính tiền khó tìm", "p4-148": "Tìm nước dưới sa mạc", "p4-149": "Ngày đầu đi đưa thư", "p4-150": "Ngày nhiều cuộc gọi nhất",
  "p4-151": "Mời phỏng vấn lần hai", "p4-152": "Chuyến bay kín chỗ", "p4-153": "Xây nhà máy ở Dunmore", "p4-154": "Bảo vệ dữ liệu khách hàng", "p4-155": "Hộp giày đầy hóa đơn",
  "p4-156": "Thu hồi ấm đun nước", "p4-157": "Xem tầng văn phòng cho thuê", "p4-158": "Giới thiệu diễn giả Castellano", "p4-159": "Đổi thứ tự bài nói", "p4-160": "Vì sao áo khoác bị trả lại",
  "p4-161": "Hết loại vải bọc ghế", "p4-162": "Tellum dời trụ sở", "p4-163": "Xe khách dừng nghỉ", "p4-164": "Tuần đầu ở trung tâm khách hàng", "p4-165": "Dạy ngoại ngữ tại công ty",
  "p4-166": "Tự chọn giờ bắt đầu", "p4-167": "Khánh thành trung tâm nghiên cứu", "p4-168": "Tham quan khu điện gió", "p4-169": "Ngày tập huấn đổi phòng", "p4-170": "So sánh hãng giao hàng",
  "p4-171": "Tìm lễ tân tạm thời", "p4-172": "Bốc thăm ở hội chợ", "p4-173": "Hủy giấy tờ cũ", "p4-174": "Mặc gì khi trời nóng", "p4-175": "Nhà in báo lúc mười giờ đêm",
  "p4-176": "Đào cảng sâu thêm", "p4-177": "Dùng phòng họp video", "p4-178": "Sai lầm năm nghìn chiếc ô", "p4-179": "Đổi lịch công trường vì mưa", "p4-180": "Một tuần của nhóm bán hàng",
  "p4-181": "Chưa có trang chiếu", "p4-182": "Cửa hàng sắp đóng cửa", "p4-183": "Bàn ghế văn phòng cũ", "p4-184": "Không ai có bàn riêng", "p4-185": "Xưởng đúc chuông",
  "p4-186": "Bay thẳng đến Copenhagen", "p4-187": "Nhận ra tiền giả", "p4-188": "Cảm ơn ca đêm", "p4-189": "Chia lại giờ nghỉ trưa", "p4-190": "Bỏ cốc cà phê vào thùng nào",
  "p4-191": "Hai câu khó trong hợp đồng", "p4-192": "Báo cháy vì bánh mì nướng", "p4-193": "Dịch vụ nghe điện thoại thay", "p4-194": "Bớt bay, họp qua video", "p4-195": "Xưởng ép dầu ô liu",
  "p4-196": "Cấm xe tải ban ngày", "p4-197": "Tập gặp khách hàng mới", "p4-198": "Lễ tốt nghiệp thợ trẻ", "p4-199": "Màu ba lô bán chậm nhất", "p4-200": "Diễn tập chữa cháy",
  "p4-201": "Bản vẽ xưởng được duyệt", "p4-202": "Đổi máy bay, đổi chỗ ngồi", "p4-203": "Sửa xe đạp tại công ty", "p4-204": "Khách chờ máy chín phút", "p4-205": "Nhà máy tái chế thủy tinh",
  "p4-206": "Đơn hàng tàu gỗ từ Nhật", "p4-207": "Vệ sinh ở xưởng mì", "p4-208": "Bữa tối đấu giá từ thiện", "p4-209": "Mọi người đi làm bằng gì", "p4-210": "Thang máy lên buổi tiếp tân",
  "p4-211": "Chuyển bể cá thế nào", "p4-212": "Dã ngoại của công ty", "p4-213": "Phòng họp trên tàu điện", "p4-214": "Khách chậm trả tiền", "p4-215": "Tham quan đài phát thanh",
  "p4-216": "Xe buýt chạy lại", "p4-217": "Cách nhớ tên khách", "p4-218": "Giám đốc nhà máy mới", "p4-219": "Khách chê Internet", "p4-220": "Toa tàu hỏng máy sưởi",
  "p4-221": "Ảnh tiệc kỷ niệm", "p4-222": "Bếp mất điện, ăn ở xe bán đồ ăn", "p4-223": "Viết hộ bài phát biểu", "p4-224": "Bớt số sản phẩm", "p4-225": "Nhà máy bút chì",
  "p4-226": "Ngôi nhà in ra từ máy", "p4-227": "Dùng thang cho an toàn", "p4-228": "Người khách thứ một triệu", "p4-229": "Vì sao ít gia đình đến bảo tàng", "p4-230": "Tour thành phố đi ngược",
};

const bare = (w: string) => w.replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "").replace(/'s$/, "");
const NOT_NAMES = new Set("I I'm I'll I'd I've ID A.M P.M Web Congratulations Happy Birthday January February March April May June July August September October November December Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" "));

/** Tên riêng: viết hoa giữa câu. Tên chỉ đứng đầu câu thì không tự nhận ra được nên ghi tay. */
const names = new Set(["Priya", "Raj", "Sam", "Pine", "Hillside", "Raymond", "Nora"]);
const common = new Set<string>();
const scan = (text: string, visit: (word: string, index: number, first: boolean) => void) => {
  let first = true;
  text.split(/\s+/).forEach((raw, index) => {
    visit(bare(raw), index, first);
    first = /[.!?]["”]?$/.test(raw) && !/^(Mr|Mrs|Ms|Dr)\.$/.test(raw);
  });
};

const heard = groups.filter((g) => g.audio).map((g, index) => ({ key: g.key, index, lines: splitSentences(g.passage) }));
for (const { text } of heard.flatMap((g) => g.lines)) {
  scan(text, (word, _, first) => {
    if (/^[a-z]/.test(word)) common.add(word);
    else if (!first && /^[A-Z]/.test(word) && !NOT_NAMES.has(word)) names.add(word);
  });
}
function nameIndexes(text: string) {
  const out: number[] = [];
  scan(text, (word, index, first) => {
    if (names.has(word) && !(first && common.has(word.toLowerCase()))) out.push(index);
  });
  return out;
}

const vocabulary = new Map<string, DictationWord>();
for (const { id, word, ipa, meaning } of WORDS) {
  const key = word.toLowerCase();
  if (/^[a-z]{3,}$/.test(key) && !vocabulary.has(key)) vocabulary.set(key, { id, word, ipa, meaning });
}

/** Tìm từ gốc trong kho từ vựng: "deliveries" → "delivery", "stopped" → "stop". */
export function lookUp(word: string): DictationWord | undefined {
  const w = word.toLowerCase();
  // "News" không phải số nhiều của "new".
  if (w === "news") return vocabulary.get(w);
  const stem = (suffix: RegExp) => (suffix.test(w) ? w.replace(suffix, "") : null);
  const candidates = [w, stem(/s$/), stem(/es$/), w.replace(/ies$/, "y"), w.replace(/ied$/, "y")];
  for (const cut of [stem(/ed$/), stem(/ing$/)]) if (cut) candidates.push(cut, `${cut}e`, /([a-z])\1$/.test(cut) ? cut.slice(0, -1) : null);
  for (const c of candidates) if (c && vocabulary.has(c)) return vocabulary.get(c);
}

export const dictationAudio = (key: string, index: number) => `/audio/chinh-ta/${key}-${String(index + 1).padStart(2, "0")}.mp3`;

export type DictationSet = { key: string; part: 3 | 4; number: number; title: string; audio: string; sentences: (DictationSentence & { accent: Accent })[] };

export const DICTATION_SETS: DictationSet[] = heard.map(({ key, index: position, lines }) => ({
  key, part: (key.startsWith("p3") ? 3 : 4) as 3 | 4, number: Number(key.slice(3)), title: TITLES[key] ?? "", audio: `/audio/${key}.mp3`,
  sentences: lines.map(({ speaker, text }, index) => {
    const tokens = tokenize(text);
    const nameAt = nameIndexes(text);
    const words: Record<number, DictationWord> = {};
    tokens.forEach((t, i) => {
      const found = t.parts.length === 1 && !nameAt.includes(i) && lookUp(t.parts[0]);
      if (found) words[i] = found;
    });
    return { speaker, accent: accentOf(speakerVoice(position, speaker)), text, audio: dictationAudio(key, index), names: nameAt, blanks: chooseBlanks(tokens, nameAt, Object.keys(words).map(Number)), words };
  }),
})).sort((a, b) => a.part - b.part || a.number - b.number);

export const dictationSet = (key: string) => DICTATION_SETS.find((s) => s.key === key);
