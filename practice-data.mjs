export const practiceChoices=[
  ['I would like ___ water, please.',['some','many','a few','anyone'],0,'Dùng some với danh từ không đếm được water khi đề nghị hoặc yêu cầu.'],
  ['The library opens ___ eight o’clock.',['in','on','at','for'],2,'Dùng at trước một giờ cụ thể.'],
  ['Chọn từ chỉ người mua hàng.',['customer','shelf','receipt','price'],0,'Customer là khách hàng, còn receipt là hóa đơn.'],
  ['Last weekend, we ___ a museum.',['visit','visited','visits','visiting'],1,'Last weekend chỉ thời điểm đã qua. Dùng visited ở quá khứ đơn.'],
  ['This box is ___ than that one.',['heavy','heaviest','more heavy','heavier'],3,'Heavy chuyển y thành i rồi thêm -er khi so sánh hơn.'],
  ['“The train is on time” nghĩa là gì?',['Tàu đúng giờ','Tàu đến sớm','Tàu đã bị hủy','Tàu chạy rất chậm'],0,'On time nghĩa là đúng giờ hoặc đúng lịch.'],
  ['Please ___ the lights before you leave.',['look up','turn off','pick up','find out'],1,'Turn off nghĩa là tắt thiết bị hoặc đèn.'],
  ['Chọn từ để nối lý do: “I walked home ___ the bus was late.”',['but','or','because','although'],2,'Because giới thiệu lý do người nói đi bộ về.'],
  ['Chọn câu dùng đúng “enough”.',['I have enough time.','I enough have time.','I have time enough to.','Enough I have time.'],0,'Enough đứng trước danh từ time trong cấu trúc have enough time.'],
  ['“Could you give me a hand?” là lời đề nghị gì?',['Mời bắt tay','Nhờ giúp đỡ','Xin phép rời đi','Hỏi đường'],1,'Give someone a hand là thành ngữ chỉ việc giúp ai đó.'],
  ['There are ___ apples on the table.',['a little','much','a few','every'],2,'A few dùng với danh từ đếm được số nhiều như apples.'],
  ['We missed the first bus, ___ we waited for the next one.',['although','but','because','so'],3,'So nối nguyên nhân “lỡ xe” với kết quả “đợi xe tiếp theo”.']
].map(([question,options,correct,explanation],index)=>({
  id:'choice-'+(index+1),question,options,correct,explanation
}));

const choices=(prefix,items)=>items.map(([question,answer,distractors,explanation],index)=>({
  id:`${prefix}-${index+1}`,question,options:[answer,...distractors],correct:0,explanation
}));

export const grammarChoices=choices('grammar',[
  ['My parents usually ___ to work by bus.','go',['goes','are going','went'],'Thói quen dùng hiện tại đơn. My parents là số nhiều nên dùng go.'],
  ['Listen! Someone ___ at the door.','is knocking',['knock','knocked','has knocked yesterday'],'Listen! hướng sự chú ý đến hành động đang diễn ra.'],
  ['There ___ a laptop and two books on the desk.','is',['are being','be','have'],'Danh từ đầu tiên sau there là a laptop, nên dùng there is.'],
  ['She ___ her homework before dinner yesterday.','finished',['finishes','has finished','is finishing'],'Yesterday là mốc đã kết thúc nên dùng quá khứ đơn.'],
  ['While I was cooking, the phone ___.','rang',['rings','is ringing','has rung'],'Tiếng chuông xen vào hành động đang diễn ra ở quá khứ.'],
  ['I ___ this book twice so far.','have read',['read yesterday','am reading','will read'],'So far nghĩa là tính đến hiện tại. Hai lần đã đọc được diễn đạt bằng hiện tại hoàn thành.'],
  ['They have known each other ___ 2022.','since',['for','during','until'],'Since đi với mốc bắt đầu, còn for đi với khoảng thời gian.'],
  ['If it rains tomorrow, we ___ indoors.','will stay',['would stay','stayed','would have stayed'],'Điều kiện có thể xảy ra trong tương lai dùng if + hiện tại đơn và will + động từ.'],
  ['If I ___ more time, I would learn another language.','had',['have','will have','am having'],'Điều kiện giả định ở hiện tại dùng if + quá khứ đơn.'],
  ['The windows ___ every Friday.','are cleaned',['clean','were cleaning','is cleaned'],'The windows nhận hành động. Bị động ở hiện tại số nhiều dùng are cleaned.'],
  ['The parcel ___ yesterday morning.','was delivered',['has delivered','is delivered','were delivered'],'Quá khứ đơn bị động với chủ ngữ số ít dùng was delivered.'],
  ['The person ___ helped me was a neighbour.','who',['where','whose','when'],'Who thay cho người và là chủ ngữ của helped.'],
  ['That is the café ___ we first met.','where',['who','whose','what'],'Where thay cho nơi chốn. We first met đã có chủ ngữ và động từ.'],
  ['The girl ___ backpack is blue is my cousin.','whose',['who','which','where'],'Whose thể hiện quan hệ sở hữu giữa the girl và backpack.'],
  ['She enjoys ___ novels on the train.','reading',['read','to reading','has read'],'Sau enjoy dùng động từ dạng V-ing.'],
  ['We decided ___ a later train.','to take',['taking','take','took'],'Sau decide dùng to + động từ nguyên mẫu.'],
  ['My grandparents used to ___ near the sea.','live',['living','lived','to live'],'Used to + động từ nguyên mẫu nói về thói quen hay trạng thái trong quá khứ.'],
  ['You ___ bring a pen. We have some here.','don’t have to',['mustn’t','can’t','haven’t'],'Don’t have to diễn tả việc không bắt buộc. Mustn’t diễn tả điều bị cấm.'],
  ['Passengers ___ open the door while the train is moving.','mustn’t',['don’t have to','needn’t','would rather'],'Mustn’t diễn tả lệnh cấm. Needn’t và don’t have to chỉ sự không bắt buộc.'],
  ['I need ___ information before I decide.','some',['a few','many','several'],'Information là danh từ không đếm được, dùng với some.'],
  ['The revised text contains ___ errors than the first draft.','fewer',['less','fewest','much'],'Errors là danh từ đếm được số nhiều. Dạng so sánh là fewer errors.'],
  ['This route is ___ than the one we took yesterday.','shorter',['shortest','more short','short'],'Tính từ ngắn short thêm -er ở dạng so sánh hơn.'],
  ['I’m not tall ___ to reach the top shelf.','enough',['too','so','much'],'Enough đứng sau tính từ trong cấu trúc adjective + enough + to.'],
  ['Do you know where ___?','the station is',['is the station','does the station be','the station does'],'Câu hỏi gián tiếp dùng trật tự chủ ngữ rồi đến động từ.'],
  ['By the time I arrived, the meeting ___ already started.','had',['has','is','was'],'Quá khứ hoàn thành diễn tả cuộc họp bắt đầu trước thời điểm tôi đến.'],
  ['The box was ___ heavy that I couldn’t lift it.','so',['such','too','enough'],'Cấu trúc so + tính từ + that chỉ kết quả.'],
  ['Although the room was small, ___ comfortable.','it was',['but it was','because it was','so was it'],'Although đã nối hai ý đối lập. Mệnh đề chính dùng it was.'],
  ['The teacher asked me ___ the door.','to close',['close','closed','closing'],'Cấu trúc ask someone to do something.'],
  ['You haven’t seen my keys, ___?','have you',['haven’t you','do you','did you'],'Mệnh đề phủ định haven’t đi với đuôi khẳng định have you.'],
  ['Not only ___ the report, but she also checked every figure.','did she write',['she wrote','she did write','wrote she'],'Not only ở đầu mệnh đề dẫn đến đảo trợ động từ did lên trước chủ ngữ.'],
  ['Neither of these keys ___ the front door.','opens',['open it','opening','are opening'],'Neither of these keys được hiểu là không chìa nào trong hai chìa, nên dùng opens ở đây.'],
  ['My brother and I made the cake by ___.','ourselves',['ours','our','us'],'By ourselves nghĩa là tự chúng tôi làm.'],
  ['This is ___ first time I’ve tried kayaking.','the',['a','an','some'],'Dùng the với số thứ tự khi nói đến một lần cụ thể, như the first time.'],
  ['The room is too noisy ___ here.','to study',['studying','study','to studying'],'Dùng too + tính từ + to + động từ.'],
  ['We’ll leave as soon as the rain ___.','stops',['will stop','would stop','stopped'],'Sau as soon as dùng hiện tại đơn để chỉ thời điểm trong tương lai trong câu này.'],
  ['He ___ be at home. I just saw him at the airport.','can’t',['must','should likely','has to'],'Can’t thể hiện suy luận rằng việc anh ấy đang ở nhà là không thể.'],
  ['I wish I ___ how to fix this computer.','knew',['know','will know','have known'],'Dùng wish + quá khứ đơn cho điều mong muốn trái với hiện tại.'],
  ['It took us an hour ___ the room.','to paint',['painting','painted','paint'],'Cấu trúc It takes someone time to do something.'],
  ['My phone needs ___. The screen is cracked.','repairing',['repair','to repairing','repaired it'],'Need + V-ing có nghĩa là cần được làm, như needs repairing.'],
  ['She is the ___ runner on the team.','fastest',['faster','most fast','fastly'],'So sánh nhất của fast là fastest.'],
  ['If I had checked the time, I ___ the train.','wouldn’t have missed',['won’t miss','don’t miss','didn’t miss'],'Điều kiện trái với quá khứ dùng if + had + quá khứ phân từ, rồi would have + quá khứ phân từ.'],
  ['Hardly ___ down when the bell rang.','had we sat',['we had sat','did we sat','had sat we'],'Hardly đứng đầu câu đi với đảo ngữ, thường theo mẫu Hardly had … when ….']
]);

export const vocabularyChoices=choices('vocabulary',[
  ['“You are right.” Từ “right” nghĩa là gì?','Đúng',['Bên phải','Quyền lợi','Ngay lập tức'],'Right là tính từ nghĩa là đúng trong cấu trúc You are right.'],
  ['I forgot my pen. Can I ___ yours for a minute?','borrow',['lend','return','deliver'],'Borrow là mượn của người khác. Lend là cho người khác mượn.'],
  ['Please keep the ___ in case you need to return the shirt.','receipt',['recipe','menu','ticket'],'Receipt là hóa đơn mua hàng. Recipe là công thức nấu ăn.'],
  ['“My alarm goes off at six.” Chuông làm gì vào lúc sáu giờ?','Reo',['Tắt','Hỏng','Chạy chậm lại'],'Go off nói về chuông hoặc báo động nghĩa là reo.'],
  ['We need to ___ a decision by Friday.','make',['do','take away','put'],'Make a decision là cụm từ thường dùng với nghĩa đưa ra quyết định.'],
  ['The flight was ___ because of fog. We left two hours later.','delayed',['cancelled','finished','advanced'],'Delayed nghĩa là bị chậm. Chuyến bay vẫn cất cánh sau đó.'],
  ['“The instructions were vague.” Từ “vague” nghĩa là gì?','Mơ hồ',['Chi tiết','Sai chính tả','Khẩn cấp'],'Vague mô tả thông tin thiếu cụ thể hoặc thiếu rõ ràng.'],
  ['We ran ___ milk, so I went to the shop.','out of',['over','into','through'],'Run out of nghĩa là hết một thứ gì đó.'],
  ['Could you ___ this form before your appointment?','fill in',['turn down','take off','look after'],'Fill in a form là điền thông tin vào biểu mẫu.'],
  ['“I’ll look after your cat this weekend.” Người nói sẽ làm gì?','Chăm sóc mèo',['Tìm kiếm mèo','Nhìn theo mèo','Dạy mèo chạy'],'Look after nghĩa là chăm sóc hoặc trông nom.'],
  ['The path was ___, so only one person could walk along it at a time.','narrow',['smooth','deep','crowded'],'Narrow nghĩa là hẹp. Lối đi chỉ đủ cho một người mỗi lượt.'],
  ['I felt ___ when I heard that everyone was safe.','relieved',['jealous','confused','ashamed'],'Relieved là nhẹ nhõm khi nỗi lo đã qua.'],
  ['We bought a reusable bottle to ___ waste.','reduce',['repeat','replace with','remove from'],'Reduce waste nghĩa là giảm lượng chất thải.'],
  ['“There is a shortage of nurses.” Từ “shortage” nghĩa là gì?','Sự thiếu hụt',['Sự gia tăng','Một danh sách ngắn','Việc đào tạo'],'A shortage of nurses là tình trạng thiếu y tá.'],
  ['The team must ___ the deadline, so we submitted the report on Friday.','meet',['grow','reserve','follow up on'],'Meet a deadline nghĩa là hoàn thành công việc đúng hạn.'],
  ['Please ___ the volume. I can’t hear the speaker.','turn up',['turn down','give up','put away'],'Turn up the volume nghĩa là tăng âm lượng.'],
  ['“She turned down the offer.” Cô ấy đã làm gì?','Từ chối lời đề nghị',['Chấp nhận lời đề nghị','Tìm một lời đề nghị','Đặt ra điều kiện mới'],'Turn down an offer nghĩa là từ chối một lời đề nghị.'],
  ['I want to ___ how much this ticket costs before I buy it.','find out',['get over','put off','look after'],'Find out nghĩa là tìm hiểu hoặc phát hiện ra thông tin.'],
  ['The new device is ___ with my phone, so they can connect.','compatible',['fragile','remote','temporary'],'Compatible nghĩa là tương thích, có thể hoạt động cùng nhau.'],
  ['“His argument lacked evidence.” Điều gì còn thiếu?','Bằng chứng',['Ý kiến','Thời gian','Mục tiêu'],'Evidence là dữ kiện hoặc bằng chứng dùng để hỗ trợ một lập luận.'],
  ['Her first draft was messy, but she ___ it before submitting it.','revised',['ignored','forgot','misplaced'],'Revise a draft nghĩa là xem lại và chỉnh sửa bản nháp.'],
  ['The rules are ___ to beginners and experienced players alike.','applicable',['opposed','attached','invisible'],'Applicable to chỉ phạm vi mà quy tắc có thể áp dụng.'],
  ['The village is ___, with no major town nearby.','remote',['urban','central','nearby'],'Remote nghĩa là xa xôi, cách xa khu dân cư lớn.'],
  ['“She took the feedback into account.” Cô ấy đã làm gì?','Cân nhắc các góp ý',['Xóa các góp ý','Ghi góp ý vào tài khoản','Từ chối mọi góp ý'],'Take something into account nghĩa là tính đến hoặc xem xét điều gì.'],
  ['The change was ___: it had almost no effect on the final result.','negligible',['dramatic','essential','controversial'],'Negligible nghĩa là nhỏ đến mức có thể bỏ qua.'],
  ['The organisation adopted measures to ___ the risk of fire.','mitigate',['increase','ignore','confirm'],'Mitigate the risk nghĩa là giảm mức độ hoặc tác động của rủi ro.'],
  ['The report was ___, covering every step of the process.','comprehensive',['brief','ambiguous','optional'],'Comprehensive nghĩa là toàn diện, bao quát đầy đủ.'],
  ['“We need a viable alternative.” Từ “viable” nghĩa là gì?','Khả thi',['Phức tạp','Có sẵn miễn phí','Đã được thử nghiệm'],'Viable là có khả năng thực hiện hoặc vận hành thành công.'],
  ['His explanation was ___: each step followed logically from the previous one.','coherent',['contradictory','fragmented','irrelevant'],'Coherent nghĩa là mạch lạc và có trình tự hợp lý.'],
  ['The medicine can ___ the symptoms, but it cannot cure the illness.','alleviate',['trigger','measure','prolong'],'Alleviate symptoms nghĩa là làm dịu hoặc giảm bớt triệu chứng.'],
  ['Please ___ me to call the dentist tomorrow.','remind',['remember','notice','recognise'],'Remind someone to do something nghĩa là nhắc người đó làm việc gì.'],
  ['“I came across an old photo.” Người nói tìm thấy ảnh như thế nào?','Tình cờ thấy',['Đặt mua','Tự chụp','Được nhờ đi tìm'],'Come across nghĩa là tình cờ gặp hoặc nhìn thấy.'],
  ['We agreed to ___ the meeting until next week.','put off',['bring up','carry out','get through'],'Put off nghĩa là hoãn sang lúc khác.'],
  ['We can’t ___ a new computer this month. It costs too much.','afford',['charge','owe','earn'],'Afford là có đủ tiền để mua hoặc chi trả.'],
  ['The glass is ___. Please wrap it carefully.','fragile',['flexible','waterproof','transparent'],'Fragile mô tả đồ dễ vỡ hoặc dễ hỏng.'],
  ['Use a ___ source before sharing the news.','reliable',['random','temporary','confusing'],'Reliable nghĩa là đáng tin cậy.'],
  ['“The town is prone to flooding.” Từ “prone” nghĩa là gì?','Dễ gặp phải',['Được bảo vệ khỏi','Có kế hoạch ngăn','Vừa thoát khỏi'],'Prone to nghĩa là dễ bị hoặc có xu hướng gặp điều gì.'],
  ['I couldn’t ___ what she was saying. The room was too noisy.','make out',['fill out','hand out','work on'],'Make out nghĩa là nghe, nhìn hoặc hiểu được khi hơi khó nhận ra.'],
  ['The jacket is a little loose. Do you have a smaller ___?','size',['style','receipt','colour'],'Trong cửa hàng quần áo, size là cỡ hoặc kích thước.'],
  ['The staff will ___ regular checks to make sure the equipment is safe.','carry out',['run into','put down','turn away'],'Carry out a check nghĩa là tiến hành kiểm tra.'],
  ['“The two accounts differ substantially.” Từ “substantially” diễn tả mức độ nào?','Khác đáng kể',['Khác một chút','Giống hệt','Khác theo cùng một hướng'],'Substantially nghĩa là đáng kể hoặc ở mức lớn.'],
  ['The fabric ___ heat, so it helps keep you warm.','retains',['releases','reflects away','removes'],'Retain nghĩa là giữ lại. Retain heat là giữ nhiệt.']
]);

export const practiceShort=[
  ['Viết dạng quá khứ của “go”.',['went'],'Go là động từ bất quy tắc. Dạng quá khứ đơn là went.'],
  ['Điền một từ: “My sister ___ breakfast at seven.” Dùng động từ have.',['has'],'My sister là ngôi thứ ba số ít. Have chuyển thành has.'],
  ['Viết từ tiếng Anh nghĩa là “thư viện”.',['library'],'Library là nơi đọc hoặc mượn sách. Bookshop là hiệu sách.'],
  ['Điền giới từ: “I was born ___ July.”',['in'],'Dùng in với tháng trong năm.'],
  ['Viết dạng số nhiều của “child”.',['children'],'Child có dạng số nhiều bất quy tắc là children.'],
  ['Điền một từ: “Yesterday it ___ sunny.” Dùng động từ be.',['was'],'It ở quá khứ đơn đi với was.'],
  ['Viết dạng so sánh hơn của “easy”.',['easier'],'Đổi y thành i rồi thêm -er.'],
  ['Điền một từ: “Can you ___ me with this box?” Dùng từ nghĩa là giúp.',['help'],'Sau can dùng động từ nguyên mẫu help.'],
  ['Viết dạng rút gọn của “I am”.',["I'm"],'Dùng dấu nháy thay cho chữ a trong am.'],
  ['Điền một từ: “They are interested ___ photography.”',['in'],'Cụm interested in nghĩa là quan tâm đến.'],
  ['Viết từ tiếng Anh nghĩa là “hóa đơn mua hàng” bắt đầu bằng chữ r.',['receipt'],'Receipt là chứng từ bạn nhận sau khi thanh toán.'],
  ['Viết dạng phủ định của “does” bằng một hoặc hai từ.',['does not',"doesn't"],'Có thể viết đầy đủ does not hoặc dạng rút gọn doesn’t.'],
  ['Điền một từ: “You need an umbrella ___ it is raining.”',['because','as','since'],'Because, as và since đều có thể giới thiệu lý do trong câu này.'],
  ['Viết dạng V-ing của “make”.',['making'],'Bỏ e cuối make rồi thêm -ing.'],
  ['Điền một từ chỉ tần suất: “I ___ miss the bus. I am always early.”',['never'],'Never nghĩa là không bao giờ.'],
  ['Điền giới từ: “The lesson starts ___ 9:30.”',['at'],'Dùng at với giờ cụ thể.'],
  ['Viết dạng quá khứ của “buy”.',['bought'],'Buy là động từ bất quy tắc, có dạng quá khứ là bought.'],
  ['Viết dạng số nhiều của “tomato”.',['tomatoes'],'Thêm -es vào cuối tomato thành tomatoes.'],
  ['Điền dạng đúng của live: “They have ___ here since 2020.”',['lived'],'Have + quá khứ phân từ. Dạng quá khứ phân từ của live là lived.'],
  ['Điền động từ khiếm khuyết chỉ khả năng trong quá khứ: “At age six, Mia ___ swim.”',['could'],'Could diễn tả khả năng trong quá khứ.'],
  ['Điền một từ: “Please ___ a seat.”',['take'],'Take a seat là lời mời ngồi.'],
  ['Viết dạng quá khứ phân từ của “choose”.',['chosen'],'Choose, chose, chosen lần lượt là nguyên mẫu, quá khứ đơn và quá khứ phân từ.'],
  ['Điền từ chỉ kết quả: “It was late, ___ we went home.”',['so'],'So nối nguyên nhân và kết quả.'],
  ['Điền giới từ: “I am looking forward ___ our trip.”',['to'],'Cụm look forward to có nghĩa là mong chờ.'],
  ['Viết dạng so sánh nhất của “good”, không kèm the.',['best'],'Good có dạng so sánh hơn better và so sánh nhất best.'],
  ['Viết động từ bắt đầu bằng r có nghĩa là “giảm bớt”.',['reduce'],'Reduce nghĩa là giảm số lượng, mức độ hoặc kích thước.'],
  ['Điền một từ: “My bag is heavier ___ yours.”',['than'],'Than nối hai đối tượng khi so sánh hơn.'],
  ['Viết dạng quá khứ đơn của “teach”.',['taught'],'Teach có dạng quá khứ đơn bất quy tắc là taught.'],
  ['Viết dạng quá khứ phân từ của “break”.',['broken'],'Break, broke, broken là ba dạng thông dụng.'],
  ['Điền giới từ: “The keys belong ___ Anna.”',['to'],'Belong to nghĩa là thuộc về ai.'],
  ['Điền một từ: “Look ___ the word in a dictionary.”',['up'],'Look up a word nghĩa là tra từ.'],
  ['Viết dạng số nhiều của “foot”.',['feet'],'Số nhiều của foot là feet.'],
  ['Điền mạo từ: “She waited for ___ hour.”',['an'],'Hour bắt đầu bằng âm nguyên âm nên dùng an.'],
  ['Viết dạng V-ing của “run”.',['running'],'Gấp đôi phụ âm n cuối rồi thêm -ing.'],
  ['Điền từ chỉ lý do bắt đầu bằng b: “I left ___ I was tired.”',['because'],'Because dùng để giới thiệu lý do.'],
  ['Viết dạng quá khứ đơn của “leave”.',['left'],'Leave có dạng quá khứ đơn là left.'],
  ['Điền giới từ: “The book was written ___ her.”',['by'],'By giới thiệu người thực hiện hành động trong câu bị động.'],
  ['Viết từ tiếng Anh bắt đầu bằng d có nghĩa là “từ điển”.',['dictionary'],'Dictionary là từ điển.'],
  ['Điền một từ: “She is good ___ solving puzzles.”',['at'],'Good at nghĩa là giỏi về một việc hay lĩnh vực.'],
  ['Viết dạng so sánh hơn của “bad”.',['worse'],'Bad, worse, worst là ba cấp độ so sánh bất quy tắc.']
].map(([question,acceptedAnswers,explanation],index)=>({
  id:'short-'+(index+1),type:'short',question,acceptedAnswers,explanation
}));

export const practiceTrueFalse=[
  ['“An hour” dùng đúng mạo từ.',true,'Hour bắt đầu bằng âm nguyên âm vì h không được phát âm. Vì vậy dùng an.'],
  ['Câu “She go to school every day” đúng ngữ pháp.',false,'She là ngôi thứ ba số ít nên go đổi thành goes.'],
  ['“Last night” thường chỉ một thời điểm trong quá khứ.',true,'Last night nghĩa là đêm qua.'],
  ['“Much books” là cách nói đúng để chỉ nhiều sách.',false,'Books đếm được. Dùng many books.'],
  ['Trong “I am reading now”, hành động đang diễn ra.',true,'Am reading là thì hiện tại tiếp diễn và now chỉ ngay bây giờ.'],
  ['“Borrow” và “lend” đều có nghĩa là cho mượn.',false,'Borrow là mượn từ người khác, lend là cho người khác mượn.'],
  ['“Quiet” và “quite” viết khác nhau và có nghĩa khác nhau.',true,'Quiet là yên tĩnh, quite là khá hoặc hoàn toàn tùy ngữ cảnh.'],
  ['“There is two chairs” đúng ngữ pháp.',false,'Two chairs là số nhiều nên dùng There are.'],
  ['“Could you open the window?” có thể là một yêu cầu lịch sự.',true,'Could you là cách nhờ người khác làm gì một cách lịch sự.'],
  ['“Fewer” thường dùng với danh từ đếm được.',true,'Ví dụ fewer mistakes nghĩa là ít lỗi hơn.'],
  ['“On Monday” là cách dùng giới từ đúng với ngày trong tuần.',true,'Dùng on với ngày trong tuần.'],
  ['Dạng quá khứ của “eat” là “eated”.',false,'Eat có dạng quá khứ bất quy tắc là ate.'],
  ['“I have a little milk” nói về một lượng sữa nhỏ.',true,'A little đứng trước danh từ không đếm được như milk.'],
  ['“You mustn’t enter” có nghĩa là bạn có thể vào nếu muốn.',false,'Mustn’t biểu thị điều bị cấm.'],
  ['Câu “The film was boring” nói rằng bộ phim gây chán.',true,'Boring miêu tả thứ gây cảm giác chán. Bored miêu tả người cảm thấy chán.'],
  ['“Bigger” là dạng so sánh nhất của “big”.',false,'Bigger là dạng so sánh hơn. So sánh nhất là biggest.'],
  ['“Because” có thể giới thiệu nguyên nhân trong câu.',true,'Mệnh đề sau because trả lời tại sao việc trước đó xảy ra.'],
  ['“Their” và “they’re” có thể thay thế cho nhau trong mọi câu.',false,'Their chỉ sở hữu, còn they’re là dạng rút gọn của they are.'],
  ['“She has lived here for three years” có thể nói về người vẫn đang sống ở đây.',true,'Hiện tại hoàn thành với for nối một khoảng thời gian quá khứ với hiện tại.'],
  ['“He suggested to go by train” dùng đúng cấu trúc với suggest.',false,'Có thể viết He suggested going by train. Sau suggest dùng V-ing hoặc mệnh đề.'],
  ['“Reliable” có nghĩa là đáng tin cậy.',true,'A reliable source là một nguồn đáng tin cậy.'],
  ['“I’m used to waking up early” nghĩa là tôi đã quen dậy sớm.',true,'Be used to + V-ing nghĩa là đã quen với một việc.'],
  ['“I look forward to meet you” dùng đúng dạng động từ.',false,'To trong look forward to là giới từ. Dùng meeting sau to.'],
  ['“A receipt” và “a recipe” cùng có nghĩa là hóa đơn.',false,'Receipt là hóa đơn. Recipe là công thức nấu ăn.'],
  ['Trong “The work was completed yesterday”, chủ ngữ nhận hành động.',true,'Was completed là dạng bị động ở quá khứ đơn.'],
  ['“The meeting has been postponed” nghĩa là cuộc họp đã được dời lịch.',true,'Postpone nghĩa là hoãn sang một thời điểm muộn hơn.'],
  ['“I am agree with you” đúng ngữ pháp.',false,'Agree là động từ. Dùng I agree with you.'],
  ['Câu “They live next door” có thể nói về hàng xóm.',true,'Next door nghĩa là ở nhà hoặc phòng kế bên.'],
  ['“A piece of advice” là cách đếm một lời khuyên.',true,'Advice không đếm được. Có thể đếm bằng a piece of advice.'],
  ['“Buy” có quá khứ đơn là “buyed”.',false,'Quá khứ đơn của buy là bought.'],
  ['“She sings well” dùng “well” để bổ nghĩa cho động từ.',true,'Well là trạng từ chỉ cách cô ấy hát.'],
  ['“During two hours” là cách dùng thông thường để nói kéo dài hai giờ.',false,'Dùng for two hours để chỉ khoảng thời gian kéo dài.'],
  ['“Pick someone up” có thể nghĩa là đến đón ai.',true,'Ví dụ I’ll pick you up at the station.'],
  ['“If I were you” dùng để đưa ra lời khuyên trong tình huống giả định.',true,'If I were you, I would … nghĩa là nếu tôi ở vị trí của bạn, tôi sẽ …'],
  ['“Sensitive” và “sensible” luôn cùng nghĩa.',false,'Sensitive là nhạy cảm. Sensible là hợp lý hoặc biết suy xét.'],
  ['“The books are on the shelf” hòa hợp chủ ngữ và động từ.',true,'Books là số nhiều nên dùng are.'],
  ['“I have been waiting since an hour” dùng đúng giới từ.',false,'An hour là khoảng thời gian. Dùng for an hour.'],
  ['“I would rather stay home” dùng động từ nguyên mẫu sau rather.',true,'Trong cấu trúc would rather + động từ, dùng stay.'],
  ['“Luggage” thường có dạng số nhiều “luggages”.',false,'Luggage là danh từ không đếm được, thường không thêm -s.'],
  ['“The two plans are similar” nghĩa là hai kế hoạch giống nhau ở một số điểm.',true,'Similar nghĩa là tương tự, có những điểm giống nhau.']
].map(([question,answer,explanation],index)=>({
  id:'true-false-'+(index+1),type:'true-false',question,options:['Đúng','Sai'],correct:answer?0:1,explanation
}));

export const readingPassages=[
  {
    id:'library',
    title:'A Saturday at the Library',
    paragraphs:[
      'Every Saturday morning, Linh rides her bike to the library. She usually borrows one book, but this week she took two because a holiday was coming. One book was a story about the sea. The other taught her how to draw birds.',
      'Before going home, Linh joined a drawing activity at the library. She stayed for thirty minutes and drew a small owl. Next Saturday, she wants to show her drawing to the librarian.'
    ],
    questions:[
      ['How does Linh get to the library?',['By bus','By bike','On foot','By train'],1,'Câu “Linh rides her bike to the library” cho biết Linh đi xe đạp.'],
      ['Why did she borrow two books?',['The holiday was coming.','The library was closing.','Her friend asked for a book.','She lost her first book.'],0,'Đoạn đầu nêu lý do “because a holiday was coming”.'],
      ['What did one of the books teach her?',['How to swim','How to ride a bike','How to draw birds','How to write stories'],2,'Cuốn thứ hai dạy Linh vẽ chim.'],
      ['How long did she stay for the drawing activity?',['Ten minutes','Twenty minutes','An hour','Thirty minutes'],3,'Đoạn hai nói “She stayed for thirty minutes”.'],
      ['Who does she want to show the drawing to?',['Her teacher','The librarian','Her cousin','The bus driver'],1,'Câu cuối xác định người xem là thủ thư.']
    ]
  },
  {
    id:'garden',
    title:'A Garden Above the Street',
    paragraphs:[
      'The residents of River House started a small garden on their roof in April. There was no space for a garden beside the building, so they reused old boxes as planters on the roof. They planted tomatoes, beans and mint.',
      'Each family takes turns watering the plants. When it rains, they collect water in a large container. In July, they shared their first tomatoes at a dinner. This year, they plan to add flowers to attract more bees.'
    ],
    questions:[
      ['Where did the residents start their garden?',['Beside the building','On the roof','In the street','At a nearby school'],1,'Vườn được đặt trên mái vì không có đất trống cạnh tòa nhà.'],
      ['What did they reuse as planters?',['Glass bottles','Old bags','Old boxes','Broken chairs'],2,'Đoạn đầu nêu rõ họ dùng lại những chiếc hộp cũ.'],
      ['What do the families do in turns?',['They water the plants.','They buy new boxes.','They paint the roof.','They carry flowers downstairs.'],0,'Take turns watering nghĩa là thay phiên nhau tưới cây.'],
      ['When did they share their first tomatoes?',['In April','In May','In June','In July'],3,'Đoạn hai có cụm “In July, they shared their first tomatoes”.'],
      ['Why do they want to add flowers?',['To attract bees','To grow more beans','To shade the roof','To sell them'],0,'Cụm “to attract more bees” chỉ mục đích trồng thêm hoa.']
    ]
  },
  {
    id:'study',
    title:'A Shorter Study Plan',
    paragraphs:[
      'At first, Nam studied English for one hour on Sunday and did nothing during the week. He often forgot the new words. Then he changed his plan. He now studies for fifteen minutes after dinner on four days each week.',
      'On the first day, he reads the words and creates flashcards. On the other days, he tries to remember the meanings before he turns the cards over. On Fridays, he uses two words to write a short message to a friend. He says the shorter lessons are easier to keep up with.'
    ],
    questions:[
      ['When did Nam use to study?',['Every evening','On Sunday','Before breakfast on Monday','Only on Fridays'],1,'Lịch cũ chỉ có một giờ học vào Chủ nhật.'],
      ['How long is each new study session?',['Ten minutes','An hour','Fifteen minutes','Thirty minutes'],2,'Kế hoạch mới là mười lăm phút sau bữa tối.'],
      ['What does Nam do on the first day?',['Writes to a friend','Creates flashcards','Takes a long test','Reads the answers aloud'],1,'Ngày đầu Nam đọc các từ và làm flashcard.'],
      ['What does he try before turning over each card?',['To recall the meaning','To spell his name','To call a friend','To translate the whole text'],0,'Nam cố nhớ nghĩa trước khi lật thẻ.'],
      ['Why does he like the shorter lessons?',['He never has to write.','They are easier to maintain.','They take more time.','They use no new words.'],1,'Keep up with ở đây nghĩa là theo và duy trì lịch học.']
    ]
  },
  {
    id:'station',
    title:'A Change at the Station',
    paragraphs:[
      'Mai planned to take the 8:20 train to visit her aunt. When she arrived at the station, a notice said the train would be twenty minutes late because of repairs on the line. Mai sent her aunt a message so she would know about the delay.',
      'While waiting, Mai bought a bottle of water. At 8:35, an announcement told passengers to move from platform two to platform four. Mai followed the signs and caught the train at the new platform.'
    ],
    questions:[
      ['Why was the train late?',['The driver was ill.','There were repairs on the line.','It was raining heavily.','Too many people were on board.'],1,'Thông báo nêu nguyên nhân là sửa đường ray.'],
      ['Who did Mai send a message to?',['Her friend','A station worker','Her aunt','The driver'],2,'Mai nhắn cho dì để báo chuyến tàu đến muộn.'],
      ['What did she buy while waiting?',['A newspaper','A sandwich','A new ticket','A bottle of water'],3,'Đoạn hai nói Mai mua một chai nước.'],
      ['Which platform did the passengers move to?',['One','Two','Three','Four'],3,'Thông báo hướng hành khách từ sân ga số hai sang số bốn.'],
      ['Did Mai catch the train?',['Yes, at the new platform.','Yes, at the original platform.','No, she went home.','No, she missed the change.'],0,'Câu cuối nói Mai theo biển chỉ dẫn và kịp lên tàu ở sân ga mới.']
    ]
  },
  {
    id:'repair',
    title:'The Repair Café',
    paragraphs:[
      'On the first Sunday of every month, a community centre holds a repair café. People bring broken items such as lamps and bags. Volunteers help them find the problem and try to fix it. Visitors can use the tools for free, but they pay for any new parts.',
      'Last month, Rosa brought a bag with a broken zip. Instead of leaving it with a volunteer, she learned how to replace the zip herself. She went home with a usable bag and a new skill.'
    ],
    questions:[
      ['How often is the repair café held?',['Every weekend','Once a month','Twice a month','Once a year'],1,'Sự kiện diễn ra vào Chủ nhật đầu tiên mỗi tháng.'],
      ['What do visitors pay for?',['Each tool','The room','New parts','The volunteer’s time'],2,'Dụng cụ miễn phí. Khách chỉ trả tiền phụ tùng mới.'],
      ['What was wrong with Rosa’s bag?',['The handle was missing.','The bag was wet.','The colour had faded.','The zip was broken.'],3,'Rosa mang túi có khóa kéo bị hỏng.'],
      ['Who replaced the zip?',['Rosa, with guidance','A shop owner','A volunteer working alone','Rosa’s neighbour'],0,'Rosa được hướng dẫn và tự thay khóa kéo.'],
      ['Which is a benefit shown in the passage?',['People learn how to fix things.','Visitors buy new bags.','The centre sells all its tools.','Broken items are thrown away.'],0,'Câu cuối cho thấy Rosa sửa được túi và học một kỹ năng mới.']
    ]
  },
  {
    id:'weather',
    title:'Checking a Weather Post',
    paragraphs:[
      'A post in An’s group chat said it would rain all day on Saturday. An was planning a picnic, so she checked the date on the post. It had been shared three days earlier. She then looked at the latest forecast from the local weather service.',
      'The new forecast said the afternoon would probably be wet, but the morning would be dry. An moved the picnic to ten o’clock in the morning. She also told her friends they could meet indoors if the forecast changed again.'
    ],
    questions:[
      ['What was An planning?',['A picnic','A meeting at work','A Saturday class','A bus trip'],0,'Đoạn đầu nói An đang chuẩn bị một buổi đi dã ngoại.'],
      ['What did An check first?',['The wind speed','The date of the post','The price of food','The location of the park'],1,'An kiểm tra ngày của bài đăng trước khi xem dự báo mới.'],
      ['When would it probably be wet?',['On Friday night','On Saturday morning','On Saturday afternoon','On Sunday morning'],2,'Dự báo mới cho biết buổi chiều có khả năng mưa.'],
      ['What time did An choose?',['8 a.m.','10 a.m.','12 p.m.','3 p.m.'],1,'An dời buổi dã ngoại sang mười giờ sáng.'],
      ['What was An’s backup plan?',['To meet indoors','To cancel the trip immediately','To travel by bus','To wait until Sunday'],0,'Nếu dự báo lại thay đổi, cả nhóm sẽ gặp trong nhà.']
    ]
  },
  {
    id:'canteen',
    title:'Counting What We Throw Away',
    paragraphs:[
      'A school canteen wanted to reduce food waste. For two weeks, students weighed the leftover food at lunch. They found that rice made up almost half of the waste. Several students explained that the standard serving was larger than they needed.',
      'The canteen started offering a smaller portion, and anyone who was still hungry could ask for more. A month later, rice waste had dropped by a third. The staff kept both portion sizes because the change gave students a choice rather than a restriction.'
    ],
    questions:[
      ['What did students measure at lunchtime?',['Leftover food','Waiting time','The number of lunches sold','The cost of each meal'],0,'Students weighed the leftover food nghĩa là học sinh cân phần thức ăn còn thừa.'],
      ['What made up almost half of the waste?',['Vegetables','Rice','Bread','Fruit'],1,'Đoạn đầu nêu rice made up almost half of the waste.'],
      ['What could students do if they were still hungry?',['Bring a lunch from home','Buy a second ticket','Ask for more food','Wait until the next day'],2,'Anyone who was still hungry could ask for more cho biết học sinh có thể xin thêm.'],
      ['How much did rice waste drop after the change?',['By half','By a quarter','By two thirds','By a third'],3,'Dropped by a third nghĩa là giảm một phần ba.'],
      ['What is the main idea of the passage?',['Giving students a choice can reduce waste.','Everyone should eat the same amount.','Weighing waste is too expensive for schools.','Rice should be removed from the menu.'],0,'Cả bài cho thấy lựa chọn khẩu phần phù hợp giúp giảm đồ thừa.']
    ]
  },
  {
    id:'museum',
    title:'Opening the Museum After Hours',
    paragraphs:[
      'The town museum experimented with staying open until nine on Thursdays. Its director hoped the new hours would attract people who worked during the day. Entrance fees did not change, but visitors had to book in advance because there were fewer staff members on duty in the evening.',
      'The experiment attracted a younger audience, yet ticket sales alone did not cover the extra costs. A local business offered to pay for one evening a month. The museum accepted the offer and scheduled guided tours on those evenings, when more staff would be available.'
    ],
    questions:[
      ['Whom did the director originally hope to attract?',['People who worked during the day','Primary school groups','Foreign tour guides','Museum employees'],0,'Đoạn đầu nói mục tiêu là đón người làm việc vào ban ngày.'],
      ['Why did visitors need to book in advance?',['Tickets became cheaper.','Fewer staff were available in the evening.','The museum had fewer exhibits.','Guided tours were compulsory.'],1,'Vì có ít nhân viên trực buổi tối, khách cần đặt chỗ trước.'],
      ['What does “cover the extra costs” mean here?',['Hide the costs from visitors','Calculate the costs','Provide enough money to pay the costs','Reduce the price of each ticket'],2,'Cover the costs nghĩa là có đủ tiền để chi trả các khoản đó.'],
      ['How often did the business offer financial support?',['Every Thursday','Twice a week','Only once','One evening a month'],3,'One evening a month nghĩa là một buổi tối mỗi tháng.'],
      ['Why did the museum schedule tours on the supported evenings?',['More staff could work then.','Ticket prices were higher then.','The exhibits changed every month.','The museum would close earlier.'],0,'Câu cuối cho biết bảo tàng có thể bố trí thêm nhân viên vào các buổi được hỗ trợ.']
    ]
  }
].map(({id,title,paragraphs,questions})=>({
  passage:{id,title,paragraphs},
  questions:questions.map(([question,options,correct,explanation],index)=>({
    id:'reading-'+id+'-'+(index+1),question,options,correct,explanation
  }))
}));
