/**
 * Bộ từ thông dụng: 2.918 từ, chọn từ New General Service List, TOEIC Service List, Business Service List và New Academic Word List
 * (Browne, Culligan, Phillips), giấy phép CC BY-SA 4.0, https://www.newgeneralservicelist.com. File này được chia sẻ lại theo giấy phép đó.
 * Nghĩa, câu ví dụ và cụm từ do dự án tự soạn, chưa có người duyệt. Phiên âm chuyển từ từ điển phát âm Misaki (Apache 2.0).
 *
 * Mỗi dòng: từ | từ loại | phiên âm Mỹ | nghĩa | câu ví dụ | dịch | cụm từ, cách nhau bằng dấu chấm phẩy
 * Trong mỗi chủ đề, từ hay gặp đứng trước. Câu ví dụ phải chứa đúng từ gốc: dùng để đọc audio và làm bài điền từ.
 * Không đổi mã chủ đề hoặc từ đã phát hành: tiến độ ôn tập được lưu theo "thong-dung-mã/từ".
 */
export const COMMON_TOPICS: [slug: string, title: string, summary: string, lines: string][] = [
  ["con-nguoi", "Con người và gia đình", "Người thân, bạn bè, tuổi tác, tính cách.", `
woman | n | ˈwʊmən | phụ nữ | The woman at the desk can help you. | Người phụ nữ ở quầy có thể giúp bạn. | a young woman
name | n | neɪm | tên | Please write your name here. | Vui lòng viết tên bạn vào đây. | full name
friend | n | frend | bạn bè | I am meeting a friend for lunch. | Tôi hẹn ăn trưa với một người bạn. | a close friend
young | adj | jʌŋ | trẻ | The museum is popular with young people. | Bảo tàng được người trẻ ưa thích. | a young child
person | n | ˈpɜːrsən | người | She is the right person for this position. | Cô ấy là người phù hợp với vị trí này. | in person
age | n | eɪdʒ | tuổi | Children under the age of six travel free. | Trẻ dưới sáu tuổi đi miễn phí. | at the age of
parent | n | ˈperənt | cha hoặc mẹ | A parent must sign this form. | Cha hoặc mẹ phải ký vào mẫu này. | single parent
mother | n | ˈmʌðər | mẹ | My mother is a nurse. | Mẹ tôi là y tá. | mother and child
father | n | ˈfɑːðər | cha | Her father taught her to drive. | Cha cô ấy dạy cô ấy lái xe. | father of two
girl | n | ɡɜːrl | cô gái | The girl is feeding the birds. | Cô bé đang cho chim ăn. | a little girl
boy | n | bɔɪ | cậu bé | The boy is riding a bicycle. | Cậu bé đang đi xe đạp. | a young boy
couple | n | ˈkʌpl | cặp đôi | The couple is looking at a map. | Cặp đôi đang xem bản đồ. | a couple of
kid | n | kɪd | trẻ con | Every kid received a balloon. | Mỗi đứa trẻ được một quả bóng bay. | kid's menu
personal | adj | ˈpɜːrsənəl | cá nhân, riêng tư | Do not leave personal items on the bus. | Đừng để quên đồ cá nhân trên xe buýt. | personal information
wife | n | waɪf | vợ | His wife works at a hospital. | Vợ anh ấy làm ở bệnh viện. | husband and wife
son | n | sʌn | con trai | Their son is studying in Australia. | Con trai họ đang học ở Úc. | youngest son
character | n | ˈkerəktər | tính cách; nhân vật | The main character is a doctor. | Nhân vật chính là một bác sĩ. | main character
guy | n | ɡaɪ | anh chàng | The guy at the front desk was very kind. | Anh chàng ở quầy lễ tân rất tử tế. | a nice guy
behavior | n | bɪˈheɪvjər | hành vi, cách cư xử | The children were praised for good behavior. | Bọn trẻ được khen vì cư xử tốt. | good behavior
marry | v | ˈmeri | kết hôn | They plan to marry next spring. | Họ định cưới vào mùa xuân tới. | get married
husband | n | ˈhʌzbənd | chồng | Her husband is a good cook. | Chồng cô ấy nấu ăn giỏi. | husband and wife
brother | n | ˈbrʌðər | anh trai, em trai | My brother lives in Tokyo. | Anh tôi sống ở Tokyo. | older brother
baby | n | ˈbeɪbi | em bé | The baby is sleeping in the next room. | Em bé đang ngủ ở phòng bên. | have a baby
adult | n | əˈdʌlt | người lớn | One adult can bring two children. | Một người lớn được dẫn theo hai trẻ. | adult ticket
male | adj | meɪl | nam, đực | The male bird has bright feathers. | Con chim trống có bộ lông rực rỡ. | male voice
daughter | n | ˈdɔːtər | con gái | Their daughter started school this year. | Năm nay con gái họ bắt đầu đi học. | eldest daughter
female | adj | ˈfiːmeɪl | nữ, cái | The speaker was a female scientist. | Diễn giả là một nhà khoa học nữ. | female employee
sister | n | ˈsɪstər | chị, em gái | My sister is older than me. | Chị tôi lớn tuổi hơn tôi. | younger sister
generation | n | ˌdʒenəˈreɪʃn | thế hệ | This recipe is passed from one generation to the next. | Công thức này truyền từ thế hệ này sang thế hệ khác. | younger generation
relative | n | ˈrelətɪv | người thân | She is staying with a relative in Boston. | Cô ấy đang ở nhà một người thân ở Boston. | a close relative
marriage | n | ˈmerɪdʒ | hôn nhân | Their marriage has lasted forty years. | Hôn nhân của họ đã kéo dài bốn mươi năm. | a happy marriage
lady | n | ˈleɪdi | quý bà | The lady in the red coat is my aunt. | Người phụ nữ mặc áo khoác đỏ là cô tôi. | an old lady
birth | n | bɜːrθ | sự ra đời | Please write your date of birth. | Vui lòng ghi ngày sinh của bạn. | give birth to
identity | n | aɪˈdentɪti | danh tính, bản sắc | Please show proof of identity. | Vui lòng trình giấy tờ chứng minh danh tính. | identity card
youth | n | juːθ | tuổi trẻ, thanh niên | He played football in his youth. | Hồi trẻ ông ấy chơi bóng đá. | youth club
dad | n | dæd | bố | My dad works at a bank. | Bố tôi làm ở ngân hàng. | mom and dad
native | adj | ˈneɪtɪv | bản xứ, bản địa | She is a native speaker of Spanish. | Cô ấy là người bản ngữ tiếng Tây Ban Nha. | native language
personality | n | ˌpɜːrsəˈnælɪti | tính cách | He has a cheerful personality. | Anh ấy có tính cách vui vẻ. | a strong personality
fellow | adj | ˈfeloʊ | cùng (nhóm, nghề) | She had lunch with a fellow teacher. | Cô ấy ăn trưa với một giáo viên đồng nghiệp. | fellow passenger
kiss | v | kɪs | hôn | She bent down to kiss the baby. | Cô ấy cúi xuống hôn em bé. | kiss goodbye
childhood | n | ˈtʃaɪldhʊd | tuổi thơ | He spent his childhood on a farm. | Anh ấy lớn lên ở một nông trại. | a happy childhood
self | n | self | bản thân | She is back to her old self. | Cô ấy đã trở lại là chính mình. | sense of self
gentleman | n | ˈdʒentəlmən | quý ông | A gentleman held the door for me. | Một quý ông giữ cửa cho tôi. | ladies and gentlemen
elderly | adj | ˈeldərli | cao tuổi | He helped an elderly man cross the street. | Anh ấy giúp một cụ ông qua đường. | elderly care
profile | n | ˈproʊfaɪl | hồ sơ, tiểu sử | Update your profile on the Web site. | Cập nhật hồ sơ của bạn trên trang web. | high profile
hero | n | ˈhɪroʊ | người hùng | The firefighter was called a hero. | Người lính cứu hỏa được gọi là người hùng. | a local hero
mom | n | mɑːm | mẹ | My mom makes the best soup. | Mẹ tôi nấu súp ngon nhất. | mom and dad
sir | n | sɜːr | ngài, ông | Can I help you, sir? | Tôi giúp gì được cho ông ạ? | yes, sir
behave | v | bɪˈheɪv | cư xử | The children behave well at school. | Ở trường bọn trẻ cư xử ngoan. | behave yourself
mature | adj | məˈtʃɜːr | trưởng thành, chín chắn | He is very mature for his age. | Cậu ấy rất chín chắn so với tuổi. | a mature market
gender | n | ˈdʒendər | giới tính | Please state your age and gender. | Vui lòng ghi tuổi và giới tính. | gender equality
mate | n | meɪt | bạn (cùng nhóm) | He is an old team mate of mine. | Anh ấy là bạn cùng đội cũ của tôi. | a flat mate
infant | n | ˈɪnfənt | trẻ sơ sinh | An infant under two may travel free. | Trẻ dưới hai tuổi có thể đi miễn phí. | infant care
teenager | n | ˈtiːneɪdʒər | thiếu niên | He started the company as a teenager. | Anh ấy lập công ty khi còn là thiếu niên. | a typical teenager
cousin | n | ˈkʌzɪn | anh chị em họ | My cousin is getting married in June. | Anh họ tôi cưới vào tháng 6. | a distant cousin
twin | adj | twɪn | sinh đôi; đôi | We asked for a room with twin beds. | Chúng tôi yêu cầu phòng hai giường đơn. | twin sister
divorce | n | dɪˈvɔːrs | ly hôn | Their divorce was final in March. | Họ chính thức ly hôn vào tháng 3. | get a divorce
friendship | n | ˈfrendʃɪp | tình bạn | Their friendship began at school. | Tình bạn của họ bắt đầu từ trường học. | a lasting friendship
grandmother | n | ˈɡrændmʌðər | bà | My grandmother is ninety years old. | Bà tôi chín mươi tuổi. | my grandmother's house
uncle | n | ˈʌŋkl | chú, bác, cậu | My uncle owns a farm. | Chú tôi có một nông trại. | aunt and uncle
stranger | n | ˈstreɪndʒər | người lạ | A stranger helped me carry my bags. | Một người lạ giúp tôi xách túi. | a complete stranger
aunt | n | ænt | cô, dì | My aunt sent me a sweater. | Dì gửi cho tôi một chiếc áo len. | aunt and uncle
birthday | n | ˈbɜːrθdeɪ | sinh nhật | When is your birthday? | Sinh nhật bạn khi nào? | a birthday party
engagement | n | ɪnˈɡeɪdʒmənt | sự đính hôn; cuộc hẹn | They announced their engagement. | Họ thông báo đính hôn. | a prior engagement
spouse | n | spaʊs | vợ hoặc chồng | You may bring your spouse to the dinner. | Bạn có thể đưa vợ hoặc chồng đến bữa tối. | a spouse or partner
teen | n | tiːn | tuổi teen | The magazine is popular with every teen. | Tạp chí được mọi bạn tuổi teen ưa thích. | a teen magazine
reunion | n | riˈjuːnjən | cuộc họp mặt | We have a family reunion every summer. | Hè nào gia đình tôi cũng họp mặt. | a class reunion
foreigner | n | ˈfɔːrənər | người nước ngoài | As a foreigner, I found the city friendly. | Là người nước ngoài, tôi thấy thành phố thân thiện. | a foreigner living in
trait | n | treɪt | nét tính cách | Honesty is a trait I admire. | Trung thực là nét tính cách tôi ngưỡng mộ. | a personality trait
newcomer | n | ˈnuːkʌmər | người mới đến | She is a newcomer to the city. | Cô ấy mới đến thành phố. | a newcomer to
`],
  ["cam-xuc", "Cảm xúc và thái độ", "Vui, lo, tự hào, và cách nói về cảm nhận.", `
love | v | lʌv | yêu, rất thích | I love walking on the beach. | Tôi rất thích đi dạo trên bãi biển. | fall in love
hope | v | hoʊp | hy vọng | I hope you feel better soon. | Tôi hy vọng bạn sớm khỏe lại. | hope for the best
sure | adj | ʃʊr | chắc chắn | Are you sure this is the right address? | Bạn có chắc đây là đúng địa chỉ không? | make sure
mind | n | maɪnd | tâm trí | I have changed my mind about the color. | Tôi đã đổi ý về màu sắc. | change your mind
sense | n | sens | giác quan; ý nghĩa | This sentence does not make sense. | Câu này không có nghĩa. | common sense
certain | adj | sɜːrtn | chắc chắn; nào đó | I am certain that I locked the door. | Tôi chắc chắn đã khóa cửa. | a certain amount
bear | v | ber | chịu đựng | I cannot bear the noise any longer. | Tôi không chịu nổi tiếng ồn nữa. | bear in mind
enjoy | v | ɪnˈdʒɔɪ | thích, tận hưởng | Did you enjoy the concert? | Bạn có thích buổi hòa nhạc không? | enjoy doing something
happy | adj | ˈhæpi | vui, hạnh phúc | We are happy to help you. | Chúng tôi vui lòng giúp bạn. | happy birthday
wish | v | wɪʃ | ước, chúc | I wish you good luck. | Tôi chúc bạn may mắn. | make a wish
laugh | v | læf | cười | His jokes always make me laugh. | Chuyện cười của anh ấy luôn làm tôi cười. | laugh at
surprise | n | sərˈpraɪz | sự ngạc nhiên | The party was a complete surprise. | Bữa tiệc là một bất ngờ hoàn toàn. | to my surprise
worry | v | ˈwɜːri | lo lắng | Do not worry about the cost. | Đừng lo về chi phí. | worry about
respect | v | rɪˈspekt | tôn trọng | We respect the opinions of our customers. | Chúng tôi tôn trọng ý kiến khách hàng. | with respect to
sorry | adj | ˈsɔːri | xin lỗi, tiếc | I am sorry for the delay. | Tôi xin lỗi vì sự chậm trễ. | feel sorry for
fear | n | fɪr | nỗi sợ | He has a fear of flying. | Anh ấy sợ đi máy bay. | fear of heights
positive | adj | ˈpɑːzɪtɪv | tích cực | The feedback was very positive. | Phản hồi rất tích cực. | positive attitude
doubt | n | daʊt | sự nghi ngờ | There is no doubt that he is right. | Không nghi ngờ gì là anh ấy đúng. | no doubt
prefer | v | priˈfɜːr | thích hơn | I prefer tea to coffee. | Tôi thích trà hơn cà phê. | prefer to
dream | n | driːm | giấc mơ | Opening a bakery was her dream. | Mở tiệm bánh là ước mơ của cô ấy. | a dream job
smile | v | smaɪl | mỉm cười | Please look at the camera and smile. | Vui lòng nhìn máy ảnh và mỉm cười. | smile at
favorite | adj | ˈfeɪvərɪt | yêu thích nhất | What is your favorite season? | Mùa yêu thích của bạn là gì? | favorite food
trust | v | trʌst | tin tưởng | Customers trust our brand. | Khách hàng tin tưởng thương hiệu của chúng tôi. | build trust
negative | adj | ˈneɡətɪv | tiêu cực; âm | The review was mostly negative. | Bài đánh giá phần lớn là tiêu cực. | negative effect
excite | v | ɪkˈsaɪt | làm hào hứng | The new game will excite young players. | Trò chơi mới sẽ làm người chơi trẻ hào hứng. | excite interest
cry | v | kraɪ | khóc | The baby began to cry. | Em bé bắt đầu khóc. | cry out
reaction | n | riˈækʃn | phản ứng | What was her reaction to the news? | Phản ứng của cô ấy trước tin đó thế nào? | a quick reaction
funny | adj | ˈfʌni | buồn cười | He told a funny joke. | Anh ấy kể chuyện cười rất hài. | a funny story
pleasure | n | ˈpleʒər | niềm vui | It was a pleasure to meet you. | Rất vui được gặp bạn. | with pleasure
desire | n | dɪˈzaɪər | mong muốn | He has a strong desire to learn. | Anh ấy rất khao khát học hỏi. | a desire for
spirit | n | ˈspɪrɪt | tinh thần | The team has a good spirit. | Đội có tinh thần tốt. | team spirit
afraid | adj | əˈfreɪd | sợ; e rằng | I am afraid the store is closed. | Tôi e là cửa hàng đã đóng cửa. | afraid of
glad | adj | ɡlæd | vui mừng | I am glad you could come. | Tôi mừng vì bạn đến được. | glad to help
hate | v | heɪt | ghét | I hate waiting in long lines. | Tôi ghét xếp hàng dài. | hate doing something
shock | n | ʃɑːk | cú sốc | The news came as a shock. | Tin đó đến như một cú sốc. | electric shock
dear | adj | dɪr | thân mến | Dear Ms. Brown, thank you for your letter. | Cô Brown thân mến, cảm ơn thư của cô. | a dear friend
familiar | adj | fəˈmɪljər | quen thuộc | Your face looks familiar. | Trông bạn quen quen. | familiar with
confidence | n | ˈkɑːnfɪdəns | sự tự tin, tin tưởng | She spoke with confidence. | Cô ấy nói rất tự tin. | gain confidence
amaze | v | əˈmeɪz | làm kinh ngạc | Her skill will amaze you. | Tài năng của cô ấy sẽ làm bạn kinh ngạc. | never fail to amaze
rely | v | rɪˈlaɪ | dựa vào, tin cậy | Many villages rely on tourism. | Nhiều ngôi làng sống dựa vào du lịch. | rely on
relief | n | rɪˈliːf | sự nhẹ nhõm | It was a relief to hear your voice. | Nghe giọng bạn tôi nhẹ cả người. | pain relief
honor | n | ˈɑːnər | niềm vinh dự | It is an honor to be here tonight. | Thật vinh dự được có mặt tối nay. | in honor of
blame | v | bleɪm | đổ lỗi | Do not blame the driver for the traffic. | Đừng đổ lỗi cho tài xế vì kẹt xe. | be to blame
faith | n | feɪθ | niềm tin | I have faith in our team. | Tôi tin vào đội của chúng ta. | in good faith
bore | v | bɔːr | làm chán | Long speeches bore the audience. | Bài nói dài làm khán giả chán. | bore someone
sad | adj | sæd | buồn | I was sad to hear the news. | Tôi buồn khi nghe tin. | a sad story
emotion | n | ɪˈmoʊʃn | cảm xúc | His voice was full of emotion. | Giọng anh ấy đầy cảm xúc. | show emotion
emotional | adj | ɪˈmoʊʃnəl | thuộc cảm xúc, xúc động | She gave an emotional speech. | Cô ấy có bài phát biểu xúc động. | emotional support
bother | v | ˈbɑːðər | làm phiền | I am sorry to bother you. | Xin lỗi đã làm phiền bạn. | bother someone
lucky | adj | ˈlʌki | may mắn | You were lucky to find a taxi. | Bạn may mắn mới tìm được taxi. | a lucky number
deserve | v | dɪˈzɜːrv | xứng đáng | You deserve a holiday. | Bạn xứng đáng được nghỉ. | deserve credit
soul | n | soʊl | linh hồn, tâm hồn | Music is good for the soul. | Âm nhạc tốt cho tâm hồn. | heart and soul
proud | adj | praʊd | tự hào | We are proud of our service. | Chúng tôi tự hào về dịch vụ của mình. | proud of
cope | v | koʊp | đối phó, xoay xở | It is hard to cope with so much work. | Khó mà xoay xở với nhiều việc thế. | cope with
luck | n | lʌk | sự may mắn | I wish you luck with your exam. | Chúc bạn thi may mắn. | good luck
comfort | n | ˈkʌmfərt | sự thoải mái | These seats are designed for comfort. | Những ghế này được thiết kế để thoải mái. | for your comfort
laughter | n | ˈlæftər | tiếng cười | The room was full of laughter. | Căn phòng đầy tiếng cười. | burst into laughter
upset | adj | ˌʌpˈset | buồn bực | She was upset about the broken vase. | Cô ấy buồn vì chiếc bình bị vỡ. | get upset
mood | n | muːd | tâm trạng | She is in a good mood today. | Hôm nay cô ấy đang vui. | in a bad mood
tension | n | ˈtenʃn | sự căng thẳng | There was tension between the two teams. | Giữa hai nhóm có sự căng thẳng. | ease tension
sensitive | adj | ˈsensɪtɪv | nhạy cảm | My skin is sensitive to the sun. | Da tôi nhạy cảm với nắng. | sensitive information
nervous | adj | ˈnɜːrvəs | lo lắng, hồi hộp | I always feel nervous before a speech. | Tôi luôn hồi hộp trước khi phát biểu. | nervous about
fascinate | v | ˈfæsɪneɪt | cuốn hút | Trains fascinate many children. | Tàu hỏa cuốn hút nhiều trẻ em. | be fascinated by
depression | n | dɪˈpreʃn | bệnh trầm cảm; suy thoái | Exercise can help people with depression. | Tập thể dục có thể giúp người bị trầm cảm. | economic depression
guilty | adj | ˈɡɪlti | có tội, áy náy | I feel guilty about missing the party. | Tôi áy náy vì lỡ bữa tiệc. | feel guilty
anger | n | ˈæŋɡər | sự tức giận | He tried to hide his anger. | Anh ấy cố giấu cơn giận. | in anger
scare | v | sker | làm sợ hãi | Loud noises scare the horses. | Tiếng ồn lớn làm ngựa sợ. | scare away
frighten | v | fraɪtn | làm sợ | The dog did not mean to frighten you. | Con chó không cố ý làm bạn sợ. | frighten away
overcome | v | ˌoʊvərˈkʌm | vượt qua | He managed to overcome his fear of heights. | Anh ấy vượt qua được nỗi sợ độ cao. | overcome a problem
impress | v | ɪmˈpres | gây ấn tượng | He wants to impress his new boss. | Anh ấy muốn gây ấn tượng với sếp mới. | impress someone
disturb | v | dɪˈstɜːrb | làm phiền | Please do not disturb the guests. | Vui lòng không làm phiền khách. | do not disturb
crazy | adj | ˈkreɪzi | điên rồ | It sounds crazy, but it works. | Nghe điên rồ nhưng lại hiệu quả. | crazy about
burden | n | ˈbɜːrdən | gánh nặng | I do not want to be a burden to you. | Tôi không muốn là gánh nặng cho bạn. | tax burden
pleasant | adj | ˈplezənt | dễ chịu | We had a pleasant evening. | Chúng tôi có một buổi tối dễ chịu. | a pleasant surprise
admire | v | ədˈmaɪər | ngưỡng mộ, chiêm ngưỡng | We stopped to admire the view. | Chúng tôi dừng lại ngắm cảnh. | admire someone for
anxiety | n | æŋˈzaɪəti | sự lo âu | Exercise helps to reduce anxiety. | Tập thể dục giúp giảm lo âu. | feel anxiety
stupid | adj | ˈstuːpɪd | ngớ ngẩn | I made a stupid mistake. | Tôi mắc một lỗi ngớ ngẩn. | a stupid question
keen | adj | kiːn | say mê, háo hức | She is keen on photography. | Cô ấy mê nhiếp ảnh. | keen on
charm | n | tʃɑːrm | sự quyến rũ | The old hotel has a lot of charm. | Khách sạn cổ rất có nét duyên. | a lucky charm
react | v | riˈækt | phản ứng | How did he react to the news? | Anh ấy phản ứng thế nào trước tin đó? | react to
resist | v | rɪˈzɪst | cưỡng lại, chống lại | I cannot resist chocolate cake. | Tôi không cưỡng lại được bánh sô-cô-la. | resist change
dare | v | der | dám | I did not dare to ask the price. | Tôi không dám hỏi giá. | how dare you
mad | adj | mæd | tức giận; điên | He was mad at me for being late. | Anh ấy giận tôi vì đến muộn. | mad about
depress | v | dɪˈpres | làm chán nản | Rainy days depress me. | Ngày mưa làm tôi chán nản. | depress prices
passion | n | ˈpæʃn | niềm đam mê | Cooking is her passion. | Nấu ăn là niềm đam mê của cô ấy. | a passion for
embarrass | v | emˈberəs | làm xấu hổ | I did not mean to embarrass you. | Tôi không cố ý làm bạn xấu hổ. | feel embarrassed
aggressive | adj | əˈɡresɪv | hung hăng; mạnh mẽ | The dog looks aggressive, but he is gentle. | Con chó trông dữ nhưng hiền. | aggressive marketing
embrace | v | ɪmˈbreɪs | đón nhận; ôm | The staff embrace new ideas. | Nhân viên sẵn lòng đón nhận ý tưởng mới. | embrace change
joy | n | dʒɔɪ | niềm vui sướng | The children jumped with joy. | Bọn trẻ nhảy lên vui sướng. | tears of joy
psychological | adj | ˌsaɪkəˈlɑːdʒɪkl | thuộc tâm lý | Stress has physical and psychological effects. | Căng thẳng ảnh hưởng cả thể chất lẫn tâm lý. | psychological effects
curious | adj | ˈkjʊriəs | tò mò | I am curious about the new café. | Tôi tò mò về quán cà phê mới. | curious about
pretend | v | priˈtend | giả vờ | The children pretend to be pirates. | Bọn trẻ giả làm cướp biển. | pretend to
pride | n | praɪd | niềm tự hào | She takes pride in her work. | Cô ấy tự hào về công việc của mình. | take pride in
humor | n | ˈhjuːmər | sự hài hước | He has a good sense of humor. | Anh ấy có khiếu hài hước. | sense of humor
wise | adj | waɪz | khôn ngoan | It was wise to bring an umbrella. | Mang theo ô là khôn ngoan. | a wise decision
neglect | v | nəˈɡlekt | bỏ bê | Do not neglect your health. | Đừng bỏ bê sức khỏe. | neglect one's duty
motivation | n | ˌmoʊtəˈveɪʃn | động lực | Money is not his only motivation. | Tiền không phải động lực duy nhất của anh ấy. | lack of motivation
romantic | adj | roʊˈmæntɪk | lãng mạn | They had a romantic dinner by the sea. | Họ có bữa tối lãng mạn bên biển. | a romantic film
anxious | adj | ˈæŋʃəs | lo lắng | She is anxious about the interview. | Cô ấy lo lắng về buổi phỏng vấn. | anxious about
determination | n | dɪˌtɜːrməˈneɪʃn | sự quyết tâm | Her determination helped her succeed. | Sự quyết tâm giúp cô ấy thành công. | with determination
panic | v | ˈpænɪk | hoảng loạn | Do not panic if the alarm rings. | Đừng hoảng nếu chuông báo reo. | in a panic
happiness | n | ˈhæpinəs | hạnh phúc | Money does not always bring happiness. | Tiền không phải lúc nào cũng mang lại hạnh phúc. | find happiness
silly | adj | ˈsɪli | ngốc nghếch | It was silly to forget the tickets. | Quên vé thật là ngốc. | a silly mistake
lover | n | ˈlʌvər | người yêu thích; người tình | She is a real music lover. | Cô ấy thật sự mê nhạc. | a coffee lover
excitement | n | ɪkˈsaɪtmənt | sự phấn khích | The crowd shouted with excitement. | Đám đông reo hò phấn khích. | full of excitement
sigh | v | saɪ | thở dài | She gave a sigh of relief. | Cô ấy thở phào nhẹ nhõm. | a deep sigh
gentle | adj | ˈdʒentl | nhẹ nhàng, dịu dàng | The nurse was gentle with the child. | Y tá nhẹ nhàng với đứa trẻ. | a gentle breeze
fool | n | fuːl | kẻ ngốc | I felt like a fool when I forgot her name. | Tôi thấy mình như kẻ ngốc khi quên tên cô ấy. | make a fool of
grin | v | ɡrɪn | cười toe toét | He began to grin when he saw the cake. | Cậu bé cười toe khi thấy chiếc bánh. | a wide grin
fortunate | adj | ˈfɔːrtʃnət | may mắn | We were fortunate to get tickets. | Chúng tôi may mắn mua được vé. | fortunate enough to
lazy | adj | ˈleɪzi | lười biếng | We spent a lazy afternoon by the pool. | Chúng tôi có buổi chiều thong thả bên hồ bơi. | a lazy day
ashamed | adj | əˈʃeɪmd | xấu hổ | He was ashamed of his mistake. | Anh ấy xấu hổ vì lỗi của mình. | ashamed of
cheer | v | tʃɪr | reo hò, cổ vũ | The fans cheer every time he scores. | Người hâm mộ reo hò mỗi khi anh ấy ghi bàn. | cheer up
dynamic | adj | daɪˈnæmɪk | năng động | We need a dynamic sales manager. | Chúng tôi cần quản lý bán hàng năng động. | a dynamic team
annoy | v | əˈnɔɪ | làm khó chịu | Loud phone calls annoy other passengers. | Nói điện thoại to làm phiền hành khách khác. | annoy someone
definite | adj | ˈdefɪnɪt | chắc chắn, rõ ràng | I need a definite answer by Friday. | Tôi cần câu trả lời dứt khoát trước thứ Sáu. | a definite date
unhappy | adj | ˌʌnˈhæpi | không vui, không hài lòng | The customer was unhappy with the service. | Khách không hài lòng với dịch vụ. | unhappy about
congratulation | n | kənˌɡrætʃəˈleɪʃn | lời chúc mừng | A card of congratulation was sent to the winner. | Một tấm thiệp chúc mừng được gửi đến người thắng. | congratulations on
reluctant | adj | rɪˈlʌktənt | miễn cưỡng | He was reluctant to leave his job. | Anh ấy miễn cưỡng nghỉ việc. | reluctant to
informal | adj | ɪnˈfɔːrml | thân mật, không trang trọng | It was an informal meeting over coffee. | Đó là cuộc gặp thân mật bên ly cà phê. | informal dress
optimistic | adj | ˌɑːptəˈmɪstɪk | lạc quan | We are optimistic about next year. | Chúng tôi lạc quan về năm tới. | optimistic about
appreciation | n | əˌpriːʃiˈeɪʃn | sự cảm kích | Please accept this gift as a sign of our appreciation. | Xin nhận món quà này thay lời cảm ơn của chúng tôi. | in appreciation of
unexpected | adj | ˌʌnəkˈspektɪd | bất ngờ | We had an unexpected visitor. | Chúng tôi có vị khách bất ngờ. | an unexpected delay
unfamiliar | adj | ˌʌnfəˈmɪliər | không quen thuộc | I am unfamiliar with this area. | Tôi không quen khu này. | unfamiliar with
congratulate | v | kənˈɡrætʃəleɪt | chúc mừng | I would like to congratulate the winners. | Tôi xin chúc mừng những người thắng cuộc. | congratulate someone on
willingness | n | ˈwɪlɪŋnəs | sự sẵn lòng | We value a willingness to learn. | Chúng tôi coi trọng tinh thần ham học. | willingness to
tempt | v | tempt | lôi cuốn, cám dỗ | Can I tempt you with some cake? | Tôi mời bạn chút bánh được không? | tempt someone to
dislike | v | dɪˈslaɪk | không thích | I dislike crowded places. | Tôi không thích nơi đông người. | likes and dislikes
unsure | adj | ˌʌnˈʃʊr | không chắc | I am unsure about the size. | Tôi không chắc về cỡ. | unsure of
amuse | v | əˈmuːz | làm vui | The clown tried to amuse the children. | Chú hề cố làm bọn trẻ vui. | amuse oneself
irritate | v | ˈɪrɪteɪt | làm khó chịu | This soap may irritate your skin. | Xà phòng này có thể làm da bạn khó chịu. | irritate someone
disappointment | n | ˌdɪsəˈpɔɪntmənt | sự thất vọng | The film was a disappointment. | Bộ phim gây thất vọng. | to my disappointment
dissatisfy | v | dɪsˈsætɪsfaɪ | làm không hài lòng | Slow service will dissatisfy guests. | Phục vụ chậm sẽ làm khách không hài lòng. | be dissatisfied with
enjoyable | adj | ɪnˈdʒɔɪəbl | thú vị | It was an enjoyable evening. | Đó là một buổi tối thú vị. | an enjoyable trip
careless | adj | ˈkerləs | bất cẩn | It was a careless mistake. | Đó là một lỗi bất cẩn. | careless driving
energetic | adj | ˌenərˈdʒetɪk | tràn đầy năng lượng | Our guide was young and energetic. | Hướng dẫn viên của chúng tôi trẻ và năng động. | an energetic child
hesitant | adj | ˈhezɪtənt | do dự | He was hesitant to ask for help. | Anh ấy do dự không dám nhờ giúp. | hesitant about
uncomfortable | adj | ˌʌnˈkʌmfərtəbl | không thoải mái | The chairs were uncomfortable. | Mấy cái ghế không thoải mái. | feel uncomfortable
dependable | adj | dɪˈpendəbl | đáng tin cậy | She is a dependable worker. | Cô ấy là nhân viên đáng tin cậy. | dependable service
enthusiastically | adv | enˌθuːziˈæstɪkli | nhiệt tình | The crowd clapped enthusiastically. | Đám đông vỗ tay nhiệt tình. | respond enthusiastically
cautious | adj | ˈkɔːʃəs | thận trọng | Be cautious when you drive in fog. | Hãy thận trọng khi lái xe trong sương mù. | cautious about
wisely | adv | ˈwaɪzli | một cách khôn ngoan | Spend your money wisely. | Hãy tiêu tiền khôn ngoan. | choose wisely
fortunately | adv | ˈfɔːrtʃnətli | may mắn thay | Fortunately, no one was hurt. | May mắn là không ai bị thương. | fortunately for
desperate | adj | ˈdespərət | tuyệt vọng, rất cần | I am desperate for a cup of coffee. | Tôi rất cần một tách cà phê. | desperate for
unpleasant | adj | ˌʌnˈplezənt | khó chịu | There was an unpleasant smell in the room. | Trong phòng có mùi khó chịu. | an unpleasant surprise
comfortably | adv | ˈkʌmfərtəbli | một cách thoải mái | The car seats five comfortably. | Xe ngồi thoải mái năm người. | live comfortably
thrill | n | θrɪl | sự hồi hộp, thích thú | It was a thrill to meet the singer. | Được gặp ca sĩ thật là thích thú. | the thrill of
apprehensive | adj | ˌæprəˈhensɪv | e ngại | She felt apprehensive about the move. | Cô ấy e ngại chuyện chuyển nhà. | apprehensive about
hesitation | n | ˌhezəˈteɪʃn | sự do dự | She said yes without hesitation. | Cô ấy đồng ý không do dự. | without hesitation
clever | adj | ˈklevər | thông minh, khéo | That is a clever idea. | Đó là ý hay. | a clever trick
credibility | n | ˌkredəˈbɪlɪti | sự đáng tin | The mistake hurt his credibility. | Sai sót làm giảm uy tín của anh ấy. | gain credibility
modest | adj | ˈmɑːdəst | khiêm tốn | She lives in a modest apartment. | Cô ấy sống trong căn hộ khiêm tốn. | a modest increase
deliberately | adv | dɪˈlɪbərətli | cố ý | He deliberately left the door open. | Anh ấy cố ý để cửa mở. | deliberately avoid
sensitivity | n | ˌsensəˈtɪvɪti | sự nhạy cảm | The topic needs to be handled with sensitivity. | Chủ đề này cần được xử lý tế nhị. | price sensitivity
ambition | n | æmˈbɪʃn | tham vọng | Her ambition is to own a hotel. | Tham vọng của cô ấy là sở hữu một khách sạn. | achieve an ambition
hostile | adj | ˈhɑːstɪl | thù địch | The crowd was hostile to the referee. | Đám đông thù địch với trọng tài. | a hostile environment
uncertain | adj | ˌʌnˈsɜːrtn | không chắc | The date is still uncertain. | Ngày giờ vẫn chưa chắc. | uncertain about
instinct | n | ˈɪnstɪŋkt | bản năng | Trust your instinct. | Hãy tin vào bản năng của bạn. | by instinct
sensible | adj | ˈsensɪbl | hợp lý, khôn ngoan | Wear sensible shoes for the walk. | Mang giày phù hợp để đi bộ. | a sensible choice
discourage | v | dɪˈskɜːrɪdʒ | làm nản lòng | Do not let one failure discourage you. | Đừng để một thất bại làm bạn nản lòng. | discourage from
fate | n | feɪt | số phận | The fate of the old theater is unclear. | Số phận của nhà hát cũ chưa rõ. | decide the fate of
motive | n | ˈmoʊtɪv | động cơ | The police do not know the motive. | Cảnh sát chưa biết động cơ. | the motive for
certainty | n | ˈsɜːrtənti | sự chắc chắn | I cannot say with certainty. | Tôi không thể nói chắc. | with certainty
bold | adj | boʊld | táo bạo; in đậm | It was a bold decision to move abroad. | Chuyển ra nước ngoài là quyết định táo bạo. | in bold type
positively | adv | ˈpɑːzɪtɪvli | một cách tích cực | Customers responded positively to the ad. | Khách phản hồi tích cực với quảng cáo. | think positively
provoke | v | prəˈvoʊk | gây ra, khiêu khích | The article may provoke a strong reaction. | Bài báo có thể gây phản ứng mạnh. | provoke a debate
distress | n | dɪˈstres | sự đau khổ, nguy cấp | The news caused her great distress. | Tin đó làm cô ấy rất đau khổ. | in distress
passive | adj | ˈpæsɪv | thụ động | Do not be a passive listener. | Đừng là người nghe thụ động. | a passive role
sacrifice | n | ˈsækrɪfaɪs | sự hy sinh | Raising children takes sacrifice. | Nuôi con cần sự hy sinh. | make a sacrifice
endure | v | ɪnˈdʊr | chịu đựng | They had to endure a long, cold winter. | Họ phải chịu đựng mùa đông dài và lạnh. | endure pain
sentiment | n | ˈsentɪmənt | tình cảm, quan điểm | I share your sentiment about the plan. | Tôi có cùng cảm nhận với bạn về kế hoạch. | public sentiment
wisdom | n | ˈwɪzdəm | sự khôn ngoan | People respect her wisdom. | Mọi người kính trọng sự khôn ngoan của bà. | words of wisdom
restraint | n | rɪˈstreɪnt | sự kiềm chế | He showed great restraint. | Anh ấy rất kiềm chế. | without restraint
skeptical | adj | ˈskeptɪkl | hoài nghi | I am skeptical about the claim. | Tôi hoài nghi tuyên bố đó. | skeptical about
optimism | n | ˈɑːptɪmɪzəm | sự lạc quan | There is optimism about the new year. | Mọi người lạc quan về năm mới. | a sense of optimism
overwhelm | v | ˌoʊvərˈhwelm | làm choáng ngợp | Too many choices can overwhelm shoppers. | Quá nhiều lựa chọn có thể làm người mua choáng ngợp. | be overwhelmed by
awkward | adj | ˈɔːkwərd | lúng túng, bất tiện | There was an awkward silence. | Có một khoảng lặng lúng túng. | an awkward question
wary | adj | ˈweri | cảnh giác | Be wary of very cheap offers. | Hãy cảnh giác với những món quá rẻ. | wary of
credible | adj | ˈkredɪbl | đáng tin | The witness seemed credible. | Nhân chứng có vẻ đáng tin. | a credible source
doubtful | adj | ˈdaʊtfl | nghi ngờ, không chắc | It is doubtful that he will come. | Không chắc anh ấy sẽ đến. | doubtful about
outrage | n | ˈaʊtreɪdʒ | sự phẫn nộ | The decision caused outrage. | Quyết định gây phẫn nộ. | public outrage
gloomy | adj | ˈɡluːmi | ảm đạm | The sky was dark and gloomy. | Bầu trời tối và ảm đạm. | a gloomy outlook
frustration | n | frəˈstreɪʃn | sự bực bội | He shouted in frustration. | Anh ấy hét lên vì bực bội. | a source of frustration
rage | n | reɪdʒ | cơn thịnh nộ | His face was red with rage. | Mặt anh ta đỏ lên vì giận dữ. | road rage
unwilling | adj | ˌʌnˈwɪlɪŋ | không sẵn lòng | He was unwilling to lower the price. | Anh ấy không muốn giảm giá. | unwilling to
brave | adj | breɪv | dũng cảm | The brave child did not cry. | Đứa trẻ dũng cảm không khóc. | a brave decision
sympathy | n | ˈsɪmpəθi | sự cảm thông | We sent a card to express our sympathy. | Chúng tôi gửi thiệp bày tỏ sự cảm thông. | sympathy for
sadly | adv | ˈsædli | đáng buồn là | Sadly, the café closed last month. | Đáng buồn là quán cà phê đóng cửa tháng trước. | smile sadly
offensive | adj | əˈfensɪv | xúc phạm | Some guests found the joke offensive. | Vài khách thấy câu đùa xúc phạm. | offensive language
prudent | adj | ˈpruːdənt | thận trọng, khôn ngoan | It is prudent to save some money. | Để dành ít tiền là khôn ngoan. | a prudent decision
`],
  ["co-the", "Cơ thể và sức khỏe", "Bộ phận cơ thể, giác quan, bệnh thường gặp.", `
hand | n | hænd | bàn tay | She raised her hand to speak. | Cô ấy giơ tay để phát biểu. | shake hands
face | n | feɪs | khuôn mặt | He washed his face with cold water. | Anh ấy rửa mặt bằng nước lạnh. | face to face
head | n | hed | đầu; người đứng đầu | He is the head of the sales team. | Anh ấy là trưởng nhóm bán hàng. | head of department
care | n | ker | sự chăm sóc | These plants need special care. | Những cây này cần được chăm sóc đặc biệt. | take care of
eye | n | aɪ | mắt | She has something in her eye. | Cô ấy bị cái gì rơi vào mắt. | eye contact
body | n | ˈbɑːdi | cơ thể | Swimming is good for the whole body. | Bơi tốt cho toàn thân. | human body
die | v | daɪ | chết | Plants will die without water. | Cây sẽ chết nếu không có nước. | die of
death | n | deθ | cái chết | The king's death changed the country. | Cái chết của nhà vua làm thay đổi đất nước. | cause of death
rest | n | rest | sự nghỉ ngơi; phần còn lại | You should get some rest. | Bạn nên nghỉ ngơi một chút. | the rest of
kill | v | kɪl | giết | Too much sun can kill these flowers. | Nắng quá nhiều có thể làm chết những bông hoa này. | kill time
foot | n | fʊt | bàn chân | He hurt his foot while running. | Anh ấy bị đau chân khi chạy. | on foot
voice | n | vɔɪs | giọng nói | She has a calm voice. | Cô ấy có giọng nói điềm tĩnh. | a low voice
arm | n | ɑːrm | cánh tay | He carried the box under his arm. | Anh ấy kẹp cái hộp dưới cánh tay. | arm in arm
drug | n | drʌɡ | thuốc; ma túy | This drug is used to treat pain. | Thuốc này dùng để giảm đau. | drug store
suffer | v | ˈsʌfər | chịu đựng, bị | Many people suffer from back pain. | Nhiều người bị đau lưng. | suffer from
hair | n | her | tóc | He is having his hair cut. | Anh ấy đang cắt tóc. | short hair
dead | adj | ded | chết; hết pin | My phone battery is dead. | Điện thoại tôi hết pin. | dead end
leg | n | leɡ | chân | One leg of the table is broken. | Một chân bàn bị gãy. | break a leg
physical | adj | ˈfɪzɪkl | thuộc thể chất | The job involves physical work. | Công việc này phải lao động chân tay. | physical exercise
survive | v | sərˈvaɪv | sống sót, tồn tại | Few plants survive in the desert. | Ít loài cây sống được ở sa mạc. | survive an accident
brain | n | breɪn | bộ não | Sleep is good for the brain. | Ngủ tốt cho não. | human brain
cancer | n | ˈkænsər | bệnh ung thư | The hospital opened a new cancer center. | Bệnh viện mở trung tâm ung thư mới. | lung cancer
hurt | v | hɜːrt | làm đau; đau | My shoes hurt my feet. | Đôi giày làm tôi đau chân. | get hurt
sight | n | saɪt | thị lực; cảnh tượng | He lost his sight in one eye. | Anh ấy mất thị lực một bên mắt. | at first sight
mouth | n | maʊθ | miệng | Open your mouth, please. | Vui lòng há miệng ra. | word of mouth
finger | n | ˈfɪŋɡər | ngón tay | She cut her finger on the glass. | Cô ấy bị ly cắt vào ngón tay. | index finger
shot | n | ʃɑːt | mũi tiêm; cú sút; bức ảnh | The nurse gave him a flu shot. | Y tá tiêm phòng cúm cho anh ấy. | flu shot
shoulder | n | ˈʃoʊldər | vai | She has a pain in her shoulder. | Cô ấy bị đau vai. | shoulder bag
ear | n | ɪr | tai | He whispered in her ear. | Anh ấy thì thầm vào tai cô ấy. | ear pain
alive | adj | əˈlaɪv | còn sống | The plant is still alive. | Cái cây vẫn còn sống. | stay alive
smell | n | smel | mùi | I love the smell of fresh bread. | Tôi thích mùi bánh mì mới. | a strong smell
neck | n | nek | cổ | I have a stiff neck today. | Hôm nay tôi bị cứng cổ. | neck pain
tooth | n | tuːθ | cái răng | The dentist pulled out a tooth. | Nha sĩ nhổ một chiếc răng. | a sweet tooth
nose | n | noʊz | mũi | The dog has a wet nose. | Con chó có cái mũi ướt. | blow your nose
disorder | n | dɪˈsɔːrdər | rối loạn; sự lộn xộn | He has a sleep disorder. | Anh ấy bị rối loạn giấc ngủ. | an eating disorder
strain | n | streɪn | sự căng, áp lực | Reading in the dark puts strain on your eyes. | Đọc trong tối làm mắt bị căng. | under strain
knee | n | niː | đầu gối | She hurt her knee while skiing. | Cô ấy bị đau đầu gối khi trượt tuyết. | knee injury
harm | n | hɑːrm | sự tổn hại | The mistake did no harm. | Sai sót không gây hại gì. | do harm
blind | adj | blaɪnd | mù | The dog helps a blind man. | Con chó giúp một người mù. | color blind
lip | n | lɪp | môi | He cut his lip while shaving. | Anh ấy bị đứt môi khi cạo râu. | upper lip
cigarette | n | ˌsɪɡəˈret | điếu thuốc lá | He put out his cigarette. | Anh ấy dập điếu thuốc. | a pack of cigarettes
stroke | n | stroʊk | cơn đột quỵ; nét vẽ | His father had a stroke last year. | Năm ngoái bố anh ấy bị đột quỵ. | a brush stroke
survival | n | sərˈvaɪvl | sự sống còn | The fund is important for the school's survival. | Quỹ này quan trọng với sự tồn tại của trường. | survival rate
chest | n | tʃest | ngực | He felt a pain in his chest. | Anh ấy thấy đau ngực. | a treasure chest
injure | v | ˈɪndʒər | làm bị thương | Loose wires could injure someone. | Dây điện lỏng có thể làm ai đó bị thương. | be badly injured
throat | n | θroʊt | cổ họng | I have a sore throat. | Tôi bị đau họng. | clear your throat
pregnant | adj | ˈpreɡnənt | mang thai | Please give your seat to pregnant women. | Vui lòng nhường ghế cho phụ nữ mang thai. | get pregnant
stomach | n | ˈstʌmək | dạ dày, bụng | Do not take this medicine on an empty stomach. | Đừng uống thuốc này khi bụng đói. | stomach ache
nerve | n | nɜːrv | dây thần kinh; can đảm | He did not have the nerve to complain. | Anh ấy không đủ can đảm để phàn nàn. | get on my nerves
supplement | n | ˈsʌpləmənt | chất bổ sung; phụ trương | He takes a vitamin supplement every day. | Anh ấy uống vitamin bổ sung mỗi ngày. | a food supplement
pregnancy | n | ˈpreɡnənsi | thai kỳ | Avoid this medicine during pregnancy. | Tránh dùng thuốc này khi mang thai. | during pregnancy
tongue | n | tʌŋ | lưỡi | The hot tea burned my tongue. | Trà nóng làm tôi bỏng lưỡi. | mother tongue
cheek | n | tʃiːk | má | She kissed him on the cheek. | Cô ấy hôn lên má anh ấy. | red cheeks
diagnostic | adj | ˌdaɪəɡˈnɑːstɪk | để chẩn đoán | The car went through a diagnostic test. | Chiếc xe được kiểm tra chẩn đoán. | a diagnostic test
nap | n | næp | giấc ngủ ngắn | I took a nap after lunch. | Tôi chợp mắt sau bữa trưa. | take a nap
pharmaceutical | adj | ˌfɑːrməˈsuːtɪkl | thuộc dược phẩm | She works for a pharmaceutical company. | Cô ấy làm cho một công ty dược. | the pharmaceutical industry
harmful | adj | ˈhɑːrmfl | có hại | Too much sun is harmful to the skin. | Nắng quá nhiều có hại cho da. | harmful to
asleep | adj | əˈsliːp | đang ngủ | The baby is asleep. | Em bé đang ngủ. | fall asleep
hazardous | adj | ˈhæzərdəs | nguy hiểm, độc hại | Wear gloves with hazardous materials. | Đeo găng khi dùng vật liệu độc hại. | hazardous waste
healthcare | n | ˈhelθker | chăm sóc sức khỏe | The company provides free healthcare. | Công ty cung cấp chăm sóc sức khỏe miễn phí. | the healthcare system
sleepy | adj | ˈsliːpi | buồn ngủ | I always feel sleepy after lunch. | Ăn trưa xong tôi luôn buồn ngủ. | a sleepy town
ward | n | wɔːrd | khu phòng bệnh | The children's ward is on the third floor. | Khu nhi ở tầng ba. | a hospital ward
relaxation | n | rɪˌlækˈseɪʃn | sự thư giãn | Reading is my favorite form of relaxation. | Đọc sách là cách thư giãn tôi thích nhất. | rest and relaxation
sunscreen | n | ˈsʌnskriːn | kem chống nắng | Put on sunscreen before you go out. | Thoa kem chống nắng trước khi ra ngoài. | apply sunscreen
conscious | adj | ˈkɑːnʃəs | tỉnh táo; có ý thức | The patient is conscious and talking. | Bệnh nhân tỉnh và đang nói chuyện. | conscious of
deficiency | n | dɪˈfɪʃnsi | sự thiếu hụt | The doctor found a vitamin deficiency. | Bác sĩ phát hiện thiếu vitamin. | iron deficiency
disability | n | ˌdɪsəˈbɪlɪti | khuyết tật | The building is open to people with a disability. | Tòa nhà phục vụ cả người khuyết tật. | a physical disability
remedy | n | ˈremədi | phương thuốc, biện pháp | Honey is an old remedy for coughs. | Mật ong là bài thuốc lâu đời trị ho. | a home remedy
vulnerable | adj | ˈvʌlnərəbl | dễ bị tổn thương | Young plants are vulnerable to cold. | Cây non dễ bị hại vì lạnh. | vulnerable to
infect | v | ɪnˈfekt | lây nhiễm | One sick person can infect many others. | Một người bệnh có thể lây cho nhiều người. | become infected
mobility | n | moʊˈbɪlɪti | khả năng di chuyển | The exercises improve mobility. | Bài tập giúp đi lại tốt hơn. | social mobility
organ | n | ˈɔːrɡən | cơ quan (cơ thể); đàn organ | The heart is an important organ. | Tim là một cơ quan quan trọng. | an organ donor
thumb | n | θʌm | ngón tay cái | She hurt her thumb. | Cô ấy bị đau ngón cái. | a rule of thumb
poison | n | ˈpɔɪzən | chất độc | Keep this poison away from children. | Để chất độc này xa trẻ em. | rat poison
prevention | n | priˈventʃn | sự phòng ngừa | Prevention is better than cure. | Phòng bệnh hơn chữa bệnh. | fire prevention
outbreak | n | ˈaʊtbreɪk | sự bùng phát | There was an outbreak of flu at school. | Trường có đợt bùng phát cúm. | an outbreak of
`],
  ["do-vat", "Đồ vật và nhà cửa", "Đồ dùng trong nhà, phòng ốc, việc nhà.", `
room | n | ruːm | căn phòng | The room has a view of the sea. | Căn phòng nhìn ra biển. | a meeting room
line | n | laɪn | hàng; đường kẻ | There was a long line at the bank. | Ở ngân hàng có một hàng dài. | wait in line
light | n | laɪt | ánh sáng; đèn | Please turn off the light. | Vui lòng tắt đèn. | traffic light
paper | n | ˈpeɪpər | giấy | The printer is out of paper. | Máy in hết giấy. | a piece of paper
table | n | ˈteɪbl | cái bàn | The keys are on the table. | Chìa khóa ở trên bàn. | book a table
bed | n | bed | cái giường | He goes to bed at eleven. | Anh ấy đi ngủ lúc mười một giờ. | double bed
stuff | n | stʌf | đồ đạc, thứ | Leave your stuff in the car. | Để đồ của bạn trong xe. | stuff like that
box | n | bɑːks | cái hộp | The box is too heavy to lift. | Cái hộp quá nặng để nhấc. | a cardboard box
object | n | ˈɑːbdʒəkt | đồ vật | A sharp object cut the tire. | Một vật sắc đã cắt lốp xe. | a heavy object
glass | n | ɡlæs | ly; kính | The table top is made of glass. | Mặt bàn làm bằng kính. | a glass of juice
chair | n | tʃer | cái ghế | This chair is very comfortable. | Cái ghế này rất thoải mái. | office chair
wash | v | wɔːʃ | rửa, giặt | Wash the shirt in cold water. | Giặt áo bằng nước lạnh. | wash the dishes
tape | n | teɪp | băng dính | Close the box with tape. | Dán thùng lại bằng băng dính. | a roll of tape
frame | n | freɪm | khung | The picture frame is made of wood. | Khung tranh làm bằng gỗ. | time frame
hole | n | hoʊl | cái lỗ | There is a hole in my sock. | Tất của tôi bị thủng một lỗ. | dig a hole
sheet | n | ʃiːt | tờ; ga giường | Write your answer on a sheet of paper. | Viết câu trả lời lên một tờ giấy. | a clean sheet
yard | n | jɑːrd | sân | The children are playing in the yard. | Bọn trẻ đang chơi ngoài sân. | front yard
estate | n | ɪˈsteɪt | điền trang; tài sản | They live on a large estate. | Họ sống trong một điền trang rộng. | real estate
string | n | strɪŋ | sợi dây; chuỗi | Tie the box with string. | Buộc cái hộp bằng dây. | a string of
sink | n | sɪŋk | bồn rửa | The dishes are in the sink. | Bát đĩa ở trong bồn rửa. | kitchen sink
sweep | v | swiːp | quét | Please sweep the floor before you leave. | Vui lòng quét sàn trước khi về. | sweep the floor
mirror | n | ˈmɪrər | gương | There is a mirror next to the door. | Có tấm gương cạnh cửa. | look in the mirror
strip | n | strɪp | dải, mảnh dài | Cut a strip of paper. | Cắt một dải giấy. | a strip of land
bath | n | bæθ | sự tắm; bồn tắm | I like a hot bath after work. | Tôi thích tắm nước nóng sau giờ làm. | take a bath
tap | n | tæp | vòi nước | Turn off the tap when you brush your teeth. | Tắt vòi nước khi đánh răng. | tap water
pen | n | pen | bút | May I borrow your pen? | Tôi mượn bút của bạn được không? | a ballpoint pen
tube | n | tuːb | ống | Squeeze the tube from the bottom. | Bóp ống từ dưới lên. | a tube of toothpaste
shower | n | ˈʃaʊər | vòi sen; cơn mưa rào | The shower in my room is broken. | Vòi sen trong phòng tôi bị hỏng. | take a shower
mess | n | mes | sự bừa bộn | The kitchen was a mess after dinner. | Nhà bếp bừa bộn sau bữa tối. | clean up a mess
rid | v | rɪd | tống khứ | I want to get rid of these old chairs. | Tôi muốn bỏ mấy cái ghế cũ này. | get rid of
brush | n | brʌʃ | bàn chải | Clean the shoes with a soft brush. | Đánh giày bằng bàn chải mềm. | a paint brush
bin | n | bɪn | thùng (rác, chứa) | Put the bottles in the blue bin. | Bỏ chai vào thùng màu xanh. | a recycling bin
shelter | n | ˈʃeltər | chỗ trú ẩn | We found shelter from the rain. | Chúng tôi tìm được chỗ trú mưa. | a bus shelter
tissue | n | ˈtɪʃu | khăn giấy; mô | Do you have a tissue? | Bạn có khăn giấy không? | a box of tissues
hook | n | hʊk | cái móc | Hang your bag on the hook. | Treo túi của bạn lên móc. | a coat hook
bell | n | bel | chuông | Ring the bell if you need help. | Bấm chuông nếu bạn cần giúp. | ring a bell
wipe | v | waɪp | lau | Please wipe the table after lunch. | Vui lòng lau bàn sau bữa trưa. | wipe off
curtain | n | ˈkɜːrtən | rèm cửa | Close the curtain; the sun is too bright. | Kéo rèm lại, nắng chói quá. | draw the curtains
fragment | n | ˈfræɡmənt | mảnh vỡ | He found a fragment of an old plate. | Anh ấy tìm thấy mảnh vỡ của chiếc đĩa cổ. | a fragment of
ink | n | ɪŋk | mực | Sign the form in blue ink. | Ký mẫu đơn bằng mực xanh. | printer ink
cord | n | kɔːrd | dây (điện) | The cord of the lamp is too short. | Dây đèn quá ngắn. | a power cord
sofa | n | ˈsoʊfə | ghế sofa | The dog is asleep on the sofa. | Con chó ngủ trên ghế sofa. | a sofa bed
lamp | n | læmp | đèn | There is a lamp on each desk. | Mỗi bàn có một chiếc đèn. | a desk lamp
disposal | n | dɪˈspoʊzl | sự vứt bỏ, xử lý | The city handles the disposal of old furniture. | Thành phố lo xử lý đồ nội thất cũ. | waste disposal
housekeeper | n | ˈhaʊskiːpər | người dọn phòng, quản gia | The housekeeper left fresh towels. | Người dọn phòng để lại khăn sạch. | a hotel housekeeper
packet | n | ˈpækɪt | gói nhỏ | Add one packet of sugar. | Cho thêm một gói đường. | a packet of seeds
trash | n | træʃ | rác | Please take out the trash. | Vui lòng đổ rác. | a trash can
vacuum | v | ˈvækjuːm | hút bụi | Please vacuum the carpet on Friday. | Vui lòng hút bụi thảm vào thứ Sáu. | a vacuum cleaner
soap | n | soʊp | xà phòng | Wash your hands with soap. | Rửa tay bằng xà phòng. | a bar of soap
rack | n | ræk | giá, kệ | Put your bag on the rack. | Đặt túi của bạn lên giá. | a luggage rack
remodel | v | riˈmɑːdl | sửa sang lại | They plan to remodel the kitchen. | Họ định sửa sang lại bếp. | remodel a store
nail | n | neɪl | cái đinh; móng tay | Hang the picture on that nail. | Treo bức tranh lên cái đinh kia. | nail polish
kit | n | kɪt | bộ dụng cụ | There is a first-aid kit in the kitchen. | Có bộ sơ cứu trong bếp. | a tool kit
vase | n | veɪs | bình hoa | Put the flowers in a vase. | Cắm hoa vào bình. | a glass vase
locker | n | ˈlɑːkər | tủ khóa | Leave your bag in a locker. | Để túi của bạn trong tủ khóa. | a locker room
junk | n | dʒʌŋk | đồ bỏ đi | The garage is full of junk. | Nhà để xe đầy đồ bỏ đi. | junk mail
dispose | v | dɪˈspoʊz | vứt bỏ, xử lý | Please dispose of cups in the bin. | Vui lòng bỏ cốc vào thùng rác. | dispose of
pad | n | pæd | tập giấy; miếng đệm | Take notes on this pad. | Ghi chú vào tập giấy này. | a mouse pad
renter | n | ˈrentər | người thuê | The renter must pay for any damage. | Người thuê phải trả tiền nếu làm hỏng. | a car renter
restroom | n | ˈrestruːm | nhà vệ sinh | The restroom is at the end of the hall. | Nhà vệ sinh ở cuối hành lang. | a public restroom
tidy | adj | ˈtaɪdi | ngăn nắp | Please keep the kitchen tidy. | Vui lòng giữ bếp ngăn nắp. | neat and tidy
spray | v | spreɪ | phun, xịt | Spray the leaves with water. | Phun nước lên lá. | hair spray
sticker | n | ˈstɪkər | nhãn dán | Put the parking sticker on your window. | Dán nhãn đỗ xe lên kính xe. | a bumper sticker
amenity | n | əˈmenɪti | tiện nghi | A gym is a popular amenity. | Phòng tập là tiện nghi được ưa thích. | hotel amenities
cooler | n | ˈkuːlər | thùng giữ lạnh | Put the drinks in the cooler. | Để đồ uống vào thùng lạnh. | a water cooler
staple | v | ˈsteɪpl | bấm ghim | Staple the receipt to the form. | Bấm ghim hóa đơn vào mẫu đơn. | a staple food
vacate | v | ˈveɪkeɪt | rời khỏi, trả phòng | Guests must vacate their rooms by noon. | Khách phải trả phòng trước 12 giờ trưa. | vacate a position
redecorate | v | riˈdekəreɪt | trang trí lại | We want to redecorate the living room. | Chúng tôi muốn trang trí lại phòng khách. | redecorate a room
heater | n | ˈhiːtər | máy sưởi | Turn on the heater; it is cold in here. | Bật máy sưởi đi, trong này lạnh. | a water heater
lighter | n | ˈlaɪtər | cái bật lửa | You cannot take a lighter on the plane. | Bạn không được mang bật lửa lên máy bay. | a cigarette lighter
comb | n | koʊm | cái lược | He keeps a comb in his pocket. | Anh ấy để lược trong túi. | a plastic comb
cushion | n | ˈkʊʃn | cái đệm | Put a cushion on the hard chair. | Đặt đệm lên cái ghế cứng. | a seat cushion
residence | n | ˈrezɪdəns | nơi cư trú | Please give your place of residence. | Vui lòng cho biết nơi cư trú. | a private residence
rug | n | rʌɡ | tấm thảm | There is a wool rug in the hall. | Trong hành lang có tấm thảm len. | a small rug
broom | n | bruːm | cây chổi | The broom is behind the door. | Cây chổi ở sau cửa. | a broom closet
tile | n | taɪl | gạch lát, ngói | One tile in the bathroom is broken. | Một viên gạch trong phòng tắm bị vỡ. | floor tiles
bulb | n | bʌlb | bóng đèn | The bulb in the hall needs changing. | Bóng đèn ở hành lang cần thay. | a light bulb
discard | v | dɪˈskɑːrd | vứt bỏ | Discard any milk that smells sour. | Bỏ sữa có mùi chua. | discard waste
fixture | n | ˈfɪkstʃər | đồ gắn cố định | Each light fixture uses two bulbs. | Mỗi bộ đèn gắn dùng hai bóng. | a bathroom fixture
bookcase | n | ˈbʊkkeɪs | tủ sách | The bookcase is full of old novels. | Tủ sách đầy tiểu thuyết cũ. | a wooden bookcase
cleanliness | n | ˈklenlinəs | sự sạch sẽ | Guests praised the cleanliness of the rooms. | Khách khen phòng sạch sẽ. | food cleanliness
sack | n | sæk | cái bao | He carried a sack of potatoes. | Anh ấy vác một bao khoai tây. | get the sack
dump | v | dʌmp | đổ, vứt | Do not dump trash in the river. | Đừng đổ rác xuống sông. | a garbage dump
shed | n | ʃed | nhà kho nhỏ | The tools are in the garden shed. | Dụng cụ ở trong nhà kho ngoài vườn. | a tool shed
scratch | n | skrætʃ | vết xước | There is a scratch on the screen. | Trên màn hình có vết xước. | start from scratch
patch | n | pætʃ | miếng vá, mảnh | He sewed a patch on his jeans. | Anh ấy khâu miếng vá lên quần bò. | a patch of ice
`],
  ["an-uong", "Ăn uống", "Món ăn, nguyên liệu, nấu nướng.", `
water | n | ˈwɔːtər | nước | Could I have a glass of water? | Cho tôi xin một ly nước được không? | drinking water
food | n | fuːd | thức ăn | The food here is always fresh. | Đồ ăn ở đây luôn tươi. | fast food
add | v | æd | thêm vào | Add a little salt to the soup. | Thêm chút muối vào súp. | add up
eat | v | iːt | ăn | We usually eat dinner at seven. | Chúng tôi thường ăn tối lúc bảy giờ. | eat out
fish | n | fɪʃ | cá | The fish is served with rice. | Cá được dọn cùng cơm. | fresh fish
bar | n | bɑːr | quán rượu; thanh | We met at the hotel bar. | Chúng tôi gặp nhau ở quầy bar khách sạn. | a bar of soap
egg | n | eɡ | quả trứng | He had an egg and toast for breakfast. | Anh ấy ăn trứng và bánh mì nướng buổi sáng. | boiled egg
wine | n | waɪn | rượu vang | This wine goes well with fish. | Rượu vang này hợp với cá. | a glass of wine
coffee | n | ˈkɔːfi | cà phê | I drink one cup of coffee a day. | Tôi uống một tách cà phê mỗi ngày. | coffee break
tea | n | tiː | trà | Would you like some tea? | Bạn dùng chút trà nhé? | a cup of tea
fat | n | fæt | chất béo | This milk is low in fat. | Sữa này ít béo. | low fat
milk | n | mɪlk | sữa | I take milk in my coffee. | Tôi uống cà phê có sữa. | a glass of milk
breast | n | brest | ức, ngực | She cooked a chicken breast with herbs. | Cô ấy nấu ức gà với rau thơm. | chicken breast
beer | n | bɪr | bia | They serve local beer here. | Ở đây có bán bia địa phương. | a glass of beer
pub | n | pʌb | quán rượu | We met at the pub after work. | Tan làm chúng tôi gặp nhau ở quán rượu. | the local pub
cake | n | keɪk | bánh ngọt | She baked a cake for her friend. | Cô ấy nướng bánh cho bạn mình. | birthday cake
alcohol | n | ˈælkəhɔːl | rượu, cồn | The store does not sell alcohol. | Cửa hàng không bán rượu bia. | drink alcohol
sugar | n | ˈʃʊɡər | đường | Do you take sugar in your tea? | Bạn uống trà có đường không? | brown sugar
chicken | n | ˈtʃɪkən | thịt gà | I will have the chicken with rice. | Cho tôi cơm gà. | fried chicken
cream | n | kriːm | kem | Do you take cream in your coffee? | Bạn uống cà phê có kem không? | ice cream
salt | n | sɔːlt | muối | The soup needs more salt. | Món súp cần thêm muối. | a pinch of salt
orange | n | ˈɔːrəndʒ | quả cam | She cut the orange in half. | Cô ấy cắt đôi quả cam. | orange juice
mixture | n | ˈmɪkstʃər | hỗn hợp | Pour the mixture into a pan. | Đổ hỗn hợp vào chảo. | a mixture of
pot | n | pɑːt | cái nồi; bình | Fill the pot with cold water. | Đổ nước lạnh vào nồi. | a coffee pot
cheese | n | tʃiːz | phô mai | I would like a cheese sandwich. | Cho tôi bánh mì kẹp phô mai. | a slice of cheese
chocolate | n | ˈtʃɑːkələt | sô-cô-la | I bought a box of chocolate for the staff. | Tôi mua hộp sô-cô-la cho nhân viên. | hot chocolate
potato | n | pəˈteɪtoʊ | khoai tây | Cut the potato into small pieces. | Cắt khoai tây thành miếng nhỏ. | potato salad
knife | n | naɪf | con dao | The knife is in the top drawer. | Con dao ở ngăn kéo trên cùng. | knife and fork
consume | v | kənˈsuːm | tiêu thụ | These lights consume very little power. | Những đèn này tiêu thụ rất ít điện. | consume energy
bite | v | baɪt | cắn | Does your dog bite? | Chó của bạn có cắn không? | a bite to eat
raw | adj | rɔː | sống, thô | This dish is made with raw fish. | Món này làm từ cá sống. | raw materials
rice | n | raɪs | gạo, cơm | Would you like rice or noodles? | Bạn muốn cơm hay mì? | fried rice
grain | n | ɡreɪn | ngũ cốc, hạt | This bread is made from whole grain. | Bánh mì này làm từ ngũ cốc nguyên hạt. | a grain of sand
hunger | n | ˈhʌŋɡər | cơn đói | A snack will stop your hunger. | Một món ăn nhẹ sẽ giúp bạn đỡ đói. | hunger and thirst
thirst | n | θɜːrst | cơn khát | Water is the best cure for thirst. | Nước là cách giải khát tốt nhất. | a thirst for
apple | n | ˈæpl | quả táo | I eat an apple every day. | Mỗi ngày tôi ăn một quả táo. | apple juice
sandwich | n | ˈsændwɪtʃ | bánh mì kẹp | I ordered a tuna sandwich. | Tôi gọi bánh mì kẹp cá ngừ. | a cheese sandwich
waitress | n | ˈweɪtrəs | nữ phục vụ | The waitress brought us the menu. | Cô phục vụ mang thực đơn cho chúng tôi. | ask the waitress
refreshment | n | rɪˈfreʃmənt | đồ ăn nhẹ, đồ uống | A light refreshment will be served at the break. | Giờ nghỉ sẽ có đồ ăn nhẹ. | refreshment stand
soup | n | suːp | súp | The soup of the day is tomato. | Súp hôm nay là súp cà chua. | chicken soup
luncheon | n | ˈlʌntʃn | tiệc trưa | The awards luncheon starts at noon. | Tiệc trưa trao giải bắt đầu lúc 12 giờ. | a luncheon meeting
caterer | n | ˈkeɪtərər | người cung cấp dịch vụ ăn uống | The caterer will bring the food at five. | Bên phục vụ tiệc sẽ mang đồ ăn đến lúc năm giờ. | a wedding caterer
tomato | n | təˈmeɪtoʊ | cà chua | Add a slice of tomato to the sandwich. | Thêm một lát cà chua vào bánh. | tomato sauce
pizza | n | ˈpiːtsə | bánh pizza | We ordered a large pizza. | Chúng tôi gọi một pizza cỡ lớn. | a slice of pizza
jam | n | dʒæm | mứt; sự kẹt | She spread jam on her toast. | Cô ấy phết mứt lên bánh mì. | a traffic jam
pie | n | paɪ | bánh nướng nhân | She made an apple pie. | Cô ấy làm bánh táo. | a pie chart
candy | n | ˈkændi | kẹo | The child wanted some candy. | Đứa trẻ muốn ăn kẹo. | a candy bar
cookie | n | ˈkʊki | bánh quy | Would you like a cookie with your tea? | Bạn dùng bánh quy với trà nhé? | a chocolate cookie
pan | n | pæn | cái chảo | Heat the oil in a pan. | Đun nóng dầu trong chảo. | a frying pan
pasta | n | ˈpɑːstə | mì Ý | We had pasta with tomato sauce. | Chúng tôi ăn mì Ý sốt cà chua. | fresh pasta
bean | n | biːn | hạt đậu | This coffee bean comes from Kenya. | Hạt cà phê này đến từ Kenya. | coffee beans
gum | n | ɡʌm | kẹo cao su | Please do not chew gum in class. | Xin đừng nhai kẹo cao su trong lớp. | chewing gum
steak | n | steɪk | bít tết | How would you like your steak? | Bạn muốn bít tết chín thế nào? | a grilled steak
hamburger | n | ˈhæmbɜːrɡər | bánh hamburger | He ordered a hamburger and fries. | Anh ấy gọi hamburger và khoai tây chiên. | a hamburger restaurant
popcorn | n | ˈpɑːpkɔːrn | bỏng ngô | We shared a bag of popcorn. | Chúng tôi ăn chung một túi bỏng ngô. | buttered popcorn
refresh | v | rɪˈfreʃ | làm tươi mới; tải lại | Refresh the page to see new messages. | Tải lại trang để xem tin nhắn mới. | refresh your memory
baker | n | ˈbeɪkər | thợ làm bánh | The baker starts work at four. | Thợ làm bánh bắt đầu làm lúc bốn giờ. | a local baker
flour | n | ˈflaʊər | bột mì | Mix the flour with two eggs. | Trộn bột mì với hai quả trứng. | a bag of flour
butter | n | ˈbʌtər | bơ | Spread butter on the warm bread. | Phết bơ lên bánh mì nóng. | peanut butter
cookbook | n | ˈkʊkbʊk | sách dạy nấu ăn | This cookbook has fifty quick recipes. | Sách này có năm mươi công thức nhanh. | a vegetarian cookbook
tasty | adj | ˈteɪsti | ngon | The noodles were cheap and tasty. | Món mì rẻ và ngon. | a tasty snack
continental | adj | ˌkɑːntəˈnentl | (bữa sáng) kiểu châu Âu; thuộc lục địa | A continental breakfast is included. | Giá gồm bữa sáng kiểu châu Âu. | a continental breakfast
donut | n | ˈdoʊnʌt | bánh vòng | He had a donut with his coffee. | Anh ấy ăn bánh vòng với cà phê. | a donut shop
pepper | n | ˈpepər | hạt tiêu; ớt | Add salt and pepper to taste. | Thêm muối và tiêu vừa ăn. | black pepper
thirsty | adj | ˈθɜːrsti | khát | I am thirsty; is there any water? | Tôi khát, có nước không? | hungry and thirsty
tuna | n | ˈtuːnə | cá ngừ | I had a tuna salad for lunch. | Tôi ăn xa-lát cá ngừ bữa trưa. | canned tuna
vanilla | n | vəˈnɪlə | va-ni | I would like one scoop of vanilla. | Cho tôi một viên kem va-ni. | vanilla ice cream
beef | n | biːf | thịt bò | The stew is made with beef. | Món hầm làm từ thịt bò. | roast beef
corn | n | kɔːrn | ngô | The farmer grows corn and beans. | Nông dân trồng ngô và đậu. | sweet corn
dip | v | dɪp | nhúng, chấm | Dip the bread in the soup. | Chấm bánh mì vào súp. | a dip in sales
blend | n | blend | sự pha trộn | This tea is a blend of herbs. | Trà này là hỗn hợp các loại thảo mộc. | a blend of
`],
  ["quan-ao", "Quần áo và mua sắm", "Trang phục, phụ kiện, đi cửa hàng.", `
shop | n | ʃɑːp | cửa hàng | There is a flower shop on the corner. | Ở góc phố có cửa hàng hoa. | a gift shop
dress | n | dres | chiếc váy | She bought a dress for the wedding. | Cô ấy mua một chiếc váy để dự đám cưới. | dress code
ring | n | rɪŋ | chiếc nhẫn | She lost her wedding ring. | Cô ấy làm mất nhẫn cưới. | wedding ring
clothes | n | kloʊðz | quần áo | Pack warm clothes for the trip. | Mang theo quần áo ấm cho chuyến đi. | change clothes
suit | n | suːt | bộ com-lê | He wore a gray suit to the interview. | Anh ấy mặc com-lê xám đi phỏng vấn. | business suit
fashion | n | ˈfæʃn | thời trang | She works in fashion. | Cô ấy làm trong ngành thời trang. | fashion show
shoe | n | ʃuː | chiếc giày | There is a stone in my shoe. | Có viên sỏi trong giày tôi. | running shoes
tie | n | taɪ | cà vạt | He always wears a tie to work. | Anh ấy luôn đeo cà vạt đi làm. | tie a knot
hat | n | hæt | cái mũ | Wear a hat in the sun. | Đội mũ khi ra nắng. | a straw hat
coat | n | koʊt | áo khoác | She hung her coat behind the door. | Cô ấy treo áo khoác sau cửa. | a winter coat
pocket | n | ˈpɑːkɪt | cái túi (quần, áo) | I found ten dollars in my pocket. | Tôi tìm thấy mười đô la trong túi. | in my pocket
shirt | n | ʃɜːrt | áo sơ mi | He spilled coffee on his shirt. | Anh ấy làm đổ cà phê lên áo. | a clean shirt
jacket | n | ˈdʒækɪt | áo khoác ngắn | He took off his jacket. | Anh ấy cởi áo khoác. | a leather jacket
boot | n | buːt | ủng, bốt | She left one boot by the door. | Cô ấy để một chiếc ủng cạnh cửa. | winter boots
cap | n | kæp | mũ lưỡi trai; nắp | He wore a blue cap. | Anh ấy đội mũ lưỡi trai xanh. | a bottle cap
skirt | n | skɜːrt | chân váy | She bought a long black skirt. | Cô ấy mua chân váy dài màu đen. | a short skirt
belt | n | belt | thắt lưng, dây đai | Please fasten your seat belt. | Vui lòng thắt dây an toàn. | a leather belt
umbrella | n | ˌʌmˈbrelə | cái ô | Take an umbrella; it may rain. | Mang ô đi, trời có thể mưa. | open an umbrella
supermarket | n | ˈsuːpərmɑːrkɪt | siêu thị | The supermarket is open until ten. | Siêu thị mở cửa đến mười giờ. | a local supermarket
sweater | n | ˈswetər | áo len | Bring a sweater; it gets cold at night. | Mang áo len đi, ban đêm trời lạnh. | a wool sweater
briefcase | n | ˈbriːfkeɪs | cặp tài liệu | He left his briefcase in the taxi. | Anh ấy để quên cặp trên taxi. | a leather briefcase
tag | n | tæɡ | nhãn, thẻ | The price is on the tag. | Giá ghi trên nhãn. | a price tag
bookstore | n | ˈbʊkstɔːr | hiệu sách | The bookstore has a small café. | Hiệu sách có quán cà phê nhỏ. | an online bookstore
salesperson | n | ˈseɪlzpɜːrsən | nhân viên bán hàng | The salesperson showed us three models. | Nhân viên bán hàng cho chúng tôi xem ba mẫu. | a friendly salesperson
wallet | n | ˈwɑːlɪt | cái ví | I left my wallet at home. | Tôi để quên ví ở nhà. | a leather wallet
casual | adj | ˈkæʒuəl | thường ngày, thoải mái | Casual clothes are fine for the party. | Mặc thoải mái đến bữa tiệc là được. | casual Friday
pant | n | pænt | (thường dùng pants) quần dài | One pant leg was wet. | Một ống quần bị ướt. | a pair of pants
purse | n | pɜːrs | ví, túi xách nữ | She keeps her keys in her purse. | Cô ấy để chìa khóa trong túi xách. | a leather purse
newsstand | n | ˈnuːzstænd | quầy báo | I bought a map at the newsstand. | Tôi mua bản đồ ở quầy báo. | a corner newsstand
sleeve | n | sliːv | tay áo | There is a stain on your sleeve. | Tay áo của bạn có vết bẩn. | a long sleeve
sock | n | sɑːk | chiếc tất | I cannot find my other sock. | Tôi không tìm thấy chiếc tất kia. | a pair of socks
scarf | n | skɑːrf | khăn quàng | She wore a red silk scarf. | Cô ấy quàng khăn lụa đỏ. | a wool scarf
tailor | n | ˈteɪlər | thợ may | The tailor made him a new suit. | Thợ may may cho anh ấy bộ com-lê mới. | a tailor shop
cosmetic | adj | kɑːzˈmetɪk | thuộc mỹ phẩm; bề ngoài | The changes were only cosmetic. | Những thay đổi chỉ là bề ngoài. | a cosmetic product
outfit | n | ˈaʊtfɪt | bộ trang phục | She bought a new outfit for the interview. | Cô ấy mua bộ đồ mới để đi phỏng vấn. | a complete outfit
attire | n | əˈtaɪər | trang phục | Formal attire is required for the dinner. | Bữa tối yêu cầu trang phục trang trọng. | business attire
necklace | n | ˈnekləs | dây chuyền | She wore a silver necklace. | Cô ấy đeo dây chuyền bạc. | a pearl necklace
wrinkle | n | ˈrɪŋkl | nếp nhăn | There is a wrinkle in your shirt. | Áo bạn có nếp nhăn. | remove a wrinkle
jeans | n | dʒiːnz | quần bò | You cannot wear jeans to the dinner. | Bạn không thể mặc quần bò đến bữa tối. | a pair of jeans
raincoat | n | ˈreɪnkoʊt | áo mưa | He put on his raincoat and went out. | Anh ấy mặc áo mưa rồi ra ngoài. | a yellow raincoat
salon | n | səˈlɑːn | tiệm làm đẹp | She works at a hair salon. | Cô ấy làm ở tiệm tóc. | a beauty salon
sew | v | soʊ | may vá | My aunt taught me to sew. | Dì tôi dạy tôi may vá. | a sewing machine
wristwatch | n | ˈrɪstwɑːtʃ | đồng hồ đeo tay | He never takes off his wristwatch. | Anh ấy không bao giờ tháo đồng hồ. | a gold wristwatch
vest | n | vest | áo ghi-lê | Staff wear a green vest. | Nhân viên mặc áo ghi-lê xanh. | a safety vest
stall | n | stɔːl | quầy hàng | She has a flower stall at the market. | Cô ấy có quầy hoa ở chợ. | a food stall
collar | n | ˈkɑːlər | cổ áo; vòng cổ | The shirt has a white collar. | Chiếc áo có cổ trắng. | a dog collar
`],
  ["so-luong", "Thời gian và số lượng", "Khi nào, bao lâu, bao nhiêu, mức nào.", `
second | adj | ˈsekənd | thứ hai | Our office is on the second floor. | Văn phòng chúng tôi ở tầng hai. | second time
once | adv | wʌns | một lần; đã từng | I have been to Paris once. | Tôi đã đến Paris một lần. | once a week
night | n | naɪt | đêm | The pharmacy is open all night. | Hiệu thuốc mở suốt đêm. | at night
present | adj | ˈprezənt | hiện tại; có mặt | All members were present at the meeting. | Tất cả thành viên đều có mặt ở cuộc họp. | at present
yet | adv | jet | chưa, vẫn chưa | The package has not arrived yet. | Gói hàng vẫn chưa đến. | not yet
ever | adv | ˈevər | đã từng | Have you ever been to Canada? | Bạn đã từng đến Canada chưa? | ever since
past | n | pæst | quá khứ | In the past, people wrote more letters. | Trước đây người ta viết thư nhiều hơn. | in the past
bit | n | bɪt | một chút | Could you speak a bit louder? | Bạn nói to hơn một chút được không? | a bit of
half | n | hæf | một nửa | Half of the seats are empty. | Một nửa số ghế còn trống. | half an hour
future | n | ˈfjuːtʃər | tương lai | What are your plans for the future? | Kế hoạch tương lai của bạn là gì? | in the future
ago | adv | əˈɡoʊ | trước đây | The store opened two years ago. | Cửa hàng mở cách đây hai năm. | long ago
per | prep | pɜːr | mỗi | The room costs ninety dollars per night. | Phòng giá chín mươi đô la mỗi đêm. | per person
period | n | ˈpɪriəd | khoảng thời gian | Sales grew over a short period. | Doanh số tăng trong một thời gian ngắn. | a period of time
moment | n | ˈmoʊmənt | khoảnh khắc | Please wait a moment. | Vui lòng đợi một lát. | at the moment
date | n | deɪt | ngày tháng | What is the date today? | Hôm nay ngày mấy? | due date
percent | n | pərˈsent | phần trăm | Sales increased by ten percent. | Doanh số tăng mười phần trăm. | one hundred percent
limit | n | ˈlɪmɪt | giới hạn | There is a limit of two bags per person. | Giới hạn hai túi mỗi người. | speed limit
due | adj | duː | đến hạn | The rent is due on Friday. | Tiền thuê đến hạn vào thứ Sáu. | due to
current | adj | ˈkɜːrənt | hiện tại | What is your current address? | Địa chỉ hiện tại của bạn là gì? | current events
century | n | ˈsentʃəri | thế kỷ | The church was built in the last century. | Nhà thờ được xây vào thế kỷ trước. | twentieth century
former | adj | ˈfɔːrmər | trước đây, cũ | She met her former boss at the airport. | Cô ấy gặp sếp cũ ở sân bay. | former employee
piece | n | piːs | mảnh, miếng | Would you like a piece of cake? | Bạn dùng một miếng bánh nhé? | a piece of advice
recent | adj | ˈriːsənt | gần đây | Is this a recent photo of you? | Đây là ảnh gần đây của bạn à? | in recent years
pause | v | pɔːz | tạm dừng | Let's pause here for questions. | Chúng ta dừng ở đây để hỏi đáp. | a short pause
summer | n | ˈsʌmər | mùa hè | We go to the beach every summer. | Mùa hè nào chúng tôi cũng đi biển. | last summer
evening | n | ˈiːvnɪŋ | buổi tối | The shop is open until late in the evening. | Cửa hàng mở đến tối muộn. | this evening
medium | adj | ˈmiːdiəm | trung bình, cỡ vừa | I would like a medium coffee, please. | Cho tôi một cà phê cỡ vừa. | medium size
average | adj | ˈævərɪdʒ | trung bình | The average price is twenty dollars. | Giá trung bình là hai mươi đô la. | on average
final | adj | ˈfaɪnəl | cuối cùng | This is the final call for passengers. | Đây là lần gọi hành khách cuối cùng. | final decision
addition | n | əˈdɪʃn | sự thêm vào | The new cook is a great addition to the team. | Đầu bếp mới là sự bổ sung tuyệt vời cho nhóm. | in addition to
unit | n | ˈjuːnɪt | đơn vị; căn hộ | Each unit has its own kitchen. | Mỗi căn đều có bếp riêng. | unit price
quarter | n | ˈkwɔːrtər | một phần tư; quý | Sales fell in the first quarter. | Doanh số giảm trong quý một. | a quarter past nine
previous | adj | ˈpriːviəs | trước đó | Do you have previous experience? | Bạn có kinh nghiệm trước đây không? | the previous day
clock | n | klɑːk | đồng hồ | The clock on the wall is slow. | Đồng hồ trên tường chạy chậm. | alarm clock
afternoon | n | ˌæftərˈnuːn | buổi chiều | I am free this afternoon. | Chiều nay tôi rảnh. | in the afternoon
pound | n | paʊnd | pao (0,45 kg); bảng Anh | I bought a pound of apples. | Tôi mua một pao táo. | half a pound
majority | n | məˈdʒɑːrɪti | đa số | The majority of guests came by car. | Đa số khách đến bằng ô tô. | a large majority
count | v | kaʊnt | đếm | Please count the chairs in this room. | Vui lòng đếm số ghế trong phòng này. | count on
extra | adj | ˈekstrə | thêm | Do you have an extra blanket? | Bạn có thêm chăn không? | extra charge
pair | n | per | đôi, cặp | I need a new pair of shoes. | Tôi cần một đôi giày mới. | a pair of scissors
regular | adj | ˈreɡjələr | đều đặn, thường xuyên | He is a regular customer. | Anh ấy là khách quen. | regular exercise
decade | n | ˈdekeɪd | thập kỷ | The company has grown over the past decade. | Công ty đã lớn mạnh trong thập kỷ qua. | a decade ago
extent | n | ɪkˈstent | mức độ, phạm vi | We do not know the extent of the damage. | Chúng tôi chưa biết mức độ thiệt hại. | to some extent
quick | adj | kwɪk | nhanh | I had a quick lunch at my desk. | Tôi ăn trưa nhanh tại bàn. | a quick answer
equal | adj | ˈiːkwəl | bằng nhau | Cut the cake into equal parts. | Cắt bánh thành các phần bằng nhau. | equal to
plus | prep | plʌs | cộng, thêm | The price is fifty dollars plus tax. | Giá là năm mươi đô la cộng thuế. | a big plus
twice | adv | twaɪs | hai lần | I go to the gym twice a week. | Tôi đi tập hai lần một tuần. | twice a year
divide | v | dɪˈvaɪd | chia | Divide the class into four teams. | Chia lớp thành bốn đội. | divide into
length | n | leŋθ | chiều dài | The length of the table is two meters. | Chiều dài cái bàn là hai mét. | at length
winter | n | ˈwɪntər | mùa đông | The lake freezes in winter. | Mùa đông hồ đóng băng. | last winter
spring | n | sprɪŋ | mùa xuân; lò xo | The park is full of flowers in spring. | Mùa xuân công viên đầy hoa. | hot spring
volume | n | ˈvɑːljuːm | âm lượng; khối lượng | Please turn down the volume. | Vui lòng giảm âm lượng. | sales volume
usual | adj | ˈjuːʒuəl | thông thường | We met at the usual place. | Chúng tôi gặp nhau ở chỗ quen thuộc. | as usual
tonight | adv | təˈnaɪt | tối nay | We are eating out tonight. | Tối nay chúng tôi ăn ngoài. | tonight's show
occasion | n | əˈkeɪʒn | dịp | We use these plates on a special occasion. | Chúng tôi dùng những chiếc đĩa này vào dịp đặc biệt. | on occasion
plenty | n | ˈplenti | nhiều, dư dả | We have plenty of time. | Chúng ta còn nhiều thời gian. | plenty of
proportion | n | prəˈpɔːrʃn | tỷ lệ | A large proportion of guests are families. | Phần lớn khách là các gia đình. | in proportion to
constant | adj | ˈkɑːnstənt | liên tục, không đổi | Keep the room at a constant temperature. | Giữ phòng ở nhiệt độ không đổi. | constant noise
considerable | adj | kənˈsɪdərəbl | đáng kể | The repairs took considerable time. | Việc sửa chữa mất khá nhiều thời gian. | a considerable amount
multiple | adj | ˈmʌltɪpl | nhiều | You can choose multiple answers. | Bạn có thể chọn nhiều đáp án. | multiple choice
meanwhile | adv | ˈmiːnhwaɪl | trong khi đó | Dinner is cooking; meanwhile, let's set the table. | Bữa tối đang nấu, trong lúc đó mình bày bàn nhé. | in the meanwhile
rare | adj | rer | hiếm | This is a rare stamp. | Đây là con tem hiếm. | a rare disease
variable | adj | ˈveriəbl | hay thay đổi | The weather is variable in spring. | Mùa xuân thời tiết hay thay đổi. | variable costs
prior | adj | ˈpraɪər | trước | No prior experience is needed. | Không cần kinh nghiệm trước đó. | prior to
temporary | adj | ˈtempəreri | tạm thời | This is only a temporary office. | Đây chỉ là văn phòng tạm. | temporary staff
substantial | adj | ˌsʌbˈstænʃl | đáng kể | They offered a substantial discount. | Họ giảm giá đáng kể. | a substantial amount
sufficient | adj | səˈfɪʃənt | đủ | One spoon of sugar is sufficient. | Một thìa đường là đủ. | sufficient time
sudden | adj | ˈsʌdən | đột ngột | There was a sudden change in the weather. | Thời tiết thay đổi đột ngột. | all of a sudden
sequence | n | ˈsiːkwəns | trình tự | Put the pictures in the correct sequence. | Xếp các bức tranh theo đúng thứ tự. | in sequence
minority | n | məˈnɔːrɪti | thiểu số | Only a minority of members voted no. | Chỉ thiểu số thành viên bỏ phiếu chống. | a small minority
slight | adj | slaɪt | nhẹ, một chút | There will be a slight delay. | Sẽ có chút chậm trễ. | a slight problem
inch | n | ɪntʃ | inch (2,54 cm) | The screen is one inch thick. | Màn hình dày một inch. | inch by inch
equivalent | adj | ɪˈkwɪvələnt | tương đương | One mile is equivalent to 1.6 kilometers. | Một dặm tương đương 1,6 ki-lô-mét. | equivalent to
numerous | adj | ˈnuːmərəs | nhiều | We received numerous complaints. | Chúng tôi nhận được nhiều lời phàn nàn. | numerous times
era | n | ˈerə | kỷ nguyên | The invention started a new era. | Phát minh này mở ra kỷ nguyên mới. | a new era
anymore | adv | ˌeniˈmɔːr | không còn nữa | He does not work here anymore. | Anh ấy không còn làm ở đây nữa. | not anymore
meter | n | ˈmiːtər | mét; đồng hồ đo | The snow was one meter deep. | Tuyết sâu một mét. | parking meter
pace | n | peɪs | tốc độ, nhịp độ | Walk at your own pace. | Hãy đi theo tốc độ của bạn. | keep pace with
whenever | conj | wəˈnevər | bất cứ khi nào | Call me whenever you need help. | Gọi tôi bất cứ khi nào bạn cần giúp. | whenever possible
initially | adv | ɪˈnɪʃli | ban đầu | Initially, the store sold only books. | Ban đầu cửa hàng chỉ bán sách. | initially planned
everyday | adj | ˈevrideɪ | hằng ngày | These are everyday clothes. | Đây là quần áo mặc hằng ngày. | everyday life
ratio | n | ˈreɪʃioʊ | tỷ lệ | The ratio of teachers to students is one to ten. | Tỷ lệ giáo viên trên học sinh là một trên mười. | ratio of
nowadays | adv | ˈnaʊədeɪz | ngày nay | Nowadays, most people shop online. | Ngày nay phần lớn mọi người mua sắm trên mạng. | nowadays people
depth | n | depθ | độ sâu | The depth of the pool is two meters. | Độ sâu của hồ bơi là hai mét. | in depth
extensive | adj | ɪkˈstensɪv | rộng rãi, bao quát | The hotel has extensive gardens. | Khách sạn có vườn rất rộng. | extensive experience
dimension | n | dɪˈmenʃn | kích thước, chiều | Write each dimension of the box here. | Ghi từng kích thước của cái hộp vào đây. | three dimensions
subsequent | adj | ˈsʌbsəkwənt | tiếp theo sau | The first visit is free; subsequent visits cost ten dollars. | Lần đầu miễn phí, các lần sau mười đô la. | subsequent to
newly | adv | ˈnuːli | mới | The room is newly painted. | Căn phòng mới được sơn. | newly married
frequency | n | ˈfriːkwənsi | tần suất | The frequency of buses is lower on Sundays. | Chủ nhật xe buýt chạy thưa hơn. | high frequency
exact | adj | ɪɡˈzækt | chính xác | I do not remember the exact date. | Tôi không nhớ ngày chính xác. | the exact amount
moderate | adj | ˈmɑːdərət | vừa phải | Cook the soup over moderate heat. | Nấu súp ở lửa vừa. | a moderate price
rapid | adj | ˈræpɪd | nhanh chóng | The city has seen rapid growth. | Thành phố tăng trưởng nhanh. | rapid change
frequent | adj | ˈfriːkwənt | thường xuyên | She makes frequent trips to Seoul. | Cô ấy thường xuyên đi Seoul. | frequent flyer
random | adj | ˈrændəm | ngẫu nhiên | The winner is chosen by random draw. | Người thắng được chọn bằng bốc thăm ngẫu nhiên. | at random
forever | adv | fəˈrevər | mãi mãi | Nothing lasts forever. | Không có gì tồn tại mãi mãi. | last forever
mere | adj | mɪr | chỉ là | The trip takes a mere ten minutes. | Chuyến đi chỉ mất mười phút. | a mere coincidence
bunch | n | bʌntʃ | bó, chùm | He gave her a bunch of flowers. | Anh ấy tặng cô ấy một bó hoa. | a bunch of
excess | n | ekˈses | sự dư thừa | Wipe off any excess oil. | Lau hết phần dầu thừa. | excess baggage
continuous | adj | kənˈtɪnjuəs | liên tục | The machine makes a continuous noise. | Máy phát ra tiếng ồn liên tục. | continuous growth
weekly | adj | ˈwiːkli | hằng tuần | We have a weekly meeting on Monday. | Chúng tôi họp hằng tuần vào thứ Hai. | a weekly magazine
altogether | adv | ˌɔːltəˈɡeðər | tổng cộng; hoàn toàn | There were ten of us altogether. | Chúng tôi có tổng cộng mười người. | stop altogether
precise | adj | priˈsaɪs | chính xác | Please give me precise directions. | Vui lòng chỉ đường chính xác cho tôi. | to be precise
monthly | adj | ˈmʌnθli | hằng tháng | The monthly fee is ten dollars. | Phí hằng tháng là mười đô la. | a monthly payment
subsequently | adv | ˈsʌbsəkwəntli | sau đó | He was hired and subsequently promoted. | Anh ấy được tuyển và sau đó được thăng chức. | subsequently found
density | n | ˈdensɪti | mật độ | The city has a high population density. | Thành phố có mật độ dân số cao. | population density
autumn | n | ˈɔːtəm | mùa thu | The leaves turn red in autumn. | Mùa thu lá chuyển đỏ. | in late autumn
accuracy | n | ˈækjərəsi | độ chính xác | Check the numbers for accuracy. | Kiểm tra độ chính xác của các con số. | with great accuracy
noon | n | nuːn | mười hai giờ trưa | The office closes at noon on Saturdays. | Thứ Bảy văn phòng đóng cửa lúc 12 giờ trưa. | before noon
afterward | adv | ˈæftərwərd | sau đó | We saw a film and had dinner afterward. | Chúng tôi xem phim rồi sau đó đi ăn tối. | soon afterward
approximate | adj | əˈprɑːksəmət | xấp xỉ | Give me the approximate cost. | Cho tôi biết chi phí ước chừng. | an approximate number
precede | v | priˈsiːd | đi trước, xảy ra trước | A short talk will precede the film. | Có bài nói ngắn trước khi chiếu phim. | be preceded by
bulk | n | bʌlk | số lượng lớn | It is cheaper to buy in bulk. | Mua số lượng lớn thì rẻ hơn. | in bulk
duration | n | dʊˈreɪʃn | thời lượng | The duration of the flight is three hours. | Chuyến bay kéo dài ba giờ. | for the duration of
mini | adj | ˈmɪni | nhỏ, mini | Each room has a mini fridge. | Mỗi phòng có tủ lạnh nhỏ. | a mini bar
commonly | adv | ˈkɑːmənli | thường, phổ biến | This herb is commonly used in soup. | Loại rau thơm này thường dùng nấu súp. | commonly known as
weekday | n | ˈwiːkdeɪ | ngày trong tuần | The pool is quiet on a weekday. | Ngày thường hồ bơi vắng. | on weekdays
midnight | n | ˈmɪdnaɪt | nửa đêm | The party ended at midnight. | Bữa tiệc kết thúc lúc nửa đêm. | after midnight
lately | adv | ˈleɪtli | gần đây | I have been very busy lately. | Gần đây tôi rất bận. | until lately
seldom | adv | ˈseldəm | hiếm khi | He seldom eats meat. | Anh ấy hiếm khi ăn thịt. | very seldom
substantially | adv | ˌsʌbˈstænʃli | đáng kể | Costs have fallen substantially. | Chi phí đã giảm đáng kể. | substantially higher
optional | adj | ˈɑːpʃnəl | không bắt buộc | The tour of the garden is optional. | Tham quan vườn là tùy chọn. | optional extras
ongoing | adj | ˈɔːnɡoʊɪŋ | đang diễn ra | The repairs are ongoing. | Việc sửa chữa vẫn đang tiến hành. | an ongoing project
gram | n | ɡræm | gam | The recipe calls for one gram of salt. | Công thức cần một gam muối. | per gram
expiration | n | ˌekspəˈreɪʃn | sự hết hạn | Check the expiration date on the milk. | Kiểm tra hạn dùng của sữa. | expiration date
yearly | adj | ˈjɪrli | hằng năm | The yearly fee includes insurance. | Phí hằng năm đã gồm bảo hiểm. | a yearly event
hourly | adj | ˈaʊərli | theo giờ | The hourly rate is fifteen dollars. | Mức giá theo giờ là mười lăm đô la. | hourly pay
excessive | adj | ɪkˈsesɪv | quá mức | Excessive speed caused the accident. | Tốc độ quá mức gây ra tai nạn. | excessive noise
anytime | adv | ˈenitaɪm | bất cứ lúc nào | You can call me anytime. | Bạn có thể gọi tôi bất cứ lúc nào. | anytime soon
lengthy | adj | ˈleŋθi | dài dòng, kéo dài | After a lengthy discussion, they agreed. | Sau cuộc thảo luận dài, họ đồng ý. | a lengthy process
meantime | n | ˈmiːntaɪm | trong lúc đó | In the meantime, please take a seat. | Trong lúc chờ, mời bạn ngồi. | in the meantime
kilometer | n | kəˈlɑːmətər | ki-lô-mét | The hotel is one kilometer from the beach. | Khách sạn cách biển một ki-lô-mét. | per kilometer
alternate | adj | ˈɔːltərnət | xen kẽ; thay thế | Drivers should take an alternate route. | Tài xế nên đi đường khác. | on alternate days
lifetime | n | ˈlaɪftaɪm | cả đời | It was the trip of a lifetime. | Đó là chuyến đi để đời. | a lifetime guarantee
considerably | adv | kənˈsɪdərəbli | đáng kể | The new route is considerably shorter. | Tuyến đường mới ngắn hơn đáng kể. | vary considerably
liter | n | ˈliːtər | lít | One liter of water is enough. | Một lít nước là đủ. | per liter
unlimited | adj | ˌʌnˈlɪmɪtɪd | không giới hạn | This plan includes unlimited calls. | Gói này gồm gọi không giới hạn. | unlimited access
irregular | adj | ɪrˈreɡjələr | không đều | He works irregular hours. | Anh ấy làm việc giờ giấc không đều. | an irregular verb
remainder | n | rɪˈmeɪndər | phần còn lại | Pay the remainder on delivery. | Trả phần còn lại khi nhận hàng. | the remainder of
steadily | adv | ˈstedɪli | đều đặn | Sales have grown steadily. | Doanh số tăng đều. | rise steadily
lunchtime | n | ˈlʌntʃtaɪm | giờ ăn trưa | The bank is busy at lunchtime. | Ngân hàng đông vào giờ ăn trưa. | at lunchtime
timely | adj | ˈtaɪmli | kịp thời | Thank you for your timely reply. | Cảm ơn bạn đã trả lời kịp thời. | in a timely manner
beforehand | adv | bɪˈfɔːrhænd | trước | Please call beforehand to book a table. | Vui lòng gọi trước để đặt bàn. | pay beforehand
partially | adv | ˈpɑːrʃli | một phần | The road is partially open. | Con đường mở một phần. | partially completed
periodically | adv | ˌpɪriˈɑːdɪkli | định kỳ | The filter should be changed periodically. | Bộ lọc nên được thay định kỳ. | check periodically
ton | n | tʌn | tấn | The truck can carry one ton. | Xe tải chở được một tấn. | a ton of
gallon | n | ˈɡælən | ga-lông (3,8 lít) | One gallon of paint covers this wall. | Một ga-lông sơn đủ cho bức tường này. | per gallon
insufficient | adj | ˌɪnsəˈfɪʃənt | không đủ | There were insufficient seats for everyone. | Không đủ chỗ ngồi cho mọi người. | insufficient funds
repeatedly | adv | rɪˈpiːtədli | nhiều lần | He repeatedly asked for a refund. | Anh ấy nhiều lần đòi hoàn tiền. | warn repeatedly
slot | n | slɑːt | khe; khung giờ | There is one free slot on Friday. | Thứ Sáu còn một khung giờ trống. | a time slot
urgently | adv | ˈɜːrdʒəntli | khẩn cấp | We urgently need more nurses. | Chúng tôi cần gấp thêm y tá. | urgently needed
unusually | adv | ˌʌˈnjuːʒuəli | bất thường | It is unusually warm for March. | Tháng 3 mà ấm bất thường. | unusually high
await | v | əˈweɪt | chờ đợi | We await your reply. | Chúng tôi chờ hồi âm của bạn. | await approval
recur | v | rɪˈkɜːr | tái diễn | Call us if the problem should recur. | Gọi chúng tôi nếu sự cố tái diễn. | recurring payment
consecutive | adj | kənˈsekjətɪv | liên tiếp | It rained for five consecutive days. | Trời mưa năm ngày liên tiếp. | consecutive years
centimeter | n | ˈsentɪmiːtər | xăng-ti-mét | The screen is one centimeter thick. | Màn hình dày một xăng-ti-mét. | square centimeter
kilogram | n | ˈkɪləɡræm | ki-lô-gam | A kilogram of rice costs two dollars. | Một ki-lô-gam gạo giá hai đô la. | per kilogram
someday | adv | ˈsʌmdeɪ | một ngày nào đó | I hope to visit Egypt someday. | Tôi hy vọng một ngày sẽ đến Ai Cập. | maybe someday
serial | adj | ˈsɪriəl | theo chuỗi | The serial number is on the back. | Số sê-ri ở mặt sau. | a serial number
daytime | n | ˈdeɪtaɪm | ban ngày | Please give us your daytime phone number. | Vui lòng cho số điện thoại ban ngày. | in the daytime
timeline | n | ˈtaɪmlaɪn | dòng thời gian, tiến độ | The timeline shows every step of the project. | Tiến độ cho thấy mọi bước của dự án. | a project timeline
marginal | adj | ˈmɑːrdʒɪnəl | nhỏ, không đáng kể | There was only a marginal increase in sales. | Doanh số chỉ tăng chút ít. | a marginal difference
array | n | əˈreɪ | một loạt, dãy | The shop has an array of cheeses. | Cửa hàng có cả một dãy phô mai. | a wide array of
barrel | n | ˈberəl | thùng | Oil costs more per barrel this month. | Tháng này giá dầu mỗi thùng cao hơn. | per barrel
chunk | n | tʃʌŋk | khúc, miếng to | She cut a chunk of bread. | Cô ấy cắt một khúc bánh mì. | a chunk of
interval | n | ˈɪntərvl | khoảng cách (thời gian) | Buses leave at an interval of ten minutes. | Xe buýt chạy cách nhau mười phút. | at regular intervals
defer | v | dɪˈfɜːr | hoãn lại | You can defer payment until June. | Bạn có thể hoãn thanh toán đến tháng 6. | defer a decision
sole | adj | soʊl | duy nhất | He is the sole owner of the shop. | Anh ấy là chủ duy nhất của cửa hàng. | the sole purpose
widespread | adj | ˈwaɪdspred | lan rộng | The storm caused widespread damage. | Cơn bão gây thiệt hại trên diện rộng. | widespread support
interim | adj | ˈɪntərɪm | tạm thời | She is the interim director. | Cô ấy là giám đốc tạm quyền. | an interim report
fraction | n | ˈfrækʃn | phần nhỏ, phân số | It costs a fraction of the old price. | Nó chỉ bằng một phần nhỏ giá cũ. | a fraction of
periodic | adj | ˌpɪriˈɑːdɪk | định kỳ | The machine needs periodic checks. | Máy cần kiểm tra định kỳ. | periodic payments
ultimate | adj | ˈʌltɪmət | cuối cùng, tối thượng | Our ultimate goal is zero waste. | Mục tiêu cuối cùng của chúng tôi là không rác thải. | the ultimate goal
solely | adv | ˈsoʊlli | chỉ, duy nhất | The room is used solely for storage. | Căn phòng chỉ dùng để chứa đồ. | solely responsible
intensity | n | ɪnˈtensɪti | cường độ | The intensity of the light can be changed. | Có thể đổi cường độ ánh sáng. | high intensity
intensive | adj | ɪnˈtensɪv | chuyên sâu, cường độ cao | She took an intensive English course. | Cô ấy học khóa tiếng Anh cấp tốc. | intensive care
lag | v | læɡ | tụt lại | Our sales lag behind last year's. | Doanh số của chúng tôi thấp hơn năm ngoái. | lag behind
simultaneously | adv | ˌsaɪməlˈteɪniəsli | đồng thời | The two films opened simultaneously. | Hai bộ phim ra mắt đồng thời. | happen simultaneously
magnitude | n | ˈmæɡnɪtuːd | độ lớn | We did not see the magnitude of the task. | Chúng tôi không thấy hết quy mô công việc. | the magnitude of
minimal | adj | ˈmɪnɪml | tối thiểu | The damage was minimal. | Thiệt hại không đáng kể. | minimal cost
threshold | n | ˈθreʃhoʊld | ngưỡng | Orders over the threshold ship free. | Đơn vượt ngưỡng được giao miễn phí. | a low threshold
span | n | spæn | khoảng thời gian; nhịp | He wrote ten books in a span of five years. | Ông ấy viết mười cuốn sách trong năm năm. | attention span
handful | n | ˈhændfʊl | một ít, một nắm | Only a handful of people came. | Chỉ vài người đến. | a handful of
odds | n | ɑːdz | khả năng, tỷ lệ cược | The odds of winning are low. | Khả năng thắng thấp. | against all odds
digit | n | ˈdɪdʒɪt | chữ số | Enter the last digit of your card. | Nhập chữ số cuối của thẻ. | a four-digit code
randomly | adv | ˈrændəmli | ngẫu nhiên | Ten names were randomly chosen. | Mười cái tên được chọn ngẫu nhiên. | randomly selected
wholly | adv | ˈhoʊlli | hoàn toàn | The hotel is wholly owned by one family. | Khách sạn hoàn toàn thuộc về một gia đình. | wholly owned
sufficiently | adv | səˈfɪʃəntli | đủ | The room is not sufficiently warm. | Căn phòng chưa đủ ấm. | sufficiently large
continuously | adv | kənˈtɪnjuəsli | liên tục | The machine runs continuously for ten hours. | Máy chạy liên tục mười giờ. | work continuously
tier | n | tɪr | tầng, bậc | The cake has one tier for each year. | Chiếc bánh có mỗi tầng cho một năm. | the top tier
inadequate | adj | ɪˈnædəkwət | không đủ, không thỏa đáng | The lighting in the hall is inadequate. | Ánh sáng ở hành lang không đủ. | inadequate training
acre | n | ˈeɪkər | mẫu Anh (0,4 ha) | The farm sells for a high price per acre. | Nông trại bán giá cao mỗi mẫu. | an acre of land
triple | v | ˈtrɪpl | tăng gấp ba | We hope to triple our sales. | Chúng tôi hy vọng tăng doanh số gấp ba. | triple in size
instant | adj | ˈɪnstənt | ngay lập tức | The book was an instant success. | Cuốn sách thành công ngay lập tức. | instant coffee
scarce | adj | skers | khan hiếm | Fresh water is scarce on the island. | Trên đảo nước ngọt khan hiếm. | scarce resources
unprecedented | adj | ˌʌnˈpresədəntɪd | chưa từng có | The show was an unprecedented success. | Buổi diễn thành công chưa từng thấy. | unprecedented growth
outright | adj | ˈaʊtraɪt | hoàn toàn, thẳng thừng | It was an outright refusal. | Đó là lời từ chối thẳng thừng. | an outright ban
forthcoming | adj | ˌfɔːrθˈkʌmɪŋ | sắp tới | Her forthcoming book is about travel. | Cuốn sách sắp ra của cô ấy nói về du lịch. | the forthcoming event
continually | adv | kənˈtɪnjʊəli | liên tục, không ngừng | We continually look for new ideas. | Chúng tôi không ngừng tìm ý tưởng mới. | continually improve
proportional | adj | prəˈpɔːrʃnəl | tỷ lệ thuận | The fee is proportional to the weight. | Phí tỷ lệ với cân nặng. | proportional to
successive | adj | səkˈsesɪv | liên tiếp | They won three successive games. | Họ thắng ba trận liên tiếp. | successive years
succession | n | səkˈseʃn | sự kế tiếp | Four buses arrived in quick succession. | Bốn xe buýt đến liên tiếp. | in succession
dual | adj | ˈduːəl | kép, đôi | The phone has a dual camera. | Điện thoại có camera kép. | a dual role
routinely | adv | ruˈtiːnli | thường lệ | The lifts are routinely checked. | Thang máy được kiểm tra thường lệ. | routinely used
thereafter | adv | ðeˈræftər | sau đó | The first month is free and ten dollars thereafter. | Tháng đầu miễn phí, sau đó mười đô la. | shortly thereafter
coincide | v | ˌkoʊənˈsaɪd | trùng với | My trip will coincide with the festival. | Chuyến đi của tôi trùng với lễ hội. | coincide with
prolong | v | prəˈlɔːŋ | kéo dài | Good care can prolong the life of your shoes. | Giữ gìn tốt giúp giày bền hơn. | prolong a stay
occasional | adj | əˈkeɪʒnəl | thỉnh thoảng | There may be an occasional shower. | Thỉnh thoảng có thể có mưa rào. | an occasional visitor
eventual | adj | ɪˈventʃuəl | cuối cùng | The eventual cost was double. | Chi phí cuối cùng gấp đôi. | the eventual winner
precision | n | priˈsɪʒn | độ chính xác | The parts are cut with precision. | Các bộ phận được cắt chính xác. | with great precision
swiftly | adv | ˈswɪftli | nhanh chóng | The staff acted swiftly. | Nhân viên hành động nhanh chóng. | move swiftly
adequately | adv | ˈædəkwətli | đầy đủ, thỏa đáng | The staff were not adequately trained. | Nhân viên chưa được đào tạo đầy đủ. | adequately prepared
`],
  ["vi-tri", "Vị trí và đi lại", "Ở đâu, hướng nào, đi bằng gì.", `
area | n | ˈeriə | khu vực | There are many parks in this area. | Khu vực này có nhiều công viên. | a quiet area
far | adv | fɑːr | xa | How far is the station from here? | Từ đây đến nhà ga bao xa? | so far; far away
car | n | kɑːr | ô tô | My car is parked across the street. | Xe tôi đỗ bên kia đường. | drive a car
city | n | ˈsɪti | thành phố | She moved to the city for work. | Cô ấy chuyển lên thành phố để làm việc. | city center
side | n | saɪd | bên, phía | Sign your name on the other side of the page. | Ký tên bạn ở mặt kia của trang giấy. | side by side
visit | v | ˈvɪzɪt | thăm | We plan to visit the museum on Sunday. | Chúng tôi định thăm bảo tàng vào Chủ nhật. | visit a client
center | n | ˈsentər | trung tâm | The fountain is in the center of the park. | Đài phun nước ở giữa công viên. | shopping center
top | n | tɑːp | đỉnh, trên cùng | Write the date at the top of the page. | Viết ngày ở đầu trang. | on top of
site | n | saɪt | địa điểm; công trường | Workers are cleaning the site. | Công nhân đang dọn công trường. | construction site
travel | v | ˈtrævl | đi lại, du lịch | I travel to work by train. | Tôi đi làm bằng tàu. | travel abroad
road | n | roʊd | con đường | The road is closed for repairs. | Con đường đóng để sửa chữa. | a busy road
space | n | speɪs | không gian, chỗ trống | There is not enough space for a sofa. | Không đủ chỗ cho một chiếc ghế sofa. | parking space
address | n | əˈdres | địa chỉ | Please check the address on the envelope. | Vui lòng kiểm tra địa chỉ trên phong bì. | home address
international | adj | ˌɪntərˈnæʃnəl | quốc tế | This is an international airport. | Đây là sân bay quốc tế. | international trade
church | n | tʃɜːrtʃ | nhà thờ | The old church is open to visitors. | Nhà thờ cổ mở cửa cho khách tham quan. | go to church
mile | n | maɪl | dặm | The beach is one mile from the hotel. | Bãi biển cách khách sạn một dặm. | miles away
bus | n | bʌs | xe buýt | The bus stops near my house. | Xe buýt dừng gần nhà tôi. | by bus
middle | n | ˈmɪdl | ở giữa | There is a table in the middle of the room. | Có một cái bàn ở giữa phòng. | in the middle of
central | adj | ˈsentrəl | ở trung tâm | The hotel has a central location. | Khách sạn có vị trí trung tâm. | central station
ahead | adv | əˈhed | phía trước; trước | The road ahead is closed. | Đoạn đường phía trước bị đóng. | ahead of schedule
cross | v | krɔːs | băng qua | Look both ways before you cross the street. | Nhìn hai phía trước khi qua đường. | cross the road
ride | v | raɪd | đi (xe), cưỡi | I ride my bicycle to work. | Tôi đạp xe đi làm. | ride a horse
straight | adv | streɪt | thẳng | Go straight for two blocks. | Đi thẳng qua hai dãy nhà. | straight ahead
apart | adv | əˈpɑːrt | cách nhau | The two houses are ten meters apart. | Hai ngôi nhà cách nhau mười mét. | apart from
spot | n | spɑːt | địa điểm; vết | This is a nice spot for lunch. | Đây là chỗ đẹp để ăn trưa. | parking spot
taxi | n | ˈtæksi | xe taxi | Let's take a taxi to the station. | Mình đi taxi đến ga nhé. | call a taxi
south | n | saʊθ | phía nam | Birds fly south in winter. | Mùa đông chim bay về phía nam. | in the south
surface | n | ˈsɜːrfəs | bề mặt | Clean the surface with a soft cloth. | Lau bề mặt bằng khăn mềm. | a smooth surface
edge | n | edʒ | mép, rìa | Do not stand near the edge of the platform. | Đừng đứng gần mép sân ga. | on the edge of
north | n | nɔːrθ | phía bắc | The town lies to the north of the lake. | Thị trấn nằm phía bắc hồ. | in the north
transport | n | ˈtrænspɔːrt | sự vận chuyển | The price includes transport to the hotel. | Giá đã gồm đưa đón về khách sạn. | public transport
bottom | n | ˈbɑːtəm | đáy, dưới cùng | Sign at the bottom of the page. | Ký ở cuối trang. | at the bottom of
plane | n | pleɪn | máy bay | The plane landed on time. | Máy bay hạ cánh đúng giờ. | board a plane
path | n | pæθ | con đường mòn | This path leads to the beach. | Lối mòn này dẫn ra bãi biển. | career path
boat | n | boʊt | chiếc thuyền | We took a boat across the lake. | Chúng tôi đi thuyền qua hồ. | fishing boat
somewhere | adv | ˈsʌmhwer | ở đâu đó | I left my glasses somewhere in the office. | Tôi để quên kính ở đâu đó trong văn phòng. | somewhere else
tire | n | ˈtaɪər | lốp xe | We stopped to change a tire. | Chúng tôi dừng lại thay lốp xe. | a flat tire
location | n | loʊˈkeɪʃn | vị trí, địa điểm | The shop moved to a better location. | Cửa hàng chuyển đến vị trí tốt hơn. | a convenient location
onto | prep | ˈɑːntuː | lên trên | The cat jumped onto the sofa. | Con mèo nhảy lên ghế sofa. | hold onto
domestic | adj | dəˈmestɪk | trong nước; trong nhà | Domestic flights leave from Terminal 1. | Các chuyến bay nội địa khởi hành từ nhà ga số 1. | domestic market
hall | n | hɔːl | hội trường, hành lang | The concert is in the main hall. | Buổi hòa nhạc ở hội trường chính. | city hall
internal | adj | ɪnˈtɜːrnəl | bên trong, nội bộ | This is an internal document. | Đây là tài liệu nội bộ. | internal use
west | n | west | phía tây | The sun sets in the west. | Mặt trời lặn ở phía tây. | west coast
row | n | roʊ | hàng | Our seats are in the front row. | Chỗ của chúng tôi ở hàng đầu. | in a row
anywhere | adv | ˈeniwer | bất cứ đâu | You can sit anywhere you like. | Bạn có thể ngồi bất cứ đâu. | anywhere else
entry | n | ˈentri | lối vào; sự vào cửa | Entry to the park is free. | Vào công viên miễn phí. | no entry
circle | n | ˈsɜːrkl | vòng tròn | The chairs were placed in a circle. | Ghế được xếp thành vòng tròn. | draw a circle
column | n | ˈkɑːləm | cột | Add up the numbers in this column. | Cộng các số trong cột này. | a stone column
everywhere | adv | ˈevriwer | khắp nơi | I looked everywhere for my keys. | Tôi tìm chìa khóa khắp nơi. | everywhere else
east | n | iːst | phía đông | The sun rises in the east. | Mặt trời mọc ở phía đông. | Middle East
gap | n | ɡæp | khoảng trống | There is a gap between the two buildings. | Có khe hở giữa hai tòa nhà. | age gap
northern | adj | ˈnɔːrðərn | thuộc phía bắc | It is cold in the northern part of the country. | Miền bắc đất nước rất lạnh. | northern region
regional | adj | ˈriːdʒnəl | thuộc khu vực | She is the regional manager. | Cô ấy là quản lý khu vực. | regional office
aircraft | n | ˈerkræft | máy bay | The aircraft is ready for takeoff. | Máy bay đã sẵn sàng cất cánh. | a small aircraft
elsewhere | adv | ˈelshwer | ở nơi khác | We decided to eat elsewhere. | Chúng tôi quyết định ăn ở nơi khác. | look elsewhere
forth | adv | fɔːrθ | ra, về phía trước | He walked back and forth in the hall. | Anh ấy đi đi lại lại trong hành lang. | back and forth
southern | adj | ˈsʌðərn | thuộc phía nam | They live in southern France. | Họ sống ở miền nam nước Pháp. | southern coast
upper | adj | ˈʌpər | trên, phía trên | Our room is on the upper floor. | Phòng chúng tôi ở tầng trên. | upper level
aside | adv | əˈsaɪd | sang một bên | Please set aside an hour for the visit. | Vui lòng dành ra một giờ cho chuyến thăm. | set aside
bike | n | baɪk | xe đạp | He rides his bike to school. | Cậu ấy đạp xe đến trường. | a mountain bike
wheel | n | wiːl | bánh xe | One wheel of the cart is broken. | Một bánh xe đẩy bị hỏng. | steering wheel
wing | n | wɪŋ | cánh; dãy nhà | The bird has a broken wing. | Con chim bị gãy cánh. | the east wing
layer | n | ˈleɪər | lớp | Add a layer of chocolate on top. | Phủ một lớp sô-cô-la lên trên. | a thin layer of
port | n | pɔːrt | cảng | The ship reached port at dawn. | Con tàu cập cảng lúc bình minh. | a fishing port
truck | n | trʌk | xe tải | The truck is blocking the road. | Chiếc xe tải đang chắn đường. | a delivery truck
beside | prep | bɪˈsaɪd | bên cạnh | She sat beside her mother. | Cô ấy ngồi cạnh mẹ. | right beside
external | adj | ɪkˈstɜːrnəl | bên ngoài | This cream is for external use only. | Kem này chỉ dùng ngoài da. | external links
western | adj | ˈwestərn | thuộc phía tây | The western side of the city is quieter. | Phía tây thành phố yên tĩnh hơn. | western culture
boundary | n | ˈbaʊndəri | ranh giới | The river forms the boundary of the park. | Con sông là ranh giới của công viên. | cross a boundary
van | n | væn | xe tải nhỏ | They rented a van for the move. | Họ thuê xe van để chuyển nhà. | a delivery van
curve | n | kɜːrv | đường cong | Slow down before the curve. | Giảm tốc độ trước khúc cua. | a sharp curve
inner | adj | ˈɪnər | bên trong | Keep your wallet in an inner pocket. | Để ví trong túi bên trong. | inner city
parallel | adj | ˈperəlel | song song | The road runs parallel to the river. | Con đường chạy song song với sông. | parallel to
tower | n | ˈtaʊər | tòa tháp | You can see the tower from the bridge. | Từ cây cầu bạn thấy được tòa tháp. | a clock tower
angle | n | ˈæŋɡl | góc | Hold the camera at a low angle. | Cầm máy ảnh ở góc thấp. | a right angle
eastern | adj | ˈiːstərn | thuộc phía đông | Snow is expected in eastern areas. | Dự báo có tuyết ở các vùng phía đông. | eastern Europe
beneath | prep | bɪˈniːθ | bên dưới | The cat sleeps beneath the bed. | Con mèo ngủ dưới gầm giường. | beneath the surface
barrier | n | ˈberiər | rào cản | Language can be a barrier to travel. | Ngôn ngữ có thể là rào cản khi du lịch. | a trade barrier
rail | n | reɪl | đường sắt; lan can | Hold the rail when you go down. | Vịn lan can khi đi xuống. | by rail
pile | n | paɪl | chồng, đống | There is a pile of letters on your desk. | Có một chồng thư trên bàn bạn. | a pile of
chamber | n | ˈtʃeɪmbər | phòng, buồng | The chamber was built for concerts. | Căn phòng được xây để tổ chức hòa nhạc. | chamber of commerce
rear | n | rɪr | phía sau | The restrooms are at the rear of the store. | Nhà vệ sinh ở phía sau cửa hàng. | rear seat
nowhere | adv | ˈnoʊhwer | không nơi nào | There is nowhere to sit. | Không có chỗ nào để ngồi. | nowhere else
wherever | conj | wəˈrevər | bất cứ nơi đâu | You can sit wherever you want. | Bạn ngồi đâu cũng được. | wherever possible
castle | n | ˈkæsl | lâu đài | The castle was built in 1350. | Lâu đài được xây năm 1350. | an old castle
cluster | n | ˈklʌstər | cụm | There is a cluster of shops near the station. | Có một cụm cửa hàng gần nhà ga. | a cluster of
vessel | n | ˈvesl | tàu thủy; mạch | The vessel carries two hundred containers. | Con tàu chở hai trăm công-ten-nơ. | a fishing vessel
transportation | n | ˌtrænspərˈteɪʃn | giao thông, vận tải | The hotel offers free transportation to the airport. | Khách sạn đưa đón ra sân bay miễn phí. | public transportation
distant | adj | ˈdɪstənt | xa xôi | We heard a distant bell. | Chúng tôi nghe tiếng chuông từ xa. | a distant relative
situate | v | ˈsɪtʃueɪt | đặt ở vị trí | They plan to situate the office near the port. | Họ định đặt văn phòng gần cảng. | be situated in
alongside | prep | əˌlɔːŋˈsaɪd | bên cạnh, cùng với | A path runs alongside the canal. | Lối đi chạy dọc con kênh. | work alongside
airport | n | ˈerpɔːrt | sân bay | The airport is an hour from the city. | Sân bay cách thành phố một giờ. | airport shuttle
airplane | n | ˈerpleɪn | máy bay | The airplane took off on time. | Máy bay cất cánh đúng giờ. | by airplane
bound | adj | baʊnd | đang trên đường đến; bị ràng buộc | This train is bound for Berlin. | Chuyến tàu này đi Berlin. | bound for
carrier | n | ˈkeriər | hãng vận chuyển | The carrier lost one of our boxes. | Hãng vận chuyển làm mất một thùng của chúng tôi. | a mail carrier
commuter | n | kəˈmjuːtər | người đi làm xa hằng ngày | The commuter train was full. | Chuyến tàu chở người đi làm chật kín. | a daily commuter
captain | n | ˈkæptən | thuyền trưởng, cơ trưởng, đội trưởng | The captain welcomed the passengers. | Cơ trưởng chào đón hành khách. | team captain
automobile | n | ˈɔːtəmoʊbiːl | ô tô | The museum has an automobile from 1910. | Bảo tàng có một chiếc ô tô từ năm 1910. | the automobile industry
dock | n | dɑːk | bến tàu; bến bốc hàng | The boat is waiting at the dock. | Con thuyền đang đợi ở bến. | a loading dock
stack | n | stæk | chồng | There is a stack of plates on the shelf. | Trên kệ có một chồng đĩa. | a stack of papers
cab | n | kæb | xe taxi | Let's share a cab to the airport. | Mình đi chung taxi ra sân bay nhé. | call a cab
conductor | n | kənˈdʌktər | người soát vé; nhạc trưởng | The conductor checked our tickets. | Người soát vé kiểm tra vé của chúng tôi. | the train conductor
auto | n | ˈɔːtoʊ | ô tô | He works in an auto repair shop. | Anh ấy làm ở tiệm sửa ô tô. | auto parts
jet | n | dʒet | máy bay phản lực | The team traveled by private jet. | Đội đi bằng máy bay riêng. | jet lag
cargo | n | ˈkɑːrɡoʊ | hàng hóa (chở) | The ship carries cargo and passengers. | Con tàu chở hàng và hành khách. | a cargo ship
brake | n | breɪk | phanh | He pressed the brake to stop the car. | Anh ấy đạp phanh để dừng xe. | the hand brake
layout | n | ˈleɪaʊt | cách bố trí | I like the layout of this office. | Tôi thích cách bố trí văn phòng này. | page layout
tunnel | n | ˈtʌnəl | đường hầm | The train goes through a long tunnel. | Tàu đi qua một đường hầm dài. | a road tunnel
motorcycle | n | ˈmoʊtərsaɪkl | xe máy | He rides a motorcycle to work. | Anh ấy đi xe máy đi làm. | a motorcycle helmet
downstairs | adv | ˌdaʊnˈsterz | ở tầng dưới | The laundry room is downstairs. | Phòng giặt ở tầng dưới. | go downstairs
upstairs | adv | ˌʌpˈsterz | ở tầng trên | The bedrooms are upstairs. | Phòng ngủ ở tầng trên. | go upstairs
gasoline | n | ˈɡæsəlin | xăng | Gasoline prices rose again. | Giá xăng lại tăng. | a gallon of gasoline
aboard | adv | əˈbɔːrd | trên tàu, máy bay | All passengers are now aboard. | Mọi hành khách đã lên tàu. | welcome aboard
pole | n | poʊl | cái cột | The flag flies from a tall pole. | Lá cờ bay trên cột cao. | a flag pole
deck | n | dek | boong tàu; sân gỗ | We had drinks on the deck. | Chúng tôi uống nước trên sân gỗ. | on deck
tow | v | toʊ | kéo (xe) | A truck came to tow my car. | Một chiếc xe tải đến kéo xe tôi. | a tow truck
mileage | n | ˈmaɪlɪdʒ | số dặm đã đi | The car has low mileage. | Chiếc xe đi chưa nhiều dặm. | unlimited mileage
steer | v | stɪr | lái | It is hard to steer this old boat. | Khó mà lái con thuyền cũ này. | a steering wheel
compartment | n | kəmˈpɑːrtmənt | ngăn, khoang | Put your bag in the overhead compartment. | Để túi vào ngăn phía trên đầu. | a freezer compartment
internationally | adv | ˌɪntərˈnæʃnəli | trên quốc tế | The chef is internationally known. | Đầu bếp nổi tiếng quốc tế. | sold internationally
fleet | n | fliːt | đội xe, đội tàu | The company has a fleet of fifty vans. | Công ty có đội xe năm mươi chiếc. | a fleet of
sewer | n | ˈsuːər | cống thoát nước | Workers are repairing the sewer. | Công nhân đang sửa cống. | a sewer pipe
rider | n | ˈraɪdər | người đi xe, người cưỡi | Every rider must wear a helmet. | Người đi xe phải đội mũ bảo hiểm. | a horse rider
underground | adj | ˈʌndərɡraʊnd | dưới lòng đất | There is underground parking below the mall. | Có bãi đỗ xe ngầm dưới trung tâm mua sắm. | an underground station
incoming | adj | ˈɪnkʌmɪŋ | đến, đang tới | All incoming mail is checked. | Mọi thư đến đều được kiểm tra. | incoming calls
sedan | n | sɪˈdæn | ô tô bốn cửa | They rented a four-door sedan. | Họ thuê ô tô bốn cửa. | a family sedan
backward | adv | ˈbækwərd | về phía sau, ngược | Please take one step backward. | Vui lòng lùi lại một bước. | count backward
confine | v | kənˈfaɪn | giới hạn | Please confine your remarks to five minutes. | Vui lòng phát biểu trong vòng năm phút. | be confined to
continent | n | ˈkɑːntɪnənt | châu lục | Africa is a large continent. | Châu Phi là một châu lục lớn. | across the continent
converge | v | kənˈvɜːrdʒ | hội tụ | Three roads converge at this square. | Ba con đường gặp nhau ở quảng trường này. | converge on
vertical | adj | ˈvɜːrtɪkl | thẳng đứng | Draw a vertical line. | Vẽ một đường thẳng đứng. | vertical blinds
upward | adj | ˈʌpwərd | hướng lên | The upward trend continued in May. | Xu hướng đi lên tiếp tục trong tháng 5. | an upward trend
grid | n | ɡrɪd | lưới; mạng lưới điện | The streets form a grid. | Các con phố tạo thành hình lưới. | the power grid
horizontal | adj | ˌhɔːrəˈzɑːntl | nằm ngang | The flag has three horizontal stripes. | Lá cờ có ba sọc ngang. | a horizontal line
frontier | n | ˌfrʌnˈtɪr | biên giới | The train stops at the frontier. | Tàu dừng ở biên giới. | cross the frontier
loop | n | luːp | vòng lặp, vòng | The bus runs in a loop around the city. | Xe buýt chạy vòng quanh thành phố. | in a loop
partition | n | pɑːrˈtɪʃn | vách ngăn | A glass partition divides the office. | Vách kính ngăn đôi văn phòng. | a wooden partition
downward | adj | ˈdaʊnwərd | đi xuống | Prices are on a downward trend. | Giá đang theo xu hướng giảm. | a downward trend
align | v | əˈlaɪn | căn chỉnh, thống nhất | Align the picture with the edge of the door. | Căn bức tranh thẳng mép cửa. | align with
logistics | n | ləˈdʒɪstɪks | hậu cần | She is in charge of logistics. | Cô ấy phụ trách hậu cần. | a logistics company
steep | adj | stiːp | dốc; (giá) quá cao | The path is steep and narrow. | Lối đi dốc và hẹp. | a steep climb
geographic | adj | ˌdʒiːəˈɡræfɪk | thuộc địa lý | The map shows each geographic area. | Bản đồ cho thấy từng khu vực địa lý. | a geographic region
divert | v | dɪˈvɜːrt | chuyển hướng | Police will divert traffic for the race. | Cảnh sát sẽ phân luồng xe vì cuộc đua. | divert attention
hub | n | hʌb | trung tâm, đầu mối | Dubai is a major hub for flights. | Dubai là đầu mối lớn của các chuyến bay. | a transport hub
helicopter | n | ˈhelɪkɑːptər | trực thăng | We saw the city from a helicopter. | Chúng tôi ngắm thành phố từ trực thăng. | a helicopter tour
`],
  ["thien-nhien", "Thiên nhiên và thời tiết", "Động vật, cây cối, mưa nắng, môi trường.", `
field | n | fiːld | cánh đồng; lĩnh vực | Horses are running in the field. | Ngựa đang chạy trên cánh đồng. | field of study
air | n | er | không khí | The air is cleaner in the mountains. | Không khí trên núi sạch hơn. | fresh air
ground | n | ɡraʊnd | mặt đất | The ground is still wet. | Mặt đất vẫn còn ướt. | ground floor
animal | n | ˈænɪml | động vật | What is your favorite animal? | Bạn thích con vật nào nhất? | wild animal
fire | n | ˈfaɪər | lửa, đám cháy | The fire started in the kitchen. | Đám cháy bắt đầu từ bếp. | fire alarm
nature | n | ˈneɪtʃər | thiên nhiên; bản chất | They love to spend time in nature. | Họ thích dành thời gian giữa thiên nhiên. | by nature
natural | adj | ˈnætʃərəl | tự nhiên | The soap is made from natural oils. | Xà phòng làm từ dầu tự nhiên. | natural light
star | n | stɑːr | ngôi sao | You can see every star on a clear night. | Đêm trời quang bạn thấy được mọi ngôi sao. | movie star
cold | adj | koʊld | lạnh | The soup is already cold. | Súp nguội rồi. | cold weather
hot | adj | hɑːt | nóng | Be careful, the plate is hot. | Cẩn thận, cái đĩa nóng đấy. | hot water
dog | n | dɔːɡ | con chó | The dog is waiting by the door. | Con chó đang đợi cạnh cửa. | walk the dog
rock | n | rɑːk | đá; nhạc rock | He sat on a large rock by the river. | Anh ấy ngồi trên tảng đá lớn cạnh sông. | rock music
sea | n | siː | biển | Our room faces the sea. | Phòng chúng tôi hướng ra biển. | by the sea
flow | v | floʊ | chảy | Two rivers flow through the city. | Hai con sông chảy qua thành phố. | cash flow
dry | adj | draɪ | khô | Keep the powder in a dry place. | Để bột ở nơi khô ráo. | dry cleaning
horse | n | hɔːrs | con ngựa | She learned to ride a horse. | Cô ấy học cưỡi ngựa. | ride a horse
cool | adj | kuːl | mát | The evenings are cool in October. | Buổi tối tháng Mười mát mẻ. | cool down
wave | n | weɪv | con sóng | A big wave hit the boat. | Một con sóng lớn đập vào thuyền. | wave goodbye
smoke | n | smoʊk | khói | Smoke was coming from the engine. | Khói bốc ra từ động cơ. | smoke detector
rain | n | reɪn | mưa | The rain stopped an hour ago. | Mưa tạnh cách đây một tiếng. | heavy rain
bird | n | bɜːrd | con chim | A small bird sat on the window. | Một chú chim nhỏ đậu trên cửa sổ. | bird watching
earth | n | ɜːrθ | trái đất; đất | The earth moves around the sun. | Trái đất quay quanh mặt trời. | on earth
flower | n | ˈflaʊər | bông hoa | She put a flower on each table. | Cô ấy đặt một bông hoa lên mỗi bàn. | flower shop
environmental | adj | ɪnˌvaɪrənˈmentl | thuộc môi trường | The company follows environmental rules. | Công ty tuân thủ quy định môi trường. | environmental damage
sun | n | sʌn | mặt trời | The sun sets at six in winter. | Mùa đông mặt trời lặn lúc sáu giờ. | in the sun
blow | v | bloʊ | thổi | The wind will blow from the east. | Gió sẽ thổi từ phía đông. | blow out
stone | n | stoʊn | đá, viên đá | The house is built of stone. | Ngôi nhà xây bằng đá. | a stone wall
root | n | ruːt | rễ; gốc rễ | The root of the plant is very long. | Rễ của cây rất dài. | root cause
ice | n | aɪs | nước đá, băng | Would you like ice in your drink? | Bạn có muốn cho đá vào đồ uống không? | ice cream
wild | adj | waɪld | hoang dã | We saw wild deer in the forest. | Chúng tôi thấy hươu hoang trong rừng. | wild animals
peak | n | piːk | đỉnh, cao điểm | Hotels are full in the peak season. | Khách sạn kín phòng vào mùa cao điểm. | peak hours
hill | n | hɪl | đồi | The church stands on a hill. | Nhà thờ nằm trên đồi. | a steep hill
cat | n | kæt | con mèo | The cat is asleep on the chair. | Con mèo đang ngủ trên ghế. | a black cat
sky | n | skaɪ | bầu trời | The sky is full of stars tonight. | Tối nay bầu trời đầy sao. | blue sky
seed | n | siːd | hạt giống | Plant each seed two centimeters deep. | Gieo mỗi hạt sâu hai xăng-ti-mét. | plant a seed
lake | n | leɪk | hồ | We rented a cabin by the lake. | Chúng tôi thuê một căn nhà gỗ bên hồ. | on the lake
snow | n | snoʊ | tuyết | The road was covered with snow. | Con đường phủ đầy tuyết. | heavy snow
storm | n | stɔːrm | cơn bão | The storm knocked down several trees. | Cơn bão quật đổ vài cái cây. | a snow storm
soil | n | sɔɪl | đất | These plants need rich soil. | Những cây này cần đất màu mỡ. | dry soil
wet | adj | wet | ướt | Do not sit there; the paint is wet. | Đừng ngồi đó, sơn còn ướt. | soaking wet
cloud | n | klaʊd | đám mây | There is not a cloud in the sky. | Bầu trời không một gợn mây. | cloud storage
disaster | n | dɪˈzæstər | thảm họa | The first show was a disaster. | Buổi diễn đầu tiên là một thảm họa. | natural disaster
grass | n | ɡræs | cỏ | Please keep off the grass. | Vui lòng không giẫm lên cỏ. | cut the grass
breed | n | briːd | giống (vật nuôi) | This breed of dog is good with children. | Giống chó này thân thiện với trẻ em. | a rare breed
stem | n | stem | thân cây, cuống | Cut the stem of the rose at an angle. | Cắt cuống hoa hồng xéo một góc. | stem from
planet | n | ˈplænɪt | hành tinh | Mars is the fourth planet from the sun. | Sao Hỏa là hành tinh thứ tư tính từ mặt trời. | save the planet
shadow | n | ˈʃædoʊ | cái bóng | The tree casts a long shadow. | Cái cây đổ bóng dài. | cast a shadow
desert | n | ˈdezərt | sa mạc | Few animals live in the desert. | Ít động vật sống ở sa mạc. | a hot desert
sand | n | sænd | cát | The children built a castle in the sand. | Bọn trẻ xây lâu đài trên cát. | white sand
valley | n | ˈvæli | thung lũng | The village lies in a green valley. | Ngôi làng nằm trong thung lũng xanh. | a deep valley
float | v | floʊt | nổi, trôi | Leaves float on the water. | Lá cây nổi trên mặt nước. | float away
flash | n | flæʃ | tia sáng, đèn chớp | A flash of light filled the room. | Một tia sáng lóe khắp phòng. | flash photography
pig | n | pɪɡ | con heo | The farmer keeps one pig and ten hens. | Người nông dân nuôi một con heo và mười con gà mái. | a pig farm
creature | n | ˈkriːtʃər | sinh vật | A strange creature lives in the cave. | Một sinh vật lạ sống trong hang. | sea creatures
tail | n | teɪl | cái đuôi | The dog wagged its tail. | Con chó vẫy đuôi. | tail end
cow | n | kaʊ | con bò | The cow is eating grass. | Con bò đang ăn cỏ. | a dairy cow
shell | n | ʃel | vỏ (sò, trứng) | She found a pretty shell on the beach. | Cô ấy nhặt được vỏ sò đẹp trên bãi biển. | an egg shell
species | n | ˈspiːʃiz | loài | This species of bird is very rare. | Loài chim này rất hiếm. | an endangered species
moon | n | muːn | mặt trăng | The moon is very bright tonight. | Tối nay trăng rất sáng. | a full moon
shine | v | ʃaɪn | chiếu sáng, tỏa sáng | The sun will shine all weekend. | Trời sẽ nắng suốt cuối tuần. | shine a light
ocean | n | ˈoʊʃn | đại dương | Their house looks out over the ocean. | Nhà họ nhìn ra đại dương. | the Pacific Ocean
reflection | n | rɪˈflekʃn | hình phản chiếu; sự suy ngẫm | He saw his reflection in the window. | Anh ấy thấy bóng mình trên cửa sổ. | on reflection
slope | n | sloʊp | sườn dốc | The house is built on a slope. | Ngôi nhà xây trên sườn dốc. | a steep slope
universe | n | ˈjuːnɪvərs | vũ trụ | The universe has billions of stars. | Vũ trụ có hàng tỷ ngôi sao. | the whole universe
sheep | n | ʃiːp | con cừu | A sheep blocked the narrow road. | Một con cừu chắn con đường hẹp. | a flock of sheep
rat | n | ræt | con chuột (cống) | A rat ran across the alley. | Một con chuột chạy ngang con hẻm. | rat race
shade | n | ʃeɪd | bóng râm | Let's sit in the shade. | Mình ngồi trong bóng râm nhé. | a shade of blue
shore | n | ʃɔːr | bờ (biển, hồ) | We walked along the shore. | Chúng tôi đi dọc bờ biển. | off shore
darkness | n | ˈdɑːrknəs | bóng tối | The whole street was in darkness. | Cả con phố chìm trong bóng tối. | total darkness
solar | adj | ˈsoʊlər | thuộc mặt trời | The house runs on solar energy. | Ngôi nhà dùng năng lượng mặt trời. | solar power
rose | n | roʊz | hoa hồng | He gave her a red rose. | Anh ấy tặng cô ấy một bông hồng đỏ. | a rose garden
sunny | adj | ˈsʌni | có nắng | It will be sunny tomorrow. | Ngày mai trời nắng. | a sunny day
cloudy | adj | ˈklaʊdi | nhiều mây | It was cloudy all morning. | Trời nhiều mây suốt buổi sáng. | partly cloudy
rainy | adj | ˈreɪni | có mưa | We played cards on a rainy afternoon. | Chúng tôi chơi bài vào một chiều mưa. | the rainy season
pet | n | pet | thú cưng | Do you have a pet? | Bạn có nuôi thú cưng không? | a pet shop
windy | adj | ˈwɪndi | có gió | It is too windy to eat outside. | Gió quá nên không ăn ngoài trời được. | a windy day
icy | adj | ˈaɪsi | đóng băng, lạnh giá | Drive slowly on icy roads. | Lái chậm trên đường đóng băng. | an icy wind
wildlife | n | ˈwaɪldlaɪf | động vật hoang dã | The park protects local wildlife. | Công viên bảo vệ động vật hoang dã địa phương. | a wildlife park
earthquake | n | ˈɜːrθkweɪk | động đất | The building can survive an earthquake. | Tòa nhà chịu được động đất. | a strong earthquake
sunshine | n | ˈsʌnʃaɪn | ánh nắng | We sat outside and enjoyed the sunshine. | Chúng tôi ngồi ngoài trời tận hưởng ánh nắng. | in the sunshine
drought | n | draʊt | hạn hán | The drought lasted three years. | Đợt hạn hán kéo dài ba năm. | a severe drought
rainfall | n | ˈreɪnfɔːl | lượng mưa | Rainfall was low this spring. | Mùa xuân này lượng mưa thấp. | annual rainfall
ray | n | reɪ | tia | A ray of light came through the window. | Một tia sáng lọt qua cửa sổ. | a ray of hope
seaside | n | ˈsiːsaɪd | bờ biển | They own a house at the seaside. | Họ có một ngôi nhà bên bờ biển. | a seaside town
snowy | adj | ˈsnoʊi | có tuyết | We walked down a snowy path. | Chúng tôi đi trên lối mòn phủ tuyết. | a snowy day
whale | n | weɪl | cá voi | We saw a whale from the boat. | Từ thuyền chúng tôi thấy một con cá voi. | whale watching
elephant | n | ˈeləfənt | con voi | The elephant drinks from the river. | Con voi uống nước sông. | a baby elephant
tropical | adj | ˈtrɑːpɪkl | thuộc nhiệt đới | The hotel has a tropical garden. | Khách sạn có khu vườn nhiệt đới. | tropical fruit
thunderstorm | n | ˈθʌndərstɔːrm | cơn giông | The game was stopped by a thunderstorm. | Trận đấu bị dừng vì cơn giông. | a summer thunderstorm
cage | n | keɪdʒ | cái lồng | The bird escaped from its cage. | Con chim thoát khỏi lồng. | a bird cage
fog | n | fɔːɡ | sương mù | The flight was delayed by fog. | Chuyến bay bị hoãn vì sương mù. | thick fog
hurricane | n | ˈhɜːrɪkeɪn | bão lớn | The hurricane damaged many roofs. | Cơn bão làm hỏng nhiều mái nhà. | hurricane season
pollute | v | pəˈluːt | gây ô nhiễm | Old cars pollute the air. | Xe cũ gây ô nhiễm không khí. | pollute a river
chilly | adj | ˈtʃɪli | se lạnh | It gets chilly after sunset. | Mặt trời lặn thì trời se lạnh. | a chilly morning
mosquito | n | məˈskiːtoʊ | con muỗi | A mosquito bit me on the arm. | Một con muỗi đốt vào tay tôi. | a mosquito net
scenery | n | ˈsiːnəri | phong cảnh | We stopped to enjoy the scenery. | Chúng tôi dừng lại ngắm phong cảnh. | mountain scenery
hedge | n | hedʒ | hàng rào cây; phòng ngừa rủi ro | He cut the hedge in front of the house. | Anh ấy cắt hàng rào cây trước nhà. | a hedge against
beam | n | biːm | tia, chùm sáng; dầm | A beam of light crossed the stage. | Một chùm sáng quét qua sân khấu. | a wooden beam
cattle | n | ˈkætl | gia súc, trâu bò | The farm has two hundred head of cattle. | Nông trại có hai trăm con bò. | a herd of cattle
drift | v | drɪft | trôi dạt | The boat began to drift out to sea. | Con thuyền bắt đầu trôi ra biển. | drift away
horizon | n | həˈraɪzən | đường chân trời | The sun sank below the horizon. | Mặt trời lặn dưới đường chân trời. | on the horizon
sustainable | adj | səˈsteɪnəbl | bền vững | The furniture is made from sustainable wood. | Đồ nội thất làm từ gỗ bền vững. | sustainable growth
migration | n | ˌmaɪˈɡreɪʃn | sự di cư | The film shows the migration of birds. | Bộ phim cho thấy chim di cư. | data migration
echo | n | ˈekoʊ | tiếng vang | There is an echo in the empty hall. | Có tiếng vang trong hội trường trống. | hear an echo
renewable | adj | rɪˈnuːəbl | có thể tái tạo | Wind is a renewable source of energy. | Gió là nguồn năng lượng tái tạo. | renewable energy
bull | n | bʊl | con bò đực | The bull is behind a strong fence. | Con bò đực ở sau hàng rào chắc. | a bull market
sustainability | n | səˌsteɪnəˈbɪlɪti | tính bền vững | The company cares about sustainability. | Công ty quan tâm đến tính bền vững. | environmental sustainability
`],
  ["hoc-tap", "Học tập và nghiên cứu", "Trường lớp, môn học, số liệu.", `
course | n | kɔːrs | khóa học | She is taking a cooking course. | Cô ấy đang học một khóa nấu ăn. | take a course; of course
study | v | ˈstʌdi | học; nghiên cứu | I study English every evening. | Tối nào tôi cũng học tiếng Anh. | study for a test
example | n | ɪɡˈzæmpl | ví dụ | Can you give me an example? | Bạn cho tôi một ví dụ được không? | for example
student | n | ˈstuːdənt | học sinh, sinh viên | Every student gets a library card. | Mỗi sinh viên được một thẻ thư viện. | a college student
test | n | test | bài kiểm tra | The driving test takes forty minutes. | Bài thi lái xe kéo dài bốn mươi phút. | take a test
subject | n | ˈsʌbdʒekt | chủ đề; môn học | History was my favorite subject. | Lịch sử là môn tôi thích nhất. | subject line
class | n | klæs | lớp học | My class starts at nine. | Lớp của tôi bắt đầu lúc chín giờ. | in class
history | n | ˈhɪstəri | lịch sử | This building has a long history. | Tòa nhà này có lịch sử lâu đời. | local history
practice | n | ˈpræktɪs | sự luyện tập | Learning a language takes practice. | Học ngôn ngữ cần luyện tập. | in practice
teacher | n | ˈtiːtʃər | giáo viên | The teacher wrote on the board. | Giáo viên viết lên bảng. | a math teacher
education | n | ˌedʒəˈkeɪʃn | giáo dục | Education is important to every family. | Giáo dục quan trọng với mọi gia đình. | higher education
knowledge | n | ˈnɑːlədʒ | kiến thức | The job requires knowledge of French. | Công việc này đòi hỏi biết tiếng Pháp. | general knowledge
college | n | ˈkɑːlɪdʒ | trường đại học, cao đẳng | Her brother teaches at a college. | Anh trai cô ấy dạy ở một trường cao đẳng. | college degree
theory | n | ˈθɪri | lý thuyết | The theory is easy, but the practice is hard. | Lý thuyết dễ nhưng thực hành khó. | in theory
science | n | ˈsaɪəns | khoa học | She teaches science at a high school. | Cô ấy dạy khoa học ở trường cấp ba. | computer science
discover | v | dɪˈskʌvər | khám phá, phát hiện | You will discover many small shops here. | Bạn sẽ khám phá nhiều cửa hàng nhỏ ở đây. | discover a problem
university | n | ˌjuːnəˈvɜːrsɪti | trường đại học | She studied law at university. | Cô ấy học luật ở đại học. | go to university
principle | n | ˈprɪnsɪpl | nguyên tắc | The principle behind the machine is simple. | Nguyên lý của chiếc máy rất đơn giản. | in principle
lesson | n | ˈlesən | bài học | My first piano lesson is on Tuesday. | Buổi học đàn đầu tiên của tôi là thứ Ba. | learn a lesson
historical | adj | hɪˈstɔːrɪkl | thuộc lịch sử | She writes historical novels. | Cô ấy viết tiểu thuyết lịch sử. | historical site
literature | n | ˈlɪtərətʃər | văn học | He teaches English literature. | Anh ấy dạy văn học Anh. | modern literature
principal | n | ˈprɪnsɪpl | hiệu trưởng | The principal spoke to the parents. | Hiệu trưởng nói chuyện với phụ huynh. | school principal
master | v | ˈmæstər | thành thạo | It takes years to master the violin. | Mất nhiều năm để thành thạo vĩ cầm. | master's degree
grade | n | ɡreɪd | điểm; lớp; cấp | She got a good grade in math. | Cô ấy được điểm tốt môn toán. | first grade
researcher | n | rɪˈsɜːrtʃər | nhà nghiên cứu | The researcher shared her results. | Nhà nghiên cứu chia sẻ kết quả của mình. | a medical researcher
intelligence | n | ɪnˈtelɪdʒns | trí thông minh | Dolphins are known for their intelligence. | Cá heo nổi tiếng thông minh. | artificial intelligence
index | n | ˈɪndeks | chỉ mục; chỉ số | Look up the word in the index. | Tra từ đó trong bảng chỉ mục. | price index
chart | n | tʃɑːrt | biểu đồ | The chart shows sales by month. | Biểu đồ thể hiện doanh số theo tháng. | a bar chart
academic | adj | ˌækəˈdemɪk | thuộc học thuật | The academic year begins in September. | Năm học bắt đầu vào tháng 9. | academic year
scientific | adj | ˌsaɪənˈtɪfɪk | thuộc khoa học | The claim has no scientific basis. | Tuyên bố đó không có cơ sở khoa học. | scientific research
professor | n | prəˈfesər | giáo sư | The professor answered every question. | Giáo sư trả lời mọi câu hỏi. | a history professor
discipline | n | ˈdɪsɪplɪn | kỷ luật; môn học | Learning an instrument takes discipline. | Học nhạc cụ cần có kỷ luật. | self discipline
educational | adj | ˌedʒəˈkeɪʃnəl | thuộc giáo dục | The museum offers educational tours. | Bảo tàng có các chuyến tham quan mang tính giáo dục. | educational program
mathematics | n | ˌmæθəˈmætɪks | toán học | She has a degree in mathematics. | Cô ấy có bằng toán học. | study mathematics
intellectual | adj | ˌɪntəˈlektʃuəl | thuộc trí tuệ | Chess is an intellectual game. | Cờ vua là trò chơi trí tuệ. | intellectual property
educate | v | ˈedʒəkeɪt | giáo dục | The posters educate people about recycling. | Các áp phích giúp mọi người hiểu về tái chế. | educate the public
phenomenon | n | fəˈnɑːmənɑːn | hiện tượng | The northern lights are a natural phenomenon. | Cực quang là hiện tượng tự nhiên. | a natural phenomenon
pupil | n | ˈpjuːpɪl | học sinh | Every pupil has a desk by the window. | Mỗi học sinh có một bàn cạnh cửa sổ. | a primary school pupil
essay | n | ˈeseɪ | bài luận | Write a short essay about your hometown. | Viết bài luận ngắn về quê bạn. | write an essay
exam | n | ɪɡˈzæm | kỳ thi | She is studying for her final exam. | Cô ấy đang ôn thi cuối kỳ. | take an exam
statistic | n | stəˈtɪstɪk | số liệu thống kê | This statistic surprised everyone. | Số liệu này làm mọi người ngạc nhiên. | official statistics
discovery | n | dɪˈskʌvəri | sự khám phá | The discovery of the cave made the news. | Việc phát hiện hang động lên báo. | a scientific discovery
philosophy | n | fəˈlɑːsəfi | triết học; triết lý | She studied philosophy in college. | Cô ấy học triết ở đại học. | business philosophy
historian | n | hɪˈstɔːriən | nhà sử học | The historian wrote about the old port. | Nhà sử học viết về bến cảng cổ. | an art historian
lecture | n | ˈlektʃər | bài giảng | The lecture begins at ten. | Bài giảng bắt đầu lúc mười giờ. | give a lecture
equation | n | ɪˈkweɪʒn | phương trình | Write the equation on the board. | Viết phương trình lên bảng. | solve an equation
scholar | n | ˈskɑːlər | học giả | She is a scholar of Asian history. | Bà ấy là học giả về lịch sử châu Á. | a visiting scholar
grammar | n | ˈɡræmər | ngữ pháp | Good grammar makes your e-mail clear. | Ngữ pháp tốt giúp email rõ ràng. | a grammar mistake
verb | n | vɜːrb | động từ | Every sentence needs a verb. | Câu nào cũng cần động từ. | a regular verb
probability | n | ˌprɑːbəˈbɪlɪti | xác suất | There is a high probability of rain. | Xác suất mưa cao. | in all probability
experimental | adj | ɪkˌsperəˈmentl | mang tính thử nghiệm | The treatment is still experimental. | Phương pháp điều trị vẫn đang thử nghiệm. | an experimental design
hypothesis | n | haɪˈpɑːθəsɪs | giả thuyết | The test supports our hypothesis. | Thí nghiệm ủng hộ giả thuyết của chúng tôi. | test a hypothesis
theoretical | adj | ˌθiːəˈretɪkl | thuộc lý thuyết | The course is more practical than theoretical. | Khóa học thiên về thực hành hơn lý thuyết. | theoretical physics
module | n | ˈmɑːdʒul | học phần, mô-đun | The course has six modules, and each module takes a week. | Khóa học có sáu học phần, mỗi học phần một tuần. | a training module
noun | n | naʊn | danh từ | "Book" can be a noun or a verb. | "Book" có thể là danh từ hoặc động từ. | a proper noun
comprehension | n | ˌkɑːmprəˈhenʃn | sự hiểu | The exam tests reading comprehension. | Bài thi kiểm tra đọc hiểu. | listening comprehension
campus | n | ˈkæmpəs | khuôn viên trường | There are two cafés on campus. | Trong khuôn viên trường có hai quán cà phê. | on campus
statistics | n | stəˈtɪstɪks | số liệu thống kê | Statistics show that sales are rising. | Số liệu cho thấy doanh số đang tăng. | official statistics
skim | v | skɪm | đọc lướt | Skim the article before you read it closely. | Đọc lướt bài báo trước khi đọc kỹ. | skim through
graph | n | ɡræf | đồ thị | The graph shows a sharp fall in March. | Đồ thị cho thấy sự giảm mạnh vào tháng 3. | a line graph
diagram | n | ˈdaɪəɡræm | sơ đồ | Follow the diagram to build the shelf. | Làm theo sơ đồ để lắp kệ. | a simple diagram
homework | n | ˈhoʊmwɜːrk | bài tập về nhà | I have to finish my homework tonight. | Tối nay tôi phải làm xong bài tập. | do homework
proficiency | n | prəˈfɪʃnsi | sự thành thạo | The job requires proficiency in English. | Công việc yêu cầu thành thạo tiếng Anh. | language proficiency
textbook | n | ˈtekstbʊk | sách giáo khoa | Open your textbook to page thirty. | Mở sách giáo khoa trang ba mươi. | a history textbook
semester | n | sɪˈmestər | học kỳ | The semester ends in December. | Học kỳ kết thúc vào tháng 12. | the fall semester
faculty | n | ˈfækəlti | khoa; ban giảng viên | The faculty meets once a month. | Ban giảng viên họp mỗi tháng một lần. | a faculty member
knowledgeable | adj | ˈnɑːlədʒəbl | am hiểu | Our guide was very knowledgeable. | Hướng dẫn viên của chúng tôi rất am hiểu. | knowledgeable about
scholarship | n | ˈskɑːlərʃɪp | học bổng | He won a scholarship to study abroad. | Anh ấy giành học bổng du học. | a full scholarship
librarian | n | laɪˈbreriən | thủ thư | Ask the librarian for help. | Hãy nhờ thủ thư giúp. | a school librarian
lecturer | n | ˈlektʃərər | giảng viên | The lecturer posts her notes online. | Giảng viên đăng bài giảng lên mạng. | a guest lecturer
graduation | n | ˌɡrædʒʊˈeɪʃn | lễ tốt nghiệp | Her family came to her graduation. | Gia đình đến dự lễ tốt nghiệp của cô ấy. | graduation ceremony
memorize | v | ˈmeməraɪz | học thuộc | Try to memorize ten words a day. | Cố học thuộc mười từ mỗi ngày. | memorize a number
institute | n | ˈɪnstətuːt | viện, học viện | She studies at a language institute. | Cô ấy học ở một viện ngôn ngữ. | a research institute
familiarize | v | fəˈmɪljəraɪz | làm quen | Please familiarize yourself with the rules. | Vui lòng làm quen với các quy định. | familiarize with
tuition | n | tuˈɪʃn | học phí | Tuition is due before the course begins. | Học phí phải nộp trước khi khóa học bắt đầu. | tuition fees
classmate | n | ˈklæsmeɪt | bạn cùng lớp | I met an old classmate at the airport. | Tôi gặp một bạn học cũ ở sân bay. | a former classmate
introductory | adj | ˌɪntrəˈdʌktəri | mở đầu, giới thiệu | This introductory offer ends on Sunday. | Ưu đãi giới thiệu này kết thúc Chủ nhật. | an introductory course
diploma | n | dɪˈploʊmə | bằng tốt nghiệp | She hung her diploma on the wall. | Cô ấy treo bằng tốt nghiệp lên tường. | a high school diploma
beginner | n | bɪˈɡɪnər | người mới bắt đầu | This book is perfect for a beginner. | Cuốn sách này hợp với người mới bắt đầu. | an absolute beginner
enrollment | n | ɪnˈroʊlmənt | sự ghi danh | Enrollment opens on the first of June. | Ngày 1 tháng 6 mở ghi danh. | student enrollment
repetition | n | ˌrepəˈtɪʃn | sự lặp lại | We learn new words through repetition. | Ta học từ mới bằng cách lặp lại. | avoid repetition
explorer | n | ɪkˈsplɔːrər | nhà thám hiểm | The explorer crossed the desert alone. | Nhà thám hiểm một mình băng qua sa mạc. | a famous explorer
correlation | n | ˌkɔːrəˈleɪʃn | sự tương quan | There is a correlation between sleep and health. | Giấc ngủ và sức khỏe có tương quan. | a strong correlation
classroom | n | ˈklæsruːm | phòng học | The classroom has new desks. | Phòng học có bàn mới. | in the classroom
parameter | n | pəˈræmətər | tham số | Change one parameter at a time. | Mỗi lần chỉ đổi một tham số. | set a parameter
cognitive | adj | ˈkɑːɡnɪtɪv | thuộc nhận thức | Sleep improves cognitive skills. | Ngủ giúp cải thiện khả năng nhận thức. | cognitive ability
statistical | adj | stəˈtɪstɪkl | thuộc thống kê | The report includes statistical tables. | Báo cáo có các bảng thống kê. | statistical analysis
matrix | n | ˈmeɪtrɪks | ma trận | The table is set out as a matrix. | Bảng được trình bày dạng ma trận. | a data matrix
conceptual | adj | kənˈseptʃuəl | thuộc khái niệm | The design is still at the conceptual stage. | Thiết kế vẫn ở giai đoạn ý tưởng. | a conceptual framework
linear | adj | ˈlɪniər | tuyến tính, theo đường thẳng | The story follows a linear path. | Câu chuyện đi theo mạch thẳng. | a linear process
multiply | v | ˈmʌltɪplaɪ | nhân lên | Multiply the price by three. | Nhân giá với ba. | multiply by
intermediate | adj | ˌɪntərˈmiːdiət | trung cấp | This is an intermediate English class. | Đây là lớp tiếng Anh trung cấp. | intermediate level
mathematical | adj | ˌmæθəˈmætɪkl | thuộc toán học | The puzzle has a mathematical solution. | Câu đố có lời giải toán học. | a mathematical model
numerical | adj | nuˈmerɪkl | thuộc số | Put the files in numerical order. | Xếp hồ sơ theo thứ tự số. | numerical data
psychology | n | saɪˈkɑːlədʒi | tâm lý học | She studied psychology at college. | Cô ấy học tâm lý học ở trường. | child psychology
encyclopedia | n | ɪnˌsaɪkləˈpiːdiə | bách khoa toàn thư | Look it up in an encyclopedia. | Tra trong bách khoa toàn thư. | an online encyclopedia
quantify | v | ˈkwɑːntɪfaɪ | định lượng | It is hard to quantify the benefits. | Khó mà đong đếm lợi ích. | difficult to quantify
analytical | adj | ˌænəˈlɪtɪkl | thuộc phân tích | The job needs analytical skills. | Công việc cần kỹ năng phân tích. | analytical thinking
exploration | n | ˌekspləˈreɪʃn | sự thám hiểm, khám phá | The book is about space exploration. | Cuốn sách nói về thám hiểm vũ trụ. | oil exploration
breakthrough | n | ˈbreɪkθruː | đột phá | The team made a medical breakthrough. | Nhóm đã có đột phá y học. | a major breakthrough
intelligent | adj | ɪnˈtelɪdʒənt | thông minh | She asked an intelligent question. | Cô ấy hỏi một câu thông minh. | highly intelligent
`],
  ["cong-viec", "Công việc và tổ chức", "Vai trò, nhiệm vụ, cách làm việc.", `
job | n | dʒɑːb | công việc | She found a new job last month. | Tháng trước cô ấy tìm được việc mới. | apply for a job
plan | n | plæn | kế hoạch | Do you have a plan for the weekend? | Bạn có kế hoạch gì cho cuối tuần không? | make a plan
form | n | fɔːrm | mẫu đơn; hình thức | Please fill out this form. | Vui lòng điền vào mẫu đơn này. | fill out a form
office | n | ˈɔːfɪs | văn phòng | The office closes at six. | Văn phòng đóng cửa lúc sáu giờ. | head office
require | v | rɪˈkwaɪər | yêu cầu, đòi hỏi | Some jobs require a license. | Một số công việc đòi hỏi phải có giấy phép. | be required to
team | n | tiːm | đội, nhóm | Our team has eight members. | Nhóm chúng tôi có tám thành viên. | a sales team
role | n | roʊl | vai trò | He plays an important role in the team. | Anh ấy giữ vai trò quan trọng trong nhóm. | play a role
project | n | ˈprɑːdʒekt | dự án | The project will finish in June. | Dự án sẽ xong vào tháng 6. | project manager
list | n | lɪst | danh sách | Your name is on the list. | Tên bạn có trong danh sách. | shopping list
effort | n | ˈefərt | nỗ lực | Thank you for your effort. | Cảm ơn nỗ lực của bạn. | make an effort
leader | n | ˈliːdər | người lãnh đạo | A good leader listens to the team. | Người lãnh đạo giỏi biết lắng nghe nhóm. | team leader
represent | v | ˌreprəˈzent | đại diện | He will represent our company at the fair. | Anh ấy sẽ đại diện công ty tại hội chợ. | represent a client
worker | n | ˈwɜːrkər | công nhân | Each worker must wear a helmet. | Mỗi công nhân phải đội mũ bảo hộ. | factory worker
attempt | n | əˈtempt | sự cố gắng, lần thử | She passed the test on her first attempt. | Cô ấy đỗ ngay lần thi đầu. | make an attempt
director | n | dɪˈrektər | giám đốc; đạo diễn | The director approved the budget. | Giám đốc đã duyệt ngân sách. | managing director
challenge | n | ˈtʃæləndʒ | thử thách | Learning to drive was a challenge. | Học lái xe là một thử thách. | face a challenge
strike | n | straɪk | cuộc đình công | The drivers are on strike today. | Hôm nay các tài xế đình công. | go on strike
application | n | ˌæpləˈkeɪʃn | đơn xin; ứng dụng | Send your application by Friday. | Gửi đơn của bạn trước thứ Sáu. | job application
professional | adj | prəˈfeʃnəl | chuyên nghiệp | He gave professional advice. | Anh ấy đưa ra lời khuyên chuyên nghiệp. | professional training
administration | n | ədˌmɪnəˈstreɪʃn | sự quản lý, hành chính | She works in hospital administration. | Cô ấy làm công việc hành chính ở bệnh viện. | business administration
status | n | ˈsteɪtəs | tình trạng, địa vị | You can check the status of your order online. | Bạn có thể kiểm tra tình trạng đơn hàng trên mạng. | marital status
struggle | v | ˈstrʌɡl | vật lộn, chật vật | Small shops struggle to stay open. | Các cửa hàng nhỏ chật vật để trụ lại. | struggle with
senior | adj | ˈsiːnjər | cấp cao; lớn tuổi | She is a senior manager. | Cô ấy là quản lý cấp cao. | senior citizen
scheme | n | skiːm | kế hoạch, chương trình | The city started a bicycle scheme. | Thành phố khởi động một chương trình xe đạp. | a pension scheme
employ | v | ɪmˈplɔɪ | tuyển dụng, thuê | The factory plans to employ fifty people. | Nhà máy định tuyển năm mươi người. | employ staff
division | n | dɪˈvɪʒn | bộ phận; sự phân chia | She manages the Asian division. | Cô ấy quản lý bộ phận châu Á. | sales division
session | n | ˈseʃn | buổi, phiên | The training session starts at two. | Buổi đào tạo bắt đầu lúc hai giờ. | a question session
association | n | əˌsoʊsiˈeɪʃn | hiệp hội | He joined the teachers' association. | Anh ấy gia nhập hiệp hội giáo viên. | in association with
chairman | n | ˈtʃermən | chủ tịch | The chairman opened the meeting. | Chủ tịch khai mạc cuộc họp. | board chairman
mission | n | ˈmɪʃn | nhiệm vụ, sứ mệnh | Our mission is to help small farmers. | Sứ mệnh của chúng tôi là giúp nông dân nhỏ. | mission statement
pursue | v | pərˈsuː | theo đuổi | She wants to pursue a career in music. | Cô ấy muốn theo đuổi sự nghiệp âm nhạc. | pursue a career
panel | n | ˈpænəl | ban, nhóm (chuyên gia); tấm | A panel of experts answered questions. | Một nhóm chuyên gia trả lời câu hỏi. | solar panel
boss | n | bɔːs | sếp | My boss is on vacation this week. | Tuần này sếp tôi đi nghỉ. | a new boss
slide | n | slaɪd | trang chiếu; cầu trượt | The next slide shows our sales. | Trang chiếu tiếp theo cho thấy doanh số. | slide show
prospect | n | ˈprɑːspekt | triển vọng | The prospect of travel attracted her to the job. | Triển vọng được đi đây đó thu hút cô ấy vào công việc. | job prospects
criteria | n | kraɪˈtɪriə | tiêu chí | What are the criteria for the award? | Tiêu chí của giải thưởng là gì? | meet the criteria
retain | v | rɪˈteɪn | giữ lại | Please retain this receipt. | Vui lòng giữ lại hóa đơn này. | retain staff
unemployment | n | ˌʌnəmˈplɔɪmənt | tình trạng thất nghiệp | Unemployment fell to four percent. | Tỷ lệ thất nghiệp giảm còn bốn phần trăm. | unemployment rate
achievement | n | əˈtʃiːvmənt | thành tựu | Finishing the race was a great achievement. | Hoàn thành cuộc đua là một thành tựu lớn. | a major achievement
preparation | n | ˌprepəˈreɪʃn | sự chuẩn bị | The dish needs little preparation. | Món này cần ít công chuẩn bị. | in preparation for
undertake | v | ˌʌndərˈteɪk | đảm nhận | They agreed to undertake the repairs. | Họ đồng ý đảm nhận việc sửa chữa. | undertake a project
pitch | n | pɪtʃ | lời chào hàng; sân bóng | Her sales pitch lasted five minutes. | Bài chào hàng của cô ấy dài năm phút. | sales pitch
input | n | ˈɪnpʊt | ý kiến đóng góp | We would like your input on the design. | Chúng tôi muốn nghe ý kiến của bạn về thiết kế. | data input
demonstration | n | ˌdemənˈstreɪʃn | sự trình diễn, minh họa | The chef gave a cooking demonstration. | Đầu bếp trình diễn nấu ăn. | product demonstration
adviser | n | ədˈvaɪzər | cố vấn | She is a financial adviser. | Cô ấy là cố vấn tài chính. | a financial adviser
vice | adj | vaɪs | phó | He is the vice principal of the school. | Ông ấy là phó hiệu trưởng. | vice president
efficiency | n | ɪˈfɪʃnsi | hiệu suất, tính hiệu quả | The new machine improved efficiency. | Máy mới giúp tăng hiệu suất. | energy efficiency
approval | n | əˈpruːvl | sự phê duyệt | You need approval from your manager. | Bạn cần quản lý phê duyệt. | final approval
consultant | n | kənˈsʌltənt | nhà tư vấn | We hired a consultant to train the staff. | Chúng tôi thuê một nhà tư vấn đào tạo nhân viên. | a business consultant
evaluation | n | ɪˌvæljʊˈeɪʃn | sự đánh giá | The course ends with an evaluation. | Khóa học kết thúc bằng một bài đánh giá. | job evaluation
accomplish | v | əˈkɑːmplɪʃ | hoàn thành, đạt được | What do you hope to accomplish this year? | Năm nay bạn hy vọng đạt được điều gì? | accomplish a goal
tackle | v | ˈtækl | giải quyết, xử lý | The team will tackle the hardest task first. | Nhóm sẽ xử lý việc khó nhất trước. | tackle a problem
implementation | n | ˌɪmpləmənˈteɪʃn | sự triển khai | The implementation of the plan took a year. | Việc triển khai kế hoạch mất một năm. | successful implementation
guideline | n | ˈɡaɪdlaɪn | hướng dẫn | Follow this guideline when you write reports. | Làm theo hướng dẫn này khi viết báo cáo. | safety guidelines
veteran | n | ˈvetərən | cựu binh; người kỳ cựu | She is a veteran of the hotel industry. | Cô ấy là người kỳ cựu trong ngành khách sạn. | a war veteran
institutional | adj | ˌɪnstəˈtuːʃnəl | thuộc tổ chức | The fund is for institutional investors. | Quỹ này dành cho nhà đầu tư tổ chức. | institutional support
registration | n | ˌredʒəˈstreɪʃn | sự đăng ký | Registration closes on Friday. | Thứ Sáu đóng đăng ký. | online registration
strategic | adj | strəˈtiːdʒɪk | mang tính chiến lược | It was a strategic decision. | Đó là quyết định mang tính chiến lược. | strategic planning
organizational | adj | ˌɔːrɡənəˈzeɪʃnəl | thuộc tổ chức | He has strong organizational skills. | Anh ấy có kỹ năng tổ chức tốt. | organizational skills
attendant | n | əˈtendənt | nhân viên phục vụ | Ask the parking attendant for help. | Hỏi nhân viên bãi xe để được giúp. | a flight attendant
tactic | n | ˈtæktɪk | chiến thuật | Offering free samples is a common tactic. | Tặng mẫu thử là chiến thuật phổ biến. | a sales tactic
effectiveness | n | ɪˈfektɪvnəs | tính hiệu quả | We measured the effectiveness of the ad. | Chúng tôi đo hiệu quả của quảng cáo. | cost effectiveness
administrative | adj | ədˈmɪnɪstreɪtɪv | thuộc hành chính | She does administrative work. | Cô ấy làm việc hành chính. | an administrative assistant
flexibility | n | ˌfleksəˈbɪlɪti | sự linh hoạt | This job offers flexibility in working hours. | Công việc này có giờ làm linh hoạt. | a lack of flexibility
submission | n | səbˈmɪʃn | sự nộp, bài nộp | The deadline for submission is Monday. | Hạn nộp là thứ Hai. | submission of forms
advisor | n | ədˈvaɪzər | cố vấn | Speak to your travel advisor. | Hãy nói chuyện với cố vấn du lịch của bạn. | a financial advisor
behalf | n | bɪˈhæf | thay mặt | I am writing on behalf of my team. | Tôi viết thay mặt nhóm của mình. | on behalf of
consultation | n | ˌkɑːnsəlˈteɪʃn | sự tư vấn | The first consultation is free. | Lần tư vấn đầu miễn phí. | in consultation with
cleaner | n | ˈkliːnər | người dọn vệ sinh; chất tẩy | The cleaner comes twice a week. | Người dọn vệ sinh đến hai lần một tuần. | a vacuum cleaner
quit | v | kwɪt | bỏ, nghỉ (việc) | She decided to quit her job. | Cô ấy quyết định nghỉ việc. | quit smoking
trainer | n | ˈtreɪnər | người đào tạo, huấn luyện viên | Our trainer explained the new software. | Người đào tạo giải thích phần mềm mới. | a personal trainer
facilitate | v | fəˈsɪlɪteɪt | tạo điều kiện, làm dễ dàng | Good signs facilitate movement in the station. | Biển báo tốt giúp đi lại trong ga dễ dàng. | facilitate a discussion
thorough | adj | ˈθɜːroʊ | kỹ lưỡng | The doctor did a thorough check. | Bác sĩ khám kỹ lưỡng. | a thorough search
intern | n | ˈɪntɜːrn | thực tập sinh | The intern will start on Monday. | Thực tập sinh bắt đầu làm từ thứ Hai. | a summer intern
organizer | n | ˈɔːrɡənaɪzər | người tổ chức | The organizer thanked the volunteers. | Người tổ chức cảm ơn tình nguyện viên. | an event organizer
administrator | n | ədˈmɪnɪstreɪtər | quản trị viên | Contact the system administrator for a new password. | Liên hệ quản trị viên hệ thống để lấy mật khẩu mới. | a hospital administrator
accomplishment | n | əˈkɑːmplɪʃmənt | thành tựu | Learning to swim was a big accomplishment. | Học được bơi là một thành tựu lớn. | a great accomplishment
induction | n | ɪnˈdʌkʃn | buổi giới thiệu cho nhân viên mới | All new staff attend an induction. | Mọi nhân viên mới dự buổi giới thiệu. | an induction course
boardroom | n | ˈbɔːrdruːm | phòng họp ban giám đốc | The meeting is in the boardroom. | Cuộc họp ở phòng họp ban giám đốc. | a boardroom table
badge | n | bædʒ | thẻ tên, phù hiệu | Visitors must wear a badge. | Khách phải đeo thẻ. | a name badge
coordinator | n | koʊˈɔːrdɪneɪtər | điều phối viên | She is the coordinator of the summer program. | Cô ấy là điều phối viên chương trình hè. | a project coordinator
inexperience | n | ˌɪnɪkˈspiːriəns | sự thiếu kinh nghiệm | His mistakes come from inexperience. | Lỗi của anh ấy là do thiếu kinh nghiệm. | lack and inexperience
junior | adj | ˈdʒuːnjər | cấp dưới, trẻ hơn | He started as a junior clerk. | Anh ấy bắt đầu là nhân viên cấp thấp. | junior staff
administer | v | ədˈmɪnɪstər | quản lý; cho dùng (thuốc) | A nurse will administer the medicine. | Y tá sẽ cho dùng thuốc. | administer a test
planner | n | ˈplænər | người lập kế hoạch; sổ kế hoạch | The wedding planner chose the flowers. | Người tổ chức đám cưới chọn hoa. | a city planner
recruiter | n | rɪˈkruːtər | người tuyển dụng | The recruiter called me this morning. | Sáng nay người tuyển dụng gọi cho tôi. | a job recruiter
certification | n | ˌsɜːrtɪfəˈkeɪʃn | chứng chỉ | She has a certification in first aid. | Cô ấy có chứng chỉ sơ cứu. | professional certification
absent | adj | ˈæbsənt | vắng mặt | Two students were absent today. | Hôm nay hai học sinh vắng mặt. | absent from
apprentice | n | əˈprentɪs | người học việc | He began as an apprentice in a bakery. | Anh ấy khởi đầu là thợ học việc ở tiệm bánh. | an apprentice chef
documentation | n | ˌdɑːkjəmənˈteɪʃn | tài liệu, giấy tờ | Please send us the required documentation. | Vui lòng gửi cho chúng tôi giấy tờ cần thiết. | supporting documentation
recruitment | n | rɪˈkruːtmənt | sự tuyển dụng | Recruitment begins in January. | Việc tuyển dụng bắt đầu vào tháng 1. | a recruitment agency
referral | n | rɪˈfɜːrəl | sự giới thiệu | You need a referral from your doctor. | Bạn cần giấy giới thiệu của bác sĩ. | a customer referral
termination | n | ˌtɜːrməˈneɪʃn | sự chấm dứt | The termination of the contract was a surprise. | Việc chấm dứt hợp đồng gây bất ngờ. | contract termination
advisory | adj | ədˈvaɪzəri | mang tính tư vấn | He joined the advisory board. | Ông ấy vào ban cố vấn. | an advisory role
foreman | n | ˈfɔːrmən | quản đốc | The foreman checks the site every morning. | Quản đốc kiểm tra công trường mỗi sáng. | a factory foreman
placement | n | ˈpleɪsmənt | sự sắp xếp vị trí | The course includes a work placement. | Khóa học có kỳ thực tập. | a placement test
inefficient | adj | ˌɪnəˈfɪʃənt | kém hiệu quả | The old heating system is inefficient. | Hệ thống sưởi cũ kém hiệu quả. | an inefficient process
counselor | n | ˈkaʊnsələr | cố vấn, chuyên viên tư vấn | The school counselor helps with job choices. | Cố vấn của trường giúp chọn nghề. | a career counselor
brainstorm | v | ˈbreɪnstɔːrm | động não | Let's brainstorm some names for the shop. | Mình cùng nghĩ vài cái tên cho cửa hàng nhé. | a brainstorming session
excellence | n | ˈeksələns | sự xuất sắc | The school is known for excellence. | Ngôi trường nổi tiếng về sự xuất sắc. | an award for excellence
nomination | n | ˌnɑːməˈneɪʃn | sự đề cử | She received a nomination for best actress. | Cô ấy được đề cử nữ diễn viên xuất sắc nhất. | a nomination for
archive | n | ˈɑːrkaɪv | kho lưu trữ | The old photos are in the city archive. | Ảnh cũ nằm trong kho lưu trữ thành phố. | a digital archive
retreat | n | rɪˈtriːt | kỳ nghỉ, chuyến đi của nhóm | The staff retreat is in the mountains. | Chuyến đi của nhân viên tổ chức trên núi. | a company retreat
layoff | n | ˈleɪɔːf | sự sa thải (cắt giảm) | The layoff affected ninety workers. | Đợt cắt giảm ảnh hưởng chín mươi công nhân. | a temporary layoff
relocation | n | ˌriːloʊˈkeɪʃn | sự chuyển địa điểm | The company paid for his relocation. | Công ty trả chi phí chuyển chỗ ở cho anh ấy. | relocation costs
competence | n | ˈkɑːmpətəns | năng lực | No one doubts his competence. | Không ai nghi ngờ năng lực của anh ấy. | professional competence
execute | v | ˈeksəkjuːt | thực hiện | It takes a good team to execute this plan. | Cần một nhóm giỏi để thực hiện kế hoạch này. | execute an order
coordination | n | koʊˌɔːrdɪˈneɪʃn | sự phối hợp | The event requires careful coordination. | Sự kiện cần phối hợp cẩn thận. | in coordination with
diary | n | ˈdaɪəri | nhật ký; sổ lịch | I wrote the date in my diary. | Tôi ghi ngày đó vào sổ. | keep a diary
directive | n | dɪˈrektɪv | chỉ thị | The directive came from head office. | Chỉ thị đến từ trụ sở chính. | issue a directive
metric | n | ˈmetrɪk | chỉ số đo lường | Repeat visits are a key metric. | Số lượt quay lại là chỉ số quan trọng. | a performance metric
consultancy | n | kənˈsʌltənsi | công ty tư vấn | She set up her own consultancy. | Cô ấy lập công ty tư vấn riêng. | a management consultancy
execution | n | ˌeksəˈkjuːʃn | sự thực hiện | The idea was good, but the execution was poor. | Ý tưởng hay nhưng thực hiện kém. | the execution of
systematic | adj | ˌsɪstəˈmætɪk | có hệ thống | We need a systematic approach. | Chúng ta cần cách làm có hệ thống. | a systematic review
counterpart | n | ˈkaʊntərpɑːrt | người đồng cấp | She met her counterpart from Japan. | Cô ấy gặp người đồng cấp từ Nhật Bản. | his foreign counterpart
hierarchy | n | ˈhaɪərɑːrki | hệ thống cấp bậc | The company has a simple hierarchy. | Công ty có cấp bậc đơn giản. | a strict hierarchy
trustee | n | ˌtrʌsˈtiː | người được ủy thác | She is a trustee of the museum. | Bà ấy là thành viên hội đồng quản trị bảo tàng. | a board of trustees
initiate | v | ɪˈnɪʃieɪt | khởi xướng | They will initiate talks next month. | Tháng sau họ sẽ khởi động đàm phán. | initiate a project
devise | v | dɪˈvaɪz | nghĩ ra, đặt ra | We need to devise a better plan. | Chúng ta cần nghĩ ra kế hoạch tốt hơn. | devise a strategy
contingency | n | kənˈtɪndʒnsi | việc bất ngờ, dự phòng | We have a contingency plan for bad weather. | Chúng tôi có kế hoạch dự phòng khi thời tiết xấu. | a contingency plan
accountability | n | əˌkaʊntəˈbɪlɪti | trách nhiệm giải trình | The public wants more accountability. | Công chúng muốn có trách nhiệm giải trình hơn. | lack of accountability
protocol | n | ˈproʊtəkɔːl | quy trình, nghi thức | Staff must follow the safety protocol. | Nhân viên phải theo quy trình an toàn. | a strict protocol
feasible | adj | ˈfiːzɪbl | khả thi | The plan is not feasible this year. | Năm nay kế hoạch không khả thi. | a feasible solution
strive | v | straɪv | phấn đấu | We strive to give the best service. | Chúng tôi phấn đấu phục vụ tốt nhất. | strive for
discretion | n | dɪˈskreʃn | sự tùy ý; thận trọng | Tips are at your discretion. | Tiền boa tùy bạn. | at your discretion
supervision | n | ˌsuːpərˈvɪʒn | sự giám sát | Children need supervision near the pool. | Trẻ em cần được trông chừng gần hồ bơi. | under supervision
pursuit | n | pərˈsuːt | sự theo đuổi | He moved to Paris in pursuit of his dream. | Anh ấy đến Paris để theo đuổi ước mơ. | in pursuit of
viable | adj | ˈvaɪəbl | khả thi, tồn tại được | It is a viable business. | Đó là cơ sở kinh doanh có thể sống được. | a viable option
accountable | adj | əˈkaʊntəbl | chịu trách nhiệm | Managers are accountable for their budgets. | Quản lý chịu trách nhiệm về ngân sách. | accountable for
retention | n | rɪˈtenʃn | sự giữ lại | Staff retention is a problem for hotels. | Giữ chân nhân viên là vấn đề của khách sạn. | customer retention
formulate | v | ˈfɔːrmjəleɪt | xây dựng (kế hoạch) | We need time to formulate a reply. | Chúng tôi cần thời gian để soạn câu trả lời. | formulate a policy
delegation | n | ˌdeləˈɡeɪʃn | phái đoàn; sự ủy quyền | A delegation from China visited the port. | Phái đoàn từ Trung Quốc thăm cảng. | a trade delegation
slack | adj | slæk | chùng; vắng khách | Business is slack in January. | Tháng 1 buôn bán ế ẩm. | a slack season
mitigate | v | ˈmɪtɪɡeɪt | giảm nhẹ | Trees help mitigate the heat. | Cây xanh giúp giảm nóng. | mitigate risk
internally | adv | ɪnˈtɜːrnəli | trong nội bộ | The job was advertised internally. | Công việc được thông báo trong nội bộ. | recruit internally
idle | adj | ˈaɪdl | nhàn rỗi, không hoạt động | The machines were idle all week. | Máy móc không chạy suốt tuần. | sit idle
inability | n | ˌɪnəˈbɪlɪti | sự không thể | His inability to drive is a problem. | Việc anh ấy không biết lái xe là một vấn đề. | an inability to
rigorous | adj | ˈrɪɡərəs | nghiêm ngặt | Each toy goes through rigorous tests. | Mỗi món đồ chơi qua kiểm tra nghiêm ngặt. | rigorous training
milestone | n | ˈmaɪlstoʊn | cột mốc | The thousandth order was a milestone. | Đơn hàng thứ một nghìn là một cột mốc. | reach a milestone
ineffective | adj | ˌɪnəˈfektɪv | không hiệu quả | The old ad was ineffective. | Quảng cáo cũ không hiệu quả. | largely ineffective
supervisory | adj | ˌsuːpərˈvaɪzəri | thuộc giám sát | He has a supervisory role. | Anh ấy giữ vai trò giám sát. | supervisory experience
specialization | n | ˌspeʃələˈzeɪʃn | chuyên môn hóa | Her specialization is tax law. | Chuyên môn của cô ấy là luật thuế. | area of specialization
`],
  ["thuong-mai", "Kinh doanh và thương mại", "Doanh nghiệp, đối tác, thị trường.", `
provide | v | prəˈvaɪd | cung cấp | The hotel will provide clean towels. | Khách sạn sẽ cung cấp khăn sạch. | provide information
business | n | ˈbɪznəs | việc kinh doanh; doanh nghiệp | Her family owns a small business. | Gia đình cô ấy có một doanh nghiệp nhỏ. | business trip
service | n | ˈsɜːrvɪs | dịch vụ | The service at this restaurant is excellent. | Dịch vụ ở nhà hàng này rất tuyệt. | customer service
sell | v | sel | bán | They sell fresh bread every morning. | Sáng nào họ cũng bán bánh mì tươi. | sell out
model | n | ˈmɑːdl | mẫu, kiểu | This is our newest model. | Đây là mẫu mới nhất của chúng tôi. | business model
trade | n | treɪd | thương mại | Trade between the two countries is growing. | Thương mại giữa hai nước đang tăng. | trade show
firm | n | fɜːrm | công ty, hãng | She works for a law firm. | Cô ấy làm cho một công ty luật. | accounting firm
partner | n | ˈpɑːrtnər | đối tác; bạn đời | She is looking for a business partner. | Cô ấy đang tìm đối tác kinh doanh. | business partner
negotiation | n | nəˌɡoʊʃiˈeɪʃn | sự đàm phán | The negotiation lasted three days. | Cuộc đàm phán kéo dài ba ngày. | contract negotiation
corporation | n | ˌkɔːrpəˈreɪʃn | tập đoàn | She works for a large corporation. | Cô ấy làm cho một tập đoàn lớn. | a multinational corporation
enterprise | n | ˈentərpraɪz | doanh nghiệp | The café is a family enterprise. | Quán cà phê là cơ sở gia đình. | private enterprise
dealer | n | ˈdiːlər | người buôn bán, đại lý | He bought the car from a dealer. | Anh ấy mua xe từ một đại lý. | a car dealer
establishment | n | ɪˈstæblɪʃmənt | cơ sở (kinh doanh) | This establishment closes at midnight. | Cơ sở này đóng cửa lúc nửa đêm. | a dining establishment
segment | n | ˈseɡmənt | phân khúc, đoạn | Young buyers are a growing segment. | Người mua trẻ là phân khúc đang tăng. | market segment
found | v | faʊnd | thành lập | They hope to found a school for young cooks. | Họ hy vọng thành lập trường dạy đầu bếp trẻ. | found a company
goods | n | ɡʊdz | hàng hóa | The goods will arrive by ship. | Hàng sẽ đến bằng tàu thủy. | electrical goods
distribution | n | ˌdɪstrəˈbjuːʃn | sự phân phối | She manages the distribution of our products. | Cô ấy phụ trách phân phối sản phẩm. | a distribution center
availability | n | əˌveɪləˈbɪlɪti | tình trạng còn hàng, có sẵn | Call the hotel to check availability. | Gọi khách sạn hỏi còn phòng không. | subject to availability
provider | n | prəˈvaɪdər | nhà cung cấp | Contact your Internet provider. | Liên hệ nhà cung cấp Internet của bạn. | a service provider
takeover | n | ˈteɪkoʊvər | sự tiếp quản | The takeover surprised the staff. | Vụ tiếp quản làm nhân viên bất ngờ. | a hostile takeover
convenience | n | kənˈviːnjəns | sự tiện lợi | Please call at your convenience. | Vui lòng gọi lúc nào tiện cho bạn. | a convenience store
commerce | n | ˈkɑːmərs | thương mại | The port is a center of commerce. | Cảng là trung tâm thương mại. | electronic commerce
founder | n | ˈfaʊndər | người sáng lập | The founder still works in the shop. | Người sáng lập vẫn làm việc trong cửa hàng. | the company's founder
businessman | n | ˈbɪznəsmæn | doanh nhân | The businessman flew to Hong Kong. | Doanh nhân bay đến Hồng Kông. | a successful businessman
merge | v | mɜːrdʒ | sáp nhập | The two banks will merge in July. | Hai ngân hàng sẽ sáp nhập vào tháng 7. | merge with
cancellation | n | ˌkænsəˈleɪʃn | sự hủy | There is no fee for cancellation. | Không tính phí khi hủy. | a cancellation fee
distributor | n | dɪˈstrɪbjətər | nhà phân phối | We signed a contract with a distributor in Chile. | Chúng tôi ký hợp đồng với nhà phân phối ở Chile. | a local distributor
merchant | n | ˈmɜːrtʃənt | thương nhân | The merchant sold tea and spices. | Người lái buôn bán trà và gia vị. | a wine merchant
reopen | v | riˈoʊpən | mở cửa trở lại | The pool will reopen in May. | Hồ bơi sẽ mở lại vào tháng 5. | reopen to the public
generic | adj | dʒəˈnerɪk | chung; không có thương hiệu | The generic medicine is cheaper. | Thuốc không thương hiệu rẻ hơn. | a generic brand
advertiser | n | ˈædvərtaɪzər | nhà quảng cáo | The advertiser paid for a full page. | Nhà quảng cáo mua nguyên một trang. | a major advertiser
salesman | n | ˈseɪlzmən | người bán hàng (nam) | The salesman gave me his card. | Người bán hàng đưa tôi danh thiếp. | a car salesman
conveniently | adv | kənˈviːnjəntli | một cách thuận tiện | The hotel is conveniently located near the station. | Khách sạn nằm ở vị trí thuận tiện gần ga. | conveniently located
dealership | n | ˈdiːlərʃɪp | đại lý (ô tô) | He bought his car at a local dealership. | Anh ấy mua xe ở đại lý địa phương. | a car dealership
downsize | v | ˈdaʊnsaɪz | cắt giảm quy mô | The firm had to downsize last year. | Năm ngoái công ty phải cắt giảm quy mô. | downsize staff
publicize | v | ˈpʌblɪsaɪz | quảng bá | Posters were used to publicize the event. | Áp phích được dùng để quảng bá sự kiện. | widely publicized
personalize | v | ˈpɜːrsənəlaɪz | cá nhân hóa | You can personalize the mug with your name. | Bạn có thể in tên mình lên cốc. | a personalized gift
sponsorship | n | ˈspɑːnsərʃɪp | sự tài trợ | The race depends on sponsorship. | Cuộc đua phụ thuộc vào tài trợ. | a sponsorship deal
alliance | n | əˈlaɪəns | liên minh | The two airlines formed an alliance. | Hai hãng hàng không lập liên minh. | a business alliance
entity | n | ˈentɪti | thực thể, đơn vị | The two shops are one legal entity. | Hai cửa hàng là một pháp nhân. | a legal entity
subsidiary | n | səbˈsɪdieri | công ty con | The subsidiary is based in Mexico. | Công ty con đặt tại Mexico. | a foreign subsidiary
swap | v | swɑːp | trao đổi | Can we swap seats? | Mình đổi chỗ được không? | swap with
monopoly | n | məˈnɑːpli | sự độc quyền | One company has a monopoly on ferry service. | Một công ty độc quyền dịch vụ phà. | a monopoly on
stakeholder | n | ˈsteɪkhoʊldər | bên liên quan | Every stakeholder received the report. | Mọi bên liên quan đều nhận được báo cáo. | a key stakeholder
benchmark | n | ˈbentʃmɑːrk | chuẩn mực so sánh | This report sets a benchmark for the others. | Báo cáo này là chuẩn mực cho các báo cáo khác. | a benchmark for
restructure | v | riˈstrʌktʃər | tái cấu trúc | They plan to restructure the sales team. | Họ định tái cấu trúc nhóm bán hàng. | restructure a company
diversify | v | dɪˈvɜːrsɪfaɪ | đa dạng hóa | The farm had to diversify to survive. | Nông trại phải đa dạng hóa để tồn tại. | diversify into
exploit | v | ɪkˈsplɔɪt | khai thác, tận dụng | We should exploit this chance. | Ta nên tận dụng cơ hội này. | exploit resources
multinational | adj | ˌmʌltiˈnæʃɪnəl | đa quốc gia | She works for a multinational company. | Cô ấy làm cho công ty đa quốc gia. | a multinational firm
outsource | v | ˈaʊtsɔːrs | thuê ngoài | We outsource our cleaning. | Chúng tôi thuê ngoài việc dọn vệ sinh. | outsource production
goodwill | n | ˌɡʊdˈwɪl | thiện chí | He sent flowers as a sign of goodwill. | Anh ấy gửi hoa để tỏ thiện chí. | a goodwill gesture
dominance | n | ˈdɑːmɪnəns | sự thống trị | The brand lost its dominance in Asia. | Thương hiệu mất vị thế thống trị ở châu Á. | market dominance
dominant | adj | ˈdɑːmɪnənt | chiếm ưu thế | Blue is the dominant color in the room. | Xanh dương là màu chủ đạo của căn phòng. | a dominant position
insider | n | ɪnˈsaɪdər | người trong cuộc | An insider told the press about the plan. | Người trong nội bộ đã nói với báo chí về kế hoạch. | insider trading
marketplace | n | ˈmɑːrkətpleɪs | thị trường, chợ | The online marketplace has a million sellers. | Chợ trực tuyến có một triệu người bán. | a global marketplace
affiliate | n | əˈfɪliət | chi nhánh, đơn vị liên kết | The hotel is an affiliate of a larger group. | Khách sạn là đơn vị liên kết của một tập đoàn lớn hơn. | be affiliated with
exporter | n | ˈekspɔːrtər | nhà xuất khẩu | Vietnam is a major exporter of rice. | Việt Nam là nước xuất khẩu gạo lớn. | an oil exporter
concession | n | kənˈseʃn | sự nhượng bộ | Both sides made a concession. | Cả hai bên đều nhượng bộ. | make a concession
intermediary | n | ˌɪntərˈmiːdieri | người trung gian | A friend acted as an intermediary. | Một người bạn làm trung gian. | through an intermediary
proposition | n | ˌprɑːpəˈzɪʃn | lời đề nghị, mệnh đề | It is an attractive business proposition. | Đó là một đề nghị kinh doanh hấp dẫn. | a value proposition
bidder | n | ˈbɪdər | người đấu thầu, đấu giá | The house went to the highest bidder. | Ngôi nhà thuộc về người trả giá cao nhất. | the highest bidder
quotation | n | ˌkwoʊˈteɪʃn | báo giá; câu trích dẫn | Please send us a quotation for the work. | Vui lòng gửi báo giá cho công việc này. | a price quotation
redeem | v | rɪˈdiːm | đổi (phiếu, điểm) | You can redeem your points for a gift. | Bạn có thể đổi điểm lấy quà. | redeem a coupon
lure | v | lʊr | thu hút, dụ | Low prices lure many shoppers. | Giá thấp thu hút nhiều người mua. | lure away
wholesaler | n | ˈhoʊlseɪlər | nhà bán buôn | We buy flowers from a wholesaler. | Chúng tôi mua hoa từ nhà bán buôn. | a food wholesaler
negotiator | n | nəˈɡoʊʃieɪtər | người đàm phán | She is a skilled negotiator. | Cô ấy là người đàm phán giỏi. | a chief negotiator
`],
  ["tien-bac", "Tiền bạc và kinh tế", "Chi tiêu, đầu tư, nền kinh tế.", `
money | n | ˈmʌni | tiền | How much money do you need? | Bạn cần bao nhiêu tiền? | save money; spend money
pay | v | peɪ | trả tiền | Can I pay by card? | Tôi trả bằng thẻ được không? | pay for something
economic | adj | ˌekəˈnɑːmɪk | thuộc kinh tế | Economic growth was slow last year. | Năm ngoái tăng trưởng kinh tế chậm. | economic growth
cent | n | sent | xu | I will not pay one more cent. | Tôi sẽ không trả thêm một xu nào. | fifty cents
loss | n | lɔːs | sự mất mát; khoản lỗ | The company reported a loss last year. | Năm ngoái công ty báo lỗ. | weight loss
worth | adj | wɜːrθ | đáng, trị giá | The museum is worth a visit. | Bảo tàng đáng để ghé thăm. | worth the money
dollar | n | ˈdɑːlər | đô la | The ticket costs one dollar. | Vé giá một đô la. | a dollar bill
rich | adj | rɪtʃ | giàu | The soil here is rich and dark. | Đất ở đây màu mỡ và sẫm màu. | rich in vitamins
grant | n | ɡrænt | khoản trợ cấp | The school received a grant for new books. | Trường nhận được khoản trợ cấp mua sách mới. | a research grant
net | adj | net | ròng, thực | The net profit was higher than expected. | Lợi nhuận ròng cao hơn dự kiến. | net income
finance | n | ˈfaɪnæns | tài chính | She studied finance at college. | Cô ấy học tài chính ở trường. | personal finance
bond | n | bɑːnd | trái phiếu; sự gắn kết | She bought a government bond. | Cô ấy mua trái phiếu chính phủ. | a strong bond
valuable | adj | ˈvæljuəbl | có giá trị | Do not leave valuable items in the car. | Đừng để đồ có giá trị trong xe. | valuable experience
wealth | n | welθ | sự giàu có | The city's wealth comes from trade. | Sự giàu có của thành phố đến từ thương mại. | a wealth of
possess | v | pəˈzes | sở hữu | All drivers must possess a license. | Mọi tài xế phải có bằng lái. | possess a skill
fortune | n | ˈfɔːrtʃn | gia tài; vận may | He made a fortune in real estate. | Ông ấy kiếm được gia tài từ bất động sản. | cost a fortune
stake | n | steɪk | cổ phần; tiền cược | She bought a stake in the company. | Cô ấy mua cổ phần trong công ty. | at stake
possession | n | pəˈzeʃn | tài sản, sự sở hữu | This watch is my most valued possession. | Chiếc đồng hồ này là món đồ tôi quý nhất. | take possession of
boom | n | buːm | sự bùng nổ | The town had a building boom. | Thị trấn có đợt bùng nổ xây dựng. | an economic boom
coin | n | kɔɪn | đồng xu | Put a coin in the machine. | Bỏ một đồng xu vào máy. | flip a coin
ownership | n | ˈoʊnərʃɪp | quyền sở hữu | The house has changed ownership twice. | Ngôi nhà đã đổi chủ hai lần. | home ownership
holder | n | ˈhoʊldər | người giữ, vật đựng | The card holder must sign here. | Chủ thẻ phải ký ở đây. | a cup holder
insure | v | ɪnˈʃʊr | mua bảo hiểm | You should insure your camera before the trip. | Bạn nên mua bảo hiểm máy ảnh trước chuyến đi. | insure against
economist | n | iˈkɑːnəmɪst | nhà kinh tế học | The economist expects prices to fall. | Nhà kinh tế học dự đoán giá sẽ giảm. | a leading economist
recession | n | rɪˈseʃn | suy thoái kinh tế | Many shops closed during the recession. | Nhiều cửa hàng đóng cửa trong thời suy thoái. | a deep recession
euro | n | ˈjʊroʊ | đồng euro | A coffee costs one euro here. | Ở đây một ly cà phê giá một euro. | euro zone
payable | adj | ˈpeɪəbl | phải trả | The fee is payable in advance. | Phí phải trả trước. | accounts payable
calculation | n | ˌkælkjəˈleɪʃn | phép tính | There was an error in the calculation. | Phép tính có lỗi. | make a calculation
stockholder | n | ˈstɑːkhoʊldər | cổ đông | Every stockholder may vote. | Mọi cổ đông đều được bỏ phiếu. | a stockholder meeting
bankruptcy | n | ˈbæŋkrəptsi | sự phá sản | The company filed for bankruptcy. | Công ty đã nộp đơn phá sản. | declare bankruptcy
banker | n | ˈbæŋkər | nhân viên ngân hàng cấp cao | His father was a banker. | Bố anh ấy là chủ ngân hàng. | an investment banker
debit | n | ˈdebɪt | khoản ghi nợ | You can pay by debit card. | Bạn có thể trả bằng thẻ ghi nợ. | a debit card
indicator | n | ˈɪndɪkeɪtər | chỉ số, dấu hiệu | Car sales are an indicator of the economy. | Doanh số ô tô là chỉ báo của nền kinh tế. | a key indicator
costly | adj | ˈkɔːstli | tốn kém | It was a costly mistake. | Đó là một sai lầm tốn kém. | a costly repair
withdrawal | n | wɪðˈdrɔːəl | sự rút (tiền) | You can make a withdrawal at this machine. | Bạn có thể rút tiền ở máy này. | a cash withdrawal
economically | adv | ˌekəˈnɑːmɪkli | về mặt kinh tế; tiết kiệm | The region is economically strong. | Vùng này mạnh về kinh tế. | economically important
downturn | n | ˈdaʊntɜːrn | sự suy giảm | The downturn hurt small hotels. | Đợt suy giảm ảnh hưởng xấu đến khách sạn nhỏ. | an economic downturn
deduction | n | dɪˈdʌkʃn | khoản khấu trừ | The deduction appears on your pay slip. | Khoản khấu trừ ghi trên phiếu lương. | a tax deduction
economical | adj | ˌekəˈnɑːmɪkl | tiết kiệm | This small car is very economical. | Chiếc xe nhỏ này rất tiết kiệm. | economical to run
yen | n | jen | đồng yên | The price is shown in yen. | Giá ghi bằng đồng yên. | Japanese yen
stimulus | n | ˈstɪmjələs | sự kích thích | Lower taxes were a stimulus to trade. | Thuế thấp là động lực cho thương mại. | a stimulus package
outlook | n | ˈaʊtlʊk | triển vọng | The outlook for tourism is good. | Triển vọng du lịch rất tốt. | a positive outlook
subsidize | v | ˈsʌbsɪdaɪz | trợ cấp | The city will subsidize bus tickets. | Thành phố sẽ trợ giá vé xe buýt. | subsidize the cost
subtract | v | səbˈtrækt | trừ đi | Subtract the discount from the total. | Trừ tiền giảm giá khỏi tổng. | subtract from
economize | v | iˈkɑːnəmaɪz | tiết kiệm | We need to economize on heating. | Chúng ta cần tiết kiệm tiền sưởi. | economize on
inclusive | adj | ɪnˈkluːsɪv | bao gồm tất cả | The price is inclusive of breakfast. | Giá đã bao gồm bữa sáng. | all inclusive
invaluable | adj | ɪnˈvæljuəbl | vô giá | Your help was invaluable. | Sự giúp đỡ của bạn thật vô giá. | invaluable advice
unpaid | adj | ˌʌnˈpeɪd | chưa trả; không lương | She has two unpaid bills. | Cô ấy có hai hóa đơn chưa trả. | unpaid leave
stockbroker | n | ˈstɑːkbroʊkər | người môi giới chứng khoán | He became a stockbroker at twenty-five. | Anh ấy làm môi giới chứng khoán năm hai mươi lăm tuổi. | a senior stockbroker
allocation | n | ˌæləˈkeɪʃn | sự phân bổ | The allocation of funds takes place in January. | Việc phân bổ vốn diễn ra vào tháng 1. | resource allocation
commodity | n | kəˈmɑːdɪti | hàng hóa cơ bản | Coffee is an important commodity. | Cà phê là mặt hàng quan trọng. | commodity prices
monetary | adj | ˈmɑːnəteri | thuộc tiền tệ | The prize has no monetary value. | Giải thưởng không có giá trị tiền mặt. | monetary policy
valuation | n | ˌvæljuˈeɪʃn | sự định giá | The bank asked for a valuation of the house. | Ngân hàng yêu cầu định giá ngôi nhà. | a property valuation
risky | adj | ˈrɪski | mạo hiểm | Driving in this storm is risky. | Lái xe trong cơn bão này rất nguy hiểm. | a risky investment
leverage | n | ˈlevərɪdʒ | đòn bẩy, lợi thế | A second offer gives you leverage. | Có lời mời thứ hai giúp bạn có lợi thế. | financial leverage
lender | n | ˈlendər | bên cho vay | The lender wants the money back in a year. | Bên cho vay muốn thu lại tiền trong một năm. | a mortgage lender
trader | n | ˈtreɪdər | nhà giao dịch, thương nhân | The trader sells rugs from Turkey. | Người buôn bán thảm từ Thổ Nhĩ Kỳ. | a stock trader
borrower | n | ˈbɑːruər | người đi vay | The borrower must repay the loan by May. | Người vay phải trả nợ trước tháng 5. | a first-time borrower
insurer | n | ɪnˈʃʊrər | công ty bảo hiểm | The insurer paid for the repairs. | Công ty bảo hiểm trả tiền sửa chữa. | a health insurer
profitability | n | ˌprɑːfɪtəˈbɪlɪti | khả năng sinh lời | The store improved its profitability. | Cửa hàng tăng khả năng sinh lời. | long-term profitability
capitalism | n | ˈkæpɪtəlɪzəm | chủ nghĩa tư bản | The lecture is about modern capitalism. | Bài giảng nói về chủ nghĩa tư bản hiện đại. | global capitalism
taxpayer | n | ˈtækspeɪər | người nộp thuế | Each taxpayer must file by April. | Mỗi người nộp thuế phải khai trước tháng 4. | taxpayer money
residual | adj | rɪˈzɪdʒuəl | còn dư lại | There was some residual heat in the oven. | Trong lò vẫn còn chút hơi nóng. | residual value
taxation | n | tækˈseɪʃn | thuế khóa | The book explains taxation in simple words. | Cuốn sách giải thích thuế bằng lời dễ hiểu. | direct taxation
taxable | adj | ˈtæksəbl | chịu thuế | Is this income taxable? | Khoản thu nhập này có chịu thuế không? | taxable income
collateral | n | kəˈlætərəl | tài sản thế chấp | He used his house as collateral. | Anh ấy dùng nhà làm tài sản thế chấp. | as collateral for
ledger | n | ˈledʒər | sổ cái | Every sale is written in the ledger. | Mọi giao dịch bán đều ghi vào sổ cái. | the general ledger
repay | v | riˈpeɪ | trả lại | I will repay you next week. | Tuần sau tôi sẽ trả lại bạn. | repay a loan
fluctuation | n | ˌflʌktʃʊˈeɪʃn | sự dao động | There is little fluctuation in price. | Giá ít dao động. | price fluctuation
minus | prep | ˈmaɪnəs | trừ | The refund is the price minus shipping. | Tiền hoàn là giá trừ phí vận chuyển. | minus five degrees
repayment | n | riˈpeɪmənt | sự trả nợ | The first repayment is due in March. | Lần trả nợ đầu tiên đến hạn vào tháng 3. | loan repayment
gamble | n | ˈɡæmbl | canh bạc | Opening in winter was a gamble. | Khai trương vào mùa đông là một canh bạc. | take a gamble
slump | n | slʌmp | sự sụt giảm | There was a slump in car sales. | Doanh số ô tô sụt giảm. | an economic slump
treasury | n | ˈtreʒəri | ngân khố | The treasury released new figures. | Bộ Tài chính công bố số liệu mới. | treasury bonds
slowdown | n | ˈsloʊdaʊn | sự chậm lại | The slowdown has hurt exports. | Sự chậm lại đã ảnh hưởng xuất khẩu. | an economic slowdown
slash | v | slæʃ | cắt giảm mạnh | Stores slash prices after the holidays. | Sau kỳ nghỉ các cửa hàng giảm giá mạnh. | slash costs
prosperity | n | prɑːˈsperɪti | sự thịnh vượng | The port brought prosperity to the town. | Bến cảng mang lại thịnh vượng cho thị trấn. | economic prosperity
controller | n | kənˈtroʊlər | kiểm soát viên; bộ điều khiển | The financial controller checks all payments. | Kiểm soát viên tài chính kiểm tra mọi khoản chi. | a game controller
crunch | n | krʌntʃ | tình trạng thiếu hụt | The firm faces a cash crunch. | Công ty đang thiếu tiền mặt. | a time crunch
inherit | v | ɪnˈherɪt | thừa kế | She will inherit the family farm. | Cô ấy sẽ thừa kế nông trại gia đình. | inherit from
reconciliation | n | ˌrekənˌsɪliˈeɪʃn | sự đối chiếu; hòa giải | The accountant did a monthly reconciliation. | Kế toán đối chiếu sổ hằng tháng. | bank reconciliation
buffer | n | ˈbʌfər | khoản dự phòng, vùng đệm | Keep some cash as a buffer. | Giữ ít tiền mặt làm dự phòng. | a buffer zone
financially | adv | fəˈnænʃli | về mặt tài chính | The club is financially stable. | Câu lạc bộ ổn định về tài chính. | financially independent
precious | adj | ˈpreʃəs | quý giá | Time is precious. | Thời gian rất quý. | precious metals
cheaply | adv | ˈtʃiːpli | rẻ | You can eat cheaply at the market. | Bạn có thể ăn rẻ ở chợ. | buy cheaply
prosper | v | ˈprɑːspər | phát đạt | The town began to prosper after the railway came. | Thị trấn phát đạt sau khi có đường sắt. | continue to prosper
`],
  ["luat-chinh-quyen", "Luật và chính quyền", "Quy định, tòa án, cơ quan nhà nước.", `
state | n | steɪt | tiểu bang; trạng thái | He was born in the state of Texas. | Anh ấy sinh ra ở tiểu bang Texas. | state of mind
control | v | kənˈtroʊl | kiểm soát | This button is used to control the heat. | Nút này dùng để điều chỉnh nhiệt độ. | out of control
allow | v | əˈlaʊ | cho phép | The hotel does not allow pets. | Khách sạn không cho phép mang thú cưng. | allow someone to
force | n | fɔːrs | lực, sức mạnh | The force of the wind broke the window. | Sức gió đã làm vỡ cửa sổ. | by force
political | adj | pəˈlɪtɪkl | thuộc chính trị | The paper avoids political topics. | Tờ báo tránh các chủ đề chính trị. | political party
rule | n | ruːl | quy tắc | The first rule is to arrive on time. | Quy tắc đầu tiên là đến đúng giờ. | follow the rules
law | n | lɔː | luật | The law protects tenants. | Luật bảo vệ người thuê nhà. | break the law
war | n | wɔːr | chiến tranh | The bridge was destroyed in the war. | Cây cầu bị phá hủy trong chiến tranh. | after the war
accord | n | əˈkɔːrd | thỏa thuận, hiệp định | The two countries signed an accord. | Hai nước đã ký một hiệp định. | in accord with
national | adj | ˈnæʃnəl | thuộc quốc gia | Tomorrow is a national holiday. | Ngày mai là ngày lễ toàn quốc. | national park
evidence | n | ˈevɪdəns | bằng chứng | There is no evidence of a problem. | Không có bằng chứng nào về sự cố. | strong evidence
president | n | ˈprezɪdent | tổng thống; chủ tịch | The president of the company gave a speech. | Chủ tịch công ty đã phát biểu. | vice president
court | n | kɔːrt | tòa án; sân | The case will go to court next week. | Tuần sau vụ việc sẽ ra tòa. | tennis court
police | n | pəˈliːs | cảnh sát | The police closed the street. | Cảnh sát đã đóng con đường. | call the police
attack | v | əˈtæk | tấn công | Some animals attack when they are afraid. | Vài loài vật tấn công khi sợ hãi. | under attack
military | adj | ˈmɪlɪteri | thuộc quân đội | He wore a military uniform. | Anh ấy mặc quân phục. | military service
nation | n | ˈneɪʃn | quốc gia | The whole nation watched the game. | Cả nước theo dõi trận đấu. | developing nation
officer | n | ˈɔːfɪsər | viên chức, sĩ quan | A police officer directed the traffic. | Một cảnh sát điều khiển giao thông. | police officer
judge | n | dʒʌdʒ | thẩm phán; giám khảo | The judge asked for more evidence. | Thẩm phán yêu cầu thêm bằng chứng. | judge a contest
politics | n | ˈpɑːlɪtɪks | chính trị | They never discuss politics at dinner. | Họ không bao giờ bàn chính trị lúc ăn tối. | local politics
federal | adj | ˈfedərəl | thuộc liên bang | This is a federal building. | Đây là tòa nhà của liên bang. | federal government
crime | n | kraɪm | tội phạm | Crime has fallen in this area. | Tội phạm ở khu này đã giảm. | commit a crime
defense | n | dɪˈfens | sự phòng thủ, quốc phòng | The walls were built for defense. | Những bức tường được xây để phòng thủ. | in defense of
reform | n | rɪˈfɔːrm | sự cải cách | The minister promised tax reform. | Bộ trưởng hứa cải cách thuế. | education reform
adopt | v | əˈdɑːpt | thông qua; nhận nuôi | The company will adopt a new policy. | Công ty sẽ áp dụng chính sách mới. | adopt a child
investigation | n | ɪnˌvestəˈɡeɪʃn | cuộc điều tra | The police began an investigation. | Cảnh sát bắt đầu điều tra. | under investigation
commit | v | kəˈmɪt | cam kết; phạm (tội) | We commit to answering within a day. | Chúng tôi cam kết trả lời trong một ngày. | commit to
weapon | n | ˈwepən | vũ khí | Passengers may not carry a weapon. | Hành khách không được mang vũ khí. | a dangerous weapon
battle | n | ˈbætl | trận chiến | The film is about a famous battle. | Bộ phim nói về một trận chiến nổi tiếng. | win a battle
threat | n | θret | mối đe dọa | The storm is a threat to small boats. | Cơn bão là mối đe dọa với thuyền nhỏ. | under threat
murder | n | ˈmɜːrdər | vụ giết người | The book is about a murder in a small town. | Cuốn sách kể về một vụ án mạng ở thị trấn nhỏ. | murder mystery
soldier | n | ˈsoʊldʒər | người lính | The soldier returned home after a year. | Người lính trở về nhà sau một năm. | a young soldier
oppose | v | əˈpoʊz | phản đối | Many residents oppose the new road. | Nhiều cư dân phản đối con đường mới. | be opposed to
army | n | ˈɑːrmi | quân đội | His grandfather served in the army. | Ông của anh ấy từng phục vụ trong quân đội. | join the army
violence | n | ˈvaɪələns | bạo lực | The film contains some violence. | Bộ phim có một số cảnh bạo lực. | act of violence
minister | n | ˈmɪnɪstər | bộ trưởng | The minister opened the new hospital. | Bộ trưởng khánh thành bệnh viện mới. | prime minister
gun | n | ɡʌn | khẩu súng | The guard carries a gun. | Người bảo vệ mang súng. | gun control
civil | adj | ˈsɪvɪl | dân sự | He works as a civil engineer. | Anh ấy là kỹ sư xây dựng dân dụng. | civil rights
troop | n | truːp | toán quân; đoàn | A troop of scouts camped by the river. | Một đoàn hướng đạo sinh cắm trại bên sông. | send troops
prison | n | ˈprɪzən | nhà tù | He spent two years in prison. | Ông ta ngồi tù hai năm. | go to prison
regulation | n | ˌreɡjəˈleɪʃn | quy định | This regulation applies to all drivers. | Quy định này áp dụng cho mọi tài xế. | safety regulations
suspect | v | səˈspekt | nghi ngờ | I suspect that the lock is broken. | Tôi nghi ổ khóa bị hỏng. | a murder suspect
arrest | v | əˈrest | bắt giữ | The police did not arrest anyone. | Cảnh sát không bắt ai. | under arrest
victim | n | ˈvɪktɪm | nạn nhân | The victim was taken to the hospital. | Nạn nhân được đưa đến bệnh viện. | a crime victim
threaten | v | θretn | đe dọa | Heavy rains threaten the harvest. | Mưa lớn đe dọa vụ thu hoạch. | threaten to
investigate | v | ɪnˈvestɪɡeɪt | điều tra | We will investigate the cause of the delay. | Chúng tôi sẽ điều tra nguyên nhân chậm trễ. | investigate a complaint
provision | n | prəˈvɪʒn | sự cung cấp; điều khoản | The contract has a provision for early payment. | Hợp đồng có điều khoản về trả sớm. | provision of services
abuse | n | əˈbjuːs | sự lạm dụng | The report describes the abuse of power. | Báo cáo mô tả việc lạm dụng quyền lực. | abuse of power
protection | n | prəˈtekʃn | sự bảo vệ | Sunscreen offers protection from the sun. | Kem chống nắng bảo vệ bạn khỏi nắng. | data protection
elect | v | ɪˈlekt | bầu chọn | Members elect a new chair every year. | Hội viên bầu chủ tịch mới mỗi năm. | elect a president
opposition | n | ˌɑːpəˈzɪʃn | sự phản đối | There was strong opposition to the plan. | Kế hoạch bị phản đối mạnh. | in opposition to
declare | v | dɪˈkler | tuyên bố; khai báo | Do you have anything to declare? | Bạn có gì cần khai báo không? | declare income
witness | n | ˈwɪtnəs | nhân chứng | The police spoke to each witness. | Cảnh sát nói chuyện với từng nhân chứng. | eye witness
guard | n | ɡɑːrd | người bảo vệ | The guard checks every visitor. | Bảo vệ kiểm tra mọi khách. | security guard
poll | n | poʊl | cuộc thăm dò | A recent poll shows that people want more parks. | Thăm dò gần đây cho thấy người dân muốn thêm công viên. | opinion poll
justice | n | ˈdʒʌstɪs | công lý | The family is asking for justice. | Gia đình đang đòi công lý. | bring to justice
ban | v | bæn | cấm | The city plans to ban plastic bags. | Thành phố định cấm túi nhựa. | a smoking ban
steal | v | stiːl | ăn trộm | Someone tried to steal my bicycle. | Có người định lấy trộm xe đạp của tôi. | steal from
protest | n | ˈproʊtest | cuộc biểu tình | A protest blocked the main street. | Cuộc biểu tình chặn đường chính. | in protest
command | n | kəˈmænd | mệnh lệnh; sự thành thạo | He has a good command of English. | Anh ấy thành thạo tiếng Anh. | give a command
impose | v | ɪmˈpoʊz | áp đặt | The city will impose a new tax on cars. | Thành phố sẽ áp thuế mới với ô tô. | impose a fine
criminal | n | ˈkrɪmɪnəl | tội phạm | The criminal was caught at the border. | Tên tội phạm bị bắt ở biên giới. | criminal record
legislation | n | ˌledʒəˈsleɪʃn | pháp luật, luật pháp | New legislation protects online shoppers. | Luật mới bảo vệ người mua hàng trên mạng. | pass legislation
county | n | ˈkaʊnti | hạt, quận | The county has built two new schools. | Hạt đã xây hai trường mới. | county council
voter | n | ˈvoʊtər | cử tri | Each voter receives a card by mail. | Mỗi cử tri nhận một thẻ qua bưu điện. | a first-time voter
accuse | v | əˈkjuːz | buộc tội | They accuse him of stealing the money. | Họ buộc tội anh ta lấy trộm tiền. | accuse of
settlement | n | ˈsetəlmənt | sự dàn xếp, thanh toán | The two sides reached a settlement. | Hai bên đã đạt được dàn xếp. | reach a settlement
enemy | n | ˈenəmi | kẻ thù | The cat is an enemy of mice. | Mèo là kẻ thù của chuột. | a common enemy
politician | n | ˌpɑːləˈtɪʃn | chính trị gia | The politician visited our school. | Chính trị gia đó đến thăm trường chúng tôi. | a local politician
democracy | n | dɪˈmɑːkrəsi | nền dân chủ | Free elections are part of democracy. | Bầu cử tự do là một phần của dân chủ. | a modern democracy
defend | v | dɪˈfend | bảo vệ, bào chữa | She had to defend her decision. | Cô ấy phải bảo vệ quyết định của mình. | defend against
king | n | kɪŋ | nhà vua | The king lives in the old palace. | Nhà vua sống trong cung điện cổ. | king and queen
presidential | adj | ˌprezəˈdenʃl | thuộc tổng thống | The presidential election is in November. | Bầu cử tổng thống vào tháng 11. | presidential candidate
governor | n | ˈɡʌvənər | thống đốc | The governor signed the new law. | Thống đốc đã ký luật mới. | state governor
prisoner | n | ˈprɪzənər | tù nhân | The prisoner was moved to another city. | Tù nhân được chuyển đến thành phố khác. | a political prisoner
terrorist | n | ˈterərɪst | kẻ khủng bố | The police stopped a terrorist at the border. | Cảnh sát chặn một kẻ khủng bố ở biên giới. | a terrorist attack
territory | n | ˈterɪtɔːri | lãnh thổ | Birds defend their territory. | Chim bảo vệ lãnh thổ của chúng. | sales territory
restriction | n | rɪˈstrɪkʃn | sự hạn chế | There is a weight restriction on this bridge. | Cây cầu này hạn chế tải trọng. | travel restriction
intervention | n | ˌɪntərˈventʃn | sự can thiệp | The problem was solved without intervention. | Vấn đề được giải quyết mà không cần can thiệp. | government intervention
ally | n | ˈælaɪ | đồng minh | She found an ally in her new boss. | Cô ấy có được đồng minh là sếp mới. | a close ally
resistance | n | rɪˈzɪstəns | sự chống đối, sức đề kháng | There was some resistance to the change. | Có một số phản kháng với thay đổi này. | water resistance
entitle | v | ɪnˈtaɪtl | cho quyền | This card will entitle you to a discount. | Thẻ này cho bạn quyền được giảm giá. | be entitled to
advocate | n | ˈædvəkət | người ủng hộ | She is an advocate of healthy eating. | Cô ấy là người ủng hộ ăn uống lành mạnh. | an advocate for
offense | n | əˈfens | sự vi phạm; sự xúc phạm | Parking here is an offense. | Đỗ xe ở đây là vi phạm. | take offense
illegal | adj | ɪlˈliːɡl | bất hợp pháp | It is illegal to fish in this lake. | Câu cá ở hồ này là phạm luật. | illegal parking
rescue | v | ˈreskju | cứu | A boat came to rescue the swimmers. | Một chiếc thuyền đến cứu người bơi. | a rescue team
counsel | n | ˈkaʊnsl | lời khuyên; luật sư | She asked her lawyer for counsel. | Cô ấy hỏi ý kiến luật sư. | legal counsel
violent | adj | ˈvaɪələnt | bạo lực, dữ dội | A violent storm hit the coast. | Cơn bão dữ dội đổ vào bờ biển. | a violent film
province | n | ˈprɑːvɪns | tỉnh | He grew up in a mountain province. | Anh ấy lớn lên ở một tỉnh miền núi. | a coastal province
govern | v | ˈɡʌvərn | cai trị, quản lý | These rules govern the use of the pool. | Những quy định này chi phối việc dùng hồ bơi. | govern a country
democratic | adj | ˌdeməˈkrætɪk | dân chủ | The club makes decisions in a democratic way. | Câu lạc bộ quyết định theo cách dân chủ. | a democratic country
allege | v | əˈledʒ | cáo buộc | They allege that the contract was broken. | Họ cáo buộc hợp đồng đã bị vi phạm. | allege that
strict | adj | strɪkt | nghiêm khắc | The school has strict rules. | Trường có quy định nghiêm. | strict about
jail | n | dʒeɪl | nhà tù | He was sent to jail for theft. | Anh ta bị bỏ tù vì trộm cắp. | go to jail
regulate | v | ˈreɡjəleɪt | điều tiết, quy định | This device helps regulate the temperature. | Thiết bị này giúp điều chỉnh nhiệt độ. | regulate traffic
flag | n | flæɡ | lá cờ | A flag hangs above the entrance. | Lá cờ treo phía trên lối vào. | the national flag
amendment | n | əˈmendmənt | sự sửa đổi | The amendment changes one line of the contract. | Bản sửa đổi thay một dòng trong hợp đồng. | an amendment to
jury | n | ˈdʒʊri | bồi thẩm đoàn; ban giám khảo | The jury chose the best film. | Ban giám khảo chọn phim hay nhất. | jury duty
civilian | n | səˈvɪljən | thường dân | He became a civilian after ten years in the army. | Anh ấy trở lại đời thường sau mười năm trong quân đội. | a civilian job
sanction | n | ˈsæŋkʃn | lệnh trừng phạt | The sanction affected trade for years. | Lệnh trừng phạt ảnh hưởng thương mại nhiều năm. | economic sanctions
immigrant | n | ˈɪmɪɡrənt | người nhập cư | Her grandfather was an immigrant from Italy. | Ông cô ấy là người nhập cư từ Ý. | an immigrant family
innocent | adj | ˈɪnəsənt | vô tội | The court found him innocent. | Tòa tuyên anh ấy vô tội. | an innocent mistake
refugee | n | ˌrefjəˈdʒiː | người tị nạn | The refugee found work in a bakery. | Người tị nạn tìm được việc ở tiệm bánh. | a refugee camp
empire | n | ˈempaɪər | đế chế | He built a business empire. | Ông ấy xây dựng cả một đế chế kinh doanh. | the Roman Empire
royal | adj | ˈrɔɪəl | thuộc hoàng gia | The royal family lives in this palace. | Hoàng gia sống trong cung điện này. | a royal visit
authority | n | əˈθɔːrɪti | quyền hạn; cơ quan | Only the manager has the authority to sign. | Chỉ quản lý có quyền ký. | local authority
identification | n | aɪˌdentɪfəˈkeɪʃn | giấy tờ tùy thân | Please bring photo identification. | Vui lòng mang giấy tờ có ảnh. | a form of identification
compliance | n | kəmˈplaɪəns | sự tuân thủ | We check compliance with safety rules. | Chúng tôi kiểm tra việc tuân thủ quy định an toàn. | in compliance with
violation | n | ˌvaɪəˈleɪʃn | sự vi phạm | Parking here is a violation of the rules. | Đỗ xe ở đây là vi phạm quy định. | a traffic violation
applicable | adj | ˈæplɪkəbl | có thể áp dụng | Write "none" if the question is not applicable. | Ghi "không" nếu câu hỏi không áp dụng. | where applicable
sue | v | suː | kiện | He threatened to sue the company. | Anh ta dọa kiện công ty. | sue for damages
violate | v | ˈvaɪəleɪt | vi phạm | Drivers who violate the rule must pay a fine. | Tài xế vi phạm quy định phải nộp phạt. | violate the law
copyright | n | ˈkɑːpiraɪt | bản quyền | The copyright belongs to the author. | Bản quyền thuộc về tác giả. | copyright law
formally | adv | ˈfɔːrmli | một cách chính thức | The hotel was formally opened in May. | Khách sạn chính thức khai trương vào tháng 5. | dress formally
exemption | n | ɪɡˈzempʃn | sự miễn trừ | Students can apply for a fee exemption. | Sinh viên có thể xin miễn phí. | a tax exemption
attorney | n | əˈtɜːrni | luật sư | Her attorney read the contract. | Luật sư của cô ấy đọc hợp đồng. | a defense attorney
alert | n | əˈlɜːrt | cảnh báo | You will get an alert on your phone. | Bạn sẽ nhận được cảnh báo trên điện thoại. | a weather alert
oblige | v | əˈblaɪdʒ | bắt buộc; giúp đỡ | The contract does not oblige you to buy. | Hợp đồng không bắt buộc bạn mua. | be obliged to
inappropriate | adj | ˌɪnəˈproʊpriət | không phù hợp | Shorts are inappropriate for the office. | Quần soóc không phù hợp ở văn phòng. | inappropriate behavior
adhere | v | ædˈhɪr | tuân thủ; dính | All guests must adhere to the rules. | Mọi khách phải tuân thủ quy định. | adhere to
authorization | n | ˌɔːθərəˈzeɪʃn | sự cho phép | You need authorization to enter this room. | Bạn cần được phép mới vào phòng này. | without authorization
certify | v | ˈsɜːrtɪfaɪ | chứng nhận | An expert will certify that the ring is real. | Chuyên gia sẽ chứng nhận chiếc nhẫn là thật. | a certified copy
theft | n | θeft | sự trộm cắp | She reported the theft to the police. | Cô ấy báo cảnh sát vụ trộm. | identity theft
officially | adv | əˈfɪʃli | chính thức | The bridge will officially open on Monday. | Cây cầu chính thức mở vào thứ Hai. | officially announced
conform | v | kənˈfɔːrm | tuân theo, phù hợp | The toys conform to safety standards. | Đồ chơi đạt tiêu chuẩn an toàn. | conform to
ambassador | n | æmˈbæsədər | đại sứ | The ambassador attended the opening. | Đại sứ dự lễ khai mạc. | a brand ambassador
penalize | v | ˈpenəlaɪz | phạt | The bank may penalize late payments. | Ngân hàng có thể phạt trả trễ. | penalize someone for
suspicious | adj | səˈspɪʃəs | đáng ngờ | Report any suspicious bags. | Hãy báo nếu thấy túi đáng ngờ. | suspicious of
forbid | v | fərˈbɪd | cấm | The rules forbid smoking in the building. | Quy định cấm hút thuốc trong tòa nhà. | strictly forbidden
validate | v | ˈvælɪdeɪt | xác nhận hợp lệ | Validate your ticket at the machine. | Xác nhận vé của bạn ở máy. | validate parking
disclosure | n | dɪsˈkloʊʒər | sự tiết lộ, công bố | The law requires full disclosure of fees. | Luật yêu cầu công bố đầy đủ các khoản phí. | full disclosure
parliament | n | ˈpɑːrləmənt | quốc hội | Parliament will vote on the bill today. | Hôm nay quốc hội bỏ phiếu dự luật. | a member of parliament
coalition | n | ˌkoʊəˈlɪʃn | liên minh (chính trị) | Three parties formed a coalition. | Ba đảng lập liên minh. | a coalition government
regulator | n | ˈreɡjəleɪtər | cơ quan quản lý | The regulator approved the new drug. | Cơ quan quản lý đã duyệt loại thuốc mới. | a bank regulator
constitution | n | ˌkɑːnstəˈtuːʃn | hiến pháp | The constitution protects free speech. | Hiến pháp bảo vệ tự do ngôn luận. | the national constitution
corruption | n | kəˈrʌpʃn | tham nhũng | The new law aims to stop corruption. | Luật mới nhằm ngăn tham nhũng. | fight corruption
bullet | n | ˈbʊlɪt | viên đạn; dấu đầu dòng | Use a bullet for each point. | Dùng dấu đầu dòng cho mỗi ý. | a bullet point
terrorism | n | ˈterərɪzəm | chủ nghĩa khủng bố | Leaders met to discuss terrorism. | Các lãnh đạo họp bàn về khủng bố. | an act of terrorism
regulatory | adj | ˈreɡjələtɔːri | thuộc quản lý, điều tiết | The product passed all regulatory checks. | Sản phẩm qua mọi kiểm tra theo quy định. | regulatory approval
liable | adj | ˈlaɪəbl | chịu trách nhiệm pháp lý | You are liable for any damage to the car. | Bạn chịu trách nhiệm nếu làm hỏng xe. | liable for
governance | n | ˈɡʌvərnəns | sự quản trị | Good governance builds trust. | Quản trị tốt tạo niềm tin. | corporate governance
rebel | n | ˈrebl | người nổi loạn | He was a rebel at school. | Hồi đi học anh ấy là người nổi loạn. | rebel against
statute | n | ˈstætʃut | đạo luật | The statute has not changed since 1980. | Đạo luật không thay đổi từ năm 1980. | by statute
defendant | n | dɪˈfendənt | bị cáo | The defendant refused to speak. | Bị cáo từ chối phát biểu. | the defendant's lawyer
conditional | adj | kənˈdɪʃnəl | có điều kiện | The offer is conditional on a medical check. | Lời mời làm việc kèm điều kiện khám sức khỏe. | conditional on
referendum | n | ˌrefəˈrendəm | cuộc trưng cầu dân ý | The town held a referendum on the airport. | Thị trấn trưng cầu dân ý về sân bay. | hold a referendum
treaty | n | ˈtriːti | hiệp ước | The treaty ended the war. | Hiệp ước chấm dứt chiến tranh. | sign a treaty
summit | n | ˈsʌmɪt | hội nghị thượng đỉnh; đỉnh núi | Leaders of ten countries attended the summit. | Lãnh đạo mười nước dự hội nghị thượng đỉnh. | a peace summit
ministry | n | ˈmɪnɪstri | bộ (chính phủ) | She works at the Ministry of Health. | Cô ấy làm ở Bộ Y tế. | a government ministry
detection | n | dɪˈtekʃn | sự phát hiện | Early detection saves lives. | Phát hiện sớm giúp cứu người. | smoke detection
presidency | n | ˈprezɪdənsi | nhiệm kỳ tổng thống, chủ tịch | His presidency lasted four years. | Nhiệm kỳ của ông kéo dài bốn năm. | during his presidency
lawsuit | n | ˈlɔːsuːt | vụ kiện | The lawsuit cost the firm millions. | Vụ kiện làm công ty tốn hàng triệu. | file a lawsuit
missile | n | ˈmɪsɪl | tên lửa | The museum displays an old missile. | Bảo tàng trưng bày một tên lửa cũ. | a missile test
accordance | n | əˈkɔːrdəns | (in accordance with) theo đúng | The work was done in accordance with the law. | Công việc được thực hiện theo đúng luật. | in accordance with
charter | n | ˈtʃɑːrtər | hiến chương; thuê bao | They took a charter flight to the island. | Họ đi chuyến bay thuê bao đến đảo. | a charter flight
enforcement | n | ɪnˈfɔːrsmənt | sự thực thi | Enforcement of the parking rules is strict. | Việc thực thi quy định đỗ xe rất nghiêm. | law enforcement
rally | n | ˈræli | cuộc mít tinh; sự phục hồi giá | Thousands joined the rally in the square. | Hàng nghìn người dự mít tinh ở quảng trường. | a political rally
suppress | v | səˈpres | kìm nén, đàn áp | He could not suppress a smile. | Anh ấy không nén được nụ cười. | suppress information
jurisdiction | n | ˌdʒʊrɪsˈdɪkʃn | quyền tài phán | The case is outside our jurisdiction. | Vụ việc nằm ngoài thẩm quyền của chúng tôi. | under the jurisdiction of
prevail | v | priˈveɪl | chiếm ưu thế | Common sense will prevail. | Lẽ thường sẽ thắng. | prevail over
mandate | n | ˈmændeɪt | sự ủy nhiệm | The council has a clear mandate for change. | Hội đồng được ủy nhiệm rõ ràng để thay đổi. | a mandate to
neutral | adj | ˈnuːtrəl | trung lập, trung tính | The walls are a neutral color. | Tường có màu trung tính. | remain neutral
ideology | n | ˌɪdiˈɑːlədʒi | hệ tư tưởng | The two parties differ in ideology. | Hai đảng khác nhau về tư tưởng. | a political ideology
prosecutor | n | ˈprɑːsəkjuːtər | công tố viên | The prosecutor asked for more time. | Công tố viên xin thêm thời gian. | a public prosecutor
intervene | v | ˌɪntərˈviːn | can thiệp | The teacher had to intervene in the fight. | Giáo viên phải can vào vụ đánh nhau. | intervene in
invade | v | ɪnˈveɪd | xâm lược, tràn vào | Tourists invade the town every summer. | Hè nào du khách cũng tràn vào thị trấn. | invade privacy
invasion | n | ɪnˈveɪʒn | sự xâm lược, xâm phạm | Reading my mail is an invasion of privacy. | Đọc thư của tôi là xâm phạm riêng tư. | an invasion of
legitimate | adj | ləˈdʒɪtɪmət | chính đáng, hợp pháp | She had a legitimate reason to complain. | Cô ấy có lý do chính đáng để phàn nàn. | a legitimate business
senator | n | ˈsenətər | thượng nghị sĩ | The senator answered questions from students. | Thượng nghị sĩ trả lời câu hỏi của sinh viên. | a former senator
legally | adv | ˈliːɡli | về mặt pháp lý | You are legally required to wear a belt. | Theo luật bạn phải thắt dây an toàn. | legally binding
ballot | n | ˈbælət | lá phiếu | Put your ballot in the box. | Bỏ lá phiếu vào thùng. | a secret ballot
gang | n | ɡæŋ | băng nhóm | The gang stole three cars. | Băng nhóm lấy trộm ba chiếc xe. | a gang member
curb | v | kɜːrb | kiềm chế | The new tax will curb traffic. | Thuế mới sẽ hạn chế xe cộ. | curb spending
suspicion | n | səˈspɪʃn | sự nghi ngờ | His story raised suspicion. | Câu chuyện của anh ta gây nghi ngờ. | under suspicion
bureaucracy | n | bjʊˈrɑːkrəsi | bộ máy quan liêu | Bureaucracy slowed the project down. | Thủ tục rườm rà làm dự án chậm lại. | government bureaucracy
surrender | v | səˈrendər | đầu hàng, giao nộp | You must surrender your badge when you leave. | Bạn phải nộp lại thẻ khi nghỉ việc. | surrender to
judicial | adj | dʒuˈdɪʃl | thuộc tư pháp | The case needs a judicial decision. | Vụ việc cần quyết định của tòa. | a judicial review
corrupt | adj | kəˈrʌpt | tham nhũng; (tệp) bị hỏng | The file is corrupt and will not open. | Tệp bị hỏng và không mở được. | a corrupt official
allegation | n | ˌæləˈɡeɪʃn | cáo buộc | He denied the allegation. | Ông ấy phủ nhận cáo buộc. | a serious allegation
commander | n | kəˈmændər | chỉ huy | The commander gave a short speech. | Người chỉ huy phát biểu ngắn. | a fire commander
probe | n | proʊb | cuộc điều tra; đầu dò | The probe into the accident took months. | Cuộc điều tra tai nạn kéo dài nhiều tháng. | a space probe
diplomatic | adj | ˌdɪpləˈmætɪk | thuộc ngoại giao; khéo léo | She gave a diplomatic answer. | Cô ấy trả lời khéo léo. | diplomatic relations
punish | v | ˈpʌnɪʃ | trừng phạt | The school does not punish small mistakes. | Trường không phạt những lỗi nhỏ. | punish someone for
punishment | n | ˈpʌnɪʃmənt | hình phạt | The punishment was a small fine. | Hình phạt là một khoản tiền nhỏ. | a severe punishment
validity | n | vəˈlɪdɪti | tính hợp lệ, hiệu lực | Check the validity of your passport. | Kiểm tra hiệu lực hộ chiếu của bạn. | a period of validity
commissioner | n | kəˈmɪʃnər | ủy viên, người đứng đầu cơ quan | The police commissioner thanked the public. | Cảnh sát trưởng cảm ơn người dân. | a tax commissioner
legislature | n | ˈledʒɪsleɪtʃər | cơ quan lập pháp | The state legislature meets in January. | Cơ quan lập pháp bang họp vào tháng 1. | a member of the legislature
republic | n | rɪˈpʌblɪk | nước cộng hòa | The country became a republic in 1950. | Đất nước trở thành nước cộng hòa năm 1950. | a new republic
migrant | n | ˈmaɪɡrənt | người di cư | The migrant sends money home every month. | Người di cư gửi tiền về nhà hằng tháng. | a migrant worker
confront | v | kənˈfrʌnt | đối mặt | We must confront the problem now. | Chúng ta phải đối mặt với vấn đề ngay. | confront a problem
ruler | n | ˈruːlər | thước kẻ; người cai trị | Draw the line with a ruler. | Kẻ đường bằng thước. | a former ruler
scrutiny | n | ˈskruːtɪni | sự xem xét kỹ lưỡng | The contract is under close scrutiny. | Hợp đồng đang được xem xét kỹ. | under scrutiny
exile | n | ˈeɡzaɪl | sự lưu đày | The poet lived in exile for years. | Nhà thơ sống lưu vong nhiều năm. | in exile
transparency | n | trænˈsperənsi | sự minh bạch | Customers want transparency about prices. | Khách muốn giá cả minh bạch. | lack of transparency
prosecute | v | ˈprɑːsəkjuːt | truy tố | The store will prosecute anyone who steals. | Cửa hàng sẽ kiện bất cứ ai ăn trộm. | prosecute for
deter | v | dɪˈtɜːr | ngăn cản | High prices deter many visitors. | Giá cao làm nhiều khách ngại đến. | deter from
riot | n | ˈraɪət | cuộc bạo loạn | Police stopped the riot. | Cảnh sát chặn cuộc bạo loạn. | start a riot
provincial | adj | prəˈvɪnʃl | thuộc tỉnh | He plays for the provincial team. | Anh ấy chơi cho đội của tỉnh. | provincial government
veto | n | ˈviːtoʊ | quyền phủ quyết | The chairman used his veto. | Chủ tịch dùng quyền phủ quyết. | the power of veto
combat | v | ˈkɑːmbæt | chống lại | The city wants to combat noise. | Thành phố muốn chống tiếng ồn. | combat crime
bribe | n | braɪb | của hối lộ | The officer refused the bribe. | Viên chức từ chối nhận hối lộ. | take a bribe
shield | v | ʃiːld | che chắn | Shield your eyes from the sun. | Che mắt khỏi nắng. | a heat shield
pact | n | pækt | hiệp ước | The two countries signed a trade pact. | Hai nước ký hiệp ước thương mại. | a peace pact
legislative | adj | ˈledʒɪsleɪtɪv | thuộc lập pháp | The legislative process is slow. | Quy trình lập pháp chậm. | legislative changes
negligence | n | ˈneɡlɪdʒns | sự cẩu thả | The accident was due to negligence. | Tai nạn do cẩu thả. | medical negligence
safeguard | v | ˈseɪfɡɑːrd | bảo vệ | These steps safeguard your data. | Các bước này bảo vệ dữ liệu của bạn. | safeguard against
assault | n | əˈsɔːlt | sự hành hung | He was arrested for assault. | Anh ta bị bắt vì hành hung. | an assault on
abolish | v | əˈbɑːlɪʃ | bãi bỏ | The city voted to abolish the fee. | Thành phố biểu quyết bãi bỏ khoản phí. | abolish a law
spy | n | spaɪ | gián điệp | The film is about a spy in Vienna. | Bộ phim nói về một điệp viên ở Vienna. | a spy novel
raid | n | reɪd | cuộc đột kích | The police raid took place at night. | Cuộc đột kích của cảnh sát diễn ra ban đêm. | a police raid
diplomacy | n | dɪˈploʊməsi | ngoại giao | The problem was solved by diplomacy. | Vấn đề được giải quyết bằng ngoại giao. | quiet diplomacy
policeman | n | pəˈliːsmən | cảnh sát (nam) | A policeman told us the way. | Một cảnh sát chỉ đường cho chúng tôi. | a friendly policeman
declaration | n | ˌdekləˈreɪʃn | sự tuyên bố, tờ khai | Fill in the customs declaration. | Điền tờ khai hải quan. | a customs declaration
bomb | n | bɑːm | quả bom | An old bomb was found in the field. | Người ta tìm thấy quả bom cũ ngoài đồng. | a bomb threat
casualty | n | ˈkæʒuəlti | thương vong | There was only one casualty in the crash. | Vụ tai nạn chỉ có một người bị thương. | a casualty of
verdict | n | ˈvɜːrdɪkt | phán quyết | The jury reached a verdict. | Bồi thẩm đoàn đã đưa ra phán quyết. | a guilty verdict
explosion | n | ɪkˈsploʊʒn | vụ nổ | The explosion broke several windows. | Vụ nổ làm vỡ vài cửa sổ. | a gas explosion
uncover | v | ˌʌnˈkʌvər | phát hiện, vén màn | The reporter tried to uncover the truth. | Phóng viên cố tìm ra sự thật. | uncover evidence
precedent | n | ˈpresədənt | tiền lệ | There is no precedent for this case. | Vụ việc này chưa có tiền lệ. | set a precedent
appropriately | adv | əˈproʊpriətli | phù hợp | Please dress appropriately for the interview. | Vui lòng ăn mặc phù hợp khi phỏng vấn. | act appropriately
accusation | n | ˌækjəˈzeɪʃn | lời buộc tội | He denied the accusation. | Anh ấy phủ nhận lời buộc tội. | a false accusation
deprive | v | dɪˈpraɪv | tước đoạt | Noise can deprive you of sleep. | Tiếng ồn có thể làm bạn mất ngủ. | deprive someone of
investigator | n | ɪnˈvestɪɡeɪtər | điều tra viên | The investigator took photos of the car. | Điều tra viên chụp ảnh chiếc xe. | a fire investigator
conspiracy | n | kənˈspɪrəsi | âm mưu | The film is about a conspiracy. | Bộ phim nói về một âm mưu. | a conspiracy theory
compulsory | adj | kəmˈpʌlsəri | bắt buộc | The safety course is compulsory. | Khóa học an toàn là bắt buộc. | compulsory training
citizenship | n | ˈsɪtɪzənʃɪp | quyền công dân | He applied for citizenship last year. | Năm ngoái anh ấy nộp đơn xin nhập quốc tịch. | dual citizenship
testimony | n | ˈtestɪmoʊni | lời khai | Her testimony helped the case. | Lời khai của cô ấy có ích cho vụ việc. | give testimony
census | n | ˈsensəs | cuộc điều tra dân số | The census takes place every ten years. | Điều tra dân số diễn ra mười năm một lần. | a national census
`],
  ["may-moc", "Máy móc và công nghệ", "Thiết bị, phần mềm, kỹ thuật.", `
phone | n | foʊn | điện thoại | My phone needs charging. | Điện thoại tôi cần sạc. | phone number
version | n | ˈvɜːrʒn | phiên bản | This is the latest version of the program. | Đây là phiên bản mới nhất của chương trình. | the final version
mobile | adj | ˈmoʊbɪl | di động | We have a mobile library for small towns. | Chúng tôi có thư viện lưu động cho các thị trấn nhỏ. | mobile phone
disk | n | dɪsk | đĩa | Save the file to a disk. | Lưu tệp vào đĩa. | hard disk
mechanism | n | ˈmekənɪzəm | cơ chế | The lock has a simple mechanism. | Ổ khóa có cơ chế đơn giản. | a safety mechanism
mouse | n | maʊs | con chuột | Click the left button of the mouse. | Nhấp nút trái của chuột. | computer mouse
innovation | n | ˌɪnəˈveɪʃn | sự đổi mới | The company is known for innovation. | Công ty nổi tiếng về đổi mới. | technical innovation
tank | n | tæŋk | bình, bể chứa | The water tank is almost empty. | Bể nước gần cạn. | fish tank
web | n | web | mạng | You can find the menu on the web. | Bạn có thể tìm thực đơn trên mạng. | web page
log | n | lɔːɡ | nhật ký; khúc gỗ | The driver keeps a log of every trip. | Tài xế ghi nhật ký mọi chuyến đi. | log in
capability | n | ˌkeɪpəˈbɪlɪti | khả năng, năng lực | The phone has video capability. | Điện thoại có khả năng quay video. | beyond my capability
motor | n | ˈmoʊtər | động cơ | The motor of the fan is noisy. | Động cơ của quạt kêu to. | an electric motor
electric | adj | ɪˈlektrɪk | dùng điện | She drives an electric car. | Cô ấy lái ô tô điện. | electric guitar
gear | n | ɡɪr | thiết bị; bánh răng | Do not forget your hiking gear. | Đừng quên đồ đi bộ đường dài. | change gear
functional | adj | ˈfʌŋkʃnəl | hoạt động được; thiết thực | The kitchen is small but functional. | Bếp nhỏ nhưng tiện dụng. | fully functional
compute | v | kəmˈpjuːt | tính toán | The program can compute the total in seconds. | Chương trình tính tổng trong vài giây. | compute the cost
fax | n | fæks | bản fax | Please send the form by fax. | Vui lòng gửi mẫu đơn qua fax. | a fax machine
cellphone | n | ˈselfoʊn | điện thoại di động | Please turn off your cellphone. | Vui lòng tắt điện thoại di động. | a cellphone charger
calculator | n | ˈkælkjəleɪtər | máy tính bỏ túi | You may use a calculator in this test. | Bạn được dùng máy tính trong bài kiểm tra này. | a pocket calculator
copier | n | ˈkɑːpiər | máy photocopy | The copier is out of toner. | Máy photocopy hết mực. | a color copier
dial | v | ˈdaɪəl | quay số | Dial zero for the front desk. | Bấm số không để gọi lễ tân. | dial a number
cartridge | n | ˈkɑːrtrɪdʒ | hộp mực | The printer needs a new ink cartridge. | Máy in cần hộp mực mới. | an ink cartridge
operational | adj | ˌɑːpəˈreɪʃnəl | đang hoạt động | The new line is fully operational. | Tuyến mới đã hoạt động đầy đủ. | operational costs
tech | n | tek | công nghệ | She works for a tech company. | Cô ấy làm cho một công ty công nghệ. | high tech
photocopier | n | ˈfoʊtəkoʊpiər | máy photocopy | The photocopier is next to the elevator. | Máy photocopy ở cạnh thang máy. | use the photocopier
usage | n | ˈjuːsɪdʒ | sự sử dụng, cách dùng | Water usage is higher in summer. | Mùa hè lượng nước dùng nhiều hơn. | data usage
embed | v | ɪmˈbed | nhúng, gắn vào | You can embed a video in the page. | Bạn có thể nhúng video vào trang. | embed in
erase | v | ɪˈreɪs | xóa | Please erase the board after class. | Vui lòng xóa bảng sau giờ học. | erase a file
mechanical | adj | məˈkænɪkl | thuộc cơ khí | The flight was delayed by a mechanical problem. | Chuyến bay trễ vì lỗi kỹ thuật. | a mechanical engineer
outdated | adj | ˌaʊtˈdeɪtɪd | lỗi thời | This map is outdated. | Bản đồ này lỗi thời rồi. | outdated equipment
equip | v | ɪˈkwɪp | trang bị | They plan to equip every room with a screen. | Họ định trang bị màn hình cho mọi phòng. | be equipped with
login | n | ˈlɔːɡɪn | sự đăng nhập | Your login name is your e-mail address. | Tên đăng nhập là địa chỉ email của bạn. | a login page
transmission | n | trænzˈmɪʃn | sự truyền; hộp số | The storm stopped the radio transmission. | Cơn bão làm gián đoạn truyền sóng. | data transmission
plug | n | plʌɡ | phích cắm | Pull out the plug before you clean the machine. | Rút phích cắm trước khi lau máy. | plug in
spam | n | spæm | thư rác | The message went to my spam folder. | Tin nhắn vào thư mục thư rác. | a spam filter
webpage | n | ˈwebpeɪdʒ | trang web | The webpage lists all the prices. | Trang web liệt kê mọi mức giá. | visit a webpage
handy | adj | ˈhændi | tiện dụng | This small torch is very handy. | Chiếc đèn pin nhỏ này rất tiện. | come in handy
telecommunication | n | ˌteləkəˌmjuːnəˈkeɪʃn | viễn thông | She works in the telecommunication industry. | Cô ấy làm trong ngành viễn thông. | a telecommunication network
timer | n | ˈtaɪmər | đồng hồ hẹn giờ | Set the timer for ten minutes. | Đặt hẹn giờ mười phút. | a kitchen timer
bug | n | bʌɡ | lỗi phần mềm; con bọ | The update fixed a bug in the program. | Bản cập nhật sửa một lỗi của chương trình. | a software bug
circuit | n | ˈsɜːrkɪt | mạch điện; vòng | There is a fault in the circuit. | Mạch điện có lỗi. | a circuit board
cordless | adj | ˈkɔːrdləs | không dây | He bought a cordless drill. | Anh ấy mua máy khoan không dây. | a cordless phone
headphone | n | ˈhedfoʊn | tai nghe | One headphone is not working. | Một bên tai nghe không hoạt động. | a headphone jack
interactive | adj | ˌɪntərˈæktɪv | có tính tương tác | The museum has interactive screens. | Bảo tàng có màn hình tương tác. | an interactive map
stereo | n | ˈsterioʊ | dàn âm thanh | He bought a new stereo for the car. | Anh ấy mua dàn âm thanh mới cho xe. | a car stereo
modem | n | ˈmoʊdəm | bộ điều giải (modem) | Restart the modem if the Internet is slow. | Khởi động lại modem nếu mạng chậm. | a cable modem
algorithm | n | ˈælɡərɪðəm | thuật toán | The algorithm picks songs you may like. | Thuật toán chọn bài hát bạn có thể thích. | a search algorithm
technological | adj | ˌteknəˈlɑːdʒɪkl | thuộc công nghệ | Technological change is fast. | Thay đổi công nghệ diễn ra nhanh. | technological advances
domain | n | doʊˈmeɪn | tên miền; lĩnh vực | The company bought a new domain name. | Công ty mua tên miền mới. | a domain name
pioneer | n | ˌpaɪəˈnɪr | người tiên phong | She was a pioneer in web design. | Cô ấy là người tiên phong trong thiết kế web. | a pioneer of
simulation | n | ˌsɪmjəˈleɪʃn | sự mô phỏng | Pilots train in a flight simulation. | Phi công luyện tập trong buồng mô phỏng bay. | a computer simulation
deploy | v | dɪˈplɔɪ | triển khai | We will deploy the update tonight. | Tối nay chúng tôi sẽ triển khai bản cập nhật. | deploy staff
hybrid | adj | ˈhaɪbrɪd | lai, kết hợp | He drives a hybrid car. | Anh ấy lái xe lai xăng điện. | hybrid work
processor | n | ˈprɑːsesər | bộ xử lý | This laptop has a fast processor. | Máy tính này có bộ xử lý nhanh. | a food processor
simulate | v | ˈsɪmjəleɪt | mô phỏng | The machine can simulate an earthquake. | Máy có thể mô phỏng động đất. | simulate conditions
technically | adv | ˈteknɪkli | về mặt kỹ thuật | It is technically possible but expensive. | Về kỹ thuật thì được nhưng tốn kém. | technically correct
receiver | n | rɪˈsiːvər | ống nghe; người nhận | He picked up the receiver. | Anh ấy nhấc ống nghe. | a radio receiver
rocket | n | ˈrɑːkɪt | tên lửa | The rocket carried three people. | Tên lửa chở ba người. | a space rocket
broadband | n | ˈbrɔːdbænd | băng thông rộng | The village now has broadband. | Ngôi làng giờ đã có Internet băng rộng. | a broadband connection
setup | n | ˈsetʌp | cách bố trí, sự cài đặt | The setup takes about ten minutes. | Việc cài đặt mất khoảng mười phút. | a computer setup
template | n | ˈtemplət | mẫu có sẵn | Use this template for your report. | Dùng mẫu này cho báo cáo của bạn. | an e-mail template
`],
  ["van-hoa", "Văn hóa và truyền thông", "Phim, nhạc, sách báo, nghệ thuật.", `
story | n | ˈstɔːri | câu chuyện | He told us a funny story. | Anh ấy kể cho chúng tôi một câu chuyện vui. | tell a story
sound | n | saʊnd | âm thanh | I heard a strange sound in the kitchen. | Tôi nghe một âm thanh lạ trong bếp. | sound system
music | n | ˈmjuːzɪk | âm nhạc | Soft music was playing in the lobby. | Nhạc nhẹ đang phát trong sảnh. | listen to music
film | n | fɪlm | phim | The film lasts two hours. | Bộ phim dài hai tiếng. | watch a film
draw | v | drɔː | vẽ; kéo | The children like to draw animals. | Bọn trẻ thích vẽ động vật. | draw a picture
picture | n | ˈpɪktʃər | bức tranh, tấm ảnh | She hung the picture on the wall. | Cô ấy treo bức tranh lên tường. | take a picture
news | n | nuːz | tin tức | I have good news for you. | Tôi có tin tốt cho bạn. | breaking news
culture | n | ˈkʌltʃər | văn hóa | I enjoy learning about Japanese culture. | Tôi thích tìm hiểu văn hóa Nhật Bản. | local culture
art | n | ɑːrt | nghệ thuật | The museum has a large collection of modern art. | Bảo tàng có bộ sưu tập nghệ thuật hiện đại lớn. | art gallery
page | n | peɪdʒ | trang | Please turn to page ten. | Vui lòng mở trang mười. | home page
series | n | ˈsɪriz | loạt, chuỗi | The company held a series of workshops. | Công ty tổ chức một loạt buổi tập huấn. | a television series
movie | n | ˈmuːvi | phim | Let's see a movie tonight. | Tối nay mình đi xem phim nhé. | movie theater
television | n | ˈteləvɪʒn | ti vi, truyền hình | We rarely watch television. | Chúng tôi hiếm khi xem ti vi. | on television
sing | v | sɪŋ | hát | The children will sing at the ceremony. | Bọn trẻ sẽ hát tại buổi lễ. | sing a song
author | n | ˈɔːθər | tác giả | The author signed copies of her book. | Tác giả ký tặng sách của mình. | a famous author
newspaper | n | ˈnuːzpeɪpər | tờ báo | He reads the newspaper on the train. | Anh ấy đọc báo trên tàu. | local newspaper
perform | v | pərˈfɔːrm | biểu diễn; thực hiện | The band will perform outdoors. | Ban nhạc sẽ biểu diễn ngoài trời. | perform a task
song | n | sɔːŋ | bài hát | This song is popular in many countries. | Bài hát này nổi tiếng ở nhiều nước. | write a song
dance | v | dæns | nhảy, khiêu vũ | They dance every Saturday night. | Họ khiêu vũ mỗi tối thứ Bảy. | dance floor
traditional | adj | trəˈdɪʃnəl | truyền thống | They served a traditional meal. | Họ dọn một bữa ăn truyền thống. | traditional music
famous | adj | ˈfeɪməs | nổi tiếng | The town is famous for its cheese. | Thị trấn nổi tiếng về phô mai. | famous for
scene | n | siːn | cảnh | The last scene of the film is very sad. | Cảnh cuối của bộ phim rất buồn. | crime scene
writer | n | ˈraɪtər | nhà văn, người viết | The writer lives in a small village. | Nhà văn sống ở một ngôi làng nhỏ. | a travel writer
content | n | ˈkɑːntent | nội dung | The content of the letter is private. | Nội dung lá thư là riêng tư. | table of contents
radio | n | ˈreɪdioʊ | đài phát thanh | I listen to the radio in the car. | Tôi nghe đài trong xe. | on the radio
title | n | ˈtaɪtl | tiêu đề; chức danh | What is the title of the book? | Tên cuốn sách là gì? | job title
video | n | ˈvɪdioʊ | video | The video shows how to use the machine. | Video chỉ cách dùng máy. | video call
collection | n | kəˈlekʃn | bộ sưu tập | The library has a large collection of maps. | Thư viện có bộ sưu tập bản đồ lớn. | a private collection
band | n | bænd | ban nhạc; dải | A band played at the opening. | Một ban nhạc chơi trong lễ khai trương. | rock band
reader | n | ˈriːdər | độc giả | The magazine sent a gift to each reader. | Tạp chí gửi quà cho từng độc giả. | a careful reader
artist | n | ˈɑːrtɪst | nghệ sĩ, họa sĩ | The artist works in a small studio. | Họa sĩ làm việc trong một xưởng nhỏ. | a local artist
photo | n | ˈfoʊtoʊ | bức ảnh | He took a photo of the bridge. | Anh ấy chụp ảnh cây cầu. | take a photo
cultural | adj | ˈkʌltʃərəl | thuộc văn hóa | The city hosts many cultural events. | Thành phố tổ chức nhiều sự kiện văn hóa. | cultural exchange
chapter | n | ˈtʃæptər | chương sách | I have read only the first chapter. | Tôi mới đọc chương đầu. | final chapter
novel | n | ˈnɑːvl | tiểu thuyết | She is writing her second novel. | Cô ấy đang viết tiểu thuyết thứ hai. | a best-selling novel
tradition | n | trəˈdɪʃn | truyền thống | It is a family tradition to cook together. | Nấu ăn cùng nhau là truyền thống gia đình. | by tradition
actor | n | ˈæktər | diễn viên | The actor played a doctor. | Diễn viên này đóng vai bác sĩ. | a famous actor
studio | n | ˈstuːdioʊ | xưởng, phòng thu | The band recorded the song in this studio. | Ban nhạc thu bài hát ở phòng thu này. | art studio
channel | n | ˈtʃænəl | kênh | Which channel is the game on? | Trận đấu chiếu trên kênh nào? | television channel
theme | n | θiːm | chủ đề | The theme of the party is the sea. | Chủ đề của bữa tiệc là biển. | theme park
cast | n | kæst | dàn diễn viên | The cast met the audience after the show. | Dàn diễn viên gặp khán giả sau buổi diễn. | cast a vote
musical | adj | ˈmjuːzɪkl | thuộc âm nhạc | She has great musical talent. | Cô ấy rất có năng khiếu âm nhạc. | musical instrument
folk | adj | foʊk | dân gian | They played folk songs all evening. | Họ chơi nhạc dân gian suốt buổi tối. | folk music
passage | n | ˈpæsɪdʒ | đoạn văn; lối đi | Read the passage and answer the questions. | Đọc đoạn văn và trả lời câu hỏi. | a narrow passage
classic | adj | ˈklæsɪk | kinh điển | It is a classic love story. | Đó là câu chuyện tình kinh điển. | a classic car
reporter | n | rɪˈpɔːrtər | phóng viên | The reporter interviewed the mayor. | Phóng viên phỏng vấn thị trưởng. | a news reporter
creation | n | kriˈeɪʃn | sự sáng tạo, sự tạo ra | The plan led to the creation of new jobs. | Kế hoạch giúp tạo ra việc làm mới. | job creation
journalist | n | ˈdʒɜːrnəlɪst | nhà báo | The journalist asked several questions. | Nhà báo hỏi vài câu. | a sports journalist
plot | n | plɑːt | cốt truyện; mảnh đất | The plot of the film is hard to follow. | Cốt truyện phim khó theo dõi. | a plot of land
drama | n | ˈdrɑːmə | kịch, phim chính kịch | She stars in a new television drama. | Cô ấy đóng chính trong phim truyền hình mới. | drama class
edition | n | ɪˈdɪʃn | ấn bản | This is the second edition of the book. | Đây là ấn bản thứ hai của cuốn sách. | a limited edition
contemporary | adj | kənˈtempəreri | đương đại | The gallery shows contemporary art. | Phòng tranh trưng bày nghệ thuật đương đại. | contemporary music
episode | n | ˈepɪsoʊd | tập phim | The last episode airs on Sunday. | Tập cuối phát sóng Chủ nhật. | the first episode
designer | n | dɪˈzaɪnər | nhà thiết kế | The designer chose soft colors. | Nhà thiết kế chọn những màu nhẹ. | a fashion designer
album | n | ˈælbəm | album | Their new album comes out in May. | Album mới của họ ra mắt tháng 5. | a photo album
singer | n | ˈsɪŋər | ca sĩ | The singer performed for two hours. | Ca sĩ biểu diễn hai tiếng. | a famous singer
tune | n | tuːn | giai điệu | I cannot get that tune out of my head. | Giai điệu đó cứ vang trong đầu tôi. | out of tune
pose | v | poʊz | tạo dáng; đặt ra | The family will pose for a photo. | Gia đình sẽ tạo dáng chụp ảnh. | pose a problem
poem | n | ˈpoʊəm | bài thơ | He wrote a poem for his wife. | Anh ấy viết bài thơ tặng vợ. | a love poem
musician | n | mjuˈzɪʃn | nhạc sĩ, nhạc công | The musician plays three instruments. | Nhạc công chơi được ba nhạc cụ. | a jazz musician
visual | adj | ˈvɪʒuəl | thuộc thị giác | The slides have strong visual effects. | Trang chiếu có hiệu ứng hình ảnh mạnh. | visual aids
journal | n | ˈdʒɜːrnəl | tạp chí chuyên ngành; nhật ký | The study appeared in a medical journal. | Nghiên cứu đăng trên tạp chí y khoa. | keep a journal
illustration | n | ˌɪləˈstreɪʃn | hình minh họa | Each page has a color illustration. | Mỗi trang có hình minh họa màu. | book illustration
opera | n | ˈɑːpərə | nhạc kịch opera | We have tickets for the opera. | Chúng tôi có vé xem opera. | opera house
gallery | n | ˈɡæləri | phòng trưng bày | The gallery is closed on Mondays. | Phòng tranh đóng cửa thứ Hai. | art gallery
literary | adj | ˈlɪtəreri | thuộc văn học | The town holds a literary festival. | Thị trấn tổ chức lễ hội văn học. | a literary prize
publisher | n | ˈpʌblɪʃər | nhà xuất bản | The publisher printed five thousand copies. | Nhà xuất bản in năm nghìn bản. | a book publisher
classical | adj | ˈklæsɪkl | cổ điển | She listens to classical music at work. | Cô ấy nghe nhạc cổ điển khi làm việc. | classical music
poet | n | ˈpoʊɪt | nhà thơ | The poet read from her new book. | Nhà thơ đọc trích đoạn từ sách mới. | a famous poet
poetry | n | ˈpoʊətri | thơ ca | She writes poetry in her free time. | Cô ấy làm thơ lúc rảnh. | a book of poetry
tale | n | teɪl | câu chuyện | He told a tale about a clever fox. | Ông ấy kể chuyện về con cáo khôn ngoan. | fairy tale
craft | n | kræft | nghề thủ công | He learned the craft from his father. | Anh ấy học nghề thủ công từ cha. | arts and crafts
compose | v | kəmˈpoʊz | soạn, sáng tác | He used to compose music for films. | Ông ấy từng soạn nhạc phim. | be composed of
guitar | n | ɡəˈtɑːr | đàn ghi-ta | He plays the guitar in a band. | Anh ấy chơi ghi-ta trong một ban nhạc. | electric guitar
piano | n | piˈænoʊ | đàn piano | She teaches piano to children. | Cô ấy dạy piano cho trẻ em. | play the piano
magic | n | ˈmædʒɪk | phép thuật, ảo thuật | The children enjoyed the magic show. | Bọn trẻ thích buổi diễn ảo thuật. | a magic trick
mystery | n | ˈmɪstəri | điều bí ẩn | The cause of the noise is a mystery. | Nguyên nhân tiếng ồn vẫn là bí ẩn. | solve a mystery
paragraph | n | ˈperəɡræf | đoạn văn | Read the second paragraph again. | Đọc lại đoạn thứ hai. | the opening paragraph
narrative | n | ˈnerətɪv | lời kể, câu chuyện | The film has a simple narrative. | Bộ phim có cốt truyện đơn giản. | a first-person narrative
fiction | n | ˈfɪkʃn | truyện hư cấu | She reads more fiction than news. | Cô ấy đọc truyện nhiều hơn tin tức. | science fiction
comedy | n | ˈkɑːmədi | hài kịch | The film is a light comedy. | Bộ phim là hài kịch nhẹ nhàng. | a comedy show
portrait | n | ˈpɔːrtrɪt | chân dung | A portrait of the founder hangs in the lobby. | Chân dung người sáng lập treo ở sảnh. | a family portrait
abstract | adj | ˈæbstrækt | trừu tượng | He paints abstract pictures. | Anh ấy vẽ tranh trừu tượng. | abstract art
blog | n | blɑːɡ | trang nhật ký mạng | She writes a blog about travel. | Cô ấy viết blog du lịch. | a food blog
appendix | n | əˈpendɪks | phụ lục | The full list is in the appendix. | Danh sách đầy đủ ở phần phụ lục. | see the appendix
artistic | adj | ɑːrˈtɪstɪk | thuộc nghệ thuật | She comes from an artistic family. | Cô ấy xuất thân từ gia đình nghệ sĩ. | artistic director
cinema | n | ˈsɪnəmə | rạp chiếu phim | The cinema shows old films on Fridays. | Rạp chiếu phim cũ vào thứ Sáu. | go to the cinema
clip | n | klɪp | đoạn phim ngắn; cái kẹp | He showed a short clip from the film. | Anh ấy chiếu một đoạn ngắn của phim. | a paper clip
announcer | n | əˈnaʊnsər | phát thanh viên | The announcer read the names of the winners. | Phát thanh viên đọc tên người thắng. | a radio announcer
painter | n | ˈpeɪntər | họa sĩ; thợ sơn | The painter will start with the kitchen. | Thợ sơn sẽ bắt đầu từ bếp. | a house painter
photography | n | fəˈtɑːɡrəfi | nhiếp ảnh | She teaches photography on weekends. | Cô ấy dạy nhiếp ảnh vào cuối tuần. | a photography class
popularity | n | ˌpɑːpjəˈlerɪti | sự phổ biến | The game quickly gained popularity. | Trò chơi nhanh chóng trở nên phổ biến. | grow in popularity
subscriber | n | səbˈskraɪbər | người đăng ký dài hạn | Each subscriber receives a monthly magazine. | Mỗi người đăng ký nhận tạp chí hằng tháng. | a new subscriber
booklet | n | ˈbʊklɪt | sách mỏng | The booklet explains how to use the oven. | Cuốn sách nhỏ giải thích cách dùng lò. | an instruction booklet
traditionally | adv | trəˈdɪʃnəli | theo truyền thống | Rice is traditionally served with this dish. | Theo truyền thống món này ăn với cơm. | traditionally used
graphic | adj | ˈɡræfɪk | thuộc đồ họa | He works as a graphic designer. | Anh ấy là nhà thiết kế đồ họa. | graphic design
performer | n | pərˈfɔːrmər | người biểu diễn | The performer bowed to the audience. | Người biểu diễn cúi chào khán giả. | a street performer
jazz | n | dʒæz | nhạc jazz | A jazz band plays here on Fridays. | Thứ Sáu có ban nhạc jazz chơi ở đây. | jazz music
reviewer | n | rɪˈvjuːər | người đánh giá | One reviewer called it the best café in town. | Một người đánh giá gọi đây là quán cà phê ngon nhất thị trấn. | a book reviewer
actress | n | ˈæktrəs | nữ diễn viên | The actress signed photos for her fans. | Nữ diễn viên ký ảnh tặng người hâm mộ. | a stage actress
auditorium | n | ˌɔːdəˈtɔːriəm | khán phòng | The auditorium holds five hundred people. | Khán phòng chứa năm trăm người. | the school auditorium
reproduce | v | ˌriːprəˈduːs | sao chép; sinh sản | Do not reproduce this photo without permission. | Không sao chép ảnh này khi chưa được phép. | reproduce a document
costume | n | ˈkɑːstuːm | trang phục (biểu diễn) | Each dancer wears a bright costume. | Mỗi vũ công mặc trang phục rực rỡ. | a national costume
editorial | adj | ˌedəˈtɔːriəl | thuộc biên tập | She joined the editorial team. | Cô ấy vào nhóm biên tập. | an editorial assistant
rehearse | v | rɪˈhɜːrs | diễn tập | Rehearse your speech before the big day. | Tập bài phát biểu trước ngày quan trọng. | rehearse a play
documentary | n | ˌdɑːkjəˈmentəri | phim tài liệu | We watched a documentary about whales. | Chúng tôi xem phim tài liệu về cá voi. | a television documentary
periodical | n | ˌpɪriˈɑːdɪkl | tạp chí định kỳ | The library keeps each periodical for a year. | Thư viện giữ mỗi tạp chí một năm. | a weekly periodical
creativity | n | ˌkriːeɪˈtɪvɪti | sự sáng tạo | The job calls for creativity. | Công việc đòi hỏi sự sáng tạo. | encourage creativity
sketch | n | sketʃ | bản phác thảo | The artist showed us a sketch. | Họa sĩ cho chúng tôi xem bản phác thảo. | a rough sketch
orchestra | n | ˈɔːrkəstrə | dàn nhạc | The orchestra played for two hours. | Dàn nhạc chơi hai tiếng. | a symphony orchestra
paperback | n | ˈpeɪpərbæk | sách bìa mềm | The paperback costs eight dollars. | Bản bìa mềm giá tám đô la. | in paperback
architectural | adj | ˌɑːrkəˈtektʃərəl | thuộc kiến trúc | The tour covers architectural sites. | Chuyến tham quan gồm các công trình kiến trúc. | architectural design
pottery | n | ˈpɑːtəri | đồ gốm | The village is known for its pottery. | Ngôi làng nổi tiếng về đồ gốm. | a pottery class
violin | n | ˌvaɪəˈlɪn | đàn vĩ cầm | She has played the violin since she was five. | Cô ấy chơi vĩ cầm từ năm tuổi. | violin lessons
drum | n | drʌm | cái trống | He plays the drum in a band. | Anh ấy chơi trống trong ban nhạc. | beat a drum
pamphlet | n | ˈpæmflɪt | tờ rơi, sách mỏng | Take a pamphlet about the tour. | Hãy lấy một tờ giới thiệu về chuyến tham quan. | a health pamphlet
audition | n | ɔːˈdɪʃn | buổi thử vai | She has an audition for a play. | Cô ấy có buổi thử vai cho một vở kịch. | an audition for
ballroom | n | ˈbɔːlruːm | phòng khiêu vũ | The dinner is in the hotel ballroom. | Bữa tối ở phòng khiêu vũ của khách sạn. | the grand ballroom
biography | n | baɪˈɑːɡrəfi | tiểu sử | I am reading a biography of a famous chef. | Tôi đang đọc tiểu sử một đầu bếp nổi tiếng. | a short biography
journalism | n | ˈdʒɜːrnəlɪzəm | ngành báo chí | She has a degree in journalism. | Cô ấy có bằng báo chí. | a career in journalism
genre | n | ˈʒɑːnrə | thể loại | Jazz is my favorite genre of music. | Jazz là thể loại nhạc tôi thích nhất. | a film genre
inspiration | n | ˌɪnspəˈreɪʃn | nguồn cảm hứng | The sea is her inspiration. | Biển là nguồn cảm hứng của cô ấy. | a source of inspiration
depict | v | dɪˈpɪkt | mô tả, khắc họa | The paintings depict village life. | Những bức tranh khắc họa cuộc sống làng quê. | depict a scene
myth | n | mɪθ | huyền thoại, điều lầm tưởng | It is a myth that goldfish forget everything. | Cá vàng quên hết mọi thứ chỉ là lầm tưởng. | a popular myth
mainstream | adj | ˈmeɪnstriːm | chính thống, đại chúng | Electric cars are now mainstream. | Xe điện giờ đã phổ biến. | mainstream media
portray | v | pɔːrˈtreɪ | miêu tả, khắc họa | The film tries to portray real life. | Bộ phim cố khắc họa đời thực. | portray as
script | n | skrɪpt | kịch bản | The actor learned the script in a week. | Diễn viên thuộc kịch bản trong một tuần. | a film script
reprint | v | riˈprɪnt | in lại | They will reprint the menu. | Họ sẽ in lại thực đơn. | reprint a book
`],
  ["giai-tri", "Thể thao và giải trí", "Môn thể thao, trò chơi, ngày nghỉ.", `
party | n | ˈpɑːrti | bữa tiệc; đảng | We are having a party for her birthday. | Chúng tôi tổ chức tiệc mừng sinh nhật cô ấy. | throw a party
win | v | wɪn | thắng | Our team hopes to win the game. | Đội chúng tôi hy vọng thắng trận. | win a prize
game | n | ɡeɪm | trò chơi, trận đấu | The game begins at seven. | Trận đấu bắt đầu lúc bảy giờ. | play a game
activity | n | ækˈtɪvɪti | hoạt động | Hiking is my favorite activity. | Đi bộ đường dài là hoạt động tôi thích nhất. | outdoor activity
sport | n | spɔːrt | môn thể thao | Swimming is my favorite sport. | Bơi là môn thể thao tôi thích nhất. | play a sport
player | n | ˈpleɪər | người chơi, cầu thủ | The player signed a two-year contract. | Cầu thủ ký hợp đồng hai năm. | football player
race | n | reɪs | cuộc đua; chủng tộc | He won the race by two seconds. | Anh ấy thắng cuộc đua với hai giây cách biệt. | run a race
club | n | klʌb | câu lạc bộ | She joined a tennis club. | Cô ấy tham gia câu lạc bộ quần vợt. | book club
score | n | skɔːr | điểm số | She got a high score on the test. | Cô ấy đạt điểm cao trong bài kiểm tra. | final score
match | n | mætʃ | trận đấu; que diêm | The match ended in a draw. | Trận đấu kết thúc với tỷ số hòa. | football match
competition | n | ˌkɑːmpəˈtɪʃn | cuộc thi; sự cạnh tranh | She entered a baking competition. | Cô ấy tham gia cuộc thi làm bánh. | win a competition
fun | n | fʌn | niềm vui | We had fun at the party. | Chúng tôi vui ở bữa tiệc. | have fun
beat | v | biːt | đánh bại; đập | Our team beat the champions. | Đội chúng tôi đánh bại nhà vô địch. | heart beat
camp | n | kæmp | trại | The children are at summer camp. | Bọn trẻ đang ở trại hè. | camp site
ball | n | bɔːl | quả bóng | He kicked the ball into the net. | Anh ấy đá bóng vào lưới. | throw a ball
football | n | ˈfʊtbɔːl | bóng đá | They play football after school. | Tan học các em chơi bóng đá. | football team
fan | n | fæn | người hâm mộ; cái quạt | He is a big fan of jazz. | Anh ấy rất mê nhạc jazz. | electric fan
pool | n | puːl | hồ bơi | The hotel has an indoor pool. | Khách sạn có hồ bơi trong nhà. | swimming pool
coach | n | koʊtʃ | huấn luyện viên; xe khách | The coach was pleased with the players. | Huấn luyện viên hài lòng với các cầu thủ. | by coach
swim | v | swɪm | bơi | My son learned to swim last summer. | Con trai tôi học bơi hè năm ngoái. | go for a swim
rank | v | ræŋk | xếp hạng | Guests rank the hotel among the best. | Khách xếp khách sạn vào hàng tốt nhất. | rank first
compete | v | kəmˈpiːt | cạnh tranh, thi đấu | Ten teams will compete for the prize. | Mười đội sẽ tranh giải. | compete with
joke | n | dʒoʊk | chuyện đùa | He told a joke to start his speech. | Anh ấy kể chuyện cười để mở đầu bài nói. | tell a joke
kick | v | kɪk | đá | Do not kick the seat in front of you. | Đừng đá vào ghế phía trước. | kick a ball
victory | n | ˈvɪktəri | chiến thắng | It was their first victory this season. | Đó là chiến thắng đầu tiên của họ mùa này. | a narrow victory
defeat | v | dɪˈfiːt | đánh bại | They hope to defeat last year's champions. | Họ hy vọng đánh bại nhà vô địch năm ngoái. | admit defeat
winner | n | ˈwɪnər | người thắng cuộc | The winner receives a free trip. | Người thắng được tặng một chuyến đi. | prize winner
tennis | n | ˈtenɪs | quần vợt | We play tennis on Saturdays. | Chúng tôi chơi quần vợt vào thứ Bảy. | tennis court
bet | v | bet | cá cược; dám chắc | I bet the bus will be late again. | Tôi cá là xe buýt lại trễ. | make a bet
toy | n | tɔɪ | đồ chơi | The child dropped his toy. | Đứa trẻ làm rơi đồ chơi. | toy store
prize | n | praɪz | giải thưởng | She won first prize in the contest. | Cô ấy giành giải nhất cuộc thi. | first prize
entertainment | n | ˌentərˈteɪnmənt | sự giải trí | The ship offers entertainment every night. | Tàu có chương trình giải trí mỗi đêm. | live entertainment
supporter | n | səˈpɔːrtər | người ủng hộ, cổ động viên | She is a supporter of the local team. | Cô ấy là cổ động viên của đội nhà. | a strong supporter
membership | n | ˈmembərʃɪp | tư cách hội viên | Your membership ends in June. | Thẻ hội viên của bạn hết hạn vào tháng 6. | membership fee
league | n | liːɡ | giải đấu, liên đoàn | The team moved up to a higher league. | Đội lên hạng đấu cao hơn. | football league
opponent | n | əˈpoʊnənt | đối thủ | She beat her opponent easily. | Cô ấy dễ dàng thắng đối thủ. | a strong opponent
champion | n | ˈtʃæmpiən | nhà vô địch | He is the world chess champion. | Anh ấy là vô địch cờ vua thế giới. | the reigning champion
golf | n | ɡɔːlf | môn gôn | He plays golf with clients. | Anh ấy chơi gôn với khách hàng. | golf course
entertain | v | ˌentərˈteɪn | giải trí, tiếp đãi | He told stories to entertain the children. | Anh ấy kể chuyện để giúp vui cho bọn trẻ. | entertain guests
ski | v | skiː | trượt tuyết | They ski in the mountains every winter. | Mùa đông nào họ cũng trượt tuyết trên núi. | a ski resort
trick | n | trɪk | mẹo, trò lừa | He showed us a card trick. | Anh ấy cho chúng tôi xem một trò ảo thuật bài. | play a trick
championship | n | ˈtʃæmpiənʃɪp | giải vô địch | The championship will be held in Rome. | Giải vô địch sẽ tổ chức ở Rome. | win a championship
tent | n | tent | cái lều | We put up the tent before dark. | Chúng tôi dựng lều trước khi trời tối. | sleep in a tent
tournament | n | ˈtɜːrnəmənt | giải đấu | Sixteen teams entered the tournament. | Mười sáu đội tham gia giải đấu. | a golf tournament
athletic | adj | æθˈletɪk | thuộc thể thao, khỏe khoắn | He has an athletic build. | Anh ấy có vóc dáng thể thao. | athletic shoes
soccer | n | ˈsɑːkər | bóng đá | My son plays soccer after school. | Con trai tôi chơi bóng đá sau giờ học. | a soccer player
picnic | n | ˈpɪknɪk | buổi dã ngoại | We had a picnic by the river. | Chúng tôi đi dã ngoại bên sông. | a picnic basket
hike | n | haɪk | chuyến đi bộ đường dài; sự tăng giá | We went on a hike in the hills. | Chúng tôi đi bộ đường dài trên đồi. | a price hike
baseball | n | ˈbeɪsbɔːl | bóng chày | They watched a baseball game on TV. | Họ xem trận bóng chày trên ti vi. | a baseball cap
basketball | n | ˈbæskətbɔːl | bóng rổ | They play basketball in the gym. | Họ chơi bóng rổ trong nhà thi đấu. | a basketball court
hobby | n | ˈhɑːbi | sở thích | Gardening is a popular hobby. | Làm vườn là sở thích phổ biến. | take up a hobby
zoo | n | zuː | sở thú | The children fed the goats at the zoo. | Bọn trẻ cho dê ăn ở sở thú. | a trip to the zoo
recreational | adj | ˌrekriˈeɪʃnəl | để giải trí | The lake is popular for recreational fishing. | Hồ này được ưa chuộng để câu cá giải trí. | recreational activities
referee | n | ˌrefəˈriː | trọng tài; người giới thiệu | The referee stopped the game. | Trọng tài dừng trận đấu. | a football referee
runner | n | ˈrʌnər | người chạy bộ | The first runner finished in two hours. | Người chạy đầu tiên về đích sau hai giờ. | a marathon runner
surf | v | sɜːrf | lướt sóng; lướt mạng | They surf at this beach every morning. | Sáng nào họ cũng lướt sóng ở bãi này. | surf the Internet
sauna | n | ˈsaʊnə | phòng xông hơi | The hotel has a pool and a sauna. | Khách sạn có hồ bơi và phòng xông hơi. | a hotel sauna
puzzle | n | ˈpʌzl | câu đố | He does a word puzzle every morning. | Sáng nào ông ấy cũng giải ô chữ. | solve a puzzle
firework | n | ˈfaɪərwɜːrk | pháo hoa | A bright firework lit up the sky. | Một quả pháo hoa sáng rực bầu trời. | a firework display
yoga | n | ˈjoʊɡə | yoga | She does yoga before work. | Cô ấy tập yoga trước khi đi làm. | a yoga class
spa | n | spɑː | spa | The resort has a spa and two pools. | Khu nghỉ có spa và hai hồ bơi. | a spa treatment
collector | n | kəˈlektər | người sưu tầm | He is a stamp collector. | Ông ấy là người sưu tầm tem. | an art collector
dive | v | daɪv | lặn | You can dive with fish here. | Ở đây bạn có thể lặn ngắm cá. | scuba dive
amateur | n | ˈæmətər | người nghiệp dư | The photo contest is open to any amateur. | Cuộc thi ảnh mở cho mọi người nghiệp dư. | an amateur player
balloon | n | bəˈluːn | bóng bay; khinh khí cầu | A red balloon floated away. | Quả bóng bay đỏ trôi đi mất. | a hot-air balloon
enthusiast | n | ɪnˈθuːziæst | người đam mê | He is a car enthusiast. | Anh ấy là người mê ô tô. | a sports enthusiast
skate | v | skeɪt | trượt băng, trượt ván | The children skate on the frozen lake. | Bọn trẻ trượt băng trên hồ. | a skate park
spectator | n | ˈspekteɪtər | khán giả | A spectator caught the ball. | Một khán giả bắt được bóng. | spectator sport
circus | n | ˈsɜːrkəs | rạp xiếc | The circus comes to town every May. | Tháng 5 nào đoàn xiếc cũng đến thị trấn. | circus tickets
lifeguard | n | ˈlaɪfɡɑːrd | nhân viên cứu hộ | There is a lifeguard at the pool all day. | Hồ bơi có nhân viên cứu hộ cả ngày. | on lifeguard duty
contestant | n | kənˈtestənt | thí sinh | Each contestant has five minutes to cook. | Mỗi thí sinh có năm phút để nấu. | a quiz contestant
fighter | n | ˈfaɪtər | võ sĩ, chiến binh | The fighter trains six days a week. | Võ sĩ tập sáu ngày một tuần. | a fire fighter
loser | n | ˈluːzər | người thua | The loser shook hands with the winner. | Người thua bắt tay người thắng. | a good loser
triumph | n | ˈtraɪəmf | chiến thắng, thành tựu | The bridge is a triumph of design. | Cây cầu là thành tựu về thiết kế. | a triumph over
casino | n | kəˈsiːnoʊ | sòng bạc | The hotel has a casino. | Khách sạn có sòng bạc. | a casino resort
`],
  ["hanh-dong", "Hành động thường ngày", "Động từ tả việc tay chân.", `
let | v | let | để, cho phép | Please let me finish my sentence. | Xin để tôi nói hết câu. | let me know
keep | v | kiːp | giữ | Please keep the door closed. | Vui lòng giữ cửa đóng. | keep in touch
follow | v | ˈfɑːloʊ | đi theo; làm theo | Please follow the signs to the exit. | Vui lòng đi theo biển chỉ dẫn ra lối ra. | follow instructions
run | v | rʌn | chạy; điều hành | My sister and I run a small café. | Chị tôi và tôi điều hành một quán cà phê nhỏ. | run a business
turn | v | tɜːrn | rẽ; xoay | Please turn left at the bank. | Vui lòng rẽ trái ở ngân hàng. | turn on; turn off
bring | v | brɪŋ | mang đến | Please bring your passport tomorrow. | Ngày mai vui lòng mang theo hộ chiếu. | bring something back
move | v | muːv | di chuyển; chuyển nhà | We will move to a new office in May. | Chúng tôi sẽ chuyển đến văn phòng mới vào tháng 5. | move forward
hold | v | hoʊld | cầm; tổ chức | Could you hold this bag for me? | Bạn cầm giúp tôi cái túi này được không? | hold a meeting
close | v | kloʊz | đóng | Please close the window. | Vui lòng đóng cửa sổ. | close a deal
fall | v | fɔːl | rơi, ngã | Be careful not to fall on the ice. | Cẩn thận đừng ngã trên băng. | fall asleep
watch | v | wɑːtʃ | xem, theo dõi | We watch the news every evening. | Tối nào chúng tôi cũng xem tin tức. | watch out
walk | v | wɔːk | đi bộ | It takes ten minutes to walk there. | Đi bộ đến đó mất mười phút. | go for a walk
stop | v | stɑːp | dừng | The bus will stop in front of the school. | Xe buýt sẽ dừng trước trường học. | bus stop
reach | v | riːtʃ | với tới; đạt được | I cannot reach the top shelf. | Tôi không với tới kệ trên cùng. | reach an agreement
receive | v | rɪˈsiːv | nhận | You will receive an e-mail tomorrow. | Ngày mai bạn sẽ nhận được email. | receive a gift
cover | v | ˈkʌvər | che phủ; bao gồm | Cover the food before you put it away. | Đậy thức ăn trước khi cất. | cover the cost
cut | v | kʌt | cắt | Cut the bread into thin slices. | Cắt bánh mì thành lát mỏng. | cut costs
action | n | ˈækʃn | hành động | The manager took quick action. | Người quản lý hành động nhanh chóng. | take action
step | n | step | bước; bậc | Watch your step on the stairs. | Cẩn thận bậc cầu thang. | step by step
act | v | ækt | hành động; diễn | We must act before it is too late. | Chúng ta phải hành động trước khi quá muộn. | act on advice
lie | v | laɪ | nằm; nói dối | Lie down and close your eyes. | Nằm xuống và nhắm mắt lại. | lie down
pick | v | pɪk | chọn; nhặt | Pick a number from one to ten. | Chọn một số từ một đến mười. | pick up
fight | v | faɪt | đánh nhau; đấu tranh | The two dogs often fight over food. | Hai con chó hay tranh nhau đồ ăn. | fight against
drop | v | drɑːp | làm rơi; giảm | Be careful not to drop the glass. | Cẩn thận đừng làm rơi cái ly. | drop off
press | v | pres | nhấn; báo chí | Press the green button to start. | Nhấn nút xanh để bắt đầu. | press conference
catch | v | ketʃ | bắt; kịp (tàu, xe) | I have to catch the last train. | Tôi phải kịp chuyến tàu cuối. | catch a cold
hit | v | hɪt | đánh, va vào | The ball hit the window. | Quả bóng va vào cửa sổ. | a big hit
mark | v | mɑːrk | đánh dấu | Mark the date on your calendar. | Đánh dấu ngày đó trên lịch của bạn. | question mark
seek | v | siːk | tìm kiếm | Many people seek advice online. | Nhiều người tìm lời khuyên trên mạng. | seek help
pull | v | pʊl | kéo | Pull the door to open it. | Kéo cửa để mở. | pull over
movement | n | ˈmuːvmənt | sự di chuyển; phong trào | The camera records any movement in the room. | Máy quay ghi lại mọi chuyển động trong phòng. | free movement
touch | v | tʌtʃ | chạm | Please do not touch the paintings. | Xin đừng chạm vào tranh. | stay in touch
fill | v | fɪl | làm đầy | Please fill the bottle with water. | Vui lòng đổ đầy nước vào chai. | fill in
throw | v | θroʊ | ném | Do not throw paper on the floor. | Đừng vứt giấy xuống sàn. | throw away
push | v | pʊʃ | đẩy | Push the door hard to open it. | Đẩy mạnh cửa để mở. | push a button
shoot | v | ʃuːt | bắn; quay phim | They will shoot the video on Monday. | Họ sẽ quay video vào thứ Hai. | photo shoot
stick | v | stɪk | dán; dính | Stick the label on the box. | Dán nhãn lên hộp. | stick to a plan
collect | v | kəˈlekt | thu thập, sưu tầm | He likes to collect old coins. | Anh ấy thích sưu tầm tiền xu cổ. | collect data
hang | v | hæŋ | treo | You can hang your coat here. | Bạn có thể treo áo khoác ở đây. | hang up
lay | v | leɪ | đặt, trải | Lay the map on the table. | Trải tấm bản đồ lên bàn. | lay the table
feed | v | fiːd | cho ăn | Please feed the cat while I am away. | Cho mèo ăn giúp tôi khi tôi đi vắng nhé. | feed the birds
roll | v | roʊl | lăn, cuộn | Roll the dough into a ball. | Vo bột thành viên tròn. | a roll of tape
spread | v | spred | lan ra; phết | Spread the butter on the bread. | Phết bơ lên bánh mì. | spread the word
hide | v | haɪd | giấu, trốn | Do not hide the key under the mat. | Đừng giấu chìa khóa dưới thảm. | hide from
jump | v | dʒʌmp | nhảy | The cat can jump onto the table. | Con mèo nhảy được lên bàn. | jump rope
climb | v | klaɪm | leo | We plan to climb the hill at sunrise. | Chúng tôi định leo đồi lúc mặt trời mọc. | climb the stairs
tear | v | ter | xé; nước mắt (n) | Be careful not to tear the paper. | Cẩn thận đừng làm rách giấy. | tear up
shake | v | ʃeɪk | lắc, rung | Shake the bottle before use. | Lắc chai trước khi dùng. | shake hands
escape | v | ɪˈskeɪp | trốn thoát | Everyone managed to escape the fire. | Mọi người đều thoát khỏi đám cháy. | fire escape
wake | v | weɪk | thức dậy | I wake up at six every day. | Ngày nào tôi cũng dậy lúc sáu giờ. | wake up
rush | v | rʌʃ | vội vã | There is no need to rush. | Không cần phải vội. | rush hour
shut | v | ʃʌt | đóng | Please shut the door behind you. | Vui lòng đóng cửa sau khi vào. | shut down
slip | v | slɪp | trượt | Be careful not to slip on the wet floor. | Cẩn thận kẻo trượt trên sàn ướt. | a slip of paper
knock | v | nɑːk | gõ (cửa) | Please knock before you enter. | Vui lòng gõ cửa trước khi vào. | knock on the door
motion | n | ˈmoʊʃn | chuyển động | The motion of the boat made me sick. | Chuyển động của thuyền làm tôi say sóng. | slow motion
split | v | splɪt | chia, tách | Let's split the bill. | Mình chia tiền nhé. | split into
swing | v | swɪŋ | đu đưa | The children swing on the old tire. | Bọn trẻ đu trên chiếc lốp cũ. | in full swing
lean | v | liːn | dựa, nghiêng | Do not lean against the door. | Đừng dựa vào cửa. | lean on
hunt | v | hʌnt | săn, tìm kiếm | Owls hunt at night. | Cú săn mồi ban đêm. | job hunt
stare | v | ster | nhìn chằm chằm | It is rude to stare at people. | Nhìn chằm chằm người khác là bất lịch sự. | stare at
trap | n | træp | cái bẫy | The mouse was caught in a trap. | Con chuột bị mắc bẫy. | set a trap
reverse | v | rɪˈvɜːrs | đảo ngược; lùi xe | You need to reverse into the parking space. | Bạn cần lùi vào chỗ đỗ xe. | in reverse order
bend | v | bend | uốn cong, cúi | Bend your knees when you lift the box. | Gập đầu gối khi nhấc thùng. | bend down
grab | v | ɡræb | chộp, lấy nhanh | Let me grab my coat. | Để tôi lấy áo khoác. | grab a bite
spin | v | spɪn | quay, xoay | The dancers spin across the floor. | Các vũ công xoay khắp sàn. | spin around
dig | v | dɪɡ | đào | Workers will dig a hole for the pool. | Công nhân sẽ đào hố làm hồ bơi. | dig up
drag | v | dræɡ | kéo lê | Do not drag the table; lift it. | Đừng kéo lê cái bàn, hãy nhấc lên. | drag and drop
mount | v | maʊnt | gắn lên; tăng dần | You can mount the screen on the wall. | Bạn có thể gắn màn hình lên tường. | mount a campaign
bury | v | ˈberi | chôn, vùi | Dogs like to bury bones. | Chó thích chôn xương. | bury in
burst | v | bɜːrst | nổ, vỡ | The water pipe may burst in the cold. | Ống nước có thể vỡ khi trời lạnh. | burst into tears
glance | v | ɡlæns | liếc nhìn | I only had time to glance at the report. | Tôi chỉ kịp liếc qua báo cáo. | at first glance
twist | v | twɪst | vặn, xoắn | Twist the cap to open the bottle. | Vặn nắp để mở chai. | twist an ankle
fold | v | foʊld | gấp | Fold the letter and put it in the envelope. | Gấp thư và bỏ vào phong bì. | fold clothes
hurry | v | ˈhɜːri | vội, nhanh lên | Hurry, or we will miss the bus. | Nhanh lên, không là lỡ xe buýt. | in a hurry
chase | v | tʃeɪs | đuổi theo | Dogs love to chase balls. | Chó thích đuổi theo bóng. | chase after
leap | v | liːp | nhảy vọt | The frog can leap two meters. | Con ếch nhảy được hai mét. | a leap forward
snap | v | snæp | gãy; chụp nhanh | The branch may snap in the wind. | Cành cây có thể gãy khi có gió. | snap a photo
wander | v | ˈwɑːndər | đi lang thang | We like to wander through the old streets. | Chúng tôi thích lang thang qua phố cổ. | wander around
gaze | v | ɡeɪz | nhìn đăm đăm | They like to gaze at the stars. | Họ thích ngắm sao. | gaze at
rearrange | v | ˌriːəˈreɪndʒ | sắp xếp lại | We need to rearrange the chairs. | Chúng ta cần xếp lại ghế. | rearrange a meeting
fasten | v | ˈfæsən | thắt, buộc chặt | Fasten the rope to the tree. | Buộc sợi dây vào cái cây. | fasten to
removal | n | rɪˈmuːvl | sự loại bỏ | Snow removal began at dawn. | Việc dọn tuyết bắt đầu từ sáng sớm. | stain removal
detach | v | dɪˈtætʃ | tháo rời | Detach the form and mail it to us. | Xé rời mẫu đơn và gửi cho chúng tôi. | detach from
spill | v | spɪl | làm đổ | Try not to spill your coffee. | Cố đừng làm đổ cà phê. | an oil spill
unload | v | ˌʌnˈloʊd | dỡ hàng | Workers unload the truck at the back. | Công nhân dỡ hàng ở phía sau. | unload cargo
clap | v | klæp | vỗ tay | The audience began to clap. | Khán giả bắt đầu vỗ tay. | clap your hands
tighten | v | taɪtn | siết chặt | Tighten the screws with this tool. | Siết ốc bằng dụng cụ này. | tighten security
squeeze | v | skwiːz | bóp, vắt | Squeeze half a lemon over the fish. | Vắt nửa quả chanh lên cá. | a tight squeeze
seize | v | siːz | nắm lấy; tịch thu | Seize the chance to travel. | Hãy nắm lấy cơ hội đi đây đó. | seize an opportunity
manipulate | v | məˈnɪpjəleɪt | điều khiển, thao túng | The robot can manipulate small objects. | Rô-bốt thao tác được vật nhỏ. | manipulate data
grip | n | ɡrɪp | sự nắm chặt | These shoes have a good grip on ice. | Đôi giày này bám tốt trên băng. | lose your grip
flee | v | fliː | chạy trốn | Families had to flee their homes. | Các gia đình phải chạy khỏi nhà. | flee from
scatter | v | ˈskætər | rải, phân tán | Scatter the seeds over the soil. | Rải hạt lên mặt đất. | scatter around
trim | v | trɪm | tỉa, cắt bớt | Please trim the front of my hair. | Vui lòng tỉa tóc mái cho tôi. | trim costs
haul | v | hɔːl | kéo, chở | Trucks haul stone from the hills. | Xe tải chở đá từ trên đồi. | a long haul flight
tumble | v | ˈtʌmbl | ngã nhào, tụt mạnh | The boxes could tumble off the shelf. | Mấy cái hộp có thể rơi khỏi kệ. | tumble down
crush | v | krʌʃ | nghiền, đè bẹp | Crush the garlic with a knife. | Đập dập tỏi bằng dao. | crush into powder
bounce | v | baʊns | nảy lên | The ball did not bounce very high. | Quả bóng không nảy cao lắm. | bounce back
conceal | v | kənˈsiːl | che giấu | He tried to conceal his surprise. | Anh ấy cố giấu vẻ ngạc nhiên. | conceal from
disguise | n | dɪˈskaɪz | sự cải trang | The actor wore a clever disguise. | Diễn viên cải trang rất khéo. | a blessing in disguise
`],
  ["suy-nghi", "Suy nghĩ và giao tiếp", "Nói, viết, hiểu, quyết định.", `
seem | v | siːm | dường như | You seem tired today. | Hôm nay trông bạn có vẻ mệt. | seem to be
question | n | ˈkwestʃn | câu hỏi | May I ask a question? | Tôi hỏi một câu được không? | ask a question
information | n | ˌɪnfərˈmeɪʃn | thông tin | You can find more information online. | Bạn có thể tìm thêm thông tin trên mạng. | useful information
word | n | wɜːrd | từ, lời | I do not know this word. | Tôi không biết từ này. | in other words
believe | v | bɪˈliːv | tin | I believe she is telling the truth. | Tôi tin cô ấy đang nói thật. | believe in
speak | v | spiːk | nói | Do you speak Japanese? | Bạn có nói tiếng Nhật không? | speak to someone
remember | v | rɪˈmembər | nhớ | Remember to lock the door. | Nhớ khóa cửa. | as far as I remember
letter | n | ˈletər | lá thư; chữ cái | I received a letter from the bank. | Tôi nhận được một lá thư từ ngân hàng. | cover letter
language | n | ˈlæŋɡwɪdʒ | ngôn ngữ | She speaks more than one language. | Cô ấy nói được hơn một ngôn ngữ. | a foreign language
note | n | noʊt | ghi chú | I left a note on your desk. | Tôi để lại một ghi chú trên bàn bạn. | take notes
agree | v | əˈɡriː | đồng ý | I agree with your idea. | Tôi đồng ý với ý kiến của bạn. | agree with someone
decision | n | dɪˈsɪʒn | quyết định | We must make a decision today. | Hôm nay chúng ta phải quyết định. | make a decision
describe | v | dɪˈskraɪb | mô tả | Can you describe the lost bag? | Bạn mô tả chiếc túi bị mất được không? | describe a picture
please | adv | pliːz | làm ơn, vui lòng | Please close the door quietly. | Vui lòng đóng cửa nhẹ nhàng. | yes, please
realize | v | ˈriːəlaɪz | nhận ra | I did not realize the store was closed. | Tôi không nhận ra cửa hàng đã đóng. | realize a mistake
choice | n | tʃɔɪs | sự lựa chọn | You have a choice of soup or salad. | Bạn được chọn súp hoặc xa-lát. | make a choice
suppose | v | səˈpoʊz | cho là, đoán | I suppose you are right. | Tôi cho là bạn đúng. | be supposed to
wonder | v | ˈwʌndər | tự hỏi | I wonder why the train is late. | Tôi tự hỏi vì sao tàu trễ. | no wonder
argue | v | ˈɑːrɡju | tranh luận, cãi nhau | They argue about money all the time. | Họ cãi nhau về tiền suốt. | argue with
prove | v | pruːv | chứng minh | Can you prove that you paid? | Bạn chứng minh được là đã trả tiền không? | prove wrong
discussion | n | dɪˈskʌʃn | cuộc thảo luận | We had a long discussion about the design. | Chúng tôi thảo luận rất lâu về thiết kế. | group discussion
card | n | kɑːrd | thẻ; thiệp | She sent me a birthday card. | Cô ấy gửi tôi thiệp sinh nhật. | credit card
associate | v | əˈsoʊsieɪt | liên tưởng, gắn với | I associate this song with my childhood. | Bài hát này gợi tôi nhớ tuổi thơ. | associate with
option | n | ˈɑːpʃn | lựa chọn | Taking the train is another option. | Đi tàu là một lựa chọn khác. | have no option
assume | v | əˈsuːm | cho rằng, giả định | I assume you have met before. | Tôi cho là hai người đã gặp nhau. | assume responsibility
argument | n | ˈɑːrɡjəmənt | cuộc tranh cãi; lập luận | They had an argument about parking. | Họ cãi nhau về chỗ đỗ xe. | a strong argument
guess | v | ɡes | đoán | Can you guess my age? | Bạn đoán được tuổi tôi không? | make a guess
imagine | v | ɪˈmædʒɪn | tưởng tượng | Can you imagine life without phones? | Bạn tưởng tượng được cuộc sống không điện thoại không? | just imagine
post | v | poʊst | đăng, dán | Please post the notice on the door. | Vui lòng dán thông báo lên cửa. | post office
define | v | dɪˈfaɪn | định nghĩa | How would you define success? | Bạn định nghĩa thành công thế nào? | clearly define
conclusion | n | kənˈkluːʒn | kết luận | The report ends with a short conclusion. | Báo cáo kết thúc bằng một kết luận ngắn. | in conclusion
debate | n | dɪˈbeɪt | cuộc tranh luận | There was a debate about the new law. | Đã có tranh luận về luật mới. | open to debate
admit | v | ədˈmɪt | thừa nhận; cho vào | He had to admit that he was wrong. | Anh ấy phải thừa nhận mình sai. | admit a mistake
text | n | tekst | văn bản; tin nhắn | Send me a text when you arrive. | Nhắn tin cho tôi khi bạn đến. | text message
context | n | ˈkɑːntekst | ngữ cảnh | You can guess the word from the context. | Bạn đoán được từ đó qua ngữ cảnh. | in this context
observe | v | əbˈzɜːrv | quan sát | New staff will observe a class first. | Nhân viên mới sẽ dự quan sát một lớp trước. | observe carefully
sentence | n | ˈsentəns | câu | Read the first sentence aloud. | Đọc to câu đầu tiên. | complete the sentence
truth | n | truːθ | sự thật | She always tells the truth. | Cô ấy luôn nói sự thật. | tell the truth
intend | v | ɪnˈtend | dự định | We intend to open a second store. | Chúng tôi dự định mở cửa hàng thứ hai. | intend to
warn | v | wɔːrn | cảnh báo | Signs warn drivers about the sharp turn. | Biển báo cảnh báo tài xế về khúc cua gấp. | warn someone about
introduction | n | ˌɪntrəˈdʌkʃn | lời giới thiệu | The book has a short introduction. | Cuốn sách có lời giới thiệu ngắn. | letter of introduction
solve | v | sɑːlv | giải quyết | We need to solve this problem quickly. | Chúng ta cần giải quyết vấn đề này nhanh. | solve a problem
speaker | n | ˈspiːkər | diễn giả; loa | The next speaker is from Brazil. | Diễn giả tiếp theo đến từ Brazil. | guest speaker
expression | n | ɪkˈspreʃn | cách diễn đạt; vẻ mặt | This expression is very common in English. | Cách nói này rất phổ biến trong tiếng Anh. | facial expression
secret | n | ˈsiːkrɪt | bí mật | Can you keep a secret? | Bạn giữ được bí mật không? | keep a secret
topic | n | ˈtɑːpɪk | chủ đề | What is the topic of your talk? | Chủ đề bài nói của bạn là gì? | a hot topic
consideration | n | kənˌsɪdəˈreɪʃn | sự cân nhắc | After careful consideration, we chose the blue one. | Sau khi cân nhắc kỹ, chúng tôi chọn cái màu xanh. | take into consideration
conclude | v | kənˈkluːd | kết luận, kết thúc | I would like to conclude with a story. | Tôi xin kết thúc bằng một câu chuyện. | conclude that
deny | v | dɪˈnaɪ | phủ nhận | He did not deny the report. | Anh ấy không phủ nhận tin đó. | deny access
ignore | v | ɪɡˈnɔːr | phớt lờ | Do not ignore this warning. | Đừng phớt lờ cảnh báo này. | ignore the rules
belief | n | bɪˈliːf | niềm tin | It is my belief that hard work pays. | Tôi tin rằng chăm chỉ sẽ được đền đáp. | a common belief
description | n | dɪˈskrɪpʃn | sự mô tả | The job description is on our Web site. | Bản mô tả công việc có trên trang web. | job description
perspective | n | pərˈspektɪv | góc nhìn | Travel gives you a new perspective. | Du lịch cho bạn góc nhìn mới. | from my perspective
concentrate | v | ˈkɑːnsəntreɪt | tập trung | I cannot concentrate with this noise. | Ồn thế này tôi không tập trung được. | concentrate on
judgment | n | ˈdʒʌdʒmənt | sự phán đoán | I trust your judgment. | Tôi tin vào phán đoán của bạn. | make a judgment
definition | n | ˌdefəˈnɪʃn | định nghĩa | Look up the definition in a dictionary. | Tra định nghĩa trong từ điển. | by definition
notion | n | ˈnoʊʃn | khái niệm, ý niệm | I have no notion of how it works. | Tôi không có khái niệm nó hoạt động thế nào. | a common notion
selection | n | sɪˈlekʃn | sự lựa chọn | The shop has a good selection of cheese. | Cửa hàng có nhiều loại phô mai để chọn. | a wide selection of
shout | v | ʃaʊt | la hét | Please do not shout in the library. | Xin đừng la to trong thư viện. | shout at
tone | n | toʊn | giọng điệu | I did not like the tone of his e-mail. | Tôi không thích giọng điệu trong email của anh ấy. | tone of voice
reject | v | rɪˈdʒekt | từ chối, bác bỏ | The bank may reject your application. | Ngân hàng có thể từ chối đơn của bạn. | reject an offer
remark | n | rɪˈmɑːrk | lời nhận xét | He made a kind remark about my work. | Anh ấy có lời nhận xét tốt về công việc của tôi. | make a remark
intention | n | ɪnˈtentʃn | ý định | She has no intention of selling the house. | Cô ấy không có ý định bán nhà. | good intention
urge | v | ɜːrdʒ | thúc giục | We urge drivers to slow down. | Chúng tôi kêu gọi tài xế giảm tốc độ. | urge someone to
phrase | n | freɪz | cụm từ | Learn one new phrase every day. | Mỗi ngày học một cụm từ mới. | a useful phrase
communicate | v | kəˈmjuːnɪkeɪt | giao tiếp | We communicate by e-mail. | Chúng tôi liên lạc qua email. | communicate with
illustrate | v | ˈɪləstreɪt | minh họa | This story will illustrate my point. | Câu chuyện này sẽ minh họa ý của tôi. | illustrate a book
imply | v | ɪmˈplaɪ | ngụ ý | Low prices do not always imply low quality. | Giá thấp không phải lúc nào cũng ngụ ý chất lượng kém. | imply that
assumption | n | əˈsʌmpʃn | giả định | The plan is based on a wrong assumption. | Kế hoạch dựa trên một giả định sai. | make an assumption
observation | n | ˌɑːbzərˈveɪʃn | sự quan sát | He is in the hospital for observation. | Anh ấy nằm viện để theo dõi. | make an observation
concentration | n | ˌkɑːnsənˈtreɪʃn | sự tập trung | This work requires concentration. | Công việc này cần tập trung. | lose concentration
distinguish | v | dɪˈstɪŋɡwɪʃ | phân biệt | It is hard to distinguish the twins. | Khó mà phân biệt cặp song sinh. | distinguish between
excuse | n | ɪkˈskjuːs | lý do, lời bào chữa | He had no excuse for being late. | Anh ấy không có lý do gì để đến muộn. | excuse me
silence | n | ˈsaɪləns | sự im lặng | We ate in silence. | Chúng tôi ăn trong im lặng. | in silence
spell | v | spel | đánh vần | How do you spell your last name? | Họ của bạn đánh vần thế nào? | spell check
interpretation | n | ɪnˌtɜːrprəˈteɪʃn | sự diễn giải | There is more than one interpretation of the poem. | Bài thơ có hơn một cách hiểu. | open to interpretation
representation | n | ˌreprɪzenˈteɪʃn | sự đại diện, sự thể hiện | The map is a simple representation of the city. | Bản đồ là hình ảnh đơn giản của thành phố. | legal representation
emphasis | n | ˈemfəsɪs | sự nhấn mạnh | The course puts emphasis on speaking. | Khóa học chú trọng kỹ năng nói. | place emphasis on
trace | v | treɪs | truy tìm, lần theo | We can trace your package online. | Chúng tôi có thể tra kiện hàng của bạn trên mạng. | without a trace
perceive | v | pərˈsiːv | nhận thức, cảm nhận | Customers perceive the brand as modern. | Khách hàng cảm nhận thương hiệu này hiện đại. | perceive as
justify | v | ˈdʒʌstɪfaɪ | biện minh, chứng minh là đúng | How can you justify the high price? | Bạn lý giải thế nào về giá cao? | justify a decision
scream | v | skriːm | la hét, thét | I heard someone scream outside. | Tôi nghe ai đó thét bên ngoài. | scream for help
symbol | n | ˈsɪmbl | biểu tượng | The dove is a symbol of peace. | Bồ câu là biểu tượng của hòa bình. | a symbol of
interpret | v | ɪnˈtɜːrprɪt | diễn giải; phiên dịch | How do you interpret this chart? | Bạn hiểu biểu đồ này thế nào? | interpret data
cite | v | saɪt | trích dẫn | Please cite your sources. | Vui lòng trích dẫn nguồn. | cite an example
criticize | v | ˈkrɪtɪsaɪz | chỉ trích | It is easy to criticize others. | Chỉ trích người khác thì dễ. | criticize someone for
characterize | v | ˈkerəktəraɪz | mô tả đặc điểm | Critics characterize his style as simple. | Giới phê bình mô tả phong cách của ông là giản dị. | be characterized by
specify | v | ˈspesɪfaɪ | nêu rõ | Please specify the size you need. | Vui lòng nêu rõ cỡ bạn cần. | specify a time
dialog | n | ˈdaɪəlɔːɡ | đoạn đối thoại | Listen to the dialog twice. | Nghe đoạn đối thoại hai lần. | a short dialog
correspond | v | ˌkɔːrəˈspɑːnd | tương ứng; trao đổi thư từ | The numbers correspond to rooms on the map. | Các con số tương ứng với phòng trên bản đồ. | correspond to
awareness | n | əˈwernəs | nhận thức | The event raises awareness of clean water. | Sự kiện nâng cao nhận thức về nước sạch. | raise awareness
announcement | n | əˈnaʊnsmənt | thông báo | Listen for the announcement at the gate. | Lắng nghe thông báo ở cổng. | make an announcement
silent | adj | ˈsaɪlənt | im lặng | Set your phone to silent mode. | Để điện thoại ở chế độ im lặng. | remain silent
gesture | n | ˈdʒestʃər | cử chỉ | Sending flowers was a kind gesture. | Gửi hoa là một cử chỉ tử tế. | a friendly gesture
imagination | n | ɪˌmædʒəˈneɪʃn | trí tưởng tượng | Children have a lively imagination. | Trẻ em có trí tưởng tượng phong phú. | use your imagination
disagree | v | ˌdɪsəˈɡriː | không đồng ý | I disagree with the last point. | Tôi không đồng ý với điểm cuối. | disagree with
insight | n | ˈɪnsaɪt | sự hiểu biết sâu | The survey gave us insight into our customers. | Khảo sát giúp chúng tôi hiểu sâu về khách hàng. | insight into
chat | v | tʃæt | trò chuyện | We often chat over lunch. | Chúng tôi hay trò chuyện lúc ăn trưa. | chat with
indication | n | ˌɪndəˈkeɪʃn | dấu hiệu | There is no indication of damage. | Không có dấu hiệu hư hỏng. | a clear indication
whisper | v | ˈwɪspər | thì thầm | Please whisper in the reading room. | Vui lòng nói khẽ trong phòng đọc. | in a whisper
bias | n | ˈbaɪəs | sự thiên vị | The judges must show no bias. | Giám khảo không được thiên vị. | a bias against
stamp | n | stæmp | con tem; con dấu | This letter needs a stamp. | Lá thư này cần dán tem. | postage stamp
confusion | n | kənˈfjuːʒn | sự nhầm lẫn | The new signs caused some confusion. | Biển báo mới gây ra chút nhầm lẫn. | avoid confusion
logic | n | ˈlɑːdʒɪk | lô-gic | I do not follow the logic of your plan. | Tôi không hiểu lô-gic trong kế hoạch của bạn. | the logic of
controversial | adj | ˌkɑːntrəˈvɜːrsiəl | gây tranh cãi | The new design is controversial. | Thiết kế mới gây tranh cãi. | a controversial issue
hint | n | hɪnt | gợi ý | Give me a hint, please. | Cho tôi một gợi ý đi. | a useful hint
reckon | v | ˈrekən | nghĩ là, tính | I reckon it will take two hours. | Tôi nghĩ sẽ mất hai tiếng. | reckon with
summarize | v | ˈsʌməraɪz | tóm tắt | Please summarize the main points. | Vui lòng tóm tắt các ý chính. | to summarize
swear | v | swer | thề; chửi thề | I swear I locked the door. | Tôi thề là tôi đã khóa cửa. | swear an oath
listener | n | ˈlɪsənər | người nghe | A listener called the radio station. | Một thính giả gọi đến đài phát thanh. | a good listener
faithfully | adv | ˈfeɪθfli | trung thành; trân trọng (cuối thư) | He faithfully followed the recipe. | Anh ấy làm theo đúng công thức. | Yours faithfully
hello | n | həˈloʊ | lời chào | Say hello to your parents for me. | Cho tôi gửi lời chào bố mẹ bạn. | say hello
accent | n | ˈæksent | giọng (vùng miền) | She speaks with a French accent. | Cô ấy nói giọng Pháp. | a strong accent
logical | adj | ˈlɑːdʒɪkl | hợp lô-gic | That is a logical explanation. | Đó là lời giải thích hợp lý. | a logical choice
enclose | v | ɪnˈkloʊz | gửi kèm | Please enclose a copy of your receipt. | Vui lòng gửi kèm bản sao hóa đơn. | enclose with
infer | v | ɪnˈfɜːr | suy ra | What can you infer from the letter? | Bạn suy ra được gì từ lá thư? | infer from
clue | n | kluː | manh mối | The police found an important clue. | Cảnh sát tìm được manh mối quan trọng. | not have a clue
contradict | v | ˌkɑːntrəˈdɪkt | mâu thuẫn, cãi lại | The two reports contradict each other. | Hai báo cáo mâu thuẫn nhau. | contradict oneself
inference | n | ˈɪnfərəns | sự suy luận | It is an inference, not a fact. | Đó là suy luận, không phải sự thật. | draw an inference
underline | v | ˈʌndərlaɪn | gạch chân; nhấn mạnh | Underline the key words. | Gạch chân các từ khóa. | underline the importance
rewrite | v | riˈraɪt | viết lại | I had to rewrite the letter. | Tôi phải viết lại lá thư. | rewrite a report
contradiction | n | ˌkɑːntrəˈdɪkʃn | sự mâu thuẫn | There is a contradiction in his story. | Câu chuyện của anh ấy có mâu thuẫn. | in contradiction to
prediction | n | priˈdɪkʃn | lời dự đoán | My prediction is that sales will rise. | Tôi dự đoán doanh số sẽ tăng. | make a prediction
correction | n | kəˈrekʃn | sự sửa chữa | Please make this correction on page two. | Vui lòng sửa chỗ này ở trang hai. | make a correction
omit | v | oʊˈmɪt | bỏ sót, lược bỏ | Do not omit any details. | Đừng bỏ sót chi tiết nào. | omit from
forum | n | ˈfɔːrəm | diễn đàn | Post your question on our online forum. | Đăng câu hỏi lên diễn đàn của chúng tôi. | an online forum
instruct | v | ɪnˈstrʌkt | chỉ dẫn | The guide will instruct you on safety. | Người hướng dẫn sẽ chỉ dẫn bạn về an toàn. | instruct someone to
overview | n | ˈoʊvərvjuː | cái nhìn tổng quan | She gave an overview of the project. | Cô ấy trình bày tổng quan dự án. | a brief overview
sender | n | ˈsendər | người gửi | The package was returned to the sender. | Gói hàng được trả lại người gửi. | return to sender
distract | v | dɪˈstrækt | làm xao nhãng | Phones distract drivers. | Điện thoại làm tài xế xao nhãng. | distract from
mislead | v | ˌmɪˈsliːd | gây hiểu lầm | The ad may mislead customers. | Quảng cáo có thể làm khách hiểu lầm. | mislead the public
postcard | n | ˈpoʊstkɑːrd | bưu thiếp | Send me a postcard from Rome. | Gửi cho tôi một bưu thiếp từ Rome nhé. | a picture postcard
revision | n | rɪˈvɪʒn | sự sửa đổi | The plan needs some revision. | Kế hoạch cần sửa đôi chỗ. | under revision
assurance | n | əˈʃʊrəns | sự đảm bảo | He gave his assurance that the work would be done. | Anh ấy cam đoan công việc sẽ xong. | quality assurance
translation | n | trænzˈleɪʃn | bản dịch | The translation will be ready tomorrow. | Bản dịch sẽ xong vào ngày mai. | an English translation
opt | v | ɑːpt | chọn | Most guests opt for the buffet. | Phần lớn khách chọn tiệc tự chọn. | opt for
rumor | n | ˈruːmər | tin đồn | There is a rumor that the store will close. | Có tin đồn cửa hàng sẽ đóng cửa. | spread a rumor
messenger | n | ˈmesəndʒər | người đưa tin | A messenger delivered the documents. | Người đưa tin đã giao tài liệu. | by messenger
verbal | adj | ˈvɜːrbl | bằng lời nói | We had only a verbal agreement. | Chúng tôi chỉ có thỏa thuận miệng. | verbal skills
plausible | adj | ˈplɔːzɪbl | hợp lý, đáng tin | His story sounds plausible. | Câu chuyện của anh ấy nghe hợp lý. | a plausible reason
descriptive | adj | dɪˈskrɪptɪv | mang tính mô tả | Give the file a descriptive name. | Đặt cho tệp một cái tên có tính mô tả. | descriptive writing
translator | n | ˈtrænzleɪtər | dịch giả | The translator speaks four languages. | Người phiên dịch nói được bốn thứ tiếng. | a professional translator
convey | v | kənˈveɪ | truyền đạt | Please convey my thanks to the team. | Vui lòng chuyển lời cảm ơn của tôi đến nhóm. | convey a message
disagreement | n | ˌdɪsəˈɡriːmənt | sự bất đồng | They settled their disagreement quickly. | Họ nhanh chóng giải quyết bất đồng. | a disagreement over
paraphrase | v | ˈperəfreɪz | diễn đạt lại | Try to paraphrase the sentence. | Thử diễn đạt lại câu này. | paraphrase a text
postal | adj | ˈpoʊstl | thuộc bưu chính | Write your postal code here. | Ghi mã bưu chính của bạn vào đây. | postal service
bye | n | baɪ | lời tạm biệt | She said bye and left. | Cô ấy chào tạm biệt rồi đi. | say bye
distraction | n | dɪˈstrækʃn | sự xao nhãng | I work better without distraction. | Tôi làm việc tốt hơn khi không bị xao nhãng. | a welcome distraction
farewell | n | ˌferˈwel | lời chia tay | We held a farewell party for Tom. | Chúng tôi tổ chức tiệc chia tay Tom. | say farewell
signify | v | ˈsɪɡnɪfaɪ | biểu thị | Red lines signify danger. | Vạch đỏ biểu thị nguy hiểm. | signify that
advisable | adj | ədˈvaɪzəbl | nên làm | It is advisable to book early. | Nên đặt chỗ sớm. | advisable to
fluent | adj | ˈfluːənt | lưu loát | She is fluent in Korean. | Cô ấy nói tiếng Hàn lưu loát. | fluent in
honestly | adv | ˈɑːnəstli | thành thật | Honestly, I did not like the film. | Thật lòng thì tôi không thích bộ phim. | speak honestly
compliment | n | ˈkɑːmplɪmənt | lời khen | He paid her a compliment on her cooking. | Anh ấy khen cô ấy nấu ăn ngon. | pay a compliment
gossip | n | ˈɡɑːsɪp | chuyện phiếm | I do not listen to office gossip. | Tôi không nghe chuyện phiếm ở văn phòng. | office gossip
interpreter | n | ɪnˈtɜːrprətər | phiên dịch viên | The interpreter sat beside the guest. | Phiên dịch viên ngồi cạnh khách. | a court interpreter
reconsider | v | ˌriːkənˈsɪdər | xem xét lại | We ask you to reconsider your decision. | Chúng tôi mong bạn xem xét lại quyết định. | reconsider an offer
factual | adj | ˈfæktʃuəl | dựa trên sự thật | The report has several factual errors. | Báo cáo có vài lỗi sai sự thật. | factual information
assert | v | əˈsɜːrt | khẳng định | They assert that the product is safe. | Họ khẳng định sản phẩm an toàn. | assert that
blank | adj | blæŋk | trống, để trắng | Leave this line blank. | Để trống dòng này. | a blank page
bracket | n | ˈbrækɪt | dấu ngoặc; khung (mức) | The answer is in the bracket. | Câu trả lời ở trong ngoặc. | age bracket
publicly | adv | ˈpʌblɪkli | công khai | The company publicly apologized. | Công ty đã công khai xin lỗi. | publicly available
deem | v | diːm | cho là, coi là | The hotel may deem the booking canceled. | Khách sạn có thể coi như đơn đặt đã hủy. | deem necessary
controversy | n | ˈkɑːntrəvɜːrsi | sự tranh cãi | The new statue caused controversy. | Bức tượng mới gây tranh cãi. | a heated controversy
pledge | v | pledʒ | cam kết | Many firms pledge money to the hospital. | Nhiều công ty cam kết góp tiền cho bệnh viện. | pledge to
rational | adj | ˈræʃnəl | hợp lý, lý trí | There must be a rational explanation. | Hẳn phải có lời giải thích hợp lý. | a rational choice
dictate | v | ˈdɪkteɪt | đọc cho viết; quyết định | The weather will dictate our plans. | Thời tiết sẽ quyết định kế hoạch của chúng ta. | dictate a letter
explicit | adj | ɪkˈsplɪsɪt | rõ ràng, dứt khoát | He gave explicit instructions. | Anh ấy chỉ dẫn rõ ràng. | explicit permission
observer | n | əbˈzɜːrvər | người quan sát | An observer counted the votes. | Một quan sát viên đếm phiếu. | an independent observer
grasp | v | ɡræsp | nắm bắt, hiểu | It took me a while to grasp the idea. | Tôi mất một lúc mới hiểu ý tưởng. | a firm grasp of
implicit | adj | ɪmˈplɪsɪt | ngầm | There was an implicit promise in his words. | Lời anh ấy có một lời hứa ngầm. | implicit in
justification | n | ˌdʒʌstɪfəˈkeɪʃn | lý do chính đáng | There is no justification for the delay. | Không có lý do chính đáng cho sự chậm trễ. | a justification for
privately | adv | ˈpraɪvətli | một cách riêng tư | Can we speak privately? | Ta nói chuyện riêng được không? | privately owned
boast | v | boʊst | khoe; tự hào có | He likes to boast about his car. | Anh ấy thích khoe xe. | boast about
speculation | n | ˌspekjəˈleɪʃn | sự đồn đoán; đầu cơ | There is speculation about a new store. | Có đồn đoán về một cửa hàng mới. | pure speculation
objection | n | əbˈdʒekʃn | sự phản đối | I have no objection to the plan. | Tôi không phản đối kế hoạch. | raise an objection
oral | adj | ˈɔːrəl | bằng miệng | The exam has an oral part. | Bài thi có phần vấn đáp. | an oral agreement
spokesman | n | ˈspoʊksmən | người phát ngôn | A spokesman said the airport would reopen soon. | Người phát ngôn nói sân bay sẽ sớm mở lại. | a police spokesman
presume | v | priˈzuːm | cho là | I presume you have read the contract. | Tôi cho là bạn đã đọc hợp đồng. | presume that
pronounce | v | prəˈnaʊns | phát âm | How do you pronounce this word? | Từ này phát âm thế nào? | pronounce correctly
rejection | n | rɪˈdʒekʃn | sự từ chối | He got a letter of rejection. | Anh ấy nhận thư từ chối. | a rejection letter
selective | adj | sɪˈlektɪv | có chọn lọc | The school is very selective. | Trường tuyển chọn rất kỹ. | selective about
conviction | n | kənˈvɪkʃn | niềm tin chắc chắn; sự kết án | She spoke with conviction. | Cô ấy nói với niềm tin chắc chắn. | a strong conviction
condemn | v | kənˈdem | lên án | Leaders condemn the attack. | Các lãnh đạo lên án vụ tấn công. | strongly condemn
distort | v | dɪˈstɔːrt | bóp méo | The glass can distort the image. | Tấm kính có thể làm méo hình. | distort the facts
stance | n | stæns | lập trường | The mayor has a clear stance on parking. | Thị trưởng có lập trường rõ về việc đỗ xe. | take a stance
concede | v | kənˈsiːd | thừa nhận, nhượng bộ | I concede that you are right. | Tôi thừa nhận bạn đúng. | concede defeat
subjective | adj | səbˈdʒektɪv | chủ quan | Taste is subjective. | Khẩu vị là chuyện chủ quan. | a subjective opinion
vague | adj | veɪɡ | mơ hồ | His answer was vague. | Câu trả lời của anh ấy mơ hồ. | a vague idea
contemplate | v | ˈkɑːntəmpleɪt | suy ngẫm, dự tính | He began to contemplate a new career. | Anh ấy bắt đầu nghĩ đến nghề mới. | contemplate doing something
refusal | n | rɪˈfjuːzl | sự từ chối | His refusal surprised us. | Lời từ chối của anh ấy làm chúng tôi bất ngờ. | a flat refusal
contend | v | kənˈtend | tranh cãi; đối phó | Drivers must contend with heavy traffic. | Tài xế phải đối phó với đường đông. | contend with
exaggerate | v | ɪɡˈzædʒəreɪt | phóng đại | Do not exaggerate your experience. | Đừng phóng đại kinh nghiệm của bạn. | exaggerate the problem
rationale | n | ˌræʃəˈnæl | lý do, cơ sở | She explained the rationale for the change. | Cô ấy giải thích lý do thay đổi. | the rationale behind
dot | n | dɑːt | dấu chấm | The red dot shows where you are. | Chấm đỏ cho biết bạn đang ở đâu. | on the dot
underestimate | v | ˌʌndərˈestɪmeɪt | đánh giá thấp | Do not underestimate the cost. | Đừng đánh giá thấp chi phí. | underestimate the time
openly | adv | ˈoʊpənli | công khai, cởi mở | We talked openly about the problem. | Chúng tôi nói chuyện cởi mở về vấn đề. | speak openly
constructive | adj | kənˈstrʌktɪv | mang tính xây dựng | She gave me constructive advice. | Cô ấy cho tôi lời khuyên mang tính xây dựng. | constructive criticism
clarity | n | ˈklerɪti | sự rõ ràng | She writes with great clarity. | Cô ấy viết rất rõ ràng. | for clarity
reportedly | adv | rɪˈpɔːrtədli | theo tin cho biết | The house was reportedly sold for a million dollars. | Theo tin cho biết ngôi nhà bán được một triệu đô la. | reportedly planning
`],
  ["thay-doi", "Thay đổi và quá trình", "Bắt đầu, phát triển, kết thúc.", `
begin | v | bɪˈɡɪn | bắt đầu | The concert will begin at eight. | Buổi hòa nhạc sẽ bắt đầu lúc tám giờ. | begin with
happen | v | ˈhæpən | xảy ra | Accidents can happen anywhere. | Tai nạn có thể xảy ra ở bất cứ đâu. | happen to
lose | v | luːz | mất; thua | Try not to lose your key. | Cố đừng làm mất chìa khóa. | lose weight
grow | v | ɡroʊ | lớn lên; trồng | Tomatoes grow well in warm weather. | Cà chua phát triển tốt khi trời ấm. | grow up
develop | v | dɪˈveləp | phát triển | They want to develop a new product. | Họ muốn phát triển một sản phẩm mới. | develop a plan
remain | v | rɪˈmeɪn | vẫn còn, giữ nguyên | Please remain in your seats. | Vui lòng ngồi yên tại chỗ. | remain open
appear | v | əˈpɪr | xuất hiện | Your name will appear on the screen. | Tên bạn sẽ hiện trên màn hình. | appear to be
rise | v | raɪz | tăng, mọc lên | Prices usually rise in summer. | Giá thường tăng vào mùa hè. | give rise to
exist | v | ɪɡˈzɪst | tồn tại | Does life exist on other planets? | Có sự sống trên hành tinh khác không? | no longer exist
finish | v | ˈfɪnɪʃ | hoàn thành, kết thúc | I must finish this report today. | Tôi phải xong báo cáo này hôm nay. | finish doing something
affect | v | əˈfekt | ảnh hưởng đến | The strike will affect many flights. | Cuộc đình công sẽ ảnh hưởng nhiều chuyến bay. | badly affect
fail | v | feɪl | thất bại; không làm được | The engine may fail in cold weather. | Động cơ có thể hỏng khi trời lạnh. | fail to do something
tend | v | tend | có xu hướng | Prices tend to fall in winter. | Giá có xu hướng giảm vào mùa đông. | tend to
extend | v | ɪkˈstend | kéo dài, gia hạn | Can we extend our stay by one night? | Chúng tôi ở thêm một đêm được không? | extend a deadline
progress | n | ˈprɑːɡrəs | tiến bộ, tiến triển | We are making good progress. | Chúng tôi đang tiến triển tốt. | make progress
improvement | n | ɪmˈpruːvmənt | sự cải thiện | There has been an improvement in sales. | Doanh số đã cải thiện. | room for improvement
failure | n | ˈfeɪljər | sự thất bại, hỏng hóc | A power failure stopped the trains. | Sự cố mất điện làm tàu dừng chạy. | power failure
vary | v | ˈveri | thay đổi, khác nhau | Prices vary from store to store. | Giá khác nhau tùy cửa hàng. | vary widely
cycle | n | ˈsaɪkl | chu kỳ | The machine finishes one cycle in an hour. | Máy xong một chu kỳ trong một giờ. | business cycle
destroy | v | dɪˈstrɔɪ | phá hủy | Fire can destroy a forest in hours. | Lửa có thể thiêu rụi khu rừng trong vài giờ. | completely destroy
succeed | v | səkˈsiːd | thành công | You need patience to succeed. | Bạn cần kiên nhẫn để thành công. | succeed in
arise | v | əˈraɪz | nảy sinh | Call me if any problems arise. | Gọi cho tôi nếu có vấn đề nảy sinh. | arise from
disappear | v | ˌdɪsəˈpɪr | biến mất | The stars disappear in the morning. | Buổi sáng các ngôi sao biến mất. | disappear from
reduction | n | rɪˈdʌkʃn | sự giảm | There is a price reduction on all shoes. | Mọi loại giày đều giảm giá. | a price reduction
phase | n | feɪz | giai đoạn | The first phase of the project is complete. | Giai đoạn đầu của dự án đã xong. | the final phase
expose | v | ɪkˈspoʊz | phơi bày, tiếp xúc | Do not expose the film to light. | Đừng để phim tiếp xúc với ánh sáng. | expose to
existence | n | ɪɡˈzɪstəns | sự tồn tại | I did not know of the existence of this shop. | Tôi không biết có cửa hàng này. | come into existence
encounter | v | ɪnˈkaʊntər | gặp phải | You may encounter some delays. | Bạn có thể gặp vài sự chậm trễ. | encounter a problem
abandon | v | əˈbændən | bỏ, từ bỏ | They had to abandon the car in the snow. | Họ phải bỏ lại xe trong tuyết. | abandon a plan
variation | n | ˌveriˈeɪʃn | sự biến đổi | There is little variation in temperature here. | Ở đây nhiệt độ ít thay đổi. | price variation
eliminate | v | ɪˈlɪmɪneɪt | loại bỏ | The new system will eliminate paper forms. | Hệ thống mới sẽ loại bỏ mẫu giấy. | eliminate waste
transform | v | trænˈsfɔːrm | biến đổi | Paint can transform a room. | Sơn có thể làm căn phòng khác hẳn. | transform into
transition | n | trænˈzɪʃn | sự chuyển tiếp | The transition to the new system was smooth. | Việc chuyển sang hệ thống mới diễn ra suôn sẻ. | a smooth transition
sustain | v | səˈsteɪn | duy trì | It is hard to sustain this speed. | Khó mà duy trì tốc độ này. | sustain growth
formation | n | fɔːrˈmeɪʃn | sự hình thành | The formation of ice made the road dangerous. | Băng hình thành làm đường nguy hiểm. | formation of
ruin | v | ˈruːɪn | làm hỏng | The rain may ruin our picnic. | Mưa có thể làm hỏng buổi dã ngoại. | in ruins
tendency | n | ˈtendənsi | xu hướng | He has a tendency to talk too much. | Anh ấy có xu hướng nói quá nhiều. | a tendency to
evolution | n | ˌevəˈluːʃn | sự tiến hóa, phát triển | The museum shows the evolution of the telephone. | Bảo tàng cho thấy sự phát triển của điện thoại. | the theory of evolution
dramatically | adv | drəˈmætɪkli | đáng kể, đột ngột | Prices rose dramatically last year. | Năm ngoái giá tăng vọt. | change dramatically
strengthen | v | ˈstreŋθən | củng cố, tăng cường | These exercises strengthen your back. | Những bài tập này giúp lưng khỏe hơn. | strengthen ties
undergo | v | ˌʌndərˈɡoʊ | trải qua | The building will undergo repairs. | Tòa nhà sẽ được sửa chữa. | undergo surgery
trigger | v | ˈtrɪɡər | kích hoạt, gây ra | Smoke will trigger the alarm. | Khói sẽ kích hoạt chuông báo. | trigger a reaction
destruction | n | dɪˈstrʌkʃn | sự phá hủy | The flood caused great destruction. | Trận lụt gây tàn phá lớn. | the destruction of
adjustment | n | əˈdʒʌstmənt | sự điều chỉnh | The chair needs a small adjustment. | Cái ghế cần chỉnh một chút. | make an adjustment
suspend | v | səˈspend | tạm ngừng; treo | The airline will suspend flights to the island. | Hãng sẽ tạm ngừng bay đến đảo. | suspend an account
fade | v | feɪd | phai, mờ dần | The colors will fade in the sun. | Màu sẽ phai dưới nắng. | fade away
accumulate | v | əˈkjuːmjəleɪt | tích lũy | Dust can accumulate under the bed. | Bụi có thể tích tụ dưới gầm giường. | accumulate points
impact | n | ˈɪmpækt | tác động | The campaign had a big impact on sales. | Chiến dịch tác động lớn đến doanh số. | an impact on
maximize | v | ˈmæksəmaɪz | tối đa hóa | Mirrors help to maximize light in the room. | Gương giúp căn phòng sáng tối đa. | maximize profits
minimize | v | ˈmɪnɪmaɪz | giảm thiểu | We try to minimize waste. | Chúng tôi cố giảm thiểu rác thải. | minimize the risk
closure | n | ˈkloʊʒər | sự đóng cửa | The road closure will last a week. | Việc đóng đường kéo dài một tuần. | road closure
completion | n | kəmˈpliːʃn | sự hoàn thành | The bridge is near completion. | Cây cầu sắp hoàn thành. | on completion of
soar | v | sɔːr | tăng vọt; bay vút | Prices soar before the holidays. | Giá tăng vọt trước kỳ nghỉ lễ. | soar to
elevate | v | ˈeləveɪt | nâng lên | Elevate your foot to reduce the pain. | Kê cao chân để giảm đau. | elevate to
simplify | v | ˈsɪmplɪfaɪ | đơn giản hóa | The new form will simplify the process. | Mẫu đơn mới sẽ đơn giản hóa quy trình. | simplify a task
modification | n | ˌmɑːdɪfəˈkeɪʃn | sự sửa đổi | The design needs a small modification. | Thiết kế cần sửa một chút. | make a modification
occurrence | n | əˈkɜːrəns | sự việc xảy ra | Snow is a rare occurrence here. | Ở đây tuyết hiếm khi rơi. | a common occurrence
shorten | v | ʃɔːrtn | rút ngắn | Can you shorten these trousers? | Bạn cắt ngắn chiếc quần này được không? | shorten a report
disrupt | v | dɪsˈrʌpt | làm gián đoạn | The strike will disrupt train service. | Cuộc đình công sẽ làm gián đoạn tàu hỏa. | disrupt a meeting
inflate | v | ɪnˈfleɪt | bơm căng; thổi phồng | You need to inflate the tires. | Bạn cần bơm lốp xe. | inflate prices
revolutionize | v | ˌrevəˈluːʃnaɪz | cách mạng hóa | The invention will revolutionize farming. | Phát minh sẽ làm thay đổi hẳn nghề nông. | revolutionize the industry
underway | adj | ˌʌndərˈweɪ | đang diễn ra | Work on the new line is underway. | Tuyến mới đang được thi công. | get underway
devastate | v | ˈdevəsteɪt | tàn phá | A fire could devastate the whole forest. | Một đám cháy có thể tàn phá cả khu rừng. | be devastated by
broaden | v | ˈbrɔːdən | mở rộng | Travel can broaden your mind. | Du lịch giúp mở mang đầu óc. | broaden your experience
drastically | adv | ˈdræstɪkli | mạnh mẽ, triệt để | Prices were drastically reduced. | Giá đã giảm mạnh. | change drastically
accelerate | v | əkˈseləreɪt | tăng tốc | The new road will accelerate growth in the area. | Con đường mới sẽ đẩy nhanh phát triển khu vực. | accelerate the process
accumulation | n | əˌkjuːmjəˈleɪʃn | sự tích tụ | The accumulation of dust can damage the machine. | Bụi tích tụ có thể làm hỏng máy. | an accumulation of
conversion | n | kənˈvɜːrʒn | sự chuyển đổi | The conversion of the barn took a year. | Việc cải tạo nhà kho mất một năm. | currency conversion
continuity | n | ˌkɑːntəˈnuːəti | sự liên tục | Keeping the same staff gives continuity. | Giữ nguyên nhân viên giúp công việc liên tục. | business continuity
shrink | v | ʃrɪŋk | co lại, thu nhỏ | Wool may shrink in hot water. | Len có thể co lại trong nước nóng. | shrink in size
undermine | v | ˌʌndərˈmaɪn | làm suy yếu | Rumors can undermine trust. | Tin đồn có thể làm mất lòng tin. | undermine confidence
surge | n | sɜːrdʒ | sự tăng vọt | There was a surge in demand for fans. | Nhu cầu mua quạt tăng vọt. | a surge in
emergence | n | ɪˈmɜːrdʒns | sự xuất hiện, nổi lên | The emergence of online shops changed the street. | Sự xuất hiện của cửa hàng trực tuyến thay đổi con phố. | the emergence of
weaken | v | ˈwiːkən | làm yếu đi | Water can weaken the wood. | Nước có thể làm gỗ yếu đi. | weaken the economy
diminish | v | dɪˈmɪnɪʃ | giảm bớt | The pain will diminish in a few days. | Cơn đau sẽ giảm trong vài ngày. | diminish over time
induce | v | ɪnˈduːs | gây ra, thuyết phục | Nothing could induce him to sell. | Không gì có thể khiến ông ấy bán. | induce sleep
render | v | ˈrendər | làm cho; trình bày | The storm may render the road unsafe. | Cơn bão có thể làm con đường mất an toàn. | render a service
adoption | n | əˈdɑːpʃn | sự áp dụng; nhận nuôi | The adoption of the new system took months. | Việc áp dụng hệ thống mới mất nhiều tháng. | the adoption of
plunge | v | plʌndʒ | lao xuống, giảm mạnh | Prices could plunge after the holidays. | Giá có thể giảm mạnh sau kỳ nghỉ. | plunge into
revive | v | rɪˈvaɪv | hồi sinh | They want to revive the old market. | Họ muốn làm sống lại khu chợ cũ. | revive interest
momentum | n | moʊˈmentəm | đà, động lực | The campaign is gaining momentum. | Chiến dịch đang lấy đà. | gain momentum
widen | v | ˈwaɪdən | mở rộng | The city will widen this road. | Thành phố sẽ mở rộng con đường này. | widen the gap
transformation | n | ˌtrænsfərˈmeɪʃn | sự biến đổi | The transformation of the port took ten years. | Việc lột xác bến cảng mất mười năm. | a complete transformation
unchanged | adj | ˌʌnˈtʃeɪndʒd | không thay đổi | The price remains unchanged. | Giá vẫn không đổi. | virtually unchanged
cease | v | siːs | chấm dứt | The company will cease production in June. | Công ty sẽ ngừng sản xuất vào tháng 6. | cease to exist
thrive | v | θraɪv | phát triển mạnh | These plants thrive in the shade. | Những cây này phát triển tốt trong bóng râm. | thrive on
progressive | adj | prəˈɡresɪv | tiến bộ, tăng dần | The town has a progressive school. | Thị trấn có một ngôi trường tiến bộ. | progressive ideas
halt | v | hɔːlt | dừng lại | Heavy snow may halt all trains. | Tuyết dày có thể làm mọi chuyến tàu dừng. | come to a halt
revolutionary | adj | ˌrevəˈluːʃneri | mang tính cách mạng | The phone had a revolutionary design. | Chiếc điện thoại có thiết kế mang tính cách mạng. | a revolutionary idea
refine | v | rɪˈfaɪn | tinh chỉnh, tinh lọc | We need to refine the design. | Chúng ta cần tinh chỉnh thiết kế. | refine a process
stabilize | v | ˈsteɪbɪlaɪz | ổn định | Prices should stabilize next year. | Năm sau giá sẽ ổn định. | stabilize prices
static | adj | ˈstætɪk | tĩnh, không đổi | Prices have been static for months. | Giá giữ nguyên nhiều tháng nay. | remain static
persist | v | pərˈsɪst | kéo dài, kiên trì | See a doctor if the pain should persist. | Hãy đi khám nếu cơn đau kéo dài. | persist in
spur | v | spɜːr | thúc đẩy | Lower prices may spur demand. | Giá thấp hơn có thể thúc đẩy nhu cầu. | on the spur of the moment
spark | v | spɑːrk | châm ngòi, khơi dậy | The film may spark an interest in history. | Bộ phim có thể khơi dậy hứng thú với lịch sử. | spark a debate
worsen | v | ˈwɜːrsən | trở nên tệ hơn | The weather may worsen tonight. | Tối nay thời tiết có thể xấu hơn. | worsen the situation
flourish | v | ˈflɜːrɪʃ | phát triển rực rỡ | Small shops flourish in this street. | Các cửa hàng nhỏ phát đạt trên phố này. | continue to flourish
enlarge | v | ɪnˈlɑːrdʒ | phóng to, mở rộng | Can you enlarge this photo? | Bạn phóng to ảnh này được không? | enlarge an image
salvage | v | ˈsælvɪdʒ | cứu vớt | They tried to salvage the old furniture. | Họ cố cứu lại đồ nội thất cũ. | salvage a deal
regain | v | riˈɡeɪn | lấy lại | She will soon regain her strength. | Cô ấy sẽ sớm lấy lại sức. | regain control
`],
  ["tinh-chat", "Tính chất", "Tính từ tả người, vật và sự việc.", `
big | adj | bɪɡ | to, lớn | They live in a big house. | Họ sống trong một ngôi nhà lớn. | a big problem
bad | adj | bæd | xấu, tệ | The weather was bad all week. | Thời tiết xấu suốt cả tuần. | bad news
able | adj | ˈeɪbl | có thể, có khả năng | Will you be able to come on Friday? | Thứ Sáu bạn có đến được không? | be able to
low | adj | loʊ | thấp | Prices are low at this time of year. | Vào thời điểm này trong năm giá thấp. | low price
possible | adj | ˈpɑːsɪbl | có thể | Please reply as soon as possible. | Vui lòng trả lời sớm nhất có thể. | if possible
hard | adj | hɑːrd | khó; cứng | This puzzle is too hard for me. | Câu đố này quá khó với tôi. | hard work
real | adj | ˈriːəl | thật | Is this bag made of real leather? | Túi này làm bằng da thật không? | in real life
clear | adj | klɪr | rõ ràng; trong | The instructions are very clear. | Hướng dẫn rất rõ ràng. | make it clear
color | n | ˈkʌlər | màu sắc | What color is your car? | Xe bạn màu gì? | bright color
general | adj | ˈdʒenərəl | chung, tổng quát | The book gives a general idea of the topic. | Cuốn sách cho ý niệm chung về chủ đề. | in general
black | adj | blæk | màu đen | He wore a black suit. | Anh ấy mặc bộ vest đen. | black coffee
short | adj | ʃɔːrt | ngắn | We took a short break. | Chúng tôi nghỉ một chút. | a short time
major | adj | ˈmeɪdʒər | chính, lớn | The storm caused major damage. | Cơn bão gây thiệt hại lớn. | a major change
special | adj | ˈspeʃl | đặc biệt | Today's special dish is fish soup. | Món đặc biệt hôm nay là súp cá. | special offer
main | adj | meɪn | chính | Please use the main entrance. | Vui lòng dùng lối vào chính. | main reason
strong | adj | strɔːŋ | mạnh, khỏe | The wind is very strong today. | Hôm nay gió rất mạnh. | a strong team
particular | adj | pərˈtɪkjələr | cụ thể, đặc biệt | Is there a particular color you want? | Bạn có muốn màu cụ thể nào không? | in particular
true | adj | truː | đúng, thật | Is it true that you are leaving? | Bạn sắp đi, có thật không? | come true
white | adj | waɪt | màu trắng | The walls are painted white. | Tường được sơn trắng. | white paper
nice | adj | naɪs | đẹp, dễ chịu | What a nice garden you have! | Khu vườn của bạn đẹp quá! | have a nice day
round | adj | raʊnd | tròn | They sat at a round table. | Họ ngồi quanh một chiếc bàn tròn. | round trip
common | adj | ˈkɑːmən | phổ biến, chung | Colds are common in winter. | Cảm lạnh phổ biến vào mùa đông. | have in common
wrong | adj | rɔːŋ | sai | I took the wrong bus. | Tôi đi nhầm xe buýt. | something wrong
similar | adj | ˈsɪmɪlər | tương tự | Our houses are very similar. | Nhà chúng tôi rất giống nhau. | similar to
poor | adj | pʊr | nghèo; kém | The phone signal is poor here. | Tín hiệu điện thoại ở đây kém. | poor quality
pretty | adj | ˈprɪti | xinh, đẹp | She wore a pretty blue dress. | Cô ấy mặc chiếc váy xanh xinh xắn. | pretty good
simple | adj | ˈsɪmpl | đơn giản | The recipe is quick and simple. | Công thức nhanh và đơn giản. | simple question
significant | adj | sɪɡˈnɪfɪkənt | đáng kể, quan trọng | There was a significant rise in sales. | Doanh số tăng đáng kể. | a significant change
wide | adj | waɪd | rộng | The river is very wide here. | Ở đây con sông rất rộng. | a wide range
specific | adj | spəˈsɪfɪk | cụ thể | Could you be more specific? | Bạn nói cụ thể hơn được không? | specific details
beautiful | adj | ˈbjuːtɪfl | đẹp | The hotel has a beautiful garden. | Khách sạn có khu vườn đẹp. | beautiful weather
serious | adj | ˈsɪriəs | nghiêm trọng, nghiêm túc | It is not a serious problem. | Đó không phải vấn đề nghiêm trọng. | a serious illness
red | adj | red | màu đỏ | The light turned red. | Đèn chuyển sang đỏ. | red wine
deep | adj | diːp | sâu | The lake is deep and cold. | Hồ sâu và lạnh. | take a deep breath
normal | adj | ˈnɔːrml | bình thường | It is normal to feel nervous. | Lo lắng là chuyện bình thường. | as normal
blue | adj | bluː | màu xanh dương | The sky is clear and blue. | Bầu trời trong và xanh. | dark blue
huge | adj | hjuːdʒ | khổng lồ | They have a huge garden. | Họ có khu vườn khổng lồ. | a huge success
successful | adj | səkˈsesfl | thành công | The event was very successful. | Sự kiện rất thành công. | a successful business
unclear | adj | ˌʌnˈklɪr | không rõ | The last sentence is unclear. | Câu cuối không rõ nghĩa. | unclear instructions
separate | adj | ˈsepərət | riêng biệt | We would like separate bills, please. | Chúng tôi muốn tính tiền riêng. | separate rooms
basic | adj | ˈbeɪsɪk | cơ bản | You need basic computer skills. | Bạn cần kỹ năng máy tính cơ bản. | basic needs
useful | adj | ˈjuːsfl | hữu ích | This map is very useful. | Tấm bản đồ này rất hữu ích. | useful advice
dark | adj | dɑːrk | tối | It gets dark early in winter. | Mùa đông trời tối sớm. | after dark
green | adj | ɡriːn | màu xanh lá | The hills are green in spring. | Mùa xuân các ngọn đồi xanh mướt. | green tea
original | adj | əˈrɪdʒɪnəl | gốc, ban đầu | Please bring the original receipt. | Vui lòng mang hóa đơn gốc. | the original plan
shape | n | ʃeɪp | hình dạng | The cake is in the shape of a heart. | Chiếc bánh có hình trái tim. | in good shape
safe | adj | seɪf | an toàn | Is it safe to swim here? | Bơi ở đây có an toàn không? | a safe place
primary | adj | ˈpraɪmeri | chính, chủ yếu | Safety is our primary concern. | An toàn là mối quan tâm chính của chúng tôi. | primary school
wonderful | adj | ˈwʌndərfl | tuyệt vời | We had a wonderful time. | Chúng tôi đã có khoảng thời gian tuyệt vời. | a wonderful view
flat | adj | flæt | phẳng | The box has a flat bottom. | Cái hộp có đáy phẳng. | flat screen
fair | adj | fer | công bằng | I think the price is fair. | Tôi nghĩ giá này hợp lý. | trade fair
perfect | adj | ˈpɜːrfəkt | hoàn hảo | The weather is perfect for a picnic. | Thời tiết hoàn hảo để đi dã ngoại. | a perfect day
chief | adj | tʃiːf | chính, đứng đầu | Rice is the chief crop here. | Lúa là cây trồng chính ở đây. | chief executive
excellent | adj | ˈeksələnt | xuất sắc | The food was excellent. | Đồ ăn rất tuyệt. | excellent service
critical | adj | ˈkrɪtɪkl | quan trọng; chỉ trích | The next two weeks are critical. | Hai tuần tới rất quan trọng. | critical thinking
essential | adj | ɪˈsenʃl | thiết yếu | Water is essential for life. | Nước thiết yếu cho sự sống. | essential for
powerful | adj | ˈpaʊərfl | mạnh mẽ | This is a very powerful engine. | Đây là động cơ rất mạnh. | a powerful computer
obvious | adj | ˈɑːbviəs | hiển nhiên | The answer is obvious. | Câu trả lời quá rõ ràng. | for obvious reasons
broad | adj | brɔːd | rộng | She has broad experience in sales. | Cô ấy có kinh nghiệm rộng về bán hàng. | a broad range
actual | adj | ˈæktʃuəl | thực tế | The actual cost was much higher. | Chi phí thực tế cao hơn nhiều. | in actual fact
strange | adj | streɪndʒ | lạ, kỳ lạ | I had a strange dream last night. | Đêm qua tôi mơ một giấc mơ lạ. | a strange noise
impossible | adj | ɪmˈpɑːsɪbl | không thể | It is impossible to park here. | Không thể đỗ xe ở đây. | almost impossible
danger | n | ˈdeɪndʒər | sự nguy hiểm | The sign warns of danger. | Tấm biển cảnh báo nguy hiểm. | in danger
tough | adj | tʌf | khó khăn; dai | It was a tough decision. | Đó là một quyết định khó khăn. | a tough question
proper | adj | ˈprɑːpər | đúng cách, phù hợp | Wear proper shoes for hiking. | Mang giày phù hợp khi đi bộ đường dài. | proper care
secure | adj | sɪˈkjʊr | an toàn, chắc chắn | Keep your password in a secure place. | Cất mật khẩu ở nơi an toàn. | a secure job
typical | adj | ˈtɪpɪkl | điển hình | On a typical day, we serve two hundred meals. | Ngày bình thường chúng tôi phục vụ hai trăm suất ăn. | typical of
appearance | n | əˈpɪrəns | vẻ ngoài; sự xuất hiện | The hotel changed the appearance of its lobby. | Khách sạn đã thay đổi diện mạo sảnh. | physical appearance
odd | adj | ɑːd | kỳ lạ; lẻ | There was an odd smell in the car. | Trong xe có mùi lạ. | odd numbers
practical | adj | ˈpræktɪkl | thực tế, thiết thực | She gave us practical advice. | Cô ấy cho chúng tôi lời khuyên thiết thực. | practical experience
lovely | adj | ˈlʌvli | đáng yêu, đẹp | What a lovely view! | Khung cảnh đẹp quá! | a lovely day
soft | adj | sɔːft | mềm; nhẹ | The pillow is very soft. | Chiếc gối rất mềm. | soft drink
conservative | adj | kənˈsɜːrvətɪv | bảo thủ, thận trọng | This is a conservative estimate. | Đây là ước tính thận trọng. | conservative views
tiny | adj | ˈtaɪni | bé xíu | They live in a tiny apartment. | Họ sống trong căn hộ bé xíu. | a tiny bit
terrible | adj | ˈterɪbl | khủng khiếp, tồi tệ | The traffic was terrible this morning. | Sáng nay giao thông thật kinh khủng. | a terrible mistake
ordinary | adj | ˈɔːrdɪneri | bình thường | It was just an ordinary day. | Đó chỉ là một ngày bình thường. | ordinary people
ideal | adj | aɪˈdiːəl | lý tưởng | The room is ideal for small groups. | Căn phòng lý tưởng cho nhóm nhỏ. | ideal for
thin | adj | θɪn | mỏng; gầy | Cut the meat into thin slices. | Thái thịt thành lát mỏng. | a thin layer
unable | adj | ˌʌˈneɪbl | không thể | I am unable to attend the meeting. | Tôi không thể dự cuộc họp. | be unable to
enormous | adj | ɪˈnɔːrməs | to lớn, khổng lồ | They built an enormous stadium. | Họ xây một sân vận động khổng lồ. | an enormous amount
stable | adj | ˈsteɪbl | ổn định | Prices have been stable this year. | Năm nay giá cả ổn định. | a stable job
vast | adj | væst | rộng lớn | The desert is vast and empty. | Sa mạc rộng lớn và trống vắng. | a vast area
yellow | adj | ˈjeloʊ | màu vàng | Follow the yellow line on the floor. | Đi theo vạch vàng trên sàn. | bright yellow
prime | adj | praɪm | chính, tốt nhất | The shop is in a prime location. | Cửa hàng nằm ở vị trí đắc địa. | prime minister
sharp | adj | ʃɑːrp | sắc, nhọn; đột ngột | Use a sharp knife to cut the tomatoes. | Dùng dao sắc để cắt cà chua. | a sharp increase
gray | adj | ɡreɪ | màu xám | He has short gray hair. | Ông ấy có mái tóc ngắn màu xám. | a gray sky
extreme | adj | ɪkˈstriːm | cực đoan, tột độ | Avoid going out in extreme heat. | Tránh ra ngoài khi trời cực nóng. | extreme weather
unusual | adj | ˌʌˈnjuːʒuəl | khác thường | It is unusual to see snow in May. | Thấy tuyết vào tháng 5 là chuyện lạ. | nothing unusual
fundamental | adj | ˌfʌndəˈmentl | cơ bản, nền tảng | There is a fundamental difference between them. | Giữa chúng có sự khác biệt cơ bản. | fundamental rights
brown | adj | braʊn | màu nâu | She has brown eyes. | Cô ấy có đôi mắt nâu. | dark brown
beauty | n | ˈbjuːti | vẻ đẹp | The island is known for its beauty. | Hòn đảo nổi tiếng vì vẻ đẹp. | natural beauty
massive | adj | ˈmæsɪv | đồ sộ, khổng lồ | A massive tree fell across the road. | Một cái cây khổng lồ đổ ngang đường. | a massive crowd
consistent | adj | kənˈsɪstənt | nhất quán, đều đặn | Her work is always consistent. | Công việc của cô ấy luôn ổn định. | consistent with
plain | adj | pleɪn | trơn, đơn giản | She wore a plain white shirt. | Cô ấy mặc áo trắng trơn. | plain English
dramatic | adj | drəˈmætɪk | ấn tượng, đột ngột | There was a dramatic fall in prices. | Giá giảm đột ngột. | a dramatic change
crucial | adj | ˈkruːʃl | cực kỳ quan trọng | Timing is crucial in cooking. | Canh thời gian rất quan trọng khi nấu ăn. | a crucial role
minor | adj | ˈmaɪnər | nhỏ, không nghiêm trọng | He made only one minor mistake. | Anh ấy chỉ mắc một lỗi nhỏ. | minor changes
thick | adj | θɪk | dày, đặc | He was wearing a thick sweater. | Anh ấy mặc áo len dày. | thick fog
smart | adj | smɑːrt | thông minh; lịch sự | That was a smart choice. | Đó là lựa chọn thông minh. | smart phone
unknown | adj | ˌʌnˈnoʊn | chưa biết | The cause of the fire is unknown. | Nguyên nhân vụ cháy chưa rõ. | for unknown reasons
ease | n | iːz | sự dễ dàng | He passed the test with ease. | Anh ấy đỗ bài thi một cách dễ dàng. | at ease
tight | adj | taɪt | chật; chặt | These shoes are too tight. | Đôi giày này chật quá. | a tight schedule
secondary | adj | ˈsekənderi | phụ, thứ yếu | Price is a secondary concern. | Giá là mối quan tâm thứ yếu. | secondary school
grand | adj | ɡrænd | lớn, hoành tráng | The hotel has a grand staircase. | Khách sạn có cầu thang hoành tráng. | grand opening
false | adj | fɔːls | sai, giả | Is this statement true or false? | Câu này đúng hay sai? | false alarm
vital | adj | ˈvaɪtl | sống còn, thiết yếu | Good sleep is vital for health. | Ngủ ngon thiết yếu cho sức khỏe. | a vital part
apparent | adj | əˈperənt | rõ ràng | The mistake was apparent to everyone. | Ai cũng thấy rõ sai sót. | for no apparent reason
loose | adj | luːs | lỏng, rộng | One of the screws is loose. | Một con ốc bị lỏng. | loose change
remarkable | adj | rɪˈmɑːrkəbl | đáng chú ý, phi thường | She has made remarkable progress. | Cô ấy tiến bộ vượt bậc. | a remarkable story
extraordinary | adj | ɪkˈstrɔːrdɪneri | phi thường | He has an extraordinary memory. | Anh ấy có trí nhớ phi thường. | an extraordinary meeting
brilliant | adj | ˈbrɪljənt | xuất sắc; rực rỡ | That is a brilliant idea! | Đó là ý tưởng tuyệt vời! | brilliant colors
awful | adj | ˈɔːfl | tồi tệ | The weather was awful last week. | Tuần trước thời tiết thật tệ. | an awful smell
giant | adj | ˈdʒaɪənt | khổng lồ | A giant screen stands in the square. | Một màn hình khổng lồ đặt ở quảng trường. | a giant step
pink | adj | pɪŋk | màu hồng | She painted the room pink. | Cô ấy sơn phòng màu hồng. | pink flowers
smooth | adj | smuːð | mịn, êm | We had a smooth flight. | Chúng tôi có chuyến bay êm ái. | smooth skin
radical | adj | ˈrædɪkl | triệt để, cấp tiến | The company needs radical change. | Công ty cần thay đổi triệt để. | a radical idea
loud | adj | laʊd | to, ồn | The music is too loud. | Nhạc to quá. | a loud noise
dirty | adj | ˈdɜːrti | bẩn | Put your dirty clothes in the basket. | Bỏ quần áo bẩn vào giỏ. | dirty dishes
pure | adj | pjʊr | tinh khiết | This shirt is pure cotton. | Áo này là cotton nguyên chất. | pure water
conventional | adj | kənˈventʃnəl | thông thường, truyền thống | They still use a conventional oven. | Họ vẫn dùng lò nướng thông thường. | conventional methods
rough | adj | rʌf | gồ ghề; phỏng chừng | This is only a rough estimate. | Đây chỉ là ước tính sơ bộ. | a rough road
absolute | adj | ˈæbsəluːt | tuyệt đối | The meeting was an absolute waste of time. | Cuộc họp hoàn toàn phí thời gian. | absolute minimum
visible | adj | ˈvɪzɪbl | có thể nhìn thấy | The mountain is visible from our room. | Từ phòng chúng tôi thấy được ngọn núi. | clearly visible
acceptable | adj | əkˈseptəbl | chấp nhận được | A short delay is acceptable. | Chậm một chút thì chấp nhận được. | perfectly acceptable
fantastic | adj | fænˈtæstɪk | tuyệt vời | You did a fantastic job. | Bạn làm rất tuyệt. | a fantastic view
fancy | adj | ˈfænsi | sang trọng, cầu kỳ | They had dinner at a fancy restaurant. | Họ ăn tối ở nhà hàng sang trọng. | fancy dress
intense | adj | ɪnˈtens | dữ dội, mãnh liệt | The heat was intense. | Cái nóng thật dữ dội. | intense pressure
distinct | adj | dɪˈstɪŋkt | khác biệt, rõ rệt | The two teas have distinct flavors. | Hai loại trà có hương vị khác biệt. | distinct from
golden | adj | ˈɡoʊldən | vàng óng; quý giá | Bake the bread until it is golden brown. | Nướng bánh đến khi vàng nâu. | a golden opportunity
horrible | adj | ˈhɔːrɪbl | kinh khủng | The soup tasted horrible. | Món súp có vị kinh khủng. | a horrible mistake
pale | adj | peɪl | nhạt; xanh xao | You look pale; are you all right? | Trông bạn xanh xao, bạn ổn chứ? | pale blue
weird | adj | wɪrd | kỳ quặc | My computer is making a weird sound. | Máy tính của tôi phát ra tiếng kỳ quặc. | a weird dream
ugly | adj | ˈʌɡli | xấu xí | They removed the ugly signs. | Họ dỡ bỏ những tấm biển xấu xí. | an ugly building
oval | adj | ˈoʊvl | hình bầu dục | They bought an oval table. | Họ mua chiếc bàn hình bầu dục. | an oval shape
superior | adj | səˈpɪriər | tốt hơn, cao cấp | This wood is superior to plastic. | Loại gỗ này tốt hơn nhựa. | superior quality
favorable | adj | ˈfeɪvərəbl | thuận lợi, tốt | The hotel received favorable reviews. | Khách sạn nhận được đánh giá tốt. | favorable terms
evident | adj | ˈevɪdənt | rõ ràng, hiển nhiên | It was evident that she was tired. | Rõ ràng cô ấy đã mệt. | clearly evident
desirable | adj | dɪˈzaɪrəbl | đáng mong muốn | Experience is desirable but not necessary. | Có kinh nghiệm thì tốt nhưng không bắt buộc. | highly desirable
realistic | adj | ˌriːəˈlɪstɪk | thực tế | Set a realistic goal. | Đặt mục tiêu thực tế. | a realistic price
reliability | n | rɪˌlaɪəˈbɪlɪti | độ tin cậy | The car is known for its reliability. | Chiếc xe nổi tiếng bền bỉ. | product reliability
colorful | adj | ˈkʌlərfl | nhiều màu sắc | The market is full of colorful fruit. | Khu chợ đầy trái cây nhiều màu. | a colorful dress
neat | adj | niːt | gọn gàng | Her desk is always neat. | Bàn của cô ấy luôn gọn gàng. | neat and clean
poorly | adv | ˈpʊrli | kém | The event was poorly organized. | Sự kiện được tổ chức kém. | poorly paid
satisfactory | adj | ˌsætəˈsfæktəri | đạt yêu cầu | The test results were satisfactory. | Kết quả kiểm tra đạt yêu cầu. | a satisfactory answer
unnecessary | adj | ˌʌnˈnesəseri | không cần thiết | Avoid unnecessary travel in the storm. | Tránh đi lại không cần thiết khi có bão. | an unnecessary expense
exotic | adj | ɪɡˈzɑːtɪk | kỳ lạ, từ xứ lạ | The market sells exotic fruit. | Chợ bán trái cây lạ. | an exotic island
stripe | n | straɪp | sọc, vằn | The shirt has a blue stripe. | Chiếc áo có một sọc xanh. | a white stripe
delicate | adj | ˈdelɪkət | mỏng manh, tinh tế | Wash delicate clothes by hand. | Giặt tay quần áo mỏng. | a delicate matter
tremendous | adj | trəˈmendəs | to lớn, tuyệt vời | There was tremendous interest in the job. | Có rất nhiều người quan tâm đến công việc. | a tremendous success
imperative | adj | ɪmˈperətɪv | cấp thiết | It is imperative that you arrive on time. | Bạn nhất thiết phải đến đúng giờ. | absolutely imperative
unused | adj | ˌʌˈnjuːzd | chưa dùng | Return any unused tickets. | Hãy trả lại vé chưa dùng. | unused space
deluxe | adj | dɪˈlʌks | cao cấp | We upgraded to a deluxe room. | Chúng tôi nâng lên phòng cao cấp. | a deluxe model
dull | adj | dʌl | buồn tẻ; mờ | The lecture was long and dull. | Bài giảng dài và buồn tẻ. | a dull day
prestigious | adj | preˈstiːdʒəs | danh giá | She won a prestigious award. | Cô ấy giành một giải thưởng danh giá. | a prestigious university
superb | adj | suˈpɜːrb | tuyệt hảo | The view from the top is superb. | Khung cảnh từ trên đỉnh thật tuyệt. | a superb meal
terrific | adj | təˈrɪfɪk | tuyệt vời | You did a terrific job. | Bạn làm rất tuyệt. | a terrific idea
unreliable | adj | ˌʌnrəˈlaɪəbl | không đáng tin cậy | The bus service is unreliable at night. | Xe buýt ban đêm không đáng tin cậy. | an unreliable source
optimal | adj | ˈɑːptɪml | tối ưu | Store the wine at the optimal temperature. | Bảo quản rượu ở nhiệt độ tối ưu. | optimal conditions
robust | adj | roʊˈbʌst | mạnh mẽ, chắc chắn | The table is simple but robust. | Chiếc bàn đơn giản nhưng chắc chắn. | robust growth
nasty | adj | ˈnæsti | khó chịu, tồi tệ | There was a nasty smell in the hall. | Trong hành lang có mùi khó chịu. | a nasty surprise
obscure | adj | əbˈskjʊr | ít người biết, khó hiểu | He collects obscure old films. | Anh ấy sưu tầm phim cũ ít người biết. | an obscure reference
tangible | adj | ˈtændʒɪbl | hữu hình, rõ rệt | The training brought tangible results. | Khóa đào tạo mang lại kết quả rõ rệt. | tangible assets
optimum | adj | ˈɑːptɪməm | tối ưu | Keep the soil at the optimum temperature. | Giữ đất ở nhiệt độ tối ưu. | the optimum level
tricky | adj | ˈtrɪki | khó, phức tạp | The last question was tricky. | Câu cuối hơi khó. | a tricky situation
straightforward | adj | ˌstreɪtˈfɔːrwərd | đơn giản, thẳng thắn | The process is quick and straightforward. | Quy trình nhanh và đơn giản. | a straightforward answer
fierce | adj | fɪrs | dữ dội, ác liệt | There is fierce competition for jobs. | Cạnh tranh việc làm rất gay gắt. | fierce competition
subtle | adj | ˈsʌtl | tinh tế, khó nhận ra | There is a subtle difference in taste. | Có sự khác biệt tinh tế về vị. | a subtle hint
super | adj | ˈsuːpər | tuyệt vời, siêu | We had a super time at the lake. | Chúng tôi đã rất vui ở hồ. | super fast
decent | adj | ˈdiːsənt | tử tế, khá tốt | We found a decent hotel near the station. | Chúng tôi tìm được khách sạn khá tốt gần ga. | a decent salary
consistency | n | kənˈsɪstənsi | sự nhất quán | Customers value consistency. | Khách hàng coi trọng sự nhất quán. | lack of consistency
harsh | adj | hɑːrʃ | khắc nghiệt | Winters are harsh in the north. | Mùa đông miền bắc khắc nghiệt. | harsh conditions
remarkably | adv | rɪˈmɑːrkəbli | đáng kinh ngạc | The house is remarkably quiet. | Ngôi nhà yên tĩnh lạ thường. | remarkably similar
simplicity | n | sɪmˈplɪsɪti | sự đơn giản | I like the simplicity of the design. | Tôi thích sự đơn giản của thiết kế. | for simplicity
spectacular | adj | spekˈtækjələr | ngoạn mục | The view was spectacular. | Khung cảnh thật ngoạn mục. | a spectacular show
notable | adj | ˈnoʊtəbl | đáng chú ý | The town has several notable buildings. | Thị trấn có vài tòa nhà đáng chú ý. | a notable exception
transparent | adj | trænˈsperənt | trong suốt; minh bạch | Keep the food in a transparent box. | Để thức ăn trong hộp trong suốt. | a transparent process
disastrous | adj | dɪˈzæstrəs | thảm khốc | The first show was disastrous. | Buổi diễn đầu thật thảm hại. | a disastrous mistake
slim | adj | slɪm | mỏng, thon thả | The new phone is very slim. | Chiếc điện thoại mới rất mỏng. | a slim chance
incorrect | adj | ˌɪnkəˈrekt | không đúng | The address on the box is incorrect. | Địa chỉ trên hộp không đúng. | an incorrect answer
sheer | adj | ʃɪr | hoàn toàn, tuyệt đối | We met by sheer luck. | Chúng tôi gặp nhau hoàn toàn nhờ may mắn. | the sheer size of
rigid | adj | ˈrɪdʒɪd | cứng nhắc | The schedule is too rigid. | Lịch trình quá cứng nhắc. | rigid rules
unfavorable | adj | ˌʌnˈfeɪvərəbl | bất lợi | The exchange rate is unfavorable now. | Tỷ giá lúc này bất lợi. | unfavorable weather
`],
  ["tu-noi", "Từ nối và mức độ", "Liên từ, trạng từ, đại từ hay gặp ở Part 5 và 6.", `
might | v | maɪt | có thể, có lẽ | It might rain this afternoon. | Chiều nay trời có thể mưa. | might be late
must | v | mʌst | phải | You must show your ticket at the gate. | Bạn phải trình vé ở cổng. | must be done
around | prep | əˈraʊnd | xung quanh; khoảng | We walked around the lake. | Chúng tôi đi bộ quanh hồ. | around here
every | adj | ˈevəri | mỗi, mọi | I walk to work every day. | Tôi đi bộ đi làm mỗi ngày. | every week
during | prep | ˈdʊrɪŋ | trong suốt (thời gian) | Please do not talk during the film. | Xin đừng nói chuyện trong lúc chiếu phim. | during the day
since | prep | sɪns | từ khi | He has worked here since 2015. | Anh ấy làm ở đây từ năm 2015. | since then
few | adj | fjuː | ít, vài | Only a few seats are left. | Chỉ còn vài chỗ ngồi. | a few days
however | adv | haʊˈevər | tuy nhiên | The room is small. However, it is very bright. | Căn phòng nhỏ. Tuy nhiên, nó rất sáng. | however hard
without | prep | wɪˈðaʊt | không có | I cannot work without coffee. | Tôi không thể làm việc nếu không có cà phê. | without a doubt
against | prep | əˈɡenst | chống lại; dựa vào | He put the ladder against the wall. | Anh ấy dựng cái thang vào tường. | against the law
though | conj | ðoʊ | mặc dù | Though it was late, the store was still open. | Mặc dù đã muộn, cửa hàng vẫn mở. | even though
yes | adv | jes | vâng, có | Yes, I would like some tea. | Vâng, tôi muốn một ít trà. | say yes
away | adv | əˈweɪ | xa; đi khỏi | The airport is ten kilometers away. | Sân bay cách đây mười ki-lô-mét. | go away
less | adv | les | ít hơn | This model costs less than the old one. | Mẫu này rẻ hơn mẫu cũ. | less than
until | conj | ˌʌnˈtɪl | cho đến khi | Wait here until I come back. | Đợi ở đây cho đến khi tôi quay lại. | until now
enough | adj | ɪˈnʌf | đủ | Do we have enough chairs for everyone? | Chúng ta có đủ ghế cho mọi người không? | enough time
whether | conj | ˈweðər | liệu có... hay không | Ask him whether he needs help. | Hỏi xem anh ấy có cần giúp không. | whether or not
quite | adv | kwaɪt | khá | The hotel is quite close to the airport. | Khách sạn khá gần sân bay. | quite a lot
although | conj | ɔːlˈðoʊ | mặc dù | Although he was tired, he kept working. | Mặc dù mệt, anh ấy vẫn làm tiếp. | although not
least | adv | liːst | ít nhất | The trip takes at least two hours. | Chuyến đi mất ít nhất hai giờ. | at least
actually | adv | ˈæktʃuəli | thật ra | The test was actually very easy. | Bài kiểm tra thật ra rất dễ. | not actually
rather | adv | ˈræðər | khá; thà | I would rather stay at home tonight. | Tối nay tôi thà ở nhà. | rather than
together | adv | təˈɡeðər | cùng nhau | We often have lunch together. | Chúng tôi thường ăn trưa cùng nhau. | work together
almost | adv | ˈɔːlmoʊst | gần như | The work is almost finished. | Công việc gần như đã xong. | almost always
whole | adj | hoʊl | toàn bộ | She read the whole book in one day. | Cô ấy đọc hết cả cuốn sách trong một ngày. | the whole time
anything | n | ˈeniθɪŋ | bất cứ điều gì | Do you need anything from the store? | Bạn có cần gì ở cửa hàng không? | anything else
probably | adv | ˈprɑːbəbli | có lẽ | She will probably arrive before noon. | Cô ấy có lẽ sẽ đến trước 12 giờ trưa. | most probably
nothing | n | ˈnʌθɪŋ | không có gì | There is nothing in the box. | Trong hộp không có gì. | nothing to do
several | adj | ˈsevərəl | một vài | Several people asked the same question. | Một vài người hỏi cùng một câu. | several times
either | adv | ˈiːðər | một trong hai; cũng không | You can pay either by cash or by card. | Bạn có thể trả bằng tiền mặt hoặc thẻ. | either way
among | prep | əˈmʌŋ | trong số, giữa | He is popular among his coworkers. | Anh ấy được đồng nghiệp yêu mến. | among others
further | adv | ˈfɜːrðər | thêm nữa; xa hơn | We need to discuss this further. | Chúng ta cần bàn thêm về việc này. | further information
perhaps | adv | pərˈhæps | có lẽ | Perhaps we should take a taxi. | Có lẽ chúng ta nên đi taxi. | perhaps not
everything | n | ˈevəriθɪŋ | mọi thứ | Everything is ready for the party. | Mọi thứ đã sẵn sàng cho bữa tiệc. | everything else
someone | n | ˈsʌmwʌn | ai đó | Someone left a bag on the bus. | Ai đó để quên túi trên xe buýt. | someone else
maybe | adv | ˈmeɪbi | có lẽ | Maybe the store is closed today. | Có lẽ hôm nay cửa hàng đóng cửa. | maybe later
else | adv | els | khác, nữa | Would you like something else? | Bạn muốn món khác không? | what else
therefore | adv | ˈðerfɔːr | vì vậy | It rained. Therefore, the game was canceled. | Trời mưa. Vì vậy trận đấu bị hủy. | and therefore
likely | adj | ˈlaɪkli | có khả năng | It is likely to snow tonight. | Tối nay có khả năng có tuyết. | most likely
instead | adv | ɪnˈsted | thay vào đó | Let's walk instead of taking the bus. | Mình đi bộ thay vì đi xe buýt nhé. | instead of
single | adj | ˈsɪŋɡl | đơn, duy nhất | I would like a single room, please. | Cho tôi một phòng đơn. | every single day
particularly | adv | pərˈtɪkjələrli | đặc biệt là | The soup is particularly good today. | Món súp hôm nay đặc biệt ngon. | not particularly
everyone | n | ˈevriwən | mọi người | Everyone enjoyed the trip. | Mọi người đều thích chuyến đi. | everyone else
myself | n | maɪˈself | chính tôi | I made this cake myself. | Tôi tự làm chiếc bánh này. | by myself
whatever | n | wəˈtevər | bất cứ cái gì | You can order whatever you like. | Bạn có thể gọi bất cứ món nào bạn thích. | whatever happens
various | adj | ˈveriəs | nhiều loại khác nhau | The shirt comes in various colors. | Chiếc áo có nhiều màu khác nhau. | for various reasons
thus | adv | ðʌs | do đó | The road was closed; thus, we were late. | Đường bị đóng, do đó chúng tôi đến trễ. | thus far
indeed | adv | ɪnˈdiːd | thực sự | Thank you very much indeed. | Thực sự cảm ơn bạn rất nhiều. | very good indeed
alone | adv | əˈloʊn | một mình | She prefers to travel alone. | Cô ấy thích đi du lịch một mình. | leave alone
anyone | n | ˈeniwʌn | bất cứ ai | Does anyone have a pen? | Có ai có bút không? | anyone else
despite | prep | dɪˈspaɪt | mặc dù | Despite the rain, many people came. | Mặc dù trời mưa, nhiều người vẫn đến. | despite the fact that
shall | v | ʃæl | sẽ, nên (đề nghị) | Shall we start the meeting? | Chúng ta bắt đầu họp nhé? | shall we
yourself | n | jɔːrˈself | chính bạn | Please help yourself to some coffee. | Mời bạn tự lấy cà phê. | by yourself
beyond | prep | biˈjɑːnd | vượt quá, bên kia | The village is just beyond that hill. | Ngôi làng ở ngay bên kia ngọn đồi. | beyond repair
except | prep | ɪkˈsept | ngoại trừ | The shop is open every day except Sunday. | Cửa hàng mở mỗi ngày trừ Chủ nhật. | except for
generally | adv | ˈdʒenərəli | nói chung, thường | The buses are generally on time. | Xe buýt thường đúng giờ. | generally speaking
obviously | adv | ˈɑːbviəsli | rõ ràng | He was obviously very tired. | Rõ ràng anh ấy rất mệt. | quite obviously
anyway | adv | ˈeniweɪ | dù sao | It was raining, but we went anyway. | Trời mưa nhưng dù sao chúng tôi vẫn đi. | thanks anyway
everybody | n | ˈevribədi | mọi người | Everybody is waiting for you. | Mọi người đang đợi bạn. | everybody else
mine | n | maɪn | của tôi | That umbrella is mine. | Chiếc ô đó là của tôi. | a friend of mine
nor | conj | nɔːr | cũng không | He neither called nor wrote. | Anh ấy không gọi cũng không viết. | neither nor
easily | adv | ˈiːzɪli | một cách dễ dàng | You can easily find a taxi here. | Ở đây bạn dễ dàng tìm được taxi. | easily available
somebody | n | ˈsʌmbədi | ai đó | Somebody is knocking on the door. | Có ai đó đang gõ cửa. | somebody else
suddenly | adv | ˈsʌdənli | đột nhiên | The lights suddenly went out. | Đèn đột nhiên tắt. | stop suddenly
unless | conj | ənˈles | trừ khi | We will be late unless we leave now. | Chúng ta sẽ trễ trừ khi đi ngay. | unless otherwise noted
none | n | nʌn | không ai, không cái nào | None of the shops were open. | Không cửa hàng nào mở cửa. | none of
otherwise | adv | ˈʌðərwaɪz | nếu không thì | Leave now; otherwise, you will miss the bus. | Đi ngay, nếu không bạn sẽ lỡ xe buýt. | unless otherwise stated
absolutely | adv | ˈæbsəluːtli | hoàn toàn | You are absolutely right. | Bạn hoàn toàn đúng. | absolutely free
nobody | n | ˈnoʊbɑːdi | không ai | Nobody answered the phone. | Không ai nghe điện thoại. | nobody else
overall | adv | ˌoʊvəˈrɔːl | nhìn chung | Overall, the trip was a success. | Nhìn chung chuyến đi thành công. | overall cost
entire | adj | ɪnˈtaɪər | toàn bộ | It rained for the entire weekend. | Trời mưa suốt cả cuối tuần. | the entire team
neither | adv | ˈniːðər | không cái nào (trong hai) | Neither answer is correct. | Cả hai câu trả lời đều sai. | neither nor
apparently | adv | əˈperəntli | nghe nói, có vẻ như | Apparently, the concert has been canceled. | Nghe nói buổi hòa nhạc đã bị hủy. | apparently not
mostly | adv | ˈmoʊstli | phần lớn | Our customers are mostly students. | Khách của chúng tôi phần lớn là sinh viên. | mostly cloudy
relatively | adv | ˈrelətɪvli | tương đối | The hotel is relatively cheap. | Khách sạn tương đối rẻ. | relatively small
hardly | adv | ˈhɑːrdli | hầu như không | I could hardly hear the speaker. | Tôi hầu như không nghe được diễn giả. | hardly ever
possibly | adv | ˈpɑːsɪbli | có thể | Could you possibly come earlier? | Bạn có thể đến sớm hơn được không? | quite possibly
whereas | conj | ˌwerˈæz | trong khi | He likes tea, whereas his wife likes coffee. | Anh ấy thích trà, trong khi vợ thích cà phê. | whereas others
totally | adv | ˈtoʊtli | hoàn toàn | I totally forgot about the party. | Tôi quên hẳn bữa tiệc. | totally different
moreover | adv | mɔːˈroʊvər | hơn nữa | The flat is cheap; moreover, it is near my office. | Căn hộ rẻ, hơn nữa lại gần chỗ tôi làm. | and moreover
basically | adv | ˈbeɪsɪkli | về cơ bản | The two phones are basically the same. | Hai chiếc điện thoại về cơ bản giống nhau. | basically correct
ought | v | ɔːt | nên | You ought to see a doctor. | Bạn nên đi khám bác sĩ. | ought to
necessarily | adv | ˌnesəˈserɪli | nhất thiết | Expensive does not necessarily mean better. | Đắt không nhất thiết là tốt hơn. | not necessarily
slowly | adv | ˈsloʊli | chậm rãi | Please speak more slowly. | Vui lòng nói chậm hơn. | drive slowly
strongly | adv | ˈstrɔːŋli | mạnh mẽ | I strongly recommend this book. | Tôi rất khuyên đọc cuốn sách này. | strongly agree
definitely | adv | ˈdefɪnɪtli | chắc chắn | I will definitely come to your party. | Tôi chắc chắn sẽ đến tiệc của bạn. | definitely not
nevertheless | adv | ˌnevərðəˈles | tuy vậy | The test was hard; nevertheless, she passed. | Bài thi khó, tuy vậy cô ấy vẫn đỗ. | but nevertheless
largely | adv | ˈlɑːrdʒli | phần lớn | The plan was largely successful. | Kế hoạch phần lớn đã thành công. | largely due to
till | conj | tɪl | cho đến khi | Wait here till I call you. | Đợi ở đây cho đến khi tôi gọi. | till now
ourselves | n | ˌaʊərˈselvz | chính chúng tôi | We painted the house ourselves. | Chúng tôi tự sơn nhà. | by ourselves
specifically | adv | spəˈsɪfɪkli | cụ thể là, riêng | This chair is made specifically for children. | Chiếc ghế này làm riêng cho trẻ em. | more specifically
surely | adv | ˈʃʊrli | chắc chắn | Surely you remember his name. | Chắc chắn bạn nhớ tên anh ấy. | surely not
somewhat | adv | ˈsʌmhwɑːt | hơi, phần nào | The film was somewhat boring. | Bộ phim hơi chán. | somewhat different
somehow | adv | ˈsʌmhaʊ | bằng cách nào đó | We will finish the work somehow. | Bằng cách nào đó chúng ta sẽ làm xong. | somehow or other
latter | adj | ˈlætər | cái sau (trong hai) | Between tea and coffee, I prefer the latter. | Giữa trà và cà phê, tôi thích loại sau. | the latter half
besides | adv | bɪˈsaɪdz | ngoài ra | I am too tired to go; besides, it is raining. | Tôi quá mệt để đi, với lại trời đang mưa. | besides that
closely | adv | ˈkloʊsli | chặt chẽ, kỹ | Look closely at the picture. | Nhìn kỹ bức tranh. | work closely with
unlike | prep | ˌʌnˈlaɪk | không giống | Unlike his brother, he loves sports. | Khác với anh trai, anh ấy mê thể thao. | unlike others
furthermore | adv | ˈfɜːrðərmɔːr | hơn nữa | The room is large; furthermore, it is cheap. | Phòng rộng, hơn nữa lại rẻ. | and furthermore
equally | adv | ˈiːkwəli | bằng nhau, như nhau | The two plans are equally good. | Hai kế hoạch tốt như nhau. | equally important
merely | adv | ˈmɪrli | chỉ, đơn thuần | This is merely a suggestion. | Đây chỉ là một gợi ý. | not merely
truly | adv | ˈtruːli | thực sự | I am truly sorry for the mistake. | Tôi thực sự xin lỗi vì sai sót. | yours truly
effectively | adv | ɪˈfektɪvli | một cách hiệu quả | She manages her time effectively. | Cô ấy quản lý thời gian hiệu quả. | work effectively
perfectly | adv | ˈpɜːrfəktli | hoàn hảo, hoàn toàn | The jacket fits perfectly. | Chiếc áo khoác vừa vặn hoàn hảo. | perfectly clear
partly | adv | ˈpɑːrtli | một phần | The delay was partly my fault. | Sự chậm trễ một phần do tôi. | partly cloudy
secondly | adv | ˈsekəndli | thứ hai là | Secondly, we need more staff. | Thứ hai là chúng ta cần thêm nhân viên. | firstly and secondly
typically | adv | ˈtɪpɪkli | thường, điển hình | A visit typically takes an hour. | Một chuyến tham quan thường mất một giờ. | typically used
deeply | adv | ˈdiːpli | sâu sắc | We are deeply grateful for your help. | Chúng tôi vô cùng biết ơn sự giúp đỡ của bạn. | breathe deeply
respectively | adv | rɪˈspektɪvli | lần lượt là | Rooms A and B hold ten and twenty people, respectively. | Phòng A và B lần lượt chứa mười và hai mươi người. | and respectively
ultimately | adv | ˈʌltɪmətli | rốt cuộc | Ultimately, the choice is yours. | Rốt cuộc, lựa chọn là của bạn. | ultimately responsible
unlikely | adj | ˌʌnˈlaɪkli | khó xảy ra | It is unlikely that the store is still open. | Khó có chuyện cửa hàng còn mở. | highly unlikely
virtually | adv | ˈvɜːrtʃuəli | gần như; qua mạng | The hotel is virtually empty in winter. | Mùa đông khách sạn gần như trống. | virtually impossible
hence | adv | hens | do đó | The oven is broken, hence the cold sandwiches. | Lò hỏng nên mới có bánh mì nguội. | hence the name
naturally | adv | ˈnætʃərəli | một cách tự nhiên | Her hair curls naturally. | Tóc cô ấy xoăn tự nhiên. | come naturally
badly | adv | ˈbædli | tệ, nghiêm trọng | The car was badly damaged. | Chiếc xe hư hỏng nặng. | badly hurt
similarly | adv | ˈsɪmɪlərli | tương tự | The second test was similarly difficult. | Bài kiểm tra thứ hai cũng khó tương tự. | similarly priced
greatly | adv | ˈɡreɪtli | rất nhiều | We greatly appreciate your help. | Chúng tôi rất cảm kích sự giúp đỡ của bạn. | vary greatly
versus | prep | ˈvɜːrsəs | đấu với, so với | Tonight's game is Japan versus Brazil. | Trận tối nay là Nhật Bản đấu với Brazil. | cost versus benefit
literally | adv | ˈlɪtərəli | theo nghĩa đen | The word literally means "small house". | Từ này theo nghĩa đen là "nhà nhỏ". | take something literally
consequently | adv | ˈkɑːnsəkwəntli | vì thế | The flight was late; consequently, we missed dinner. | Chuyến bay trễ, vì thế chúng tôi lỡ bữa tối. | and consequently
potentially | adv | pəˈtenʃli | có khả năng, tiềm ẩn | This is a potentially dangerous road. | Con đường này tiềm ẩn nguy hiểm. | potentially harmful
presumably | adv | priˈzuːməbli | có lẽ, chắc là | Presumably, the train is late because of the snow. | Chắc là tàu trễ vì tuyết. | presumably because
regardless | adv | rɪˈɡɑːrdləs | bất kể | We will hold the event regardless of the weather. | Chúng tôi sẽ tổ chức sự kiện bất kể thời tiết. | regardless of
hopefully | adv | ˈhoʊpfli | hy vọng là | Hopefully, the rain will stop soon. | Hy vọng mưa sớm tạnh. | hopefully soon
barely | adv | ˈberli | vừa đủ, hầu như không | We barely caught the train. | Chúng tôi suýt lỡ chuyến tàu. | barely enough
firmly | adv | ˈfɜːrmli | chắc chắn, kiên quyết | Hold the rope firmly. | Giữ chặt sợi dây. | firmly believe
surprisingly | adv | sərˈpraɪzɪŋli | đáng ngạc nhiên | The hotel was surprisingly cheap. | Khách sạn rẻ đến ngạc nhiên. | not surprisingly
differently | adv | ˈdɪfərəntli | khác đi | Each person learns differently. | Mỗi người học một cách khác nhau. | think differently
firstly | adv | ˈfɜːrstli | trước hết | Firstly, check that the machine is off. | Trước hết, kiểm tra máy đã tắt chưa. | firstly and most importantly
quietly | adv | ˈkwaɪətli | lặng lẽ, khẽ | The baby is sleeping, so speak quietly. | Em bé đang ngủ, nên hãy nói khẽ. | sit quietly
reasonably | adv | ˈriːzənəbli | hợp lý, khá | The rooms are reasonably priced. | Phòng có giá hợp lý. | reasonably good
gently | adv | ˈdʒentli | nhẹ nhàng | Stir the sauce gently. | Khuấy nhẹ nước sốt. | speak gently
accurately | adv | ˈækjərətli | một cách chính xác | Measure the flour accurately. | Đong bột cho chính xác. | describe accurately
actively | adv | ˈæktɪvli | một cách tích cực | We are actively looking for new staff. | Chúng tôi đang tích cực tìm nhân viên mới. | actively involved
correctly | adv | kəˈrektli | đúng, chính xác | Fill in the form correctly. | Điền mẫu đơn cho đúng. | answer correctly
likewise | adv | ˈlaɪkwaɪz | tương tự như vậy | The food was great, and the service was likewise excellent. | Đồ ăn ngon, và dịch vụ cũng tuyệt như vậy. | do likewise
accordingly | adv | əˈkɔːrdɪŋli | theo đó, cho phù hợp | The weather may change, so dress accordingly. | Thời tiết có thể đổi, hãy ăn mặc phù hợp. | act accordingly
alternatively | adv | ɔːlˈtɜːrnətɪvli | hoặc, cách khác | Take the bus; alternatively, you can walk. | Đi xe buýt, hoặc bạn có thể đi bộ. | or alternatively
ideally | adv | aɪˈdiːəli | lý tưởng nhất là | Ideally, you should book a month ahead. | Tốt nhất bạn nên đặt trước một tháng. | ideally suited
specially | adv | ˈspeʃli | đặc biệt, dành riêng | The cake was specially made for you. | Chiếc bánh được làm riêng cho bạn. | specially designed
probable | adj | ˈprɑːbəbl | có khả năng xảy ra | Rain is probable this evening. | Tối nay có khả năng mưa. | the probable cause
whoever | n | huˈevər | bất cứ ai | Whoever arrives first should open the windows. | Ai đến trước thì mở cửa sổ. | whoever else
additionally | adv | əˈdɪʃnəli | ngoài ra | Additionally, members get free parking. | Ngoài ra hội viên được đỗ xe miễn phí. | and additionally
loudly | adv | ˈlaʊdli | ồn ào, to | He laughed loudly at the joke. | Anh ấy cười to vì câu đùa. | speak loudly
broadly | adv | ˈbrɔːdli | nhìn chung | The two plans are broadly similar. | Hai kế hoạch nhìn chung giống nhau. | broadly speaking
thereby | adv | ðerˈbaɪ | nhờ đó | We cut travel, thereby saving money. | Chúng tôi giảm đi lại, nhờ đó tiết kiệm tiền. | thereby reducing
essentially | adv | ɪˈsenʃli | về bản chất | The two jobs are essentially the same. | Hai công việc về bản chất như nhau. | essentially unchanged
notably | adv | ˈnoʊtəbli | đáng chú ý là | Many cities, notably Oslo, have electric buses. | Nhiều thành phố, đáng chú ý là Oslo, có xe buýt điện. | most notably
importantly | adv | ɪmˈpɔːrtəntli | quan trọng là | More importantly, the food is healthy. | Quan trọng hơn, đồ ăn tốt cho sức khỏe. | more importantly
readily | adv | ˈredɪli | sẵn sàng, dễ dàng | Fresh fish is readily available here. | Ở đây cá tươi luôn sẵn có. | readily available
nonetheless | adv | ˌnʌnðəˈles | dù vậy | It was raining, but we had fun nonetheless. | Trời mưa nhưng dù vậy chúng tôi vẫn vui. | but nonetheless
inevitable | adj | ɪˈnevɪtəbl | không thể tránh khỏi | Some delay is inevitable. | Chậm trễ đôi chút là không tránh khỏi. | an inevitable result
namely | adv | ˈneɪmli | cụ thể là | Two staff were promoted, namely Ann and Joe. | Hai nhân viên được thăng chức, cụ thể là Ann và Joe. | and namely
amid | prep | əˈmɪd | giữa lúc | The store closed amid falling sales. | Cửa hàng đóng cửa giữa lúc doanh số giảm. | amid concerns
purely | adv | ˈpjʊrli | hoàn toàn, chỉ | We met purely by chance. | Chúng tôi gặp nhau hoàn toàn tình cờ. | purely for fun
arguably | adv | ˈɑːrɡjuəbli | có thể cho rằng | It is arguably the best café in town. | Có thể nói đây là quán cà phê ngon nhất thị trấn. | arguably the most
seemingly | adv | ˈsiːmɪŋli | có vẻ như | It was a seemingly simple task. | Đó là việc có vẻ đơn giản. | seemingly endless
undoubtedly | adv | ˌʌnˈdaʊtədli | không nghi ngờ gì | She is undoubtedly the best cook here. | Không nghi ngờ gì, cô ấy là đầu bếp giỏi nhất ở đây. | undoubtedly true
`],
  ["san-xuat", "Sản xuất và khoa học", "Vật liệu, nông nghiệp, khoa học.", `
produce | v | prəˈduːs | sản xuất | These factories produce car parts. | Những nhà máy này sản xuất phụ tùng ô tô. | produce results
industry | n | ˈɪndəstri | ngành công nghiệp | She works in the travel industry. | Cô ấy làm trong ngành du lịch. | car industry
standard | n | ˈstændərd | tiêu chuẩn | Our products meet a high standard. | Sản phẩm của chúng tôi đạt tiêu chuẩn cao. | standard of living
cell | n | sel | tế bào; ô | Every living cell needs energy. | Mọi tế bào sống đều cần năng lượng. | cell phone
oil | n | ɔɪl | dầu | Heat some oil in a pan. | Đun nóng chút dầu trong chảo. | olive oil
resource | n | ˈriːsɔːrs | nguồn lực, tài nguyên | Water is a valuable resource. | Nước là tài nguyên quý. | human resources
element | n | ˈeləmənt | yếu tố, nguyên tố | Trust is a key element of teamwork. | Niềm tin là yếu tố then chốt của làm việc nhóm. | a key element
gas | n | ɡæs | khí đốt; xăng | We stopped to buy gas. | Chúng tôi dừng lại mua xăng. | natural gas
nuclear | adj | ˈnuːkliər | thuộc hạt nhân | The country closed its nuclear plant. | Nước này đã đóng cửa nhà máy hạt nhân. | nuclear power
mass | n | mæs | khối, khối lượng | A mass of cold air is moving south. | Một khối khí lạnh đang di chuyển xuống phía nam. | mass production
gold | n | ɡoʊld | vàng | The ring is made of gold. | Chiếc nhẫn làm bằng vàng. | gold medal
industrial | adj | ɪnˈdʌstriəl | thuộc công nghiệp | This is an industrial area. | Đây là khu công nghiệp. | industrial park
farmer | n | ˈfɑːrmər | nông dân | The farmer sells his own vegetables. | Người nông dân bán rau mình trồng. | a local farmer
yield | v | jiːld | mang lại, sinh ra | These trees yield fruit twice a year. | Những cây này cho quả hai lần một năm. | yield results
construct | v | kənˈstrʌkt | xây dựng | They plan to construct a new bridge. | Họ dự định xây cây cầu mới. | construct a building
producer | n | prəˈduːsər | nhà sản xuất | Brazil is a major producer of coffee. | Brazil là nước sản xuất cà phê lớn. | film producer
gene | n | dʒiːn | gen | Scientists found the gene that controls color. | Các nhà khoa học tìm ra gen quy định màu sắc. | a human gene
crop | n | krɑːp | vụ mùa, cây trồng | Farmers expect a good crop this year. | Năm nay nông dân trông đợi vụ mùa tốt. | a corn crop
silver | n | ˈsɪlvər | bạc | The spoons are made of silver. | Những chiếc thìa làm bằng bạc. | silver medal
formula | n | ˈfɔːrmjələ | công thức | The company keeps its formula secret. | Công ty giữ bí mật công thức. | a secret formula
agricultural | adj | ˌæɡrəˈkʌltʃərəl | thuộc nông nghiệp | This is an agricultural region. | Đây là vùng nông nghiệp. | agricultural products
substance | n | ˈsʌbstəns | chất | This substance is safe for children. | Chất này an toàn cho trẻ em. | a chemical substance
iron | n | ˈaɪərn | sắt; bàn ủi | The gate is made of iron. | Cánh cổng làm bằng sắt. | iron a shirt
compound | n | ˈkɑːmpaʊnd | hợp chất | Water is a compound of two elements. | Nước là hợp chất của hai nguyên tố. | a chemical compound
coal | n | koʊl | than đá | The old train runs on coal. | Đoàn tàu cũ chạy bằng than. | coal mine
genetic | adj | dʒəˈnetɪk | thuộc di truyền | The illness has a genetic cause. | Căn bệnh có nguyên nhân di truyền. | genetic testing
wooden | adj | ˈwʊdən | bằng gỗ | They ate at a long wooden table. | Họ ăn ở chiếc bàn gỗ dài. | a wooden box
carbon | n | ˈkɑːrbən | các-bon | Trees store carbon. | Cây lưu giữ các-bon. | carbon dioxide
composition | n | ˌkɑːmpəˈzɪʃn | thành phần; bài viết | The composition of the soil is important. | Thành phần của đất rất quan trọng. | write a composition
maker | n | ˈmeɪkər | nhà sản xuất | The maker of this bag gives a two-year guarantee. | Nhà sản xuất túi này bảo hành hai năm. | a coffee maker
extract | v | ɪkˈstrækt | chiết xuất, rút ra | The machine can extract juice from any fruit. | Máy ép được nước từ mọi loại quả. | vanilla extract
biological | adj | ˌbaɪəˈlɑːdʒɪkl | thuộc sinh học | Sleep is a biological need. | Ngủ là nhu cầu sinh học. | biological clock
liquid | n | ˈlɪkwəd | chất lỏng | Do not take any liquid through security. | Không mang chất lỏng qua cửa an ninh. | a clear liquid
structural | adj | ˈstrʌktʃərəl | thuộc cấu trúc | The old bridge has structural problems. | Cây cầu cũ có vấn đề về kết cấu. | structural damage
absorb | v | əbˈzɔːrb | hấp thụ | These towels absorb water quickly. | Những chiếc khăn này thấm nước nhanh. | absorb information
consumption | n | kənˈsʌmpʃn | sự tiêu thụ | The new bulbs reduce power consumption. | Bóng đèn mới giảm lượng điện tiêu thụ. | energy consumption
cloth | n | klɔːθ | vải, khăn | Dry the glasses with a clean cloth. | Lau khô ly bằng khăn sạch. | a table cloth
bacteria | n | ˌbækˈtɪriə | vi khuẩn | Heat kills most bacteria. | Nhiệt diệt phần lớn vi khuẩn. | harmful bacteria
biology | n | baɪˈɑːlədʒi | sinh học | She teaches biology at a college. | Cô ấy dạy sinh học ở trường cao đẳng. | marine biology
chemistry | n | ˈkemɪstri | hóa học | He studied chemistry at university. | Anh ấy học hóa ở đại học. | a chemistry class
lab | n | læb | phòng thí nghiệm | The lab will send the results tomorrow. | Ngày mai phòng thí nghiệm gửi kết quả. | a computer lab
microscope | n | ˈmaɪkrəskoʊp | kính hiển vi | Look at the leaf under the microscope. | Nhìn chiếc lá dưới kính hiển vi. | under a microscope
mineral | n | ˈmɪnərəl | khoáng chất | Milk contains more than one mineral. | Sữa chứa nhiều hơn một khoáng chất. | mineral water
physics | n | ˈfɪzɪks | vật lý | He has a degree in physics. | Anh ấy có bằng vật lý. | a physics teacher
refinery | n | rɪˈfaɪnəri | nhà máy lọc | The refinery employs four hundred people. | Nhà máy lọc dầu có bốn trăm nhân viên. | an oil refinery
diamond | n | ˈdaɪəmənd | kim cương | The ring has a small diamond. | Chiếc nhẫn có viên kim cương nhỏ. | a diamond necklace
rubber | n | ˈrʌbər | cao su | The boots are made of rubber. | Đôi ủng làm bằng cao su. | a rubber band
wool | n | wʊl | len | This coat is made of wool. | Chiếc áo khoác này làm bằng len. | a wool blanket
plow | v | plaʊ | cày; dọn (tuyết) | Trucks plow the roads after heavy snow. | Xe tải dọn đường sau trận tuyết lớn. | a snow plow
automotive | adj | ˌɔːtəˈmoʊtɪv | thuộc ngành ô tô | He works in the automotive industry. | Anh ấy làm trong ngành ô tô. | automotive parts
absorption | n | əbˈzɔːrpʃn | sự hấp thụ | Vitamin C helps the absorption of iron. | Vitamin C giúp hấp thụ sắt. | absorption of
acid | n | ˈæsɪd | a-xít | This cleaner contains a weak acid. | Chất tẩy này chứa a-xít nhẹ. | acid rain
agriculture | n | ˈæɡrɪkʌltʃər | nông nghiệp | Agriculture is the main industry here. | Nông nghiệp là ngành chính ở đây. | modern agriculture
aluminum | n | əˈluːmɪnəm | nhôm | The frame is made of aluminum. | Khung làm bằng nhôm. | aluminum foil
artificial | adj | ˌɑːrtəˈfɪʃl | nhân tạo | The flowers on the table are artificial. | Hoa trên bàn là hoa giả. | artificial light
atom | n | ˈætəm | nguyên tử | An atom is too small to see. | Nguyên tử quá nhỏ để nhìn thấy. | a hydrogen atom
bubble | n | ˈbʌbl | bong bóng | A bubble rose to the surface. | Một bong bóng nổi lên mặt nước. | a soap bubble
clone | n | kloʊn | bản sao vô tính; bản nhái | The phone is a cheap clone of a famous model. | Chiếc điện thoại là bản nhái rẻ tiền của mẫu nổi tiếng. | a clone of
composite | adj | kəmˈpɑːzɪt | tổng hợp | The boat is made of composite materials. | Con thuyền làm từ vật liệu tổng hợp. | a composite image
crude | adj | kruːd | thô | The tanker carries crude oil. | Con tàu chở dầu thô. | crude oil
dilute | v | dɪˈluːt | pha loãng | Dilute the juice with water. | Pha loãng nước ép với nước. | dilute with
dissolve | v | dɪˈzɔːlv | hòa tan; giải thể | Sugar will dissolve in hot tea. | Đường sẽ tan trong trà nóng. | dissolve in
elastic | adj | ɪˈlæstɪk | co giãn | The trousers have an elastic waist. | Chiếc quần có lưng co giãn. | an elastic band
fiber | n | ˈfaɪbər | chất xơ; sợi | Beans are high in fiber. | Đậu giàu chất xơ. | fiber optic cable
harvest | n | ˈhɑːrvəst | vụ thu hoạch | The grape harvest begins in September. | Vụ thu hoạch nho bắt đầu vào tháng 9. | a good harvest
hydrogen | n | ˈhaɪdrədʒn | hy-đrô | The bus runs on hydrogen. | Xe buýt chạy bằng hy-đrô. | hydrogen fuel
scrap | n | skræp | mảnh vụn, phế liệu | He wrote the number on a scrap of paper. | Anh ấy viết số lên mẩu giấy. | scrap metal
magnetic | adj | mæɡˈnetɪk | có từ tính | The bag has a magnetic lock. | Chiếc túi có khóa nam châm. | a magnetic strip
standardize | v | ˈstændərdaɪz | tiêu chuẩn hóa | We want to standardize our forms. | Chúng tôi muốn chuẩn hóa các mẫu đơn. | standardize a process
molecule | n | ˈmɑːləkjuːl | phân tử | A water molecule has three atoms. | Phân tử nước có ba nguyên tử. | a single molecule
rebuild | v | riˈbɪld | xây lại | They plan to rebuild the old school. | Họ định xây lại ngôi trường cũ. | rebuild trust
particle | n | ˈpɑːrtɪkl | hạt nhỏ | A particle of dust got in my eye. | Một hạt bụi bay vào mắt tôi. | tiny particles
textile | n | ˈtekstaɪl | hàng dệt | The town was once a textile center. | Thị trấn từng là trung tâm dệt. | the textile industry
synthetic | adj | sɪnˈθetɪk | tổng hợp | The jacket is made of synthetic material. | Áo khoác làm từ chất liệu tổng hợp. | synthetic fabric
tobacco | n | təˈbækoʊ | thuốc lá | The store does not sell tobacco. | Cửa hàng không bán thuốc lá. | tobacco products
wheat | n | wiːt | lúa mì | The bread is made from local wheat. | Bánh mì làm từ lúa mì địa phương. | wheat flour
mill | n | mɪl | nhà máy xay, cối xay | The old mill is now a hotel. | Nhà máy xay cũ giờ là khách sạn. | a paper mill
builder | n | ˈbɪldər | thợ xây | The builder finished the wall in a day. | Thợ xây làm xong bức tường trong một ngày. | a local builder
copper | n | ˈkɑːpər | đồng | The pipes are made of copper. | Ống nước làm bằng đồng. | copper wire
steam | n | stiːm | hơi nước | Steam rose from the cup. | Hơi nước bốc lên từ cái tách. | a steam engine
greenhouse | n | ˈɡriːnhaʊs | nhà kính | They grow tomatoes in a greenhouse. | Họ trồng cà chua trong nhà kính. | greenhouse gas
`],
  ["xa-hoi", "Xã hội", "Cộng đồng, quan hệ, giá trị chung.", `
world | n | wɜːrld | thế giới | People from all over the world visit this city. | Người từ khắp thế giới đến thăm thành phố này. | around the world
group | n | ɡruːp | nhóm | A group of students is waiting outside. | Một nhóm học sinh đang đợi bên ngoài. | a group of people
member | n | ˈmembər | thành viên | Every member receives a discount. | Mỗi hội viên đều được giảm giá. | a team member
share | v | ʃer | chia sẻ | The two teams share one office. | Hai nhóm dùng chung một văn phòng. | share an idea
social | adj | ˈsoʊʃl | xã hội | She has an active social life. | Cô ấy có đời sống xã hội sôi nổi. | social media
individual | adj | ˌɪndəˈvɪdʒuəl | cá nhân, riêng lẻ | Each guest receives an individual meal. | Mỗi khách nhận một suất ăn riêng. | individual needs
human | adj | ˈhjuːmən | thuộc con người | The error was caused by human mistakes. | Lỗi do con người gây ra. | human being
relationship | n | rɪˈleɪʃnʃɪp | mối quan hệ | We have a good relationship with our suppliers. | Chúng tôi có quan hệ tốt với nhà cung cấp. | build a relationship
society | n | səˈsaɪəti | xã hội | Technology has changed our society. | Công nghệ đã thay đổi xã hội chúng ta. | modern society
independent | adj | ˌɪndəˈpendənt | độc lập | She became independent at a young age. | Cô ấy tự lập từ khi còn trẻ. | independent of
peace | n | piːs | hòa bình, yên bình | I enjoy the peace of the countryside. | Tôi thích sự yên bình của miền quê. | in peace
favor | n | ˈfeɪvər | sự giúp đỡ, ân huệ | Could you do me a favor? | Bạn giúp tôi một việc được không? | in favor of
institution | n | ˌɪnstəˈtuːʃn | tổ chức, thể chế | The bank is a respected institution. | Ngân hàng này là một tổ chức có uy tín. | financial institution
global | adj | ˈɡloʊbl | toàn cầu | It is a global company with offices in ten countries. | Đây là công ty toàn cầu có văn phòng ở mười nước. | global market
conflict | n | ˈkɑːnflɪkt | xung đột | There is a conflict between the two schedules. | Hai lịch bị trùng nhau. | conflict of interest
engage | v | ɪnˈɡeɪdʒ | thu hút; tham gia | Good teachers engage their students. | Giáo viên giỏi biết thu hút học sinh. | engage in
aid | n | eɪd | sự viện trợ, hỗ trợ | The group sends aid to poor villages. | Nhóm gửi viện trợ đến các làng nghèo. | first aid
religious | adj | rɪˈlɪdʒəs | thuộc tôn giáo | It is an important religious holiday. | Đó là một ngày lễ tôn giáo quan trọng. | religious belief
freedom | n | ˈfriːdəm | sự tự do | Working from home gives me more freedom. | Làm việc ở nhà cho tôi nhiều tự do hơn. | freedom of speech
moral | adj | ˈmɔːrəl | thuộc đạo đức | It is a moral question. | Đó là một câu hỏi về đạo đức. | moral support
religion | n | rɪˈlɪdʒn | tôn giáo | People of every religion live here. | Người của mọi tôn giáo sống ở đây. | freedom of religion
liberal | adj | ˈlɪbərəl | cởi mở, tự do | The school has liberal rules about clothes. | Trường có quy định cởi mở về quần áo. | liberal arts
interaction | n | ˌɪntərˈækʃn | sự tương tác | The game encourages interaction between players. | Trò chơi khuyến khích người chơi tương tác. | social interaction
revolution | n | ˌrevəˈluːʃn | cuộc cách mạng | The Internet started a revolution in shopping. | Internet mở ra cuộc cách mạng mua sắm. | industrial revolution
peer | n | pɪr | người ngang hàng, bạn bè | He is respected by every peer in his field. | Anh ấy được mọi đồng nghiệp trong ngành kính trọng. | peer review
isolate | v | ˈaɪsəleɪt | cô lập | Heavy snow can isolate the village. | Tuyết dày có thể cô lập ngôi làng. | isolate a problem
welfare | n | ˈwelfer | phúc lợi | The office looks after student welfare. | Văn phòng lo phúc lợi sinh viên. | social welfare
evil | adj | ˈiːvɪl | độc ác | The story has an evil king. | Câu chuyện có ông vua độc ác. | good and evil
independence | n | ˌɪndəˈpendəns | sự độc lập | The country gained independence in 1960. | Đất nước giành độc lập năm 1960. | Independence Day
poverty | n | ˈpɑːvərti | sự nghèo đói | The program helps families in poverty. | Chương trình giúp các gia đình nghèo khó. | live in poverty
involvement | n | ɪnˈvɑːlvmənt | sự tham gia | Parent involvement helps children learn. | Cha mẹ tham gia giúp trẻ học tốt. | involvement in
universal | adj | ˌjuːnəˈvɜːrsl | phổ quát, chung | A smile is a universal language. | Nụ cười là ngôn ngữ chung. | universal remote
ethnic | adj | ˈeθnɪk | thuộc dân tộc | The city has many ethnic restaurants. | Thành phố có nhiều nhà hàng của các dân tộc. | ethnic group
slave | n | sleɪv | nô lệ | The book tells the story of a freed slave. | Cuốn sách kể về một nô lệ được tự do. | the slave trade
participation | n | pɑːrˌtɪsəˈpeɪʃn | sự tham gia | Thank you for your participation. | Cảm ơn bạn đã tham gia. | active participation
bless | v | bles | ban phước | The priest came to bless the new boat. | Linh mục đến ban phước cho con thuyền mới. | bless you
racial | adj | ˈreɪʃl | thuộc chủng tộc | The law bans racial discrimination. | Luật cấm phân biệt chủng tộc. | racial equality
pray | v | preɪ | cầu nguyện | They pray before every meal. | Họ cầu nguyện trước mỗi bữa ăn. | pray for
servant | n | ˈsɜːrvənt | người phục vụ, công chức | He worked as a civil servant for thirty years. | Ông ấy làm công chức ba mươi năm. | a public servant
voluntary | adj | ˈvɑːlənteri | tự nguyện | The training is voluntary. | Buổi đào tạo là tự nguyện. | voluntary work
unite | v | juˈnaɪt | đoàn kết, hợp nhất | The two clubs will unite next year. | Năm sau hai câu lạc bộ sẽ hợp nhất. | unite against
worldwide | adv | ˈwɜːrəldwaɪd | trên toàn thế giới | The brand is known worldwide. | Thương hiệu nổi tiếng toàn cầu. | sold worldwide
ethics | n | ˈeθɪks | đạo đức | All staff take a course in business ethics. | Mọi nhân viên học một khóa đạo đức kinh doanh. | a code of ethics
cooperate | v | koʊˈɑːpəreɪt | hợp tác | The two schools cooperate on research. | Hai trường hợp tác nghiên cứu. | cooperate with
influential | adj | ˌɪnˌfluːˈenʃl | có ảnh hưởng | She is an influential writer. | Bà ấy là nhà văn có ảnh hưởng. | highly influential
interfere | v | ˌɪntərˈfɪr | can thiệp, cản trở | Noise can interfere with your sleep. | Tiếng ồn có thể cản trở giấc ngủ. | interfere with
foster | v | ˈfɔːstər | nuôi dưỡng, thúc đẩy | The event helps foster friendship. | Sự kiện giúp vun đắp tình bạn. | foster growth
charitable | adj | ˈtʃerɪtəbl | thuộc từ thiện | The dinner is for a charitable cause. | Bữa tối nhằm mục đích từ thiện. | a charitable donation
collaboration | n | kəˌlæbəˈreɪʃn | sự cộng tác | The book is a collaboration between two authors. | Cuốn sách là sự cộng tác của hai tác giả. | in collaboration with
homeless | adj | ˈhoʊmləs | vô gia cư | The center feeds homeless people. | Trung tâm phát đồ ăn cho người vô gia cư. | a homeless shelter
autonomy | n | ɔːˈtɑːnəmi | quyền tự chủ | Teachers want more autonomy. | Giáo viên muốn có nhiều tự chủ hơn. | local autonomy
cheat | v | tʃiːt | gian lận | Do not cheat on the test. | Đừng gian lận trong bài kiểm tra. | cheat on
integration | n | ˌɪntəˈɡreɪʃn | sự tích hợp, hòa nhập | The integration of the two systems was slow. | Việc tích hợp hai hệ thống diễn ra chậm. | system integration
scandal | n | ˈskændl | vụ bê bối | The scandal was on every front page. | Vụ bê bối lên trang nhất mọi tờ báo. | a political scandal
ethical | adj | ˈeθɪkl | có đạo đức | They buy coffee from ethical farms. | Họ mua cà phê từ nông trại làm ăn có đạo đức. | an ethical question
collective | adj | kəˈlektɪv | tập thể | It was a collective decision. | Đó là quyết định tập thể. | a collective effort
discrimination | n | dɪˌskrɪməˈneɪʃn | sự phân biệt đối xử | The law forbids discrimination at work. | Luật cấm phân biệt đối xử nơi làm việc. | age discrimination
activist | n | ˈæktɪvɪst | nhà hoạt động | The activist spoke about clean water. | Nhà hoạt động nói về nước sạch. | a political activist
elite | n | ɪˈliːt | tầng lớp ưu tú | The school trains the sporting elite. | Trường đào tạo những vận động viên ưu tú. | an elite group
equality | n | iˈkwɑːlɪti | sự bình đẳng | The group works for equality. | Nhóm hoạt động vì bình đẳng. | racial equality
globalization | n | ˌɡloʊbələˈzeɪʃn | toàn cầu hóa | Globalization has changed how we shop. | Toàn cầu hóa thay đổi cách ta mua sắm. | the effects of globalization
outsider | n | ˌaʊtˈsaɪdər | người ngoài | I felt like an outsider at first. | Lúc đầu tôi thấy mình như người ngoài. | an outsider's view
freely | adv | ˈfriːli | tự do | You can walk freely around the garden. | Bạn có thể tự do đi lại trong vườn. | speak freely
norm | n | nɔːrm | chuẩn mực, điều bình thường | Working from home is now the norm. | Làm việc ở nhà giờ là bình thường. | a social norm
inclusion | n | ɪnˈkluːʒn | sự bao gồm | The inclusion of lunch makes this a good deal. | Có kèm bữa trưa nên giá này rất hời. | the inclusion of
inequality | n | ˌɪniˈkwɑːlɪti | sự bất bình đẳng | The report looks at income inequality. | Báo cáo xem xét bất bình đẳng thu nhập. | social inequality
interact | v | ˌɪntərˈækt | tương tác | The children interact well with each other. | Bọn trẻ chơi với nhau rất tốt. | interact with
unfair | adj | ˌʌnˈfer | không công bằng | It is unfair to blame one person. | Đổ lỗi cho một người là không công bằng. | unfair treatment
tolerance | n | ˈtɑːlərəns | sự khoan dung | The school teaches tolerance. | Trường dạy lòng khoan dung. | tolerance of
virtue | n | ˈvɜːrtʃu | đức tính | Patience is a virtue. | Kiên nhẫn là một đức tính. | by virtue of
prejudice | n | ˈpredʒədɪs | định kiến | The book is about prejudice in a small town. | Cuốn sách nói về định kiến ở một thị trấn nhỏ. | without prejudice
legacy | n | ˈleɡəsi | di sản | The library is his legacy to the town. | Thư viện là di sản ông để lại cho thị trấn. | a lasting legacy
socially | adv | ˈsoʊʃli | về mặt xã hội | The company is socially responsible. | Công ty có trách nhiệm xã hội. | socially acceptable
unity | n | ˈjuːnɪti | sự đoàn kết | The leader called for unity. | Người lãnh đạo kêu gọi đoàn kết. | national unity
follower | n | ˈfɑːloʊər | người theo dõi, ủng hộ | She gained her first follower online. | Cô ấy có người theo dõi đầu tiên trên mạng. | a loyal follower
tribe | n | traɪb | bộ lạc | The tribe has lived here for centuries. | Bộ lạc sống ở đây hàng thế kỷ. | a local tribe
liberty | n | ˈlɪbərti | sự tự do | The statue is a symbol of liberty. | Bức tượng là biểu tượng của tự do. | at liberty to
unify | v | ˈjuːnɪfaɪ | thống nhất | The new logo will unify our brands. | Logo mới sẽ thống nhất các thương hiệu. | unify a country
unpopular | adj | ˌʌnˈpɑːpjələr | không được ưa chuộng | The new rule is unpopular with staff. | Nhân viên không thích quy định mới. | unpopular with
mutually | adv | ˈmjuːtʃuəli | lẫn nhau | We reached a mutually helpful agreement. | Chúng tôi đạt thỏa thuận có lợi cho cả hai. | mutually beneficial
jointly | adv | ˈdʒɔɪntli | cùng nhau, chung | The house is jointly owned. | Ngôi nhà thuộc sở hữu chung. | jointly owned
exclusion | n | ɪksˈkluːʒn | sự loại trừ | The exclusion of dogs upset some guests. | Không cho mang chó làm vài khách buồn. | to the exclusion of
interference | n | ˌɪntərˈfɪrəns | sự can thiệp; nhiễu | The phone causes interference with the radio. | Điện thoại gây nhiễu đài. | interference with
empower | v | ɪmˈpaʊər | trao quyền | Good managers empower their staff. | Quản lý giỏi biết trao quyền cho nhân viên. | empower someone to
fairness | n | ˈfernəs | sự công bằng | The judges are known for their fairness. | Giám khảo nổi tiếng công bằng. | in all fairness
globe | n | ɡloʊb | quả địa cầu, toàn cầu | She has customers across the globe. | Cô ấy có khách hàng khắp thế giới. | around the globe
isolation | n | ˌaɪsəˈleɪʃn | sự cô lập | The village has lived in isolation for years. | Ngôi làng sống biệt lập nhiều năm. | in isolation
contributor | n | kənˈtrɪbjutər | người đóng góp | She is a regular contributor to the magazine. | Cô ấy thường xuyên viết bài cho tạp chí. | a contributor to
`],
  ["khai-niem", "Khái niệm chung", "Lý do, kết quả, sự liên quan.", `
case | n | keɪs | trường hợp; vụ việc | In that case, we should leave now. | Trong trường hợp đó, chúng ta nên đi ngay. | in this case
kind | n | kaɪnd | loại | What kind of music do you like? | Bạn thích loại nhạc nào? | a kind of
fact | n | fækt | sự thật | It is a fact that prices have risen. | Giá đã tăng là một sự thật. | in fact
issue | n | ˈɪʃu | vấn đề; số báo | We need to discuss this issue today. | Hôm nay chúng ta cần bàn về vấn đề này. | raise an issue
reason | n | ˈriːzən | lý do | What is the reason for the delay? | Lý do của sự chậm trễ là gì? | for this reason
level | n | ˈlevl | mức, trình độ | The water level is very low this year. | Năm nay mực nước rất thấp. | a high level
effect | n | ɪˈfekt | tác động, hiệu quả | The new rule had little effect. | Quy định mới có rất ít tác động. | have an effect on
base | n | beɪs | nền tảng, chân đế | The lamp has a heavy base. | Chiếc đèn có chân đế nặng. | customer base
matter | n | ˈmætər | vấn đề, chuyện | This is a private matter. | Đây là chuyện riêng. | no matter what
involve | v | ɪnˈvɑːlv | liên quan, bao gồm | The job will involve a lot of travel. | Công việc sẽ đòi hỏi đi lại nhiều. | get involved in
situation | n | ˌsɪtʃəˈweɪʃn | tình huống | She explained the situation to her boss. | Cô ấy giải thích tình huống cho sếp. | a difficult situation
difference | n | ˈdɪfərəns | sự khác biệt | There is a big difference in price. | Giá có sự khác biệt lớn. | make a difference
range | n | reɪndʒ | phạm vi, loạt | The shop sells a wide range of shoes. | Cửa hàng bán nhiều loại giày. | price range
chance | n | tʃæns | cơ hội | This is your last chance to register. | Đây là cơ hội cuối để bạn đăng ký. | by chance
source | n | sɔːrs | nguồn | The river is a source of clean water. | Con sông là nguồn nước sạch. | source of income
factor | n | ˈfæktər | yếu tố | Price is an important factor. | Giá là một yếu tố quan trọng. | a key factor
relate | v | rɪˈleɪt | liên quan | These questions relate to your health. | Những câu hỏi này liên quan đến sức khỏe bạn. | relate to
section | n | ˈsekʃn | phần, mục | Please read the next section carefully. | Vui lòng đọc kỹ phần tiếp theo. | sports section
lack | n | læk | sự thiếu | The plants died from lack of water. | Cây chết vì thiếu nước. | lack of time
depend | v | dɪˈpend | phụ thuộc | Prices depend on the season. | Giá phụ thuộc vào mùa. | depend on
purpose | n | ˈpɜːrpəs | mục đích | What is the purpose of your visit? | Mục đích chuyến thăm của bạn là gì? | on purpose
advantage | n | ədˈvæntɪdʒ | lợi thế | Speaking two languages is an advantage. | Nói được hai ngôn ngữ là một lợi thế. | take advantage of
trouble | n | ˈtrʌbl | rắc rối | I had trouble finding the office. | Tôi gặp khó khăn khi tìm văn phòng. | in trouble
relation | n | rɪˈleɪʃn | mối liên hệ | There is a relation between price and quality. | Có mối liên hệ giữa giá và chất lượng. | in relation to
instance | n | ˈɪnstəns | ví dụ, trường hợp | In this instance, we will not charge you. | Trong trường hợp này chúng tôi không tính tiền bạn. | for instance
basis | n | ˈbeɪsɪs | cơ sở, nền tảng | We hire staff on a yearly basis. | Chúng tôi tuyển nhân viên theo từng năm. | on a daily basis
reflect | v | rɪˈflekt | phản ánh, phản chiếu | Prices reflect the cost of materials. | Giá phản ánh chi phí nguyên liệu. | reflect on
possibility | n | ˌpɑːsəˈbɪlɪti | khả năng | There is a possibility of snow. | Có khả năng có tuyết. | a real possibility
difficulty | n | ˈdɪfɪkəlti | sự khó khăn | He had difficulty walking after the accident. | Sau tai nạn anh ấy đi lại khó khăn. | with difficulty
importance | n | ɪmˈpɔːrtəns | tầm quan trọng | He explained the importance of safety. | Anh ấy giải thích tầm quan trọng của an toàn. | of great importance
contrast | n | ˈkɑːntræst | sự tương phản | There is a clear contrast between the two rooms. | Hai căn phòng tương phản rõ rệt. | in contrast to
reality | n | riˈælɪti | thực tế | Her dream became a reality. | Ước mơ của cô ấy thành hiện thực. | in reality
presence | n | ˈprezəns | sự có mặt | Your presence at the meeting is important. | Sự có mặt của bạn ở cuộc họp rất quan trọng. | in the presence of
category | n | ˈkætəɡɔːri | hạng mục, loại | Which category does this book belong to? | Cuốn sách này thuộc loại nào? | a new category
consequence | n | ˈkɑːnsəkwəns | hậu quả | Late payment has a serious consequence. | Trả tiền trễ có hậu quả nghiêm trọng. | as a consequence
circumstance | n | ˈsɜːrkəmstæns | hoàn cảnh | Do not open the door under any circumstance. | Đừng mở cửa trong bất cứ hoàn cảnh nào. | under the circumstances
combine | v | kəmˈbaɪn | kết hợp | Combine the eggs and the sugar. | Trộn trứng với đường. | combine with
crisis | n | ˈkraɪsɪs | khủng hoảng | The country is facing an energy crisis. | Đất nước đang đối mặt khủng hoảng năng lượng. | financial crisis
belong | v | bɪˈlɔːŋ | thuộc về | Does this umbrella belong to you? | Chiếc ô này có phải của bạn không? | belong to
manner | n | ˈmænər | cách thức; cung cách | She spoke in a friendly manner. | Cô ấy nói với thái độ thân thiện. | in a timely manner
affair | n | əˈfer | sự việc, sự kiện | The wedding was a small family affair. | Đám cưới là buổi họp mặt gia đình nhỏ. | current affairs
consist | v | kənˈsɪst | gồm có | Meals consist of soup, fish and rice. | Bữa ăn gồm súp, cá và cơm. | consist of
combination | n | ˌkɑːmbəˈneɪʃn | sự kết hợp | The dish is a combination of sweet and sour. | Món này kết hợp vị ngọt và chua. | a combination of
comparison | n | kəmˈperɪsən | sự so sánh | In comparison, this hotel is cheaper. | So ra thì khách sạn này rẻ hơn. | in comparison with
characteristic | n | ˌkærəktəˈrɪstɪk | đặc điểm | Honesty is an important characteristic. | Trung thực là một đức tính quan trọng. | a common characteristic
incident | n | ˈɪnsɪdənt | sự cố, vụ việc | The incident happened near the station. | Vụ việc xảy ra gần nhà ga. | report an incident
core | n | kɔːr | cốt lõi | Honesty is at the core of our business. | Trung thực là cốt lõi trong kinh doanh của chúng tôi. | core values
implication | n | ˌɪmpləˈkeɪʃn | hàm ý, hệ quả | Think about the cost implication first. | Hãy nghĩ đến hệ quả chi phí trước. | by implication
differ | v | ˈdɪfər | khác nhau | Opinions differ on this topic. | Có nhiều ý kiến khác nhau về chủ đề này. | differ from
derive | v | dɪˈraɪv | bắt nguồn, thu được | Many English words derive from Latin. | Nhiều từ tiếng Anh bắt nguồn từ tiếng La-tinh. | derive from
origin | n | ˈɔːrɪdʒɪn | nguồn gốc | The label shows the country of origin. | Nhãn ghi nước xuất xứ. | country of origin
fault | n | fɔːlt | lỗi | The accident was not your fault. | Tai nạn không phải lỗi của bạn. | find fault with
framework | n | ˈfreɪmwɜːrk | khuôn khổ | The report gives a framework for the project. | Báo cáo đưa ra khuôn khổ cho dự án. | a legal framework
exclude | v | ɪksˈkluːd | loại trừ | These prices exclude tax. | Giá này chưa gồm thuế. | exclude from
underlie | v | ˌʌndərˈlaɪ | nằm bên dưới, là nền tảng | Several reasons underlie this decision. | Có vài lý do đằng sau quyết định này. | underlie a problem
distinction | n | dɪˈstɪŋkʃɪn | sự phân biệt | There is a clear distinction between the two jobs. | Hai công việc này phân biệt rõ ràng. | make a distinction
attribute | n | ˈætrɪbjuːt | thuộc tính, phẩm chất | Patience is a useful attribute for teachers. | Kiên nhẫn là phẩm chất hữu ích với giáo viên. | attribute to
dependent | adj | dɪˈpendənt | phụ thuộc | The town is dependent on tourism. | Thị trấn phụ thuộc vào du lịch. | dependent on
significance | n | sɪɡˈnɪfɪkəns | ý nghĩa, tầm quan trọng | What is the significance of this date? | Ngày này có ý nghĩa gì? | of great significance
constitute | v | ˈkɑːnstətuːt | cấu thành | Women constitute half of our staff. | Phụ nữ chiếm một nửa nhân viên của chúng tôi. | constitute a risk
weakness | n | ˈwiːknəs | điểm yếu | My main weakness is spelling. | Điểm yếu chính của tôi là chính tả. | strengths and weaknesses
sake | n | seɪk | lợi ích | For safety's sake, wear a helmet. | Vì an toàn, hãy đội mũ bảo hiểm. | for the sake of
constraint | n | kənˈstreɪnt | sự hạn chế, ràng buộc | Time is our biggest constraint. | Thời gian là hạn chế lớn nhất của chúng tôi. | budget constraints
scope | n | skoʊp | phạm vi | That question is outside the scope of this talk. | Câu hỏi đó ngoài phạm vi bài nói này. | the scope of
limitation | n | ˌlɪməˈteɪʃn | sự hạn chế | The small screen is its main limitation. | Màn hình nhỏ là hạn chế chính của nó. | limitations of
stability | n | stəˈbɪlɪti | sự ổn định | The bank offers stability and trust. | Ngân hàng mang lại sự ổn định và tin cậy. | financial stability
complexity | n | kəmˈpleksəti | sự phức tạp | We did not expect the complexity of the task. | Chúng tôi không ngờ công việc phức tạp vậy. | the complexity of
uncertainty | n | ˌʌnˈsɜːrtənti | sự không chắc chắn | There is some uncertainty about the date. | Ngày giờ còn chưa chắc chắn. | a time of uncertainty
comprise | v | kəmˈpraɪz | bao gồm | The set should comprise six glasses. | Bộ này phải gồm sáu cái ly. | be comprised of
aspect | n | ˈæspekt | khía cạnh | We discussed every aspect of the plan. | Chúng tôi bàn mọi khía cạnh của kế hoạch. | an important aspect
classify | v | ˈklæsɪfaɪ | phân loại | We classify books by subject. | Chúng tôi phân loại sách theo chủ đề. | classify as
complication | n | ˌkɑːmpləˈkeɪʃn | sự rắc rối; biến chứng | A small complication delayed the project. | Một rắc rối nhỏ làm chậm dự án. | without complications
indirect | adj | ˌɪndəˈrekt | gián tiếp | He gave an indirect answer. | Anh ấy trả lời gián tiếp. | indirect costs
contrary | adj | ˈkɑːntreri | trái ngược | Contrary to the forecast, it stayed dry. | Trái với dự báo, trời vẫn khô ráo. | on the contrary
alike | adv | əˈlaɪk | giống nhau | The two sisters look alike. | Hai chị em trông giống nhau. | look alike
spite | n | spaɪt | (in spite of) mặc dù | In spite of the cold, they swam in the lake. | Mặc dù lạnh, họ vẫn bơi trong hồ. | in spite of
merit | n | ˈmerɪt | giá trị, công trạng | Promotion is based on merit. | Thăng chức dựa trên năng lực. | on merit
integral | adj | ˈɪntəɡrəl | không thể thiếu | Music is an integral part of the festival. | Âm nhạc là phần không thể thiếu của lễ hội. | an integral part
irrelevant | adj | ˌɪrˈreləvənt | không liên quan | That detail is irrelevant. | Chi tiết đó không liên quan. | irrelevant to
flaw | n | flɔː | khiếm khuyết | There is a flaw in the design. | Thiết kế có một khiếm khuyết. | a serious flaw
meaningful | adj | ˈmiːnɪŋfl | có ý nghĩa | She wants to do meaningful work. | Cô ấy muốn làm công việc có ý nghĩa. | a meaningful gift
resemble | v | rɪˈzembl | giống với | The twins resemble their father. | Cặp song sinh giống bố. | closely resemble
similarity | n | ˌsɪməˈlerɪti | sự giống nhau | I noticed the similarity between the two logos. | Tôi nhận ra hai logo giống nhau. | a similarity to
drawback | n | ˈdrɔːbæk | nhược điểm | The only drawback is the price. | Nhược điểm duy nhất là giá. | a major drawback
worthwhile | adj | ˌwɜːrθˈhwaɪl | đáng giá | The long trip was worthwhile. | Chuyến đi dài rất đáng. | a worthwhile project
adverse | adj | ædˈvɜːrs | bất lợi | The medicine has few adverse effects. | Thuốc này ít tác dụng phụ. | adverse weather
arbitrary | adj | ˈɑːrbɪtreri | tùy tiện | The choice of colors was arbitrary. | Việc chọn màu là tùy ý. | an arbitrary decision
scenario | n | səˈnerioʊ | kịch bản, tình huống | In the worst scenario, we lose one day. | Trong tình huống xấu nhất, ta mất một ngày. | the worst-case scenario
classification | n | ˌklæsɪfəˈkeɪʃn | sự phân loại | The classification of hotels uses stars. | Khách sạn được phân loại theo sao. | a classification system
comparative | adj | kəmˈperətɪv | mang tính so sánh | She wrote a comparative study of two cities. | Cô ấy viết nghiên cứu so sánh hai thành phố. | comparative advantage
complement | v | ˈkɑːmpləment | bổ sung cho | The sauce will complement the fish. | Nước sốt sẽ hợp với món cá. | complement each other
disadvantage | n | ˌdɪsədˈvæntɪdʒ | bất lợi | The main disadvantage is the noise. | Bất lợi chính là tiếng ồn. | at a disadvantage
identical | adj | aɪˈdentɪkl | giống hệt | The two keys look identical. | Hai chiếc chìa trông giống hệt nhau. | identical to
dilemma | n | dɪˈlemə | tình thế khó xử | She faced a difficult dilemma. | Cô ấy đối mặt tình thế khó xử. | a moral dilemma
likelihood | n | ˈlaɪklihʊd | khả năng xảy ra | There is little likelihood of rain. | Ít có khả năng mưa. | in all likelihood
essence | n | ˈesəns | bản chất, cốt lõi | In essence, the offer is the same. | Về bản chất, lời đề nghị vẫn vậy. | in essence
obstacle | n | ˈɑːbztəkl | trở ngại | Money is the main obstacle. | Tiền là trở ngại chính. | overcome an obstacle
contingent | adj | kənˈtɪndʒənt | phụ thuộc vào | The sale is contingent on a bank loan. | Việc bán phụ thuộc vào khoản vay ngân hàng. | contingent on
overlap | v | ˌoʊvərˈlæp | chồng lên, trùng | The two meetings overlap by an hour. | Hai cuộc họp trùng nhau một tiếng. | overlap with
respective | adj | rɪˈspektɪv | tương ứng, của từng người | They returned to their respective rooms. | Họ trở về phòng của mình. | their respective roles
intrinsic | adj | ɪnˈtrɪnzɪk | vốn có, nội tại | The ring has little intrinsic value. | Chiếc nhẫn ít có giá trị nội tại. | intrinsic value
spectrum | n | ˈspektrəm | quang phổ, phạm vi | The shop serves a wide spectrum of customers. | Cửa hàng phục vụ nhiều nhóm khách. | a broad spectrum
predictable | adj | priˈdɪktəbl | có thể đoán trước | The end of the film was predictable. | Cái kết của phim dễ đoán. | predictable results
chaos | n | ˈkeɪɑːs | sự hỗn loạn | The storm caused chaos on the roads. | Cơn bão gây hỗn loạn trên đường. | in chaos
inherent | adj | ɪnˈherənt | vốn có | There are risks inherent in any sport. | Môn thể thao nào cũng có rủi ro vốn có. | inherent in
separation | n | ˌsepəˈreɪʃn | sự tách rời | The wall gives a separation between the desks. | Bức tường ngăn cách các bàn. | separation from
reliance | n | rɪˈlaɪəns | sự phụ thuộc | We want to cut our reliance on oil. | Chúng tôi muốn giảm phụ thuộc vào dầu. | reliance on
clash | v | klæʃ | xung đột, trùng | The meeting may clash with my class. | Cuộc họp có thể trùng với lớp học của tôi. | clash with
substitution | n | ˌsʌbstəˈtuːʃn | sự thay thế | The menu allows one substitution. | Thực đơn cho đổi một món. | a substitution for
indirectly | adv | ˌɪndəˈrektli | gián tiếp | The storm indirectly affected prices. | Cơn bão ảnh hưởng gián tiếp đến giá. | directly or indirectly
entail | v | ɪnˈteɪl | đòi hỏi, kéo theo | What does the job entail? | Công việc này gồm những gì? | entail doing something
encompass | v | ɪnˈkʌmpəs | bao gồm | The tour will encompass five cities. | Chuyến đi sẽ gồm năm thành phố. | encompass a range of
relevance | n | ˈreləvəns | sự liên quan | What is the relevance of this question? | Câu hỏi này liên quan gì? | of little relevance
originate | v | əˈrɪdʒɪneɪt | bắt nguồn | Where did this dish originate? | Món này bắt nguồn từ đâu? | originate from
hurdle | n | ˈhɜːrdl | trở ngại | Money is the first hurdle. | Tiền là trở ngại đầu tiên. | clear a hurdle
prone | adj | proʊn | dễ bị | The area is prone to floods. | Khu vực này dễ bị lũ. | prone to
unpredictable | adj | ˌʌnpriˈdɪktəbl | khó đoán | Mountain weather is unpredictable. | Thời tiết vùng núi khó đoán. | highly unpredictable
outweigh | v | ˌaʊˈtweɪ | vượt trội hơn | The benefits outweigh the risks. | Lợi ích lớn hơn rủi ro. | far outweigh
imbalance | n | ɪmˈbæləns | sự mất cân bằng | There is an imbalance between supply and demand. | Cung và cầu mất cân bằng. | a trade imbalance
unrelated | adj | ˌʌnrəˈleɪtɪd | không liên quan | The two problems are unrelated. | Hai vấn đề không liên quan nhau. | unrelated to
`],
];
