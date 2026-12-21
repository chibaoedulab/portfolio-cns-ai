// =========================================================================
// FILE DỮ LIỆU DUY NHẤT CỦA PORTFOLIO (CHỈ CẦN SỬA FILE NÀY!)
// - Quy tắc chung: giữ nguyên cặp dấu ngoặc kép "..." hoặc dấu backtick `...`
//   và dấu phẩy (,) ở cuối mỗi mục như mẫu.
// - Khi lưu ảnh thật vào thư mục assets/images/, nhớ đặt tên CHỮ THƯỜNG,
//   KHÔNG DẤU, KHÔNG KHOẢNG TRẮNG (ví dụ: nv1-cay-thu-muc.png).
// - Mẹo: Có thể gửi ghi chú thật của bạn cho AI và nhờ AI điền vào file này.
// =========================================================================

window.PORTFOLIO_DATA = {
  // ---------------- THÔNG TIN CÁ NHÂN & TRANG GIỚI THIỆU ----------------
  siteTitle: "Digital Portfolio",
  courseName: "Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo",
  academicTerm: "Học kỳ ... | Năm học 2026–2027",
  profile: {
    fullName: "[Họ và tên của bạn]",
    studentId: "[Mã sinh viên - tùy chọn]",
    major: "[Ngành học của bạn]",
    university: "[Tên trường / Khoa]",
    email: "[email-lien-he@example.com hoặc xóa dòng này]",
    avatar: "assets/images/avatar.jpg",
    tagline: "[Một câu ngắn mô tả định hướng hoặc phương châm học tập của bạn]",
    shortBio:
      "[Viết 3–4 câu giới thiệu ngắn gọn về bản thân: bạn là ai, đang học ngành gì, điều gì khiến bạn hứng thú với công nghệ số và trí tuệ nhân tạo.]",
    interests: [
      "[Sở thích 1, ví dụ: Thiết kế thuyết trình & truyền thông số]",
      "[Sở thích 2, ví dụ: Khám phá công cụ AI hỗ trợ học tập]",
      "[Sở thích 3, ví dụ: Đọc sách / Nhiếp ảnh / Thể thao]"
    ],
    learningGoals:
      "[Chia sẻ mục tiêu học tập trong môn học này và định hướng phát triển kỹ năng/nghề nghiệp của bạn trong 1–3 năm tới.]",
    portfolioPurpose:
      "Hệ thống hóa 6 bài tập thực hành của môn học tại một nơi duy nhất, thể hiện năng lực quản lý dữ liệu, tìm kiếm học thuật, làm việc nhóm trực tuyến, ứng dụng AI sáng tạo và tuân thủ đạo đức số; đồng thời làm hồ sơ năng lực cá nhân dễ dàng chia sẻ."
  },

  // ---------------- 6 NHIỆM VỤ (TRANG DỰ ÁN) ----------------
  tasks: [
    {
      id: "nv-1",
      shortLabel: "NV1",
      module: "Bài tập 1 · Mục 1.4",
      title: "Quản lý tệp và thư mục",
      subtitle: "Máy tính và các thiết bị ngoại vi",
      objective:
        "Xây dựng cấu trúc thư mục khoa học, quy tắc đặt tên tệp nhất quán giúp lưu trữ, phân loại và truy xuất tài liệu học tập nhanh chóng.",
      summary:
        "[Tóm tắt quy trình bạn đã sắp xếp lại thư mục trên máy tính hoặc Google Drive: bạn gom nhóm theo học kỳ/môn học/dự án như thế nào và quy ước đặt tên ra sao.]",
      folderTree: `Tai-lieu-hoc-tap/
├── 2026-HK1/
│   ├── Nhap-mon-CNS-AI/
│   │   ├── 01-Bai-giang/
│   │   │   └── 2026-09-10_C1_Tong-quan-CNS_v1.0.pdf
│   │   ├── 02-Bai-tap/
│   │   │   ├── NV1_Quan-ly-tep/
│   │   │   └── NV2_Tim-kiem-thong-tin/
│   │   ├── 03-Minh-chung/
│   │   └── 04-Portfolio-cuoi-ky/
│   └── [Mon-hoc-khac]/
└── Ca-nhan/
    ├── Hinh-anh/
    └── Giay-to-quan-trong/`,
      namingRuleTitle: "Quy tắc đặt tên tệp chuẩn",
      namingRulePattern: "YYYY-MM-DD_MaMon_TenNoiDung_v1.0.ext",
      namingRules: [
        { part: "YYYY-MM-DD", meaning: "Ngày tạo/cập nhật giúp tự động sắp xếp đúng thứ tự thời gian." },
        { part: "MaMon", meaning: "Mã môn viết tắt không dấu (ví dụ: CNSAI) giúp dễ tìm kiếm." },
        { part: "TenNoiDung", meaning: "Mô tả ngắn gọn nội dung, dùng dấu gạch nối thay khoảng trắng." },
        { part: "v1.0 / Final", meaning: "Phân biệt phiên bản nháp và bản chính thức, tránh nhầm lẫn." }
      ],
      designRationale:
        "[Giải thích lý do bạn chọn cấu trúc phân cấp này (ví dụ: độ sâu tối đa 3–4 cấp, không đặt tên tiếng Việt có dấu để tránh lỗi đồng bộ/link web, dễ sao lưu và chia sẻ nhóm).]",
      images: [
        {
          src: "assets/images/nv1-cay-thu-muc.png",
          caption: "Ảnh chụp màn hình thực tế cấu trúc thư mục trên máy tính hoặc Google Drive."
        }
      ],
      attachments: [
        // { label: "Xem bản PDF bài tập 1", url: "https://drive.google.com/..." }
      ]
    },
    {
      id: "nv-2",
      shortLabel: "NV2",
      module: "Bài tập 2 · Mục 2.4",
      title: "Tìm kiếm & đánh giá thông tin",
      subtitle: "Khai thác dữ liệu và thông tin",
      objective:
        "Vận dụng linh hoạt các toán tử tìm kiếm nâng cao để thu thập tài liệu học thuật uy tín và đánh giá độ tin cậy của nguồn tin có hệ thống.",
      summary:
        "[Nêu chủ đề bạn đã tìm kiếm và tóm tắt chiến lược lọc từ khóa, thu hẹp phạm vi kết quả từ hàng triệu kết quả xuống các nguồn chính thống.]",
      operators: [
        {
          op: 'site:.edu.vn OR site:.gov',
          purpose: "Giới hạn kết quả trong website giáo dục/chính phủ.",
          queryExample: '[Ví dụ câu lệnh tìm kiếm thật của bạn với site:]'
        },
        {
          op: 'filetype:pdf',
          purpose: "Chỉ lấy tài liệu dạng PDF (báo cáo, giáo trình, nghiên cứu).",
          queryExample: '[Ví dụ câu lệnh tìm kiếm thật của bạn với filetype:pdf]'
        },
        {
          op: '"cụm từ chính xác"',
          purpose: "Tìm đúng cụm từ liền nhau, tránh nhiễu kết quả.",
          queryExample: '[Ví dụ câu lệnh tìm kiếm thật của bạn với dấu ngoặc kép]'
        },
        {
          op: 'intitle:',
          purpose: "Yêu cầu từ khóa xuất hiện trực tiếp trong tiêu đề trang.",
          queryExample: '[Ví dụ câu lệnh tìm kiếm thật của bạn với intitle:]'
        },
        {
          op: '-từ_loại_trừ',
          purpose: "Loại bỏ nguồn thương mại hoặc từ khóa không liên quan.",
          queryExample: '[Ví dụ câu lệnh tìm kiếm thật của bạn với dấu trừ]'
        }
      ],
      evaluationTable: {
        headers: ["Nguồn tài liệu", "Tính cập nhật", "Độ uy tín / Tác giả", "Độ chính xác / Bằng chứng", "Kết luận"],
        rows: [
          [
            "[Tên bài báo / URL nguồn 1]",
            "[Năm xuất bản]",
            "[Cơ quan / Tác giả]",
            "[Có trích dẫn/số liệu không?]",
            "Tin cậy - Sử dụng"
          ],
          [
            "[Tên bài báo / URL nguồn 2]",
            "[Năm xuất bản]",
            "[Cơ quan / Tác giả]",
            "[Có trích dẫn/số liệu không?]",
            "Cần kiểm chứng / Loại"
          ]
        ]
      },
      analysis:
        "[Phân tích sâu về hiệu quả trước và sau khi dùng kết hợp nhiều toán tử (số lượng kết quả giảm ra sao, chất lượng nguồn tăng như thế nào) và bài học về kiểm chứng thông tin (ví dụ khung CRAAP).]",
      images: [
        {
          src: "assets/images/nv2-ket-qua-tim-kiem.png",
          caption: "Ảnh chụp kết quả tìm kiếm bằng toán tử nâng cao trên trình duyệt."
        }
      ],
      attachments: []
    },
    {
      id: "nv-3",
      shortLabel: "NV3",
      module: "Bài tập 2 · Mục 3.4",
      title: "Viết Prompt hiệu quả",
      subtitle: "Tổng quan về trí tuệ nhân tạo",
      objective:
        "Áp dụng các nguyên tắc Prompt Engineering (Vai trò, Bối cảnh, Nhiệm vụ, Định dạng, Ràng buộc) để nâng cao chất lượng đầu ra của AI và phân tích sự khác biệt.",
      summary:
        "[Mô tả tác vụ học tập cụ thể bạn giao cho AI (ví dụ: tóm tắt bài nghiên cứu, lập kế hoạch ôn thi, giải thích khái niệm khó) và công cụ AI đã sử dụng.]",
      promptComparison: {
        toolUsed: "[Tên công cụ AI bạn đã dùng, ví dụ: Gemini / ChatGPT / Claude]",
        initialPrompt: "[Dán nguyên văn Prompt ban đầu đơn giản, ngắn gọn mà bạn đã nhập]",
        initialOutputSummary:
          "[Tóm tắt đặc điểm kết quả AI trả về lần 1: ví dụ còn chung chung, thiếu ví dụ, bố cục dài dòng hoặc chưa đúng trình độ...]",
        improvedPrompt:
          "[Dán nguyên văn Prompt cải tiến có đủ: Vai trò + Bối cảnh + Nhiệm vụ cụ thể + Ràng buộc/Tiêu chí + Định dạng đầu ra]",
        improvedOutputSummary:
          "[Tóm tắt kết quả cải thiện rõ rệt lần 2: cụ thể, đúng ngữ cảnh, có bảng/ví dụ rõ ràng, bám sát yêu cầu học tập.]",
        techniquesApplied: [
          "Role Prompting (Gán vai trò chuyên gia / người hướng dẫn)",
          "Context & Audience (Cung cấp bối cảnh và trình độ người đọc)",
          "Constraints & Format (Giới hạn độ dài, yêu cầu cấu trúc bảng/danh sách)",
          "Iterative Refinement / Few-shot (Tinh chỉnh nhiều vòng hoặc đưa ví dụ mẫu)"
        ],
        mechanismAnalysis:
          "[Giải thích ngắn gọn nhưng sâu sắc vì sao Prompt mới hiệu quả hơn: mô hình ngôn ngữ lớn (LLM) dự đoán câu trả lời dựa trên ngữ cảnh trong prompt; khi giảm sự mơ hồ và neo đúng vai trò/định dạng, AI thu hẹp không gian sinh từ vào đúng mục tiêu thay vì trả lời trung bình, chung chung.]"
      },
      images: [
        {
          src: "assets/images/nv3-so-sanh-prompt.png",
          caption: "Ảnh chụp thực tế cuộc hội thoại thử nghiệm Prompt ban đầu và cải tiến."
        }
      ],
      attachments: []
    },
    {
      id: "nv-4",
      shortLabel: "NV4",
      module: "Bài tập 3 · Mục 4.4",
      title: "Hợp tác trực tuyến",
      subtitle: "Giao tiếp và hợp tác trong môi trường số",
      objective:
        "Sử dụng hiệu quả công cụ quản lý dự án trực tuyến để lập kế hoạch, phân công nhiệm vụ, theo dõi tiến độ và tối ưu hóa làm việc nhóm.",
      summary:
        "[Giới thiệu tên dự án nhóm, số thành viên và công cụ quản lý dự án bạn đã sử dụng (Trello, Notion, Asana, Jira, Google Workspace...).]",
      collaboration: {
        toolName: "[Tên công cụ: ví dụ Trello / Notion / ClickUp]",
        teamSize: "[Số thành viên]",
        workflowSteps: [
          "[Bước 1: Tạo bảng công việc với các cột Cần làm / Đang làm / Chờ duyệt / Hoàn thành]",
          "[Bước 2: Gắn nhãn ưu tiên, hạn chót (Deadline) và phân công rõ từng thành viên]",
          "[Bước 3: Trao đổi trực tiếp trên từng thẻ công việc & đính kèm tài liệu liên quan]",
          "[Bước 4: Thiết lập tự động hóa / nhắc hạn / tổng hợp tiến độ hàng tuần]"
        ],
        rolesTable: {
          headers: ["Hạng mục / Giai đoạn", "Người phụ trách", "Hạn chót", "Trạng thái / Minh chứng"],
          rows: [
            ["[Ví dụ: Lập dàn ý & nghiên cứu]", "[Tên / Vai trò]", "[dd/mm]", "Hoàn thành"],
            ["[Ví dụ: Thiết kế slide / sản phẩm]", "[Tên / Vai trò]", "[dd/mm]", "Đang thực hiện"],
            ["[Ví dụ: Kiểm duyệt & nộp bài]", "[Tên / Vai trò]", "[dd/mm]", "Chờ duyệt"]
          ]
        },
        optimizationAnalysis:
          "[Phân tích cách công cụ giúp tránh trùng lặp việc, minh bạch tiến độ và cách nhóm bạn tối ưu quy trình (quy ước giao tiếp, checklist kiểm tra chất lượng trước khi chuyển cột Hoàn thành).]"
      },
      images: [
        {
          src: "assets/images/nv4-quan-ly-du-an.png",
          caption: "Ảnh chụp bảng quản lý dự án nhóm thể hiện phân công, nhãn và tiến độ."
        }
      ],
      attachments: []
    },
    {
      id: "nv-5",
      shortLabel: "NV5",
      module: "Bài tập 2 · Mục 5.4",
      title: "Sáng tạo nội dung với AI",
      subtitle: "Sáng tạo nội dung số",
      objective:
        "Kết hợp các công cụ AI tạo sinh và tư duy biên tập cá nhân để hoàn thiện một sản phẩm nội dung số (hình ảnh, video hoặc bài viết) rõ ràng, hấp dẫn và không lỗi kỹ thuật.",
      summary:
        "[Giới thiệu sản phẩm số của bạn: chủ đề, đối tượng hướng đến, thông điệp chính và lý do bạn chọn định dạng này.]",
      creativeProduct: {
        format: "[Bài viết / Poster / Bộ slide / Video ngắn / Podcast...]",
        toolsUsed: "[Liệt kê các công cụ AI & công cụ hậu kỳ đã dùng, ví dụ: Gemini + Canva + CapCut]",
        // Nếu có video YouTube, dán link embed dạng https://www.youtube.com/embed/MA_VIDEO
        // Nếu không dùng video, để chuỗi rỗng ""
        embedUrl: "",
        externalProductUrl: "",
        externalProductLabel: "Mở sản phẩm hoàn chỉnh",
        productionSteps: [
          "[Bước 1 - Ý tưởng & Kịch bản: Dùng AI brainstorming dàn ý, sau đó tự chọn lọc và chỉnh giọng văn]",
          "[Bước 2 - Tạo tư liệu thô: Sinh ảnh/âm thanh/nội dung nền bằng Prompt chi tiết]",
          "[Bước 3 - Hậu kỳ & Kiểm lỗi: Tự dàn trang, căn chỉnh màu chữ, kiểm tra chính tả/lỗi hình ảnh AI]",
          "[Bước 4 - Xuất bản: Xuất định dạng tối ưu và kiểm chứng lại trải nghiệm người xem]"
        ],
        aiRoleReflection:
          "[Giải thích rõ phần nào AI hỗ trợ và phần nào do bạn trực tiếp biên tập, kiểm chứng để giữ dấu ấn sáng tạo riêng và chất lượng chuyên nghiệp.]"
      },
      images: [
        {
          src: "assets/images/nv5-san-pham-ai.png",
          caption: "Sản phẩm nội dung số hoàn thiện hoặc ảnh minh họa quá trình biên tập."
        }
      ],
      attachments: []
    },
    {
      id: "nv-6",
      shortLabel: "NV6",
      module: "Bài tập 4 · Mục 6.4",
      title: "AI có trách nhiệm",
      subtitle: "An toàn và liêm chính học thuật trong môi trường số",
      objective:
        "Xây dựng bộ nguyên tắc cá nhân (5–7 điều) về sử dụng AI có trách nhiệm, gắn với chính sách liêm chính học thuật và tư duy phản biện trước các rủi ro đạo đức AI.",
      summary:
        "[Nêu cơ sở tham khảo (quy định liêm chính học thuật của trường, nguyên tắc AI có trách nhiệm phổ biến) mà bạn dựa vào để viết bộ cam kết cá nhân này.]",
      principles: [
        {
          title: "Minh bạch khi sử dụng AI",
          desc: "[Ghi chú rõ công cụ và phạm vi AI đã hỗ trợ trong bài tập/nghiên cứu, không nhận vơ nội dung AI tạo là hoàn toàn tự viết.]"
        },
        {
          title: "Kiểm chứng sự thật & nguồn tin",
          desc: "[Luôn đối chiếu số liệu, trích dẫn và lập luận từ AI với nguồn học thuật gốc để tránh hiện tượng 'ảo giác' (hallucination).]"
        },
        {
          title: "Bảo vệ dữ liệu cá nhân & bảo mật",
          desc: "[Không nhập thông tin nhạy cảm, mật khẩu, dữ liệu riêng tư của cá nhân/nhóm hoặc tài liệu nội bộ lên công cụ AI công cộng.]"
        },
        {
          title: "Tôn trọng bản quyền & sở hữu trí tuệ",
          desc: "[Không sao chép trái phép phong cách/tác phẩm có bản quyền và trích dẫn đầy đủ nguồn tài liệu tham khảo.]"
        },
        {
          title: "Giữ vai trò chủ động & tư duy phản biện",
          desc: "[Dùng AI để gợi mở, phản biện và tối ưu quy trình, không để AI làm thay tư duy cốt lõi hay đánh mất năng lực học thật.]"
        },
        {
          title: "Nhận diện và giảm thiểu thiên kiến",
          desc: "[Chủ động xem xét góc nhìn đa chiều khi AI có thể đưa ra câu trả lời thiên lệch về văn hóa, giới tính hoặc ngữ cảnh.]"
        }
      ],
      policyLinkAndSolutions:
        "[Phân tích mối liên hệ giữa bộ nguyên tắc cá nhân với chính sách của nhà trường/pháp luật hiện hành, đồng thời đề xuất giải pháp thực tế cho 1–2 tình huống khó xử về đạo đức AI trong môi trường đại học.]",
      images: [
        {
          src: "assets/images/nv6-infographic-dao-duc.png",
          caption: "Infographic/Poster tóm tắt bộ nguyên tắc sử dụng AI có trách nhiệm (nếu có)."
        }
      ],
      attachments: []
    }
  ],

  // ---------------- TRANG TỔNG KẾT & ĐÁNH GIÁ BẢN THÂN ----------------
  reflection: {
    overallExperience:
      "[Chia sẻ cảm nhận chung của bạn khi hoàn thành dự án Digital Portfolio: từ lúc lên ý tưởng, tập hợp minh chứng 6 nhiệm vụ đến khi tự đưa website lên GitHub Pages.]",
    keyTakeaways: [
      "[Kiến thức/kỹ năng 1 bạn tâm đắc nhất, ví dụ: cách tổ chức dữ liệu khoa học và tìm kiếm học thuật nhanh bằng toán tử]",
      "[Kiến thức/kỹ năng 2, ví dụ: cách viết Prompt có cấu trúc thay vì hỏi chung chung]",
      "[Kiến thức/kỹ năng 3, ví dụ: kỹ năng phối hợp nhóm trực tuyến và tự xuất bản trang web tĩnh lên GitHub]"
    ],
    proudestMoment:
      "[Trình bày sản phẩm hoặc nhiệm vụ bạn tâm đắc nhất trong cả 6 bài tập và giải thích lý do.]",
    challengesAndLessons: [
      {
        challenge: "[Khó khăn thực tế 1 bạn gặp phải, ví dụ: lỗi không hiển thị ảnh khi đẩy code hoặc mất thời gian sắp xếp minh chứng cũ]",
        lesson: "[Cách bạn vượt qua và bài học kinh nghiệm rút ra]"
      },
      {
        challenge: "[Khó khăn thực tế 2, ví dụ: kiểm chứng nguồn tin khi AI đưa trích dẫn không tồn tại]",
        lesson: "[Cách bạn giải quyết và thay đổi thói quen học tập]"
      }
    ],
    futureGrowth:
      "[Phân tích sự trưởng thành về tư duy công nghệ số và cách bạn sẽ áp dụng các kỹ năng này vào các môn học tiếp theo, làm khóa luận, thực tập hoặc công việc tương lai.]"
  },

  // ---------------- BẢNG RUBRIC TỰ ĐÁNH GIÁ ----------------
  rubricItems: [
    { id: 1, name: "Thiết kế & cấu trúc Portfolio", max: 3 },
    { id: 2, name: "NV1: Quản lý tệp và thư mục", max: 1 },
    { id: 3, name: "NV2: Tìm kiếm & đánh giá thông tin", max: 1 },
    { id: 4, name: "NV3: Viết Prompt hiệu quả", max: 1 },
    { id: 5, name: "NV4: Hợp tác trực tuyến", max: 1 },
    { id: 6, name: "NV5: Sáng tạo nội dung với AI", max: 1 },
    { id: 7, name: "NV6: AI có trách nhiệm", max: 1 },
    { id: 8, name: "Tổng kết và đánh giá bản thân", max: 1 }
  ]
};
