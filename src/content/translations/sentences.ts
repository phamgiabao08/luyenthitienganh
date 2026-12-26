/**
 * Bản dịch câu lẻ. Tự dịch, chưa qua giáo viên duyệt.
 * Part 1: bốn câu mô tả. Part 2: câu hỏi rồi ba câu đáp. Part 5: cả câu khi đã điền đáp án đúng.
 */
export const SENTENCES = `
p1-01|Anh ấy đang trả tiền mua báo.|Anh ấy đang tháo khăn quàng.|Anh ấy đang cầm một cuốn sách.|Anh ấy đang bỏ sách vào túi.
p1-02|Một người đàn ông đang đi bộ cạnh đoàn tàu.|Một người đàn ông đang lên tàu.|Vài hành khách đang ngồi trên hành lý.|Một đoàn tàu đang qua cầu.
p1-03|Anh ấy đang mở cửa tàu.|Anh ấy đang nhìn điện thoại.|Anh ấy đang treo áo khoác lên.|Anh ấy đang đứng gần một đoàn tàu đang chạy.
p1-04|Họ đang bắt tay nhau.|Các bảng thực đơn treo phía trên quầy.|Mọi chỗ ngồi đều có người.|Một trong những người đàn ông đang quét sàn.
p1-05|Một người đàn ông đang làm việc trên máy tính xách tay.|Một người phục vụ đang bưng khay.|Họ đang đứng xếp hàng.|Vài người đang lau cửa sổ.
p1-06|Đèn được đặt trên bàn.|Nhà hàng không có ai.|Khách đang ngồi ở bàn.|Đầu bếp đang chuẩn bị bữa ăn trong bếp.
p1-07|Mọi người đang ra khỏi taxi.|Một người phụ nữ đang nắm tay một đứa trẻ.|Một đứa trẻ đang ngồi trên ghế dài.|Sân ga đang được lau dọn.
p1-08|Trái cây đang được cắt thành miếng.|Vài quả chuối đang treo trên cây.|Một chiếc giỏ đựng đầy rau.|Một ít trái cây được đặt trên giấy báo.
p1-09|Vài người tụ tập bên ngoài một tòa nhà.|Một tấm biển đang được gỡ xuống.|Các cửa sổ được che rèm.|Người mua hàng đang đẩy xe qua một lối đi.
p1-10|Hành khách đang đợi trên sân ga.|Một đoàn tàu đang dừng ở ga.|Vài đường ray chạy song song nhau.|Công nhân đang sửa đường.
p1-11|Anh ấy đang đóng tủ.|Anh ấy đang gõ máy tính xách tay.|Anh ấy đang tưới cây.|Anh ấy đang dời bàn.
p1-12|Vài đôi giày xếp thành hàng trên kệ.|Một khách mua hàng đang thử áo khoác.|Quần áo đang được gấp.|Quần áo đang treo trên giá.
p1-13|Một chiếc đồng hồ gắn trên tòa nhà.|Một cửa sổ đang được sơn.|Một người đàn ông đang sửa đồng hồ.|Gạch chất đống trên mặt đất.
p1-14|Mọi người đang bước vào phòng họp.|Ghế được xếp chồng ở góc phòng.|Ghế được đặt quanh những chiếc bàn dài.|Một màn hình đang được hạ từ trần xuống.
p1-15|Một người đàn ông đang chất hàng lên xe tải.|Một người đàn ông đang ngồi trên xe máy.|Một người đàn ông đang đóng cửa nhà để xe.|Một người đàn ông đang trèo cây.
p1-16|Ai đó đang rót một tách cà phê.|Một chiếc túi treo trên ghế.|Vài chiếc ly đang được rửa.|Ai đó đang viết vào sổ.
p1-17|Một người đàn ông đang lau cửa sổ.|Một người đàn ông đang chuẩn bị đồ ăn.|Vài người đang ngồi ở bàn.|Vài chiếc nồi đang được cất vào tủ.
p1-18|Đồ uống được đặt trên bàn.|Người phục vụ đang rót nước ép.|Bàn đang được dọn.|Hoa đang được trồng ngoài trời.
p1-19|Áo sơ mi đang được xếp vào thùng.|Chủ tiệm đang đếm tiền.|Đèn đang treo từ trần nhà.|Mọi giá treo đều trống.
p1-20|Ai đó đang đeo găng tay.|Ai đó đang ủi áo sơ mi.|Chỉ đang được cắt bằng kéo.|Ai đó đang làm việc bên khung cửi.
p2-01|Ai sẽ phụ trách buổi tập huấn an toàn hôm thứ Hai?|Ở phòng họp chính.|Tôi nghĩ là cô Patel.|Vâng, nó rất hữu ích.
p2-02|Mình nên in tờ giới thiệu ở đây hay gửi ra tiệm in?|Ra tiệm sẽ rẻ hơn.|Khoảng hai trăm trang.|Cô ấy là nhà thiết kế đồ họa.
p2-03|Khi nào máy tính xách tay mới được giao?|Tôi nghĩ là đến phòng kho ở tầng ba.|Một nhà cung cấp khác.|Sáng nay anh không thấy email à?
p2-04|Tôi nên để những hợp đồng đã ký này ở đâu?|Trước năm giờ.|Trên bàn ông Hall giúp tôi.|Anh ấy đã ký hợp đồng thuê thêm hai năm.
p2-05|Vì sao chuyến tàu đi Osaka bị trễ?|Vì tuyết rơi dày.|Tôi nghĩ nó chạy từ sân ga số sáu.|Cho tôi một vé khứ hồi đi Osaka.
p2-06|Anh đã gặp kế toán mới rồi phải không?|Đó là tài khoản tiết kiệm cho các con tôi.|Không, đếm lại đi.|Rồi, hôm qua chúng tôi ăn trưa với nhau.
p2-07|Anh giúp tôi dời cái tủ này được không?|Được, đợi tôi một phút.|Tôi thấy đó là một bài phát biểu rất cảm động.|Trong ngăn kéo trên cùng.
p2-08|Bao lâu anh cập nhật danh sách khách hàng một lần?|Gần ba trăm cái tên.|Bằng cách gửi email.|Thường là mỗi tháng một lần.
p2-09|Máy in tầng hai lại hết mực rồi.|Vâng, in cả hai mặt.|Hôm nay tôi sẽ đặt thêm.|Cô ấy là một họa sĩ giỏi.
p2-10|Bên phục vụ tiệc không mang đủ ghế à?|Không, mình cần thêm mười chiếc.|Ông ấy chủ trì ủy ban.|Đồ ăn ngon tuyệt.
p2-11|Mấy giờ hiệu thuốc đóng cửa?|Chín giờ vào ngày thường.|Nó gần ngân hàng.|Vâng, đó là nông trại của tôi.
p2-12|Trong những chiếc ghế này, anh đặt chiếc nào?|Chúng được xếp theo thứ tự bảng chữ cái.|Chiếc có chân kim loại.|Anh ấy ngồi cạnh cửa sổ.
p2-13|Ai đã duyệt ngân sách đi công tác?|Đến văn phòng của chúng tôi ở Singapore.|Vâng, năm nay nó cải thiện nhiều.|Giám đốc tài chính.
p2-14|Khi nào phải trả tiền thuê nhà?|Vào ngày mồng một hằng tháng.|Tôi cũng vậy.|Một căn hộ hai phòng ngủ.
p2-15|Tôi tìm tài liệu hướng dẫn đào tạo ở đâu?|Thứ Ba tuần trước.|Nó ở trên ổ dùng chung.|Anh ấy là huấn luyện viên cá nhân ở phòng tập của tôi.
p2-16|Sao anh rời cuộc họp sớm vậy?|Ở phòng số bốn.|Vâng, trễ hơn một chút.|Tôi phải ra sân bay cho kịp chuyến.
p2-17|Buổi phỏng vấn thế nào?|Tôi nghĩ là rất tốt.|Bằng tàu điện ngầm, vì trời mưa.|Từ trên này nhìn ra rất đẹp.
p2-18|Phí hội viên một năm là bao nhiêu?|Trong mười hai tháng.|Tùy vào tuổi của bạn.|Có khoảng năm mươi hội viên mới.
p2-19|Chiều nay phòng họp có trống không?|Không, có người đặt đến năm giờ rồi.|Có, tôi đã dự.|Chiếc bàn này có loại gỗ sồi.
p2-20|Anh làm xong báo cáo bán hàng chưa?|Tuần này nó đang giảm giá.|Tôi đang kiểm tra lại số liệu.|Một người dẫn bản tin thời tiết.
p2-21|Thang máy này chậm kinh khủng nhỉ?|Ở tầng mười.|Xin lái chậm hơn.|Lần sau mình đi thang bộ đi.
p2-22|Anh muốn gặp hôm thứ Ba hay thứ Tư hơn?|Ngày nào tôi cũng được.|Vâng, tôi muốn.|Cuộc họp dài hơn tôi tưởng.
p2-23|Hay mình mời các bạn thực tập mới đi ăn trưa?|Vì nó đóng cửa.|Ý hay đấy.|Rẽ trái ở ngã tư.
p2-24|Tôi không kết nối được vào mạng.|Anh ấy làm trong ngành truyền hình.|Vâng, một chuyến bay nối chuyến.|Anh đã nhập mật khẩu mới chưa?
p2-25|Anh không đến tiệc chia tay nghỉ hưu à?|Tan làm tôi sẽ đến.|Một bộ lốp mới.|Cô ấy ở phòng tiếp thị.
p2-26|Ai để chiếc ô này cạnh cửa vậy?|Có thể là của Karen.|Vâng, trời đang mưa.|Cạnh thang máy.
p2-27|Khi nào cửa hàng mới khai trương?|Trên phố Baker.|Đến tháng Mười mới mở.|Tôi đóng nó rồi.
p2-28|Anh mang xe đi sửa ở đâu?|Khoảng hai trăm đô la.|Vì phanh bị mòn.|Ở một xưởng gần văn phòng tôi.
p2-29|Anh có cần giúp với mấy cái thùng đó không?|Một hộp kẹp giấy.|Cảm ơn, chúng khá nặng.|Anh ấy rất nhiệt tình.
p2-30|Sao hôm nay căng tin đóng cửa?|Họ đang thay sàn.|Một chiếc bánh mì kẹp gà.|Nó khá gần đây.
p2-31|Cập nhật phần mềm mất bao lâu?|Ba giờ chiều thứ Sáu hằng tuần.|Trên máy tính của anh, không phải máy tôi.|Chưa đến một tiếng.
p2-32|Anh không lái xe đến hội nghị phải không?|Tài xế đến trễ hai mươi phút.|Không, tôi đi tàu.|Hội nghị rất hay.
p2-33|Tôi nên mặc gì đến bữa tối trao giải?|Thiệp mời ghi là trang phục trang trọng.|Ở khách sạn Grand.|Cho tôi món cá.
p2-34|Thợ sửa ống nước đã đến chưa?|Ba giờ anh ấy đến.|Anh sẽ cần một cái kìm.|Vâng, sáng nào tôi cũng nghe thấy.
p2-35|Tôi nên gửi hóa đơn qua bưu điện hay email?|Vâng, anh nên làm thế.|Ba trăm đô la.|Email nhanh hơn.
p2-36|Máy photocopy lại hỏng rồi.|Cho tôi hai bản.|Mình dùng máy trên lầu đi.|Tôi làm việc cuối tuần.
p2-37|Chuyến tàu nào đi sân bay?|Chuyến ở sân ga số chín.|Ở sân bay đang mưa.|Trước bốn rưỡi.
p2-38|Hôm qua Marcus chưa ký hợp đồng thuê à?|Theo tôi biết thì ít nhất hai lần một tuần.|Có tấm biển cạnh cổng.|Chưa, anh ấy muốn đọc lại.
p2-39|Có bao nhiêu người đăng ký buổi tập huấn?|Ở phòng mười hai, trên tầng hai.|Để tôi xem danh sách.|Nó kéo dài tổng cộng khoảng hai tiếng.
p2-40|Anh vặn nhỏ nhạc được không?|Xin lỗi, tôi không nhận ra là nó to thế.|Rẽ trái ở ngân hàng.|Cô ấy chơi piano.
p2-41|Ai sẽ thay cô Lund khi cô ấy nghỉ hưu?|Lốp xe đã được thay.|Tôi nghĩ là vào cuối năm.|Họ chưa quyết định.
p2-42|Gần đây có hiệu thuốc không?|Anh ấy đang học ngành nông nghiệp.|Có, ngay qua bưu điện.|Tôi thấy khỏe hơn nhiều.
p2-43|Lần gần nhất anh gặp khách hàng là khi nào?|Cô ấy là kiến trúc sư.|Ở trụ sở chính của họ.|Khoảng một tháng trước.
p2-44|Sao anh không nghỉ một lát?|Tôi chỉ cần làm xong trang này.|Tuần trước nó bị hỏng.|Đi theo lối ra thứ hai.
p2-45|Tôi muốn đổi lịch hẹn.|Tiền thừa của anh đây, chúc anh một ngày tốt lành.|Một phòng khám nha khoa.|Được ạ, ngày nào thì tiện cho anh?
p2-46|Anh muốn ăn ngoài trời hay trong này?|Không, tôi không làm thế.|Trời hơi lạnh nhỉ?|Bữa ăn ngon tuyệt.
p2-47|Tôi treo áo khoác ở đâu được?|Nó làm bằng len.|Có móc phía sau cửa.|Vâng, anh mặc trông rất đẹp.
p2-48|Báo cáo tiếp thị đến hạn vào thứ Năm phải không?|Anh ấy cũng vậy.|Vâng, trước mười hai giờ trưa.|Ở siêu thị.
p2-49|Anh thấy căn hộ thế nào?|Bếp quá nhỏ với chúng tôi.|Ở tầng năm.|Cô ấy chuyển sang phòng khác rồi.
p2-50|Mình gặp nhau rồi phải không?|Mình sẽ gặp sau bữa trưa.|Trước chín giờ.|Vâng, ở triển lãm thương mại tại Milan.
p2-51|Tôi nên để những tập hồ sơ này ở đâu?|Trên kệ cạnh cửa sổ.|Ở cửa hàng mỗi cái giá ba mươi xu.|Đây là phiên bản cũ hơn của mẫu đơn.
p2-52|Ngày mai ai đọc diễn văn khai mạc?|Lúc mười giờ ở hội trường chính.|Tôi nghĩ là cô Alvarado.|Vâng, cửa mở sẵn rồi.
p2-53|Vì sao lô hàng bị trễ?|Thường là bằng xe tải.|Vào thứ Tư.|Có bão ở vùng ven biển.
p2-54|Anh làm xong số liệu bán hàng chưa?|Tôi cần thêm một tiếng.|Tuần này nó đang giảm giá.|Anh ấy về thứ hai.
p2-55|Mình đi thang bộ hay thang máy?|Ở tầng ba, cạnh phòng nghỉ.|Vâng, ngày nào tôi cũng đi.|Chỉ lên có một tầng thôi.
p2-56|Từ đây đến trung tâm hội nghị bao xa?|Khoảng ba trăm người.|Đi bộ mười phút.|Từ tháng Tư năm ngoái.
p2-57|Anh đặt thêm giấy rồi phải không?|Rồi, thứ Hai giấy về.|Theo thứ tự bảng chữ cái.|Tôi đọc tin đó trên báo.
p2-58|Khi nào công bố kết quả?|Đó là một kết quả tuyệt vời.|Ở sảnh chính, gần lối vào.|Ngay khi kiểm tra xong.
p2-59|Anh chỉ tôi cách dùng máy quét này được không?|Một mật khẩu mới.|Được, đợi tôi một phút.|Vâng, buổi diễn rất hay.
p2-60|Cách nhanh nhất để đến nhà ga là gì?|Giờ này thì đi tàu điện ngầm.|Có tất cả hai mươi sân ga.|Nó thường khởi hành khoảng mười hai giờ trưa.
p2-61|Tôi không tìm thấy thẻ an ninh của mình.|Đó là trang web an toàn dành cho nhân viên.|Anh đã tìm trong xe chưa?|Hư hỏng nặng.
p2-62|Tuần này ông Dawson không phải đang nghỉ phép à?|Khách sạn rất đẹp.|Mười ngày một năm.|Không, tuần sau cơ.
p2-63|Đến lượt ai dọn bếp?|Rẽ phải ở góc đường.|Hôm qua tôi dọn rồi.|Tủ bếp mới.
p2-64|Phiền anh đóng cửa sổ đó được không?|Không phiền gì cả.|Nó khá gần.|Cửa sổ có hai lớp kính.
p2-65|Anh thích ứng viên nào nhất?|Ngày vẫn chưa được ấn định.|Vâng, tôi thích nó.|Người đến từ Toronto.
p2-66|Khách hàng có nhận đề nghị của mình không?|Họ muốn có một tuần để quyết định.|Anh ấy là kế toán.|Chính thức thì tòa nhà mở cửa vào tháng Sáu.
p2-67|Anh biết đến vị trí này bằng cách nào?|Nó nằm ở chỗ đẹp cạnh cửa sổ.|Tôi ở đây đến sáu giờ.|Từ một đồng nghiệp cũ.
p2-68|Mình mời các bạn thực tập đi ăn trưa đi.|Thực đơn ở trên tường.|Ý hay đấy.|Anh ấy đã từ chối.
p2-69|Tấm ảnh này chụp ở đâu?|Trước cửa hàng đầu tiên của chúng tôi.|Mất hai tiếng.|Máy ảnh của tôi hỏng rồi.
p2-70|Anh có muốn tôi in chương trình họp không?|Một thiết kế trung tính về giới.|Mọi người đều có trong điện thoại rồi.|Chiếc máy in đó đắt lắm.
p2-71|Chuyến tàu đi Lyon chạy lúc sáu giờ phải không?|Sáu người sẽ đi.|Tối qua tôi tập luyện.|Thật ra nó đã dời sang bảy giờ.
p2-72|Hay mình gặp ở quán cà phê nhé?|Được, gặp anh ở đó.|Vì nó đóng cửa.|Không, tôi ít ăn thịt lắm.
p2-73|Kỹ thuật viên nói gì về máy sưởi?|Ở nhà hát.|Cô ấy sẽ phải đặt một linh kiện.|Hôm nay nóng quá.
p2-74|Những ghế này có ai ngồi chưa?|Cần bao nhiêu thời gian anh cứ dùng.|Nó có chỗ cho khoảng năm mươi người.|Chưa, mời anh ngồi.
p2-75|Tôi tưởng cuộc họp ngân sách là hôm nay.|Nó bị hoãn rồi.|Tôi mua nó hôm qua.|Có sáu chiếc ghế quanh bàn.
p5-001|Đội kho phải kiểm tra cẩn thận từng kiện hàng trước khi chất lên xe tải.
p5-002|Cô Ortega đã đến văn phòng khu vực hai lần kể từ khi việc cải tạo hoàn tất.
p5-003|Mọi hóa đơn đi công tác phải nộp trước hết thứ Sáu để nhóm kế toán xử lý kịp.
p5-004|Dù lô hàng đến trễ hai ngày, cửa hàng vẫn khai trương đúng lịch.
p5-005|Thẻ đỗ xe mới sẽ được phát cho nhân viên tại quầy lễ tân vào sáng mai.
p5-006|Nhà tư vấn đã soạn kế hoạch tiếp thị cho chúng ta sẽ trình bày trước ban giám đốc vào tuần sau.
p5-007|Khách sạn có dịch vụ xe đưa đón tiết kiệm hơn đi taxi từ sân bay.
p5-008|Ông Tanaka đề nghị hoãn buổi đào tạo cho đến khi lắp xong thiết bị mới.
p5-009|Mỗi trưởng phòng chịu trách nhiệm duyệt các yêu cầu làm thêm giờ.
p5-010|Khách không hài lòng với món đã mua có thể yêu cầu hoàn tiền toàn bộ trong vòng ba mươi ngày.
p5-011|Kỹ thuật viên của chúng tôi sẽ liên hệ với bạn ngay khi linh kiện thay thế về.
p5-012|Ủy ban ấn tượng với sự độc đáo trong đề xuất của cô Lindqvist.
p5-013|Hành khách được nhắc luôn giữ đồ đạc bên mình.
p5-014|Nếu khách hàng duyệt ngân sách đã sửa, việc xây dựng sẽ bắt đầu vào tháng 3.
p5-015|Nhân viên quan tâm đến chương trình lãnh đạo nên đăng ký trước cuối tháng.
p5-016|Bảo tàng mở cửa cho khách tham quan mỗi ngày trừ thứ Hai.
p5-017|Nhà máy giảm chi phí năng lượng bằng cách lắp pin mặt trời trên mái.
p5-018|Hôm qua cả người quản lý lẫn các trợ lý của cô đều không biết về việc đổi lịch.
p5-019|Vì phòng họp có người dùng, buổi phỏng vấn được tổ chức ở căng tin.
p5-020|Báo cáo phải được đọc soát trước khi gửi cho các cổ đông.
p5-021|Ông Osei đã quyết định nhận vị trí ở chi nhánh Nairobi.
p5-022|Trong ba bản thiết kế gửi đến, bản của cô Kaya thực tế nhất.
p5-023|Tiệm bánh, mới mở từ năm ngoái, đã giành được hai giải thưởng khu vực.
p5-024|Mùa hè năm ngoái, sảnh được cải tạo trong khi khách sạn vẫn mở cửa đón khách.
p5-025|Nhóm tiếp thị đã làm việc đều đặn cho chiến dịch mới suốt ba tháng.
p5-026|Đóng góp của ông Okafor cho dự án được ghi nhận tại bữa tối thường niên.
p5-027|Khách tham quan phải mang giày bảo hộ bên trong khu sản xuất.
p5-028|Kết quả khảo sát hầu hết là tích cực, có rất ít phàn nàn về giao hàng.
p5-029|Cô Petrov đã hoàn thành báo cáo ngân sách trước khi rời văn phòng tối qua.
p5-030|Vào giờ này năm sau, công ty sẽ đã mở xong ba chi nhánh mới ở châu Á.
p5-031|Sổ tay an toàn đã được sửa đổi hai lần kể từ khi nhà máy bắt đầu hoạt động.
p5-032|Mọi đơn xin việc cần được nộp trực tuyến trước ngày 31 tháng 3.
p5-033|Số khách đến bảo tàng tăng lên mỗi mùa hè.
p5-034|Thông tin về các buổi đào tạo được đăng trên trang web của công ty.
p5-035|Kiến trúc sư khuyên nên lắp cửa sổ lớn hơn ở phía nam tòa nhà.
p5-036|Hãng hàng không xin lỗi vì làm thất lạc hành lý của hành khách.
p5-037|Vui lòng xem hợp đồng đính kèm và gửi lại một bản đã ký trước thứ Năm.
p5-038|Nhiều khách mua sắm thấy hệ thống tính tiền mới khó hiểu.
p5-039|Trung tâm thể hình nằm ở vị trí thuận tiện giữa ngân hàng và bưu điện.
p5-040|Nhân viên không được dùng điện thoại cá nhân trên dây chuyền lắp ráp.
p5-041|Trong mùa lễ, cửa hàng sẽ mở cửa đến 10 giờ tối.
p5-042|Trái với suy nghĩ phổ biến, mẫu cũ hơn lại tốn ít điện hơn.
p5-043|Dù xe cộ đông đúc, cô Rossi vẫn đến văn phòng khách hàng đúng giờ.
p5-044|Bạn không được vào phòng thí nghiệm trừ khi đang đeo kính bảo hộ.
p5-045|Phần mềm này không chỉ dễ dùng mà còn rẻ.
p5-046|Ông Dubois tự mình xếp ghế vì trợ lý bị ốm.
p5-047|Hai công ty đồng ý dùng chung các cơ sở nghiên cứu của họ.
p5-048|Khách hàng có tài khoản bị đóng nhầm đã nhận được lời xin lỗi.
p5-049|Thị trấn nơi đặt nhà máy có 40.000 dân.
p5-050|Hội nghị năm nay thu hút nhiều người tham dự hơn năm ngoái.
p5-051|Bao bì mới nhẹ hơn đáng kể so với phiên bản trước.
p5-052|Nếu lô hàng được dán nhãn đúng thì đã không bị gửi đến sai địa chỉ.
p5-053|Nếu quý khách cần hỗ trợ trong thời gian lưu trú, xin bấm số 0 để gọi lễ tân.
p5-054|Tất cả ứng viên phải nộp hai thư giới thiệu.
p5-055|Gần nhà hát có rất ít chỗ đỗ xe, nên khách nên dùng phương tiện công cộng.
p5-056|Nhà hàng tặng một món tráng miệng miễn phí cho khách đang mừng sinh nhật.
p5-057|Do trùng lịch, cuộc họp ban giám đốc đã bị hoãn đến thứ Ba tuần sau.
p5-058|Khách sạn có thể chứa tối đa 500 khách trong phòng khiêu vũ chính.
p5-059|Vui lòng giữ hóa đơn, vì mọi lần trả hàng đều cần bằng chứng mua hàng.
p5-060|Công ty sẽ hoàn lại chi phí đi lại cho nhân viên trong vòng hai tuần.
p5-061|Người trợ lý mới trả lời lịch sự mọi câu hỏi của khách.
p5-062|Ông Farah được khen vì sự chú ý đến từng chi tiết.
p5-063|Triển lãm mới nhất của bảo tàng vừa bổ ích vừa thú vị.
p5-064|Vui lòng gửi đề xuất tên mới cho tòa nhà trước ngày 12 tháng 5.
p5-065|Lợi nhuận của công ty tăng đều đặn kể từ khi nhà máy mới mở cửa.
p5-066|Khi khách đến, bên phục vụ tiệc đã bày xong tất cả các bàn.
p5-067|Cô Bianchi giữ chức trưởng bộ phận thiết kế từ năm 2021.
p5-068|Trong lúc các kỹ sư kiểm tra cây cầu, xe cộ được cho đi qua hầm.
p5-069|Mọi hành lý phải được nhận tại quầy lễ tân trước 12 giờ trưa.
p5-070|Những bức ảnh đoạt giải sẽ được trưng bày ở sảnh suốt tháng 6.
p5-071|Cả người quản lý lẫn các trợ lý đều không biết về thay đổi này.
p5-072|Chi phí sửa chữa cao hơn chúng tôi dự kiến.
p5-073|Ban giám đốc đã quyết định hoãn việc khai trương cửa hàng thứ hai.
p5-074|Nhân viên được khuyến khích tránh gửi tệp lớn qua email.
p5-075|Bất kỳ ai muốn tham gia câu lạc bộ đi bộ đường dài nên liên hệ ông Dahl.
p5-076|Con đường dẫn ra bến cảng sẽ đóng để sửa chữa vào tuần sau.
p5-077|Các phòng họp nằm ở bên kia hành lang, đối diện thang máy.
p5-078|Tiền sẽ được hoàn trong vòng năm ngày làm việc.
p5-079|Cô Ferreira phụ trách các văn phòng ở nước ngoài của công ty.
p5-080|Dù nhà hàng nhỏ, nơi đây có thể phục vụ nhóm đông trong vườn.
p5-081|Thang máy sẽ ngừng hoạt động cho đến khi linh kiện mới về.
p5-082|Vui lòng giữ hóa đơn phòng khi bạn cần đổi hàng.
p5-083|Kiến trúc sư có bản thiết kế được chọn sẽ phát biểu tại buổi lễ.
p5-084|Khách có thể gửi áo khoác cho nhân viên gần lối vào.
p5-085|Lễ hội năm nay lớn hơn nhiều so với dự đoán của ban tổ chức.
p5-086|Nếu đơn hàng được đặt hôm thứ Hai thì giờ đã đến rồi.
p5-087|Mỗi ghế trong nhà hát có một chiếc đèn nhỏ để đọc tờ chương trình.
p5-088|Khách sạn phục vụ bữa sáng miễn phí, nên khách không phải trả thêm.
p5-089|Vì ngày lễ, việc giao hàng sẽ tiếp tục vào thứ Ba thay vì thứ Hai.
p5-090|Hai công ty cuối cùng đã đạt được thỏa thuận sau sáu tuần đàm phán.
`;
