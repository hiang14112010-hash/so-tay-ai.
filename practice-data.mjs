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
  ['Viết dạng số nhiều của “tomato”.',['tomatoes'],'Thêm -es vào cuối tomato thành tomatoes.']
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
  ['“Their” và “they’re” có thể thay thế cho nhau trong mọi câu.',false,'Their chỉ sở hữu, còn they’re là dạng rút gọn của they are.']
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
  }
].map(({id,title,paragraphs,questions})=>({
  passage:{id,title,paragraphs},
  questions:questions.map(([question,options,correct,explanation],index)=>({
    id:'reading-'+id+'-'+(index+1),question,options,correct,explanation
  }))
}));
