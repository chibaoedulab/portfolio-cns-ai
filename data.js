// Nội dung và minh chứng của Digital Portfolio.

window.PORTFOLIO_DATA = {
  // ---------------- THÔNG TIN CÁ NHÂN & TRANG GIỚI THIỆU ----------------
  siteTitle: "Digital Portfolio",
  courseName: "Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo",
  academicTerm: "Học kỳ 1, năm học 2026–2027",
  profile: {
    fullName: "Hoàng Chí Bảo",
    studentId: "MSSV: 26000373",
    major: "Vật Lý Học",
    university: "Đại học Khoa học Tự nhiên – Đại học Quốc gia Hà Nội",
    email: "",
    avatar: "assets/images/avatar.jpg",
    avatarPublished: true,
    tagline: "Em muốn hiểu vì sao một kết quả đúng và biết cách kiểm tra lại.",
    shortBio: "Em là Hoàng Chí Bảo, sinh viên năm nhất ngành Vật Lý Học tại Đại học Khoa học Tự nhiên – Đại học Quốc gia Hà Nội. Khi đọc một bài báo vật lý, em thường tự hỏi tác giả đã đi từ dữ liệu đến kết luận như thế nào. Qua học phần này, em tập sắp xếp dữ liệu, đối chiếu tài liệu học thuật, làm việc nhóm trực tuyến và dùng AI có trách nhiệm để đọc tài liệu và giải thích các bài toán vật lý rõ hơn.",
    interests: ["Đọc và đối chiếu tài liệu vật lý", "Ứng dụng học máy trong vật lý và khoa học vật liệu", "Trình bày kiến thức khoa học bằng hình ảnh"],
    learningGoals: "Khi đọc tài liệu vật lý hay dùng AI để ôn tập, em muốn tập thói quen ghi lại câu hỏi, lưu nguồn và tự kiểm tra từng bước suy luận quan trọng. Sau này, khi làm thực hành hay tham gia nghiên cứu, em có thể lần lại cách đi từ dữ liệu ban đầu đến kết luận.",
    portfolioPurpose:
      "Em tập hợp sáu bài thực hành của học phần ở đây. Với mỗi nhiệm vụ, em trình bày cách làm và lưu lại minh chứng để tiện xem lại từng bước."
  },

  // ---------------- 6 NHIỆM VỤ (TRANG DỰ ÁN) ----------------
  tasks: [
    {
      id: "nv-1",
      shortLabel: "NV1",
      module: "Thực hành trên Fedora Workstation",
      title: "Quản lý tệp và thư mục",
      subtitle: "Máy tính và các thiết bị ngoại vi",
      objective: "Thực hành tạo thư mục, tạo và đổi tên tệp, sao chép, di chuyển, xóa và khôi phục tệp.",
      summary:
        "Trên Fedora Workstation, em mở Documents, tạo thư mục ThucHanh_HoangChiBao và đổi tên GhiChu.txt thành GhiChuQuanTrong.txt. Em tạo thư mục con TaiLieu, chép vào đó một bản GhiChuQuanTrong.txt rồi di chuyển DiChuyen.txt vào thư mục này. Sau đó em thực hành đưa bản ghi chú vào Thùng rác, xác nhận thao tác xóa vĩnh viễn với DiChuyen.txt và khôi phục bản ghi chú.",
      folderTree: `Documents/
└── ThucHanh_HoangChiBao/
    ├── GhiChuQuanTrong.txt
    └── TaiLieu/
        ├── GhiChuQuanTrong.txt
        └── DiChuyen.txt`,
      namingRuleTitle: "Quy ước đặt tên",
      namingRulePattern: "ThucHanh_HoTenSinhVien",
      namingRules: [
        { part: "ThucHanh_HoangChiBao", meaning: "Tiền tố ThucHanh và họ tên viết liền, không dấu, ngăn cách bằng dấu gạch dưới." },
        { part: "TaiLieu", meaning: "Thư mục con làm đích cho thao tác sao chép và di chuyển." },
        { part: "GhiChu.txt → GhiChuQuanTrong.txt", meaning: "Đổi phần tên để phân biệt ghi chú quan trọng và giữ phần mở rộng .txt." },
        { part: "DiChuyen.txt", meaning: "Tên tệp văn bản dùng để minh chứng thao tác di chuyển." }
      ],
      designRationale:
        "Em dùng TaiLieu làm thư mục đích để dễ so sánh kết quả của hai thao tác trong thư mục thực hành. Sao chép giữ một bản ở mỗi thư mục. Di chuyển đưa tệp sang vị trí mới. Cây trên ghi lại trạng thái trước các bước xóa và khôi phục. Em dùng tiền tố ThucHanh để nhận biết mục đích và nối họ tên bằng dấu gạch dưới để phân biệt thư mục của từng người. Tên TaiLieu cho biết ngay đây là nơi nhận tệp. Tên DiChuyen ghi rõ thao tác cần kiểm tra, còn GhiChuQuanTrong làm rõ vai trò của tệp mà vẫn giữ định dạng văn bản.",
      reportSections: [
        {
          title: "Các thao tác trên Fedora Workstation",
          text: "Em mở Documents trong trình quản lý tệp, tạo thư mục thực hành và dùng nano để tạo tệp văn bản. Sau khi đổi tên GhiChu.txt, em dùng Copy/Paste để giữ GhiChuQuanTrong.txt ở cả hai vị trí. Với DiChuyen.txt, em dùng Cut/Paste và kiểm tra tệp chỉ còn trong TaiLieu. Em dùng Move to Trash để thử khôi phục ghi chú, còn thao tác Shift+Delete mở hộp thoại xác nhận xóa vĩnh viễn cho tệp di chuyển."
        }
      ],
      images: [
        { src: "assets/images/nv1-doi-ten.png", caption: "Hộp thoại đổi tên tệp thành GhiChuQuanTrong.txt." },
        { src: "assets/images/nv1-cay-thu-muc.png", caption: "Thư mục thực hành chứa tệp ghi chú và thư mục con TaiLieu." },
        { src: "assets/images/nv1-sao-chep.png", caption: "Bản sao GhiChuQuanTrong.txt trong TaiLieu." },
        { src: "assets/images/nv1-di-chuyen.png", caption: "Hai tệp trong TaiLieu sau thao tác sao chép và di chuyển." },
        { src: "assets/images/nv1-xoa-vinh-vien.png", caption: "Hộp thoại xác nhận xóa vĩnh viễn DiChuyen.txt." },
        { src: "assets/images/nv1-khoi-phuc.png", caption: "Quy trình khôi phục ghi chú từ Thùng rác." }
      ],
      attachments: []
    },
    {
      id: "nv-2",
      shortLabel: "NV2",
      module: "Tra cứu tài liệu Vật Lý Học",
      title: "Tìm kiếm & đánh giá thông tin",
      subtitle: "Khai thác dữ liệu và thông tin",
      objective:
        "Tìm và đánh giá tài liệu về ứng dụng AI và học máy trong vật lý lượng tử, vật liệu và vật lý hạt nhân.",
      summary:
        "Em chọn các công trình tiêu biểu giai đoạn 2017–2025 về trạng thái lượng tử mạng nơ-ron, học máy lượng tử, khám phá vật liệu tinh thể và học máy trong vật lý hạt nhân. Thư mục và liên kết được rà soát ngày 25/10/2026. Bốn kênh tìm kiếm gồm cơ sở dữ liệu học thuật, tạp chí chuyên ngành, sách chuyên khảo và nguồn mở chính thức. Em ưu tiên DOI hoặc trang chính thức, đối chiếu bản ghi ở nhà xuất bản và dùng PubMed/PMC khi có bản ghi phù hợp.",
      operators: [
        {
          op: "Từ khóa chủ đề",
          purpose: "Tách các nhánh nghiên cứu để tìm tài liệu theo chủ đề.",
          queryExample: "neural-network quantum states · machine learning quantum many-body · quantum machine learning · GNoME materials discovery · machine-learning crystal stability · machine learning nuclear physics"
        },
        {
          op: "Tiêu đề, tác giả và DOI",
          purpose: "Đối chiếu tiêu đề, tác giả, năm, tạp chí, tập/trang và bản ghi cuối cùng.",
          queryExample: "Ví dụ đối chiếu bài “Learning models of quantum systems from experiments” của Gentile và cộng sự bằng DOI 10.1038/s41567-021-01201-7."
        },
        {
          op: "Đối chiếu chéo theo loại nguồn",
          purpose: "Kiểm tra công bố gốc, tìm phản biện và xác định tài liệu nào dùng để học nền hoặc đọc bối cảnh.",
          queryExample: "GNoME: bài nghiên cứu của Merchant và cộng sự, bài phản biện của Cheetham và Seshadri, khung Matbench Discovery và kho dữ liệu Materials Project."
        }
      ],
      evaluationTable: {
        headers: ["Nguồn và năm", "A / P / M / C / U", "Tổng / Hạng", "Nhận định trong báo cáo"],
        rows: [
          ["Carleo và Troyer (2017), Science · DOI 10.1126/science.aag2302", "3 / 3 / 3 / 3 / 2", "14 / A", "Công trình nền tảng về trạng thái lượng tử mạng nơ-ron, phương pháp rõ. Cần đọc nghiên cứu tiếp nối."],
          ["Mehta và cộng sự (2019), Physics Reports · DOI 10.1016/j.physrep.2019.03.001", "3 / 3 / 3 / 3 / 2", "14 / A", "Tổng quan phản biện có notebook, hữu ích để nhập môn và truy về tài liệu gốc."],
          ["Schuld và Killoran (2019), Physical Review Letters · DOI 10.1103/PhysRevLett.122.040504", "3 / 3 / 3 / 2 / 2", "13 / A", "Phân tích lý thuyết về không gian đặc trưng lượng tử. Cần đọc tiếp để đánh giá ứng dụng thực tế."],
          ["Carleo và cộng sự (2019), Reviews of Modern Physics · DOI 10.1103/RevModPhys.91.045002", "3 / 3 / 3 / 3 / 2", "14 / A", "Khung khái niệm có hệ thống về học máy trong khoa học vật lý, phạm vi chọn lọc."],
          ["Butler và cộng sự (2018), Nature · DOI 10.1038/s41586-018-0337-2", "3 / 3 / 3 / 3 / 2", "14 / A", "Tổng quan về học máy cho phân tử và vật liệu. Các phương pháp xuất bản sau năm 2018 giúp cập nhật bức tranh tổng quan."],
          ["Boehnlein và cộng sự (2022), Reviews of Modern Physics · DOI 10.1103/RevModPhys.94.031003", "3 / 3 / 3 / 3 / 2", "14 / A", "Tổng quan bao quát lý thuyết, thí nghiệm, vận hành máy gia tốc và dữ liệu trong vật lý hạt nhân."],
          ["Gentile và cộng sự (2021), Nature Physics · DOI 10.1038/s41567-021-01201-7", "3 / 3 / 3 / 2 / 2", "13 / A", "Nghiên cứu gốc học mô hình lượng tử từ dữ liệu thí nghiệm. Kết luận gắn với cấu hình và dữ liệu thử nghiệm."],
          ["Merchant và cộng sự (2023), Nature (GNoME) · DOI 10.1038/s41586-023-06735-9", "3 / 3 / 3 / 3 / 2", "14 / A*", "Sàng lọc quy mô lớn, có dữ liệu và mã đi kèm. Cần đọc cùng nguồn phản biện về tính mới, khả năng tổng hợp và công dụng."],
          ["Cheetham và Seshadri (2024), Chemistry of Materials · DOI 10.1021/acs.chemmater.4c00643", "3 / 3 / 2 / 2 / 3", "13 / A*", "Góc nhìn phản biện về tính mới, độ đáng tin và công dụng của kết quả GNoME."],
          ["Riebesell và cộng sự (2025), Nature Machine Intelligence · DOI 10.1038/s42256-025-01055-1", "3 / 3 / 3 / 2 / 3", "14 / A", "Khung Matbench Discovery có chỉ số, mã và dữ liệu. Đọc kèm bản đính chính tháng 9/2025, DOI 10.1038/s42256-025-01117-4."],
          ["Tanaka, Tomiya và Hashimoto (2021), Springer · DOI 10.1007/978-981-33-6108-9", "3 / 3 / 2 / 2 / 2", "12 / B", "Sách xây dựng kiến thức nền về học sâu qua các bài toán vật lý."],
          ["Schütt và cộng sự, biên tập (2020), Springer · DOI 10.1007/978-3-030-40245-7", "3 / 3 / 2 / 2 / 2", "12 / B", "Tuyển tập liên ngành về học máy và vật lý lượng tử. Chọn chương theo câu hỏi nghiên cứu."],
          ["Garikipati (2024), Springer · DOI 10.1007/978-3-031-62029-4", "3 / 3 / 2 / 1 / 3", "12 / B", "Hữu ích cho mô hình hóa bằng học máy khoa học trong vật lý liên tục, liên hệ gián tiếp với QML và GNoME."],
          ["Materials Project (2023), dữ liệu GNoME · DOI 10.17188/2009989", "3 / 3 / 3 / 2 / 3", "14 / A", "Kho dữ liệu chính thức hỗ trợ tra cứu cấu trúc tính toán. Cần ghi phiên bản và ngày truy cập."],
          ["U.S. Department of Energy / Jefferson Lab (2023), Machine Learning Takes Hold in Nuclear Physics", "3 / 2 / 1 / 1 / 2", "9 / C", "Bài giới thiệu bối cảnh. Dùng để lần về nghiên cứu gốc."]
        ]
      },
      analysis:
        "A là chuyên môn tác giả, P là nơi xuất bản, M là phương pháp và dữ liệu, C là khả năng truy dẫn và độ lan tỏa, U là mức cập nhật. Mỗi tiêu chí có 1–3 điểm. Hạng A: 13–15, B: 10–12, C: 5–9. Dấu * yêu cầu đọc các nguồn cùng chủ đề để cân bằng diễn giải. Bảng gồm 10 bài báo hoặc góc nhìn, 3 sách và 2 nguồn mở. Em phân biệt công dụng của từng loại nguồn và dùng điểm để so sánh trong phạm vi bài. Khi đọc về GNoME, em đối chiếu hơn 2,2 triệu cấu trúc phát hiện qua tính toán, 381.000 cấu trúc mới trong bao lồi cập nhật, khoảng 421.000 tinh thể ổn định theo tiêu chí tính toán và 736 cấu trúc được thực nghiệm hiện thực hóa độc lập. Phản biện của Cheetham và Seshadri cùng khung Matbench Discovery giúp đặt các con số vào bối cảnh phương pháp, tính mới và khả năng kiểm chứng. Trong vật lý lượng tử, kết quả của Carleo và Troyer về một số mô hình spin cho thấy giá trị của biểu diễn biến phân bằng mạng nơ-ron. Công trình của Schuld và Killoran làm rõ liên hệ với phương pháp kernel, còn nghiên cứu của Gentile minh họa việc học mô hình hệ lượng tử từ dữ liệu thí nghiệm. Phạm vi mô hình và điều kiện kiểm chứng quyết định cách diễn giải mỗi kết quả.",
      reportSections: [
        {
          title: "Tìm kiếm thông tin từ bốn loại nguồn",
          text: "Em tra cứu theo chủ đề và kiểm tra bản ghi qua các chỉ mục học thuật. Em ưu tiên trang nhà xuất bản để đối chiếu tiêu đề, tác giả, năm, tập và DOI. Ba sách của Tanaka và cộng sự, Schütt và cộng sự, và Garikipati giúp xây dựng kiến thức nền với các trọng tâm khác nhau. Materials Project cho phép truy cập dữ liệu cấu trúc, còn bài của U.S. Department of Energy giúp định vị ứng dụng học máy trong vật lý hạt nhân."
        },
        {
          title: "Trình tự đọc và kiểm chứng",
          text: "Em bắt đầu với tổng quan của Mehta hoặc Carleo, rồi tìm bài nghiên cứu gốc phù hợp với câu hỏi và đọc các đánh giá độc lập. Với GNoME, em đặt kết quả sàng lọc cạnh bài phản biện và benchmark độ ổn định tinh thể. Khi dùng kho dữ liệu, em ghi phiên bản và ngày truy cập. Khi dùng bài giới thiệu, em lần về nghiên cứu gốc để kiểm tra bằng chứng."
        }
      ],
      images: [],
      attachments: [
        { label: "Dữ liệu GNoME trên Materials Project", url: "https://materialsproject.org/gnome" },
        { label: "Bài giới thiệu của U.S. Department of Energy", url: "https://www.energy.gov/science/np/articles/machine-learning-takes-hold-nuclear-physics" }
      ]
    },
    {
      id: "nv-3",
      shortLabel: "NV3",
      module: "Thử nghiệm với ChatGPT",
      title: "Viết Prompt hiệu quả",
      subtitle: "Tổng quan về trí tuệ nhân tạo",
      objective:
        "Thử ba mức độ chi tiết của prompt và đánh giá ảnh hưởng đến chất lượng câu trả lời của ChatGPT.",
      summary:
        "Em thử ba tác vụ gồm tóm tắt mục 8.1–8.3 của chương Photosynthesis trong Biology 2e (OpenStax), giải thích hiệu ứng nhà kính và tạo câu hỏi ôn tập quang hợp. Với từng tác vụ, em so sánh kết quả ở cả ba mức prompt cơ bản, cải tiến và nâng cao.",
      promptComparison: {
        toolUsed: "ChatGPT",
        introduction: "Em thử cùng một tác vụ với ba cách đặt câu hỏi. Khi đặt các câu trả lời cạnh nhau, em thấy rõ lúc nào chỉ cần nêu mục tiêu và lúc nào nên nói thêm về đối tượng, phạm vi hoặc cách trình bày.",
        tasks: [
          {
            title: "Tác vụ 1 — Tóm tắt quang hợp",
            initial: {
              prompt: `Hãy đọc tài liệu dưới đây và tóm tắt những nội dung chính về quá trình quang hợp ở thực vật. Trình bày ngắn gọn, dễ hiểu.
https://openstax.org/books/biology-2e/pages/8-introduction`,
              review: "Bản đầu có đủ kiến thức chính, nhưng khi ôn em vẫn phải tự lọc xem phần nào cần nhớ."
            },
            improved: {
              prompt: `Hãy tóm tắt tài liệu dưới đây về quá trình quang hợp ở thực vật.
Yêu cầu:
Chia nội dung thành các ý chính.
Nêu khái niệm và vai trò của quang hợp.
Trình bày các giai đoạn chính của quá trình quang hợp.
Giữ lại những thuật ngữ khoa học quan trọng.
Sử dụng ngôn ngữ dễ hiểu, phù hợp với sinh viên.
https://openstax.org/books/biology-2e/pages/8-introduction`,
              review: "Khi em nêu rõ cần có khái niệm, vai trò, các giai đoạn và thuật ngữ, bản tóm tắt có bố cục dễ theo dõi hơn."
            },
            advanced: {
              prompt: `Bạn là trợ giảng môn Sinh học. Hãy giúp tôi tóm tắt tài liệu dưới đây để phục vụ việc ôn tập.
Yêu cầu:
Chia nội dung thành các phần có tiêu đề rõ ràng.
Với mỗi phần, trình bày ý chính và giải thích ngắn gọn.
Làm rõ mối liên hệ giữa pha sáng và chu trình Calvin.
Giữ lại các khái niệm, thuật ngữ và thông tin quan trọng trong tài liệu.
Cuối phần tóm tắt, lập một bảng gồm hai cột: "Nội dung" và "Kiến thức cần nhớ".
Không tự ý bổ sung thông tin không có trong tài liệu. Nếu tài liệu chưa đề cập đến một nội dung nào đó, hãy nói rõ.
https://openstax.org/books/biology-2e/pages/8-introduction`,
              review: "Em thấy bản này hữu ích khi ôn sâu vì giải thích mối liên hệ giữa pha sáng và chu trình Calvin. Bảng cuối giúp em tra nhanh, còn yêu cầu bám sát tài liệu giúp em đối chiếu thông tin dễ hơn."
            }
          },
          {
            title: "Tác vụ 2 — Giải thích hiệu ứng nhà kính",
            initial: {
              prompt: `Hãy giải thích hiệu ứng nhà kính là gì. Trình bày ngắn gọn, dễ hiểu để sinh viên có thể nắm được khái niệm này.`,
              review: "Em đọc là hiểu khái niệm chung và biết một số khí nhà kính, nhưng cơ chế vẫn còn khá khái quát."
            },
            improved: {
              prompt: `Hãy giải thích khái niệm hiệu ứng nhà kính.
Yêu cầu:
Nêu định nghĩa và nguyên nhân hình thành hiệu ứng nhà kính.
Giải thích cơ chế hoạt động theo từng bước.
Nêu một số khí nhà kính phổ biến.
Phân biệt hiệu ứng nhà kính tự nhiên và hiện tượng nóng lên toàn cầu.
Đưa ra ví dụ thực tế để minh họa.
Sử dụng ngôn ngữ dễ hiểu, phù hợp với sinh viên.`,
              review: "Em dễ theo dõi cơ chế hơn khi ChatGPT giải thích theo bốn bước và đưa ví dụ. Yêu cầu phân biệt hiệu ứng tự nhiên với nóng lên toàn cầu cũng giúp câu trả lời có trọng tâm."
            },
            advanced: {
              prompt: `Bạn là giảng viên môn Khoa học môi trường. Hãy giải thích hiệu ứng nhà kính cho một sinh viên chưa có kiến thức chuyên sâu về khí hậu.
Yêu cầu:
Bắt đầu bằng một tình huống thực tế hoặc phép so sánh gần gũi để dẫn nhập khái niệm.
Giải thích cơ chế hiệu ứng nhà kính theo trình tự: bức xạ Mặt Trời đi vào khí quyển → bề mặt Trái Đất hấp thụ năng lượng → Trái Đất phát ra bức xạ hồng ngoại → khí nhà kính hấp thụ và phát xạ lại một phần năng lượng.
Giải thích vai trò của các khí nhà kính như CO₂, CH₄ và hơi nước.
Phân biệt hiệu ứng nhà kính tự nhiên với hiệu ứng nhà kính tăng cường do hoạt động của con người.
Đưa ra ví dụ thực tế và một số hậu quả của hiện tượng nóng lên toàn cầu.
Cuối bài, lập bảng gồm hai cột: "Khái niệm" và "Nội dung cần nhớ".
Trình bày theo từng bước, giải thích rõ mối liên hệ giữa các bước, tránh sử dụng thuật ngữ chuyên môn mà không giải thích.`,
              review: "Tình huống mở đầu giúp em hình dung hiện tượng trước khi đọc phần cơ chế. Sơ đồ và bảng tổng kết giúp em lần lại từng bước và phân biệt hiệu ứng tự nhiên với phần tăng cường do con người."
            }
          },
          {
            title: "Tác vụ 3 — Tạo câu hỏi ôn tập quang hợp",
            initial: {
              prompt: `Hãy tạo 10 câu hỏi ôn tập về quá trình quang hợp ở thực vật. Các câu hỏi cần giúp sinh viên ghi nhớ và hiểu những kiến thức cơ bản của chủ đề.`,
              review: "Em có 10 câu tự luận theo mức nhận thức và một sơ đồ tổng kết. Vì chưa có đáp án, em phải tự tìm tài liệu để kiểm tra."
            },
            improved: {
              prompt: `Hãy tạo bộ câu hỏi ôn tập về quá trình quang hợp ở thực vật.
Yêu cầu:
Tạo 10 câu hỏi trắc nghiệm, mỗi câu có 4 phương án lựa chọn.
Tạo thêm 5 câu hỏi tự luận ngắn.
Nội dung bao gồm khái niệm, vai trò, pha sáng và chu trình Calvin.
Câu hỏi có mức độ từ dễ đến trung bình.
Cung cấp đáp án cho từng câu hỏi.
Trình bày rõ ràng, dễ sử dụng để ôn tập.`,
              review: "Với 10 câu trắc nghiệm, 5 câu tự luận ngắn và đáp án, em có thể tự làm rồi kiểm tra ngay những phần còn nhầm."
            },
            advanced: {
              prompt: `Bạn là giảng viên môn Sinh học, có nhiệm vụ xây dựng bộ câu hỏi ôn tập giúp sinh viên hiểu và ghi nhớ kiến thức về quá trình quang hợp ở thực vật.
Hãy tạo một bộ câu hỏi theo các yêu cầu sau:
Chia câu hỏi thành ba mức độ:
Nhận biết: kiểm tra khả năng ghi nhớ khái niệm và thuật ngữ.
Thông hiểu: kiểm tra khả năng giải thích cơ chế và vai trò của các giai đoạn.
Vận dụng: yêu cầu áp dụng kiến thức để giải thích một tình huống liên quan đến quang hợp.
Tạo 12 câu hỏi trắc nghiệm, mỗi mức độ gồm 4 câu. Mỗi câu có 4 phương án và chỉ có một đáp án đúng.
Tạo thêm 3 câu hỏi tự luận ngắn, tập trung vào mối liên hệ giữa pha sáng và chu trình Calvin.
Sau phần câu hỏi, trình bày đáp án và giải thích ngắn gọn lý do chọn đáp án đúng.
Không lặp lại cùng một nội dung kiến thức trong nhiều câu hỏi.
Sử dụng thuật ngữ sinh học chính xác, nhưng diễn đạt phù hợp với sinh viên.
Ví dụ về cách phân loại:
Nhận biết: Nêu khái niệm hoặc xác định chức năng của một thành phần.
Thông hiểu: Giải thích vì sao một quá trình xảy ra hoặc mối liên hệ giữa hai giai đoạn.
Vận dụng: Dựa vào một tình huống giả định để dự đoán sự thay đổi của quá trình.
Hãy trình bày riêng phần câu hỏi và phần đáp án để người học có thể tự làm trước khi kiểm tra kết quả.`,
              review: "Em thích cách 12 câu trắc nghiệm được chia đều theo ba mức và có giải thích đáp án. Ba câu tự luận ngắn giúp em luyện nối kiến thức giữa pha sáng và chu trình Calvin. Bản này dài hơn, nên em dùng khi có thời gian luyện sâu."
            }
          }
        ],
        techniquesApplied: [
          "Role prompting: giao vai trò trợ giảng hoặc giảng viên",
          "Nêu đối tượng và mục tiêu học tập",
          "Quy định phạm vi, thứ tự và định dạng đầu ra",
          "Few-shot prompting: đưa ví dụ phân loại câu hỏi theo mức độ"
        ],
        mechanismAnalysis:
          "Khi em nêu rõ vai trò và đối tượng học, ChatGPT điều chỉnh cách giải thích. Việc chia nhỏ yêu cầu giúp mô hình tập trung vào từng ý bắt buộc. Ví dụ phân loại giúp làm rõ dạng câu hỏi, còn yêu cầu bám sát tài liệu giúp giới hạn phần tóm tắt. Em vẫn cần kiểm tra độ chính xác của câu trả lời và chọn mức chi tiết phù hợp với lúc ôn nhanh hay học sâu."
      },
      reportSections: [
        {
          title: "Thử nghiệm và so sánh kết quả",
          text: "Ở tác vụ tóm tắt, em xem nội dung, bố cục, thuật ngữ, liên hệ giữa pha sáng và chu trình Calvin và khả năng dùng để ôn tập. Ở tác vụ hiệu ứng nhà kính, em so cách giải thích cơ chế bốn bước, vai trò của CO₂, CH₄ và hơi nước, ví dụ dẫn nhập và bảng tổng kết. Ở tác vụ ôn tập, em xem dạng câu hỏi, phạm vi kiến thức, độ khó, đáp án và phần giải thích. Khi chỉ cần ôn nhanh, em ưu tiên câu trả lời ngắn. Khi cần luyện vận dụng, em dùng prompt phân rõ nhận biết, thông hiểu và vận dụng."
        }
      ],
      images: [
        { src: "assets/images/nv3-tom-tat-co-ban.png", caption: "Tóm tắt quang hợp với prompt cơ bản." },
        { src: "assets/images/nv3-tom-tat-cai-tien.png", caption: "Tóm tắt quang hợp với prompt cải tiến." },
        { src: "assets/images/nv3-tom-tat-nang-cao.png", caption: "Tóm tắt quang hợp với prompt nâng cao." },
        { src: "assets/images/nv3-nha-kinh-co-ban.png", caption: "Giải thích hiệu ứng nhà kính với prompt cơ bản." },
        { src: "assets/images/nv3-nha-kinh-cai-tien.png", caption: "Giải thích hiệu ứng nhà kính với prompt cải tiến." },
        { src: "assets/images/nv3-nha-kinh-nang-cao.png", caption: "Giải thích hiệu ứng nhà kính với prompt nâng cao." },
        { src: "assets/images/nv3-on-tap-co-ban.png", caption: "Câu hỏi ôn tập với prompt cơ bản." },
        { src: "assets/images/nv3-on-tap-cai-tien.png", caption: "Câu hỏi ôn tập với prompt cải tiến." },
        { src: "assets/images/nv3-on-tap-nang-cao.png", caption: "Câu hỏi ôn tập với prompt nâng cao." }
      ],
      attachments: [
        { label: "OpenStax Biology 2e – Chương Photosynthesis", url: "https://openstax.org/books/biology-2e/pages/8-introduction" }
      ]
    },
    {
      id: "nv-4",
      shortLabel: "NV4",
      module: "Dự án EzStudy",
      title: "Hợp tác trực tuyến",
      subtitle: "Giao tiếp và hợp tác trong môi trường số",
      objective:
        "Tổ chức các bước khởi tạo, phân công, chia sẻ tài nguyên và phản hồi trong dự án nhóm EzStudy.",
      summary:
        "EzStudy là dự án phần mềm quản lý học tập cho sinh viên. Em ghi lại giai đoạn khởi tạo và phối hợp tháng 11/2026. Em chủ động mời nhóm thảo luận, đề xuất Trello, chia sẻ tài liệu và chỉ ra vì sao đường dẫn tệp trên máy cá nhân không mở được từ máy khác.",
      collaboration: {
        toolName: "Trello, Discord, Google Docs và Google Drive",
        teamSize: "5 thành viên theo tên tệp phân công",
        workflowSteps: [
          "Thảo luận trên Discord để thống nhất hướng làm phần mềm quản lý học tập. Dùng phòng thoại khi cần trao đổi nhanh.",
          "Đề xuất và chia sẻ bảng Trello. Bảng khởi tạo có ba cột Cần làm, Đang thực hiện và Đã hoàn thành.",
          "Chia sẻ Google Docs sau khi nhóm gửi bản phân công. Dùng tài liệu chung làm điểm tham chiếu và Google Drive để lưu tài liệu, biểu mẫu, ứng dụng và tệp kiểm tra chức năng.",
          "Khi có góp ý về tài liệu, đề nghị xem lại đúng nội dung cần sửa. Khi gặp đường dẫn cục bộ, báo lỗi và đề xuất dùng địa chỉ trực tuyến có quyền truy cập hoặc gói tệp đầy đủ.",
          "Rà lại người phụ trách và hạn của từng thẻ. Dùng lịch sử chỉnh sửa, nhận xét và kết quả chạy kiểm thử để xác nhận đóng góp hoặc tiến độ."
        ],
        rolesTable: {
          headers: ["Hạng mục", "Người thực hiện theo minh chứng", "Trạng thái hoặc mốc ghi nhận"],
          rows: [
            ["Tạo Drive", "Chưa ghi trên thẻ", "Cần làm tại thời điểm chụp bảng"],
            ["Tạo Google Docs", "Chưa ghi người tạo. Hoàng Chí Bảo chia sẻ liên kết.", "Đang thực hiện tại thời điểm chụp bảng. Báo cáo ghi nhận lần chia sẻ lúc 23:27."],
            ["Tạo và chia sẻ Trello", "Hoàng Chí Bảo đề xuất và chia sẻ bảng.", "Đã hoàn thành trên bảng. Báo cáo ghi nhận lần chia sẻ lúc 18:28."],
            ["Tạo Discord", "Chưa ghi trên thẻ", "Đã hoàn thành trên bảng"],
            ["Soạn và chia sẻ bản phân công", "Thành viên đề xuất dự án", "Đã gửi tệp phân công. Báo cáo chỉ hiện tên tệp."],
            ["Kiểm tra quyền truy cập tài nguyên", "Hoàng Chí Bảo phát hiện lỗi đường dẫn.", "Báo cáo ghi nhận phản hồi về đường dẫn cục bộ lúc 17:59."],
            ["Kiểm thử chức năng", "Chưa có phân công chi tiết trong báo cáo cá nhân.", "Bộ ca thử đã được lưu cùng ứng dụng. Báo cáo ghi nhận việc chuẩn bị bộ ca thử."]
          ]
        },
        optimizationAnalysis:
          "Trello là nơi theo dõi đầu việc, Discord dùng để nhắc và hỏi nhanh, Docs dùng cùng chỉnh sửa và Drive dùng lưu tài nguyên. Em đề xuất ghi rõ người phụ trách, hạn và mốc cập nhật trên thẻ, nêu vị trí và kết quả mong muốn khi góp ý, lưu lịch sử chỉnh sửa và thử quyền truy cập từ phía người nhận. Em dùng bảng để thấy đầu việc còn thiếu và dùng lịch sử Docs để xác nhận thay đổi nội dung. Khi trao đổi trực tiếp, em dùng phòng thoại để làm rõ vấn đề và giữ nội dung cần kiểm tra trong tin nhắn hoặc tài liệu chung."
      },
      reportSections: [
        {
          title: "Ba khó khăn và cách em xử lí",
          text: "Khi nhóm chưa rõ bước bắt đầu, em giải thích mục tiêu dự án và đề xuất gom đầu việc vào Trello. Khi có ý kiến khác nhau về tài liệu, em đề nghị quay lại đúng mục đang bàn và xác nhận bằng bản đã chỉnh sửa. Khi một tệp được chia sẻ bằng đường dẫn trên máy cá nhân, em chỉ ra nguyên nhân và rút ra cách làm cho lần sau: thử mở tài nguyên với quyền của người nhận hoặc gửi đủ gói tệp."
        },
        {
          title: "Quản lí tài nguyên và tự đánh giá",
          text: "Nhóm tách ứng dụng khỏi tài liệu báo cáo và biểu mẫu, dùng tên tệp có nội dung và phiên bản. Để theo dõi đóng góp, em cần lưu mốc cập nhật, gắn nhận xét vào đúng vị trí trong Docs và ghi lại kết quả chạy của từng ca thử. Minh chứng về thư mục và trạng thái Trello giúp xác định được giai đoạn làm việc."
        }
      ],
      images: [
        { src: "assets/images/nv4-quan-ly-du-an.png", caption: "Phần nội dung bảng Trello với ba trạng thái giai đoạn khởi tạo." },
        { src: "assets/images/nv4-tep-phan-cong.png", caption: "Tên tệp phân công được chia sẻ trong cuộc trao đổi nhóm." },
        { src: "assets/images/nv4-tai-lieu-nhom.png", caption: "Các tệp kịch bản, hướng dẫn minh chứng và kế hoạch trong thư mục tài liệu." },
        { src: "assets/images/nv4-thu-muc-ung-dung.png", caption: "Thư mục ứng dụng EzStudy và tệp kiểm tra chức năng." }
      ],
      attachments: []
    },
    {
      id: "nv-5",
      shortLabel: "NV5",
      module: "Infographic về thị lực nơi công sở",
      title: "Sáng tạo nội dung với AI",
      subtitle: "Sáng tạo nội dung số",
      objective:
        "Kết hợp AI tạo văn bản, tạo minh họa và hỗ trợ thiết kế để làm một infographic cho nhân viên văn phòng.",
      summary:
        "Infographic “Bảo vệ thị lực nơi công sở: 5 nguyên tắc chuẩn y khoa cho dân văn phòng” dùng bố cục dọc để trình bày năm chủ đề dễ đọc lướt: quy tắc 20-20-20, chớp mắt, khoảng cách công thái học, ánh sáng nơi làm việc và vi chất.",
      creativeProduct: {
        format: "Infographic dọc (PNG)",
        toolsUsed: "Google Gemini, Google Nano Banana và Canva AI",
        embedUrl: "",
        externalProductUrl: "",
        externalProductLabel: "Mở sản phẩm hoàn chỉnh",
        productionSteps: [
          "Tạo dàn ý bằng Gemini. Prompt đầu yêu cầu tiêu đề, năm mục ngắn dưới 20 từ mỗi mục và câu kêu gọi hành động. Vòng hai yêu cầu “nâng cấp ngôn từ chuyên nghiệp hơn chuẩn y khoa hơn”.",
          "Dùng Google Nano Banana tạo minh họa đồ họa phẳng về một nhân viên đeo kính làm việc trước laptop. Tinh chỉnh độ tương phản, ánh sáng và tông pastel ở vòng sau.",
          "Đưa chữ và minh họa vào Canva, dùng Magic Design, tách nền và chia năm cụm nội dung. Dùng biểu tượng thị giác cho các mốc và thông số trong ấn phẩm.",
          "Rà lại bản nháp, sửa lỗi như “màng phím nước mắt”, “tầm mặt”, “ánh sáng phồng” và “20 địa vị”. Chọn bảng màu, chỉnh kích thước chữ, khoảng trắng và căn lề cho bản cuối."
        ],
        aiRoleReflection:
          "Em ước tính khoảng 40% khối lượng là nguyên liệu và khung do AI hỗ trợ, khoảng 60% là phần định hướng, đối chiếu thông tin, hiệu đính và hoàn thiện do em thực hiện. Gemini giúp phát triển từ dàn ý đến thuật ngữ. Công cụ tạo ảnh giúp có hình minh họa nhất quán. Canva AI giúp dựng khung nhưng cần kiểm tra kỹ dấu và nội dung tiếng Việt. Em cũng nhận thấy ba rủi ro cần kiểm soát: thông tin sức khỏe sai, bản quyền và tính minh bạch, cùng sự đồng dạng khi lạm dụng mẫu tự động. Trong bước đối chiếu, em rà lại quy tắc 20-20-20, các thông số thể hiện trong bài như 6 mét và 20 giây sau mỗi 20 phút, khoảng cách màn hình 50–65 cm và góc nhìn 15–20 độ, cùng thuật ngữ về màng phim nước mắt và vi chất. Em chỉnh lại phần chữ trong Canva và chọn cách ghi thông số dễ đọc trên ấn phẩm."
      },
      reportSections: [
        {
          title: "Hai vòng tinh chỉnh nội dung và hình ảnh",
          text: "Với Gemini, em bắt đầu từ đề bài cho một infographic gồm tiêu đề, năm mục ngắn và câu kêu gọi hành động. Gemini trả về năm thói quen với cách diễn đạt phổ thông. Vòng tiếp theo giúp em gọi tên cụ thể màng phim nước mắt, khoảng cách công thái học, kiểm soát quang học và lutein, zeaxanthin. Với ảnh, bản đầu giúp chốt nhân vật đeo kính và bối cảnh bàn làm việc, còn bản sau chỉnh ánh sáng và màu để hòa vào nền. Em đưa các phần vào Canva và chỉnh lại bố cục sau khi rà bản xuất thử."
        },
        {
          title: "So sánh và phân tích hiệu quả các công cụ AI",
          text: "Gemini giúp dựng khung nội dung nhanh, nhưng đầu ra ban đầu có giọng phổ thông. Công cụ tạo ảnh giúp đồng bộ phong cách, còn màu và chi tiết nhỏ cần tinh chỉnh. Canva AI thuận tiện cho dàn trang và tách nền, nhưng bản nháp xuất hiện lỗi tiếng Việt như “Căn bằng” và “ánh sáng phồng”. Em dành phần biên tập để kiểm chứng nội dung sức khỏe, sửa lỗi chữ và hoàn thiện cách trình bày."
        }
      ],
      images: [
        { src: "assets/images/nv5-san-pham-ai.png", published: true, caption: "Infographic hoàn chỉnh về bảo vệ thị lực nơi công sở." },
        { src: "assets/images/nv5-van-ban-gemini.png", caption: "Đầu ra văn bản tiếng Việt ở vòng tinh chỉnh với Gemini." },
        { src: "assets/images/nv5-minh-hoa-ai.png", caption: "Phiên bản minh họa sau khi tinh chỉnh sắc độ và ánh sáng." },
        { src: "assets/images/nv5-ban-nhap-canva.png", caption: "Bản nháp trong Canva, trước khi sửa lỗi sinh chữ." }
      ],
      attachments: []
    },
    {
      id: "nv-6",
      shortLabel: "NV6",
      module: "Liêm chính học thuật",
      title: "AI có trách nhiệm",
      subtitle: "An toàn và liêm chính học thuật trong môi trường số",
      objective:
        "Phân tích cách dùng AI trong học thuật và xây dựng sáu nguyên tắc cá nhân có hành động cụ thể.",
      summary:
        "Em so sánh các quy định được nêu trong báo cáo của em về NEU, ĐHQGHN và RMIT Việt Nam về phạm vi cho phép, bảo mật và khai báo. Em thử dùng Google Gemini ở mức hỗ trợ có điều kiện cho tiểu luận Kinh tế học lao động. Vòng đầu gợi ý ba nhóm tác động và dàn ý bốn phần. Vòng sau gợi ý ba rủi ro và từ khóa để tự tra cứu: chi phí kiểm chứng, đồng dạng tư duy và mất cơ hội rèn kỹ năng. Em tự tra công trình gốc, thu thập dữ liệu Việt Nam, viết lập luận và khai báo công cụ, mục đích hỗ trợ trong phụ lục.",
      principles: [
        { title: "Làm chủ tư duy", desc: "Tự đọc đề, phác thảo câu hỏi và dàn ý trước khi mở AI. Tự làm phần lập luận và bài tập nền tảng." },
        { title: "Minh bạch tuyệt đối", desc: "Lưu nhật ký các prompt chính và ghi mức độ, mục đích sử dụng AI trong phụ lục bài nộp." },
        { title: "Kiểm chứng đa nguồn", desc: "Đối chiếu số liệu, điều khoản pháp luật và tài liệu do AI gợi ý với bài báo gốc hoặc văn bản chính thức." },
        { title: "Tôn trọng bản quyền", desc: "Lần về tác giả gốc, trích dẫn theo APA và diễn đạt lại bằng văn phong cá nhân." },
        { title: "Bảo mật dữ liệu", desc: "Giữ đề thi, bài giảng nội bộ, dữ liệu khảo sát định danh và tài liệu mật ngoài các công cụ AI công cộng." },
        { title: "Tuân thủ ngữ cảnh", desc: "Xem mức độ cho phép trong đề cương từng học phần và hỏi giảng viên khi quy định chưa rõ." }
      ],
      policyLinkAndSolutions:
        "Em dùng mô hình Đỏ – Vàng – Xanh của NEU để minh họa cách phân phạm vi sử dụng AI theo dạng đánh giá, mô tả cách ĐHQGHN đưa AI vào học tập dưới sự giám sát của người học và nêu yêu cầu ghi nhận vai trò AI trong phần đối chiếu với RMIT Việt Nam. Em đề xuất một mẫu khai báo thống nhất và hướng dẫn thẩm định đầu ra từ năm nhất. Khi AI gợi ý trích dẫn, em tra bài gốc hoặc văn bản chính thức trước khi dùng. Khi phạm vi sử dụng chưa rõ, em đọc đề cương, hỏi giảng viên và ghi lại prompt cùng phần đóng góp của em. Infographic tóm lược năm nguyên tắc và bốn bước dùng AI, còn bộ nguyên tắc trong báo cáo có thêm điều tuân thủ ngữ cảnh. Em vận dụng nguyên tắc này bằng cách khai báo công cụ, phạm vi hỗ trợ và phần công việc do em thực hiện trong phụ lục tiểu luận.",
      reportSections: [
        {
          title: "Nghiên cứu và phân tích chính sách sử dụng AI trong học thuật",
          text: "Em đối chiếu các cách tiếp cận được trình bày trong báo cáo: phân tầng Đỏ – Vàng – Xanh của NEU, tích hợp AI dưới sự giám sát của người học ở ĐHQGHN và yêu cầu ghi nhận vai trò AI trong phần về RMIT Việt Nam. Qua đó, em đề xuất dùng mẫu khai báo thống nhất và hướng dẫn kiểm chứng đầu ra ngay từ năm nhất."
        },
        {
          title: "Quy trình đánh giá, chỉnh sửa và tích hợp đầu ra của AI",
          text: "Tiểu luận của em đặt câu hỏi AI tạo sinh ảnh hưởng thế nào đến năng suất lao động tri thức và yêu cầu tái cấu trúc kỹ năng của sinh viên Kinh tế – Quản trị tại Việt Nam. Ở lượt đầu, em yêu cầu Gemini ở Mức Vàng gợi ý khung lý thuyết và dàn ý bốn phần. Công cụ đề xuất ba hiệu ứng: gia tăng năng suất biên, thu hẹp khoảng cách kỹ năng và dịch chuyển cơ cấu nhiệm vụ. Ở lượt hai, em yêu cầu AI nêu ba rủi ro kèm từ khóa tra cứu. Các gợi ý gồm chi phí kiểm chứng ẩn (AI hallucination verification cost), sự đồng dạng đầu ra (algorithmic monoculture) và xói mòn kỹ năng của người mới (deskilling knowledge workers). Em lần về các công trình về nhiệm vụ lao động của Autor và cộng sự và nghiên cứu năng suất AI của Brynjolfsson và cộng sự. Em dùng báo cáo thị trường lao động Việt Nam và chuẩn đầu ra ngành để viết phần bối cảnh Việt Nam, rồi tự xây dựng các ví dụ về lập kế hoạch kinh doanh và nghiên cứu thị trường. Phụ lục ghi công cụ, mục đích và phần việc do em thực hiện."
        },
        {
          title: "Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật",
          text: "Em có thể dùng AI để gợi ý dàn ý, tóm tắt tài liệu đã chọn và rà ngôn ngữ theo quy định môn học. Em tự viết lập luận, kiểm tra tài liệu tham khảo và khai báo vai trò của AI. Cách làm này giúp giảm rủi ro ảo giác trích dẫn, bảo vệ quyền tác giả và giữ cơ hội rèn kỹ năng đọc hiểu, tổng hợp và phản biện."
        }
      ],
      images: [
        { src: "assets/images/nv6-infographic-dao-duc.png", published: true, caption: "Infographic về chính sách, quy trình, ranh giới đạo đức và năm nguyên tắc cốt lõi." }
      ],
      attachments: []
    }
  ],

  // ---------------- TRANG TỔNG KẾT & ĐÁNH GIÁ BẢN THÂN ----------------
  reflection: {
    overallExperience: "Lúc làm bài đầu tiên, em chỉ cần mở hai thư mục để kiểm tra xem một tệp đã được sao chép hay di chuyển. Đến bài tìm tài liệu, việc kiểm tra khó hơn nhiều. Em phải đọc lại bài gốc để hiểu một con số được tính như thế nào. Khi thử prompt và làm việc nhóm, em cũng thấy cần lưu lại câu hỏi, nguồn và từng lần chỉnh sửa. Nhìn lại sáu bài, em thấy thói quen ấy rất cần cho việc học vật lý.",
    keyTakeaways: [
      "Em đặt tên tệp theo cùng một quy tắc và chia thư mục để dễ tìm lại dữ liệu, ghi chú và từng phiên bản tài liệu.",
      "Khi đọc một công trình, em kiểm tra DOI và tên tác giả, rồi xem phương pháp cho phép kết luận đến đâu. Em đọc thêm bài phản biện để hiểu những cách diễn giải khác.",
      "Trước khi viết prompt, em xác định mục tiêu, phạm vi và cách trình bày kết quả. Em kiểm tra và chỉnh lại câu trả lời trước khi dùng trong bài.",
      "Khi làm việc nhóm, em ghi rõ từng đầu việc và cách kiểm tra kết quả. Với tài liệu dùng chung, em thử mở tệp với quyền của người nhận."
    ],
    proudestMoment: "Em tâm đắc nhất với NV2 vì bài này gần với ngành em học. Khi đọc báo cáo GNoME cùng bài phản biện và khung Matbench Discovery, em mới thấy cần phân biệt ba điều. Cấu trúc nào được dự đoán bằng tính toán? Cấu trúc nào đạt tiêu chí ổn định của mô hình? Những kết quả nào đã được kiểm chứng bằng thực nghiệm? Em muốn giữ cách đặt câu hỏi này khi đọc các công bố vật lý khác.",
    challengesAndLessons: [
      {
        challenge: "Trong nhóm EzStudy, một bạn không mở được tệp vì đường dẫn chỉ dùng được trên máy cá nhân của người gửi.",
        lesson: "Sau khi giải thích nguyên nhân với nhóm, em rút ra kinh nghiệm là cần thử mở tệp với quyền của người nhận hoặc gửi đủ cả gói tệp."
      },
      {
        challenge: "Bản nháp infographic có những cụm từ bị viết sai như “màng phím nước mắt” và “ánh sáng phồng”.",
        lesson: "Sau khi dàn trang, em đọc lại từng dòng, đối chiếu thuật ngữ và thông số rồi sửa cả những lỗi còn sót trên bản xuất."
      },
      {
        challenge: "Câu trả lời từ prompt nâng cao có bố cục rõ ràng nhưng quá dài để ôn nhanh.",
        lesson: "Khi cần nhớ lại ý chính, em yêu cầu một bản tóm tắt ngắn. Khi muốn hiểu sâu hơn, em dùng bảng tổng hợp, câu hỏi vận dụng và lời giải."
      }
    ],
    futureGrowth: "Trong các buổi thực hành vật lý sắp tới, em muốn lưu riêng dữ liệu gốc, ghi chú thí nghiệm và kết quả xử lý. Em sẽ ghi rõ nguồn và phiên bản để người khác có thể kiểm tra lại cách làm. Nếu dùng AI để tìm từ khóa, giải thích thuật ngữ hoặc rà cách trình bày, em sẽ đối chiếu với tài liệu gốc, tự kiểm tra lập luận và ghi rõ phần AI đã hỗ trợ."
  }
};
