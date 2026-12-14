/* ─────────────────────────────────────────
   kế toán ONE – Dữ liệu Hướng dẫn sử dụng đầy đủ 12 phân hệ
   Toàn bộ 12 phân hệ đều có ảnh màn hình thực tế của phần mềm.
   ───────────────────────────────────────── */
"use strict";

window.KETOAN_GUIDES = [
  {
    id: "tong-quan",
    order: "01",
    name: "Tổng quan",
    icon: "fa-house",
    shortDesc: "Trung tâm điều hành tài chính (Financial Command Center) cập nhật doanh thu, chi phí, lợi nhuận, công nợ, dòng tiền, tồn kho và danh sách việc cần xử lý theo thời gian thực.",
    submenus: ["Tổng quan tài chính", "Xu hướng 6 tháng", "Danh sách cần xử lý"],
    steps: [
      {
        title: "Theo dõi toàn cảnh tài chính & lọc theo kỳ",
        badge: "Màn hình chính",
        summary: "Ngay sau khi đăng nhập, phân hệ Tổng quan hiển thị bức tranh sức khỏe tài chính của công ty và chi nhánh đang chọn với số liệu đã ghi sổ theo thời gian thực.",
        points: [
          "Chọn <strong>Chi nhánh / Công ty</strong> trên thanh topbar và lọc khoảng thời gian <strong>Từ ngày – Đến ngày</strong> rồi bấm <strong>Cập nhật</strong>.",
          "Theo dõi nhanh 7 chỉ số cốt lõi: <strong>Doanh thu, Chi phí, Lợi nhuận, Phải thu còn lại, Phải trả còn lại, Tiền mặt &amp; ngân hàng</strong> và <strong>Giá trị tồn kho</strong>.",
          "Quan sát biểu đồ <strong>Doanh thu và chi phí 6 tháng gần nhất</strong> để nhận diện xu hướng tăng trưởng.",
          "Kiểm tra cột <strong>Cần xử lý</strong> bên phải để xử lý ngay các khoản phải thu quá hạn, thanh toán chờ duyệt/ghi sổ, chứng từ chờ kiểm tra hoặc mặt hàng đang âm kho."
        ],
        tip: "Dùng ô <strong>Tìm nhanh...</strong> trên thanh topbar để nhảy nhanh tới bất kỳ màn hình nghiệp vụ nào trong 12 phân hệ mà không cần mở menu.",
        image: "assets/guides/tong-quan-tai-chinh.png",
        imageAlt: "Màn hình Tổng quan tài chính trên phần mềm kế toán ONE",
        imageCaption: "Giao diện Tổng quan tài chính — KPI tức thời, biểu đồ 6 tháng và danh sách cần xử lý"
      }
    ]
  },
  {
    id: "tien-ngan-hang",
    order: "02",
    name: "Tiền & ngân hàng",
    icon: "fa-wallet",
    shortDesc: "Quản lý trọn bộ thu chi tiền mặt, tiền gửi ngân hàng (Báo Có / Ủy nhiệm chi), kiểm kê quỹ, sổ quỹ, danh sách tài khoản ngân hàng, tạm ứng – hoàn ứng, khế ước vay và đánh giá lại ngoại tệ cuối kỳ.",
    submenus: [
      "Phiếu thu, phiếu chi",
      "Tiền gửi ngân hàng",
      "Kiểm kê quỹ",
      "Sổ quỹ & báo cáo tiền",
      "Tài khoản ngân hàng",
      "Tạm ứng & hoàn ứng",
      "Vay & khế ước",
      "Ngoại tệ & tỷ giá"
    ],
    steps: [
      {
        title: "Lập & duyệt Phiếu thu, Phiếu chi tiền mặt",
        badge: "Tiền mặt (TK 111)",
        summary: "Quản lý toàn bộ giao dịch thu – chi tiền mặt tại quỹ, hỗ trợ nhập/xuất Excel, lọc theo loại phiếu và trạng thái ghi sổ.",
        points: [
          "Bấm <strong>+ Tạo phiếu thu</strong> hoặc <strong>+ Tạo phiếu chi</strong> để lập chứng từ mới, hoặc dùng <strong>Nhập Excel</strong> để đẩy nhiều phiếu cùng lúc.",
          "Theo dõi rõ <strong>Số CT / Ngày, Loại (Thu tiền / Chi tiền), Người nộp/nhận, Diễn giải, TK đối ứng, Số tiền</strong> và trạng thái <strong>Đã ghi sổ</strong>.",
          "Hỗ trợ hủy chứng từ chuẩn kế toán bằng <strong>bút toán đảo</strong> để đảm bảo dấu vết kiểm toán."
        ],
        image: "assets/guides/tnh-phieu-thu-chi.png",
        imageAlt: "Màn hình Phiếu thu, phiếu chi trên kế toán ONE",
        imageCaption: "Quản lý Phiếu thu, phiếu chi tiền mặt — hỗ trợ Nhập/Xuất Excel và ghi sổ tức thời"
      },
      {
        title: "Quản lý Tiền gửi ngân hàng (Giấy Báo Có & Ủy nhiệm chi)",
        badge: "Ngân hàng (TK 112)",
        summary: "Ghi nhận thu tiền gửi (Báo Có), chi tiền gửi (Ủy nhiệm chi), chi mua ngoài có hóa đơn và đối trừ công nợ nhiều hóa đơn cùng lúc.",
        points: [
          "Chọn nhanh 3 nút thao tác: <strong>Thu tiền gửi (Báo Có)</strong>, <strong>Chi tiền gửi (Ủy nhiệm chi)</strong> hoặc <strong>Chi mua ngoài có HĐ</strong>.",
          "Xem tổng hợp tức thời <strong>Tổng thu tiền gửi, Tổng chi tiền gửi</strong> và <strong>Chênh lệch thu – chi kỳ hiển thị</strong> ngay trên 3 thẻ KPI.",
          "Lọc nhanh theo tab <strong>Tất cả / Báo Có (Thu) / Ủy nhiệm chi (Chi)</strong> hoặc tìm theo số chứng từ, đối tượng, ngân hàng."
        ],
        image: "assets/guides/tnh-tien-gui-ngan-hang.png",
        imageAlt: "Màn hình Tiền gửi ngân hàng trên kế toán ONE",
        imageCaption: "Tiền gửi ngân hàng — theo dõi Báo Có, Ủy nhiệm chi và đối chiếu theo từng tài khoản ngân hàng"
      },
      {
        title: "Lập biên bản Kiểm kê quỹ tiền mặt định kỳ",
        badge: "Kiểm kê quỹ",
        summary: "So sánh số dư sổ sách với tiền mặt thực tế tại quỹ và tự động ghi bút toán xử lý thừa/thiếu quỹ sau khi duyệt.",
        points: [
          "Chọn <strong>Tài khoản quỹ 111</strong>, <strong>Ngày kiểm kê</strong> và nhập số <strong>Tiền thực tế</strong> kiểm đếm.",
          "Khai báo sẵn <strong>TK xử lý thừa quỹ (3381...)</strong> và <strong>TK xử lý thiếu quỹ (1381...)</strong> nếu có chênh lệch, rồi bấm <strong>+ Tạo biên bản kiểm kê</strong>.",
          "Theo dõi lịch sử các biên bản kiểm kê theo cột <strong>Số sách, Thực tế, Chênh lệch</strong> và trạng thái <strong>Đã duyệt</strong>."
        ],
        image: "assets/guides/tnh-kiem-ke-quy.png",
        imageAlt: "Màn hình Kiểm kê quỹ tiền mặt trên kế toán ONE",
        imageCaption: "Kiểm kê quỹ tiền mặt — tự động so sánh sổ sách và xử lý chênh lệch"
      },
      {
        title: "Xem Sổ quỹ & báo cáo tiền mặt theo kỳ",
        badge: "Báo cáo quỹ",
        summary: "Theo dõi tồn đầu kỳ, tổng thu, tổng chi, tồn cuối kỳ, cấu hình kiểm soát âm quỹ và truy ngược thẳng xuống từng chứng từ gốc.",
        points: [
          "Chọn quỹ cần xem, chọn khoảng thời gian <strong>Từ – Đến</strong> rồi bấm <strong>Xem sổ</strong>.",
          "Bật <strong>Cấu hình quỹ và kiểm soát âm quỹ</strong> để cảnh báo/chặn khi số chi vượt quá tồn quỹ thực tế.",
          "Xuất báo cáo nhanh ra file <strong>Xuất Excel</strong> hoặc <strong>Xuất PDF</strong> phục vụ in ấn, lưu trữ."
        ],
        image: "assets/guides/tnh-so-quy.png",
        imageAlt: "Màn hình Sổ quỹ và báo cáo tiền mặt trên kế toán ONE",
        imageCaption: "Sổ quỹ và báo cáo tiền mặt — theo dõi tồn lũy kế từng giao dịch, xuất Excel/PDF"
      },
      {
        title: "Khai báo danh mục Tài khoản ngân hàng doanh nghiệp",
        badge: "Danh mục ngân hàng",
        summary: "Quản lý toàn bộ số tài khoản ngân hàng của công ty để hạch toán chính xác từng ngân hàng khi lập Báo Có, Ủy nhiệm chi.",
        points: [
          "Bấm <strong>+ Thêm tài khoản</strong> hoặc <strong>Nhập Excel</strong> để khai báo Số tài khoản, Tên ngân hàng và Chi nhánh.",
          "Theo dõi trạng thái <strong>ĐANG HOẠT ĐỘNG</strong> và chỉnh sửa nhanh khi cần."
        ],
        image: "assets/guides/tnh-tai-khoan-ngan-hang.png",
        imageAlt: "Màn hình Tài khoản ngân hàng trên kế toán ONE",
        imageCaption: "Danh mục Tài khoản ngân hàng — tách bạch dòng tiền Techcombank, Vietcombank..."
      },
      {
        title: "Theo dõi Tạm ứng & Hoàn ứng nhân viên (TK 141)",
        badge: "Công nợ nhân viên",
        summary: "Quản lý trọn quy trình từ lúc lập đề nghị tạm ứng, chi tiền cho nhân viên đến lúc lập bảng hoàn ứng chứng từ chi phí và tất toán TK 141.",
        points: [
          "Chọn nhân viên, ngày đề nghị, hạn hoàn ứng, mục đích, số tiền và <strong>TK tạm ứng (141)</strong> rồi bấm <strong>Lập đề nghị</strong>.",
          "Chọn khoản tạm ứng ở <strong>Danh sách tạm ứng</strong> bên trái để xem số tiền đã giải ngân và lập <strong>Bảng hoàn ứng</strong> bên phải.",
          "Bấm <strong>+ Thêm chứng từ</strong> để kê khai các hóa đơn chi phí thực tế; hệ thống tự tính số tiền quyết toán và phần nhân viên cần hoàn lại (hoặc chi thêm)."
        ],
        image: "assets/guides/tnh-tam-ung-hoan-ung.png",
        imageAlt: "Màn hình Tạm ứng và hoàn ứng trên kế toán ONE",
        imageCaption: "Tạm ứng & hoàn ứng — theo dõi công nợ nhân viên TK 141 và quyết toán chứng từ"
      },
      {
        title: "Quản lý Vay, khế ước & lãi vay",
        badge: "Quản lý nguồn vốn",
        summary: "Kiểm soát hạn mức vay ngân hàng, ngày ký, thời hạn hiệu lực, phương pháp tính lãi (Actual/365) và hạch toán dư nợ, chi phí lãi vay.",
        points: [
          "Khai báo <strong>Số hợp đồng, Bên cho vay, Hạn mức, Loại tiền, Ngày ký, Hiệu lực</strong> và chọn đủ 4 tài khoản: <strong>TK dư nợ vay, TK ngân hàng, TK chi phí lãi, TK lãi phải trả</strong>.",
          "Bấm <strong>Lập hợp đồng</strong> để theo dõi tiến độ giải ngân, trích lãi và lịch sử thanh toán gốc/lãi trong <strong>Danh sách hợp đồng</strong>."
        ],
        image: "assets/guides/tnh-vay-khe-uoc.png",
        imageAlt: "Màn hình Vay, khế ước và lãi vay trên kế toán ONE",
        imageCaption: "Vay, khế ước & lãi vay — kiểm soát hạn mức, giải ngân và lịch trả lãi"
      },
      {
        title: "Đánh giá lại ngoại tệ cuối kỳ",
        badge: "Kế toán ngoại tệ",
        summary: "Tính toán chênh lệch tỷ giá hối đoái cuối kỳ cho các khoản mục tiền tệ có gốc ngoại tệ (USD, EUR...), lưu nguồn tỷ giá và kiểm soát duyệt trước khi ghi sổ.",
        points: [
          "Nhập <strong>Ngày đánh giá, Ngoại tệ, Tỷ giá cuối kỳ, Nguồn tỷ giá</strong> (VD: Ngân hàng Nhà nước Việt Nam) và chọn <strong>TK lãi/lỗ tỷ giá</strong>.",
          "Thêm các dòng số dư cần đánh giá (TK 1122, 131, 331...) kèm <strong>Nguyên tệ</strong> và <strong>Tỷ giá ghi sổ</strong> — hệ thống tự tính <strong>Giá trị mới</strong> và <strong>Chênh lệch</strong>.",
          "Bấm <strong>Lập bảng đánh giá</strong> để lưu bằng chứng tính toán và ghi sổ bút toán chênh lệch tỷ giá."
        ],
        tip: "Mọi phiếu thu/chi và giao dịch ngân hàng sau khi ghi sổ đều tự động đồng bộ ngay vào Sổ quỹ và chỉ số Tiền mặt &amp; ngân hàng trên màn hình Tổng quan.",
        image: "assets/guides/tnh-ngoai-te-ty-gia.png",
        imageAlt: "Màn hình Đánh giá lại ngoại tệ cuối kỳ trên kế toán ONE",
        imageCaption: "Đánh giá lại ngoại tệ cuối kỳ — tự tính chênh lệch tỷ giá và lưu bằng chứng kiểm toán"
      }
    ]
  },
  {
    id: "mua-hang",
    order: "03",
    name: "Mua hàng",
    icon: "fa-cart-shopping",
    shortDesc: "Quản lý trọn vòng đời mua hàng hóa, mua dịch vụ, danh mục nhà cung cấp, hợp đồng mua/bán và đơn hàng giao nhận — hỗ trợ nhập trực tiếp từ file XML hóa đơn điện tử & Excel.",
    submenus: [
      "Mua hàng hóa",
      "Mua dịch vụ",
      "Nhà cung cấp",
      "Hợp đồng mua/bán",
      "Đơn hàng & giao nhận"
    ],
    steps: [
      {
        title: "Quản lý chứng từ Mua hàng hóa & nhập nhanh từ XML / Excel",
        badge: "Hàng hóa đầu vào",
        summary: "Lập phiếu mua hàng hóa nhập kho thủ công hoặc đẩy hàng loạt trực tiếp từ file XML hóa đơn điện tử / file Excel.",
        points: [
          "Bấm <strong>Nhập XML</strong> để phần mềm tự đọc thông tin hóa đơn đầu vào (nhà cung cấp, mã hàng, số lượng, đơn giá, thuế GTGT).",
          "Dùng <strong>Nhập Excel</strong> để nhập hàng loạt hoặc bấm <strong>+ Thêm mới</strong> khi lập chứng từ lẻ.",
          "Theo dõi rõ <strong>Tổng tiền thanh toán, Chi phí mua, Giá trị nhập kho</strong> và trạng thái <strong>Đã ghi sổ</strong>."
        ],
        image: "assets/guides/mua-hang-hoa.png",
        imageAlt: "Màn hình Mua hàng hóa trên kế toán ONE",
        imageCaption: "Mua hàng hóa — hỗ trợ Nhập XML hóa đơn điện tử, Nhập/Xuất Excel"
      },
      {
        title: "Ghi nhận chứng từ Mua dịch vụ",
        badge: "Dịch vụ đầu vào",
        summary: "Hạch toán nhanh các hóa đơn dịch vụ không qua kho (tư vấn thuế, vận chuyển, phần mềm, điện nước, thuê văn phòng...).",
        points: [
          "Tương tự Mua hàng hóa, hỗ trợ đầy đủ <strong>Nhập XML, Nhập Excel, Xuất Excel</strong> và <strong>+ Thêm mới</strong>.",
          "Tự động phân bổ thẳng vào tài khoản chi phí (642, 641, 627...) và bảng kê thuế GTGT đầu vào."
        ],
        image: "assets/guides/mua-dich-vu.png",
        imageAlt: "Màn hình Mua dịch vụ trên kế toán ONE",
        imageCaption: "Mua dịch vụ — hạch toán nhanh hóa đơn dịch vụ và theo dõi trạng thái ghi sổ"
      },
      {
        title: "Quản lý danh sách Nhà cung cấp & công nợ phải trả",
        badge: "Nhà cung cấp",
        summary: "Theo dõi đầy đủ mã nhà cung cấp, mã số thuế, số điện thoại và số dư công nợ phải trả (TK 331) tức thời của từng đối tác.",
        points: [
          "Tìm nhanh theo mã, tên hoặc MST; lọc theo nhóm nhà cung cấp hoặc thêm hàng loạt bằng <strong>Nhập Excel</strong>.",
          "Cột <strong>Công nợ</strong> hiển thị nổi bật tổng dư nợ phải trả theo từng nhà cung cấp giúp chủ động kế hoạch thanh toán."
        ],
        image: "assets/guides/mua-nha-cung-cap.png",
        imageAlt: "Màn hình Nhà cung cấp trên kế toán ONE",
        imageCaption: "Danh mục Nhà cung cấp — theo dõi MST và công nợ phải trả tức thời"
      },
      {
        title: "Theo dõi Hợp đồng mua & bán theo từng mốc nghiệm thu",
        badge: "Quản lý hợp đồng",
        summary: "Kiểm soát giá trị cam kết của hợp đồng mua/bán từ lúc ký kết, chia mốc thực hiện đến nghiệm thu, xuất hóa đơn và thanh toán.",
        points: [
          "Chọn loại <strong>Hợp đồng bán</strong> hoặc <strong>Hợp đồng mua</strong>, điền số hợp đồng, đối tác và các <strong>Mốc thực hiện</strong> (hạn, giá trị kế hoạch).",
          "Theo dõi toàn bộ hợp đồng đang chạy tại bảng <strong>Sổ hợp đồng</strong> bên dưới."
        ],
        image: "assets/guides/mua-hop-dong.png",
        imageAlt: "Màn hình Hợp đồng mua và bán trên kế toán ONE",
        imageCaption: "Hợp đồng mua & bán — chia mốc thực hiện và kiểm soát giá trị nghiệm thu"
      },
      {
        title: "Quản lý Đơn hàng & giao nhận",
        badge: "Đơn đặt hàng",
        summary: "Lập đơn mua hàng / đơn bán hàng gắn hoặc không gắn hợp đồng, theo dõi giao nhận từng phần và kiểm soát biến động kho.",
        points: [
          "Chọn <strong>Đơn bán hàng / Đơn mua hàng</strong>, đối tác, chọn từng mặt hàng, kho, số lượng, đơn giá, thuế suất rồi bấm <strong>Lưu đơn nháp</strong>.",
          "Quản lý tiến độ giao nhận tại <strong>Danh sách đơn</strong> và xuất/nhập Excel dễ dàng."
        ],
        tip: "Mọi chứng từ Mua hàng hóa nhập từ XML đều tự động tạo mã nhà cung cấp nếu chưa có và liên thông thẳng sang Kho &amp; Công nợ.",
        image: "assets/guides/mua-don-hang.png",
        imageAlt: "Màn hình Đơn hàng và giao nhận trên kế toán ONE",
        imageCaption: "Đơn hàng & giao nhận — kiểm soát đơn đặt hàng và giao nhận từng phần"
      }
    ]
  },
  {
    id: "ban-hang",
    order: "04",
    name: "Bán hàng",
    icon: "fa-store",
    shortDesc: "Lập chứng từ bán hàng, xử lý hàng bán trả lại, giảm giá hàng bán, chương trình khuyến mại có/không đăng ký Sở Công thương, gửi hàng đại lý và quản lý hồ sơ khách hàng.",
    submenus: [
      "Chứng từ bán hàng",
      "Hàng bán trả lại",
      "Giảm giá hàng bán",
      "Khuyến mại",
      "Bán hàng đại lý",
      "Khách hàng"
    ],
    steps: [
      {
        title: "Quản lý Chứng từ bán hàng & nhập hóa đơn đầu ra XML / Excel",
        badge: "Doanh thu (TK 511)",
        summary: "Lập chứng từ bán hàng trong nước hoặc xuất khẩu, tự động hạch toán doanh thu, thuế GTGT đầu ra và phiếu xuất kho giá vốn.",
        points: [
          "Hỗ trợ đẩy nhanh hóa đơn bán ra bằng <strong>Nhập XML</strong>, <strong>Nhập Excel</strong> hoặc lập mới với <strong>+ Thêm mới</strong>.",
          "Lọc nhanh theo số CT, số hóa đơn, loại bán hàng và trạng thái (<strong>Bản nháp / Đã ghi sổ</strong>)."
        ],
        image: "assets/guides/bh-chung-tu.png",
        imageAlt: "Màn hình Chứng từ bán hàng trên kế toán ONE",
        imageCaption: "Chứng từ bán hàng — hỗ trợ Nhập XML hóa đơn đầu ra và theo dõi công nợ khách hàng"
      },
      {
        title: "Lập chứng từ Hàng bán trả lại",
        badge: "Giảm trừ doanh thu",
        summary: "Ghi nhận khách hàng trả lại hàng hóa, tự động nhập lại kho, giảm doanh thu (TK 521), giảm thuế GTGT đầu ra và hoàn nhập giá vốn.",
        points: [
          "Chọn <strong>Khách hàng</strong>, tham chiếu đúng <strong>Chứng từ bán hàng gốc</strong> và nhập <strong>Lý do trả hàng</strong>.",
          "Kê khai từng mã hàng trả lại kèm <strong>Kho nhập lại, TK DT (521), TK Giá vốn, Số lượng, Đơn giá, % Thuế</strong> — hệ thống tự cộng tổng tiền trả lại."
        ],
        image: "assets/guides/bh-tra-lai.png",
        imageAlt: "Màn hình Thêm chứng từ trả lại hàng trên kế toán ONE",
        imageCaption: "Hàng bán trả lại — đối chiếu chứng từ gốc, tự động nhập lại kho và giảm trừ doanh thu"
      },
      {
        title: "Lập chứng từ Giảm giá hàng bán",
        badge: "Giảm giá (TK 521)",
        summary: "Xử lý các trường hợp giảm giá cho khách hàng do hàng kém phẩm chất, sai quy cách hoặc chiết khấu sau bán.",
        points: [
          "Chọn <strong>Khách hàng, Chứng từ gốc, TK Giảm giá (521), TK Công nợ (131)</strong> và nhập <strong>Lý do giảm giá</strong>.",
          "Nhập số tiền giảm giá và thuế suất GTGT tương ứng; hệ thống tự tính <strong>Tổng giảm giá</strong> và <strong>Thuế GTGT</strong> điều chỉnh."
        ],
        image: "assets/guides/bh-giam-gia.png",
        imageAlt: "Màn hình Giảm giá hàng bán trên kế toán ONE",
        imageCaption: "Giảm giá hàng bán — hạch toán chuẩn TK 521 và tự động bù trừ công nợ TK 131"
      },
      {
        title: "Hạch toán Bán hàng kèm Khuyến mại chuẩn quy định thuế",
        badge: "Khuyến mại",
        summary: "Tách bạch rõ <strong>Hàng bán</strong> và <strong>Hàng tặng kèm</strong>, hỗ trợ chọn chế độ đăng ký Sở Công thương để xử lý thuế GTGT & doanh thu chính xác.",
        points: [
          "Chọn <strong>Loại khuyến mại</strong> (VD: Có điều kiện mua X tặng Y) và trạng thái <strong>Đăng ký Sở Công thương (SCT)</strong>.",
          "Khi chọn <em>Có đăng ký SCT</em>, hệ thống tự áp dụng quy tắc: <strong>hàng tặng không ghi nhận doanh thu, chỉ xuất kho theo giá vốn</strong>.",
          "Nhập riêng bảng <strong>Hàng bán</strong> phía trên và <strong>Hàng tặng kèm</strong> phía dưới."
        ],
        image: "assets/guides/bh-khuyen-mai.png",
        imageAlt: "Màn hình Bán hàng khuyến mại trên kế toán ONE",
        imageCaption: "Khuyến mại — tách riêng hàng bán & hàng tặng kèm, chuẩn quy định đăng ký SCT"
      },
      {
        title: "Gửi hàng cho đại lý (TK 157)",
        badge: "Bán hàng đại lý",
        summary: "Theo dõi hàng xuất gửi đại lý bán đúng giá hưởng hoa hồng qua tài khoản Hàng gửi đi bán (TK 157) trước khi đại lý chốt bảng kê tiêu thụ.",
        points: [
          "Chọn <strong>Đại lý</strong>, ngày hạch toán và kê khai chi tiết mã hàng, <strong>Kho xuất, TK Hàng gửi (157), TK Kho (156), Số lượng</strong> và <strong>Giá vốn</strong>.",
          "Chọn <strong>Lưu nháp</strong> hoặc <strong>Ghi sổ</strong> để theo dõi chính xác giá trị hàng đang gửi tại từng đại lý."
        ],
        image: "assets/guides/bh-dai-ly.png",
        imageAlt: "Màn hình Gửi hàng cho đại lý trên kế toán ONE",
        imageCaption: "Bán hàng đại lý — theo dõi hàng gửi bán qua TK 157 tách bạch với kho công ty"
      },
      {
        title: "Quản lý hồ sơ Khách hàng chi tiết",
        badge: "Danh mục khách hàng",
        summary: "Lưu trữ tập trung thông tin pháp lý, phân nhóm đối tượng, người liên hệ, email nhận hóa đơn điện tử và tài khoản ngân hàng của khách hàng.",
        points: [
          "Khai báo <strong>Mã KH, MST, Tên khách hàng, Địa chỉ, Nhân viên bán hàng</strong> và tích chọn <strong>Là tổ chức / Là nhà cung cấp</strong> (khi đối tác vừa mua vừa bán).",
          "Nhập riêng danh sách <strong>Email nhận hóa đơn</strong> và <strong>Đại diện pháp lý</strong> để dùng khi phát hành hóa đơn và đối chiếu công nợ."
        ],
        tip: "Điền đủ <strong>Mã số thuế</strong> khi tạo khách hàng giúp tự động khớp dữ liệu khi nhập XML hóa đơn đầu ra.",
        image: "assets/guides/bh-khach-hang.png",
        imageAlt: "Màn hình Thêm khách hàng trên kế toán ONE",
        imageCaption: "Hồ sơ Khách hàng — quản lý MST, email nhận hóa đơn, người liên hệ và tài khoản ngân hàng"
      }
    ]
  },
  {
    id: "kho-san-xuat",
    order: "05",
    name: "Kho & sản xuất",
    icon: "fa-warehouse",
    shortDesc: "Lập phiếu nhập/xuất/chuyển kho nội bộ, theo dõi tồn kho tức thời (lọc âm kho, sắp hết hàng), quản lý kho & vật tư hàng hóa và lập định mức BOM, lệnh sản xuất.",
    submenus: [
      "Nhập, xuất & chuyển kho",
      "Tồn kho & thẻ kho",
      "Kho hàng",
      "Vật tư, hàng hóa",
      "Sản xuất & giá thành"
    ],
    steps: [
      {
        title: "Lập Phiếu nhập kho (01-VT), Phiếu xuất kho (02-VT) & Chuyển kho nội bộ",
        badge: "Chứng từ kho",
        summary: "Gộp gọn cả 3 nghiệp vụ kho trên cùng một màn hình theo đúng mẫu chứng từ chuẩn, cho phép in phiếu A4 và hạch toán Nợ/Có tự động.",
        points: [
          "Chuyển nhanh giữa 3 tab: <strong>Phiếu nhập kho (01-VT)</strong>, <strong>Phiếu xuất kho (02-VT)</strong> và <strong>Phiếu chuyển kho nội bộ</strong>.",
          "Chọn <strong>Kho nhập</strong>, nhà cung cấp (nếu có), nhập chi tiết vật tư, số lượng, đơn giá và kiểm tra cặp tài khoản <strong>TK Nợ (156/152) – TK Có (331...)</strong>.",
          "Bấm <strong>Lưu &amp; Ghi sổ</strong> và dùng nút <strong>In phiếu A4</strong> ngay trên thanh công cụ."
        ],
        image: "assets/guides/kho-phieu-nhap.png",
        imageAlt: "Màn hình Lập phiếu nhập kho 01-VT trên kế toán ONE",
        imageCaption: "Nhập, xuất & chuyển kho nội bộ — hỗ trợ in phiếu A4 và định khoản tự động"
      },
      {
        title: "Tra cứu Tồn kho & thẻ kho theo thời gian thực",
        badge: "Tồn kho tức thời",
        summary: "Xem toàn bộ danh sách sản phẩm tồn kho theo từng kho (Tồn đầu, Nhập, Xuất, Tồn cuối và Giá trị), kèm bộ lọc cảnh báo thông minh.",
        points: [
          "Dùng 3 nút lọc nhanh góc phải: <strong>Tất cả</strong>, <strong>Âm kho</strong> và <strong>Sắp hết hàng</strong> để phát hiện bất thường ngay lập tức.",
          "Tìm kiếm nhanh theo mã hàng, tên hàng hoặc mã kho."
        ],
        image: "assets/guides/kho-ton-kho.png",
        imageAlt: "Màn hình Sản phẩm tồn kho trên kế toán ONE",
        imageCaption: "Tồn kho & thẻ kho — cập nhật số lượng và giá trị tồn kho tức thời, lọc nhanh hàng âm kho"
      },
      {
        title: "Thiết lập danh mục Kho hàng & quy tắc chặn âm kho",
        badge: "Quản lý kho",
        summary: "Phân tách nhiều kho hàng hóa (TK 156), kho nguyên vật liệu (TK 152), kho sản xuất theo chi nhánh và bật chế độ Chặn âm.",
        points: [
          "Bấm <strong>+ Thêm kho</strong> hoặc <strong>Nhập Excel</strong> để tạo kho mới kèm <strong>Tài khoản mặc định</strong> và <strong>Địa chỉ kho</strong>.",
          "Cột <strong>Bán vượt tồn</strong> hiển thị cơ chế <strong>Chặn âm</strong> giúp kiểm soát xuất kho chặt chẽ."
        ],
        image: "assets/guides/kho-danh-sach.png",
        imageAlt: "Màn hình Danh sách Kho trên kế toán ONE",
        imageCaption: "Danh mục Kho hàng — gắn tài khoản kho mặc định 152/156 và bật Chặn âm"
      },
      {
        title: "Quản lý danh mục Vật tư, hàng hóa & dịch vụ",
        badge: "Danh mục vật tư",
        summary: "Lưu trữ chuẩn hóa mã hàng, tên hàng, tính chất (Hàng hóa / Dịch vụ / Thành phẩm / NVL) và đơn vị tính dùng chung cho mua, bán và kho.",
        points: [
          "Lọc nhanh theo <strong>Tính chất</strong> và <strong>Nhóm vật tư</strong>, hỗ trợ <strong>Nhập Excel / Xuất Excel</strong> đồng bộ danh mục lớn chỉ trong vài giây."
        ],
        image: "assets/guides/kho-vat-tu.png",
        imageAlt: "Màn hình Vật tư hàng hóa trên kế toán ONE",
        imageCaption: "Danh mục Vật tư hàng hóa — phân loại Hàng hóa / Dịch vụ và nhập xuất Excel"
      },
      {
        title: "Lập Định mức nguyên vật liệu (BOM) & Lệnh sản xuất",
        badge: "Sản xuất & Giá thành",
        summary: "Khai báo định mức tiêu hao NVL (kèm % hao hụt) cho từng thành phẩm, tạo lệnh sản xuất, tập hợp chi phí và tính giá thành sản phẩm.",
        points: [
          "Ở tab <strong>Định mức BOM</strong>: nhập Mã BOM, Tên định mức, chọn Thành phẩm và kê khai từng dòng <strong>Nguyên vật liệu, Kho xuất, Định mức, Hao hụt %</strong> rồi bấm <strong>Lưu BOM nháp</strong>.",
          "Chuyển sang tab <strong>Lệnh sản xuất</strong> để phát lệnh xuất NVL, nhập kho thành phẩm và theo dõi dở dang (WIP)."
        ],
        image: "assets/guides/kho-san-xuat.png",
        imageAlt: "Màn hình Sản xuất và giá thành trên kế toán ONE",
        imageCaption: "Sản xuất & giá thành — khai báo định mức BOM, hao hụt NVL và lệnh sản xuất"
      }
    ]
  },
  {
    id: "tai-san-chi-phi",
    order: "06",
    name: "Tài sản & chi phí",
    icon: "fa-cubes",
    shortDesc: "Quản lý Tài sản cố định & CCDC, chi phí trả trước (TK 242), tự động hóa bút toán định kỳ & phân bổ, trích lập dự phòng và phân loại khoản mục chi phí.",
    submenus: [
      "Tài sản & CCDC",
      "Chi phí trả trước",
      "Định kỳ & phân bổ",
      "Dự phòng",
      "Khoản mục chi phí"
    ],
    steps: [
      {
        title: "Ghi tăng & theo dõi biến động Tài sản cố định và CCDC",
        badge: "TSCĐ & CCDC",
        summary: "Quản lý hồ sơ tài sản từ ngày mua, ngày sử dụng, nguyên giá, hao mòn lũy kế, giá trị còn lại đến điều chuyển, tạm dừng khấu hao hoặc thanh lý.",
        points: [
          "Chọn tab <strong>Tài sản cố định</strong> hoặc <strong>Công cụ dụng cụ</strong>, nhập mã, tên, số kỳ phân bổ/khấu hao và chọn <strong>TK nguyên giá, TK hao mòn/phân bổ, TK chi phí, TK nguồn/Có</strong> rồi bấm <strong>Lập hồ sơ</strong>.",
          "Chọn từng tài sản trong <strong>Sổ tài sản</strong> bên trái để xem nhanh <strong>Nguyên giá, Hao mòn lũy kế, Giá trị còn lại</strong> và thao tác <strong>Điều chuyển, Tạm dừng khấu hao</strong> hoặc <strong>Thanh lý tài sản</strong>."
        ],
        image: "assets/guides/ts-tscd-ccdc.png",
        imageAlt: "Màn hình Tài sản cố định và CCDC trên kế toán ONE",
        imageCaption: "Tài sản cố định & CCDC — theo dõi nguyên giá, giá trị còn lại và biến động tài sản"
      },
      {
        title: "Quản lý Chi phí trả trước (Sổ chi tiết TK 242)",
        badge: "Tài khoản 242",
        summary: "Theo dõi các khoản chi phí phân bổ nhiều kỳ (phần mềm, tiền thuê nhà, bảo hiểm, sửa chữa lớn...) và tự động sinh bút toán phân bổ từng kỳ.",
        points: [
          "Lập hồ sơ chi phí trả trước mới với ngày bắt đầu phân bổ, số kỳ (VD: 12 tháng), <strong>TK 242</strong> và <strong>TK chi phí</strong>.",
          "Chọn hồ sơ ở <strong>Danh sách chi phí</strong> bên trái, chọn ngày tại mục <strong>Lịch phân bổ (Nợ 6422 / Có 242)</strong> và bấm <strong>Sinh kỳ</strong>."
        ],
        image: "assets/guides/ts-chi-phi-tra-truoc.png",
        imageAlt: "Màn hình Chi phí trả trước trên kế toán ONE",
        imageCaption: "Chi phí trả trước TK 242 — theo dõi tiến độ phân bổ và sinh bút toán tự động"
      },
      {
        title: "Tự động hóa Bút toán định kỳ & phân bổ hằng tháng",
        badge: "Tự động hóa",
        summary: "Tập hợp toàn bộ lịch khấu hao TSCĐ, phân bổ CCDC, chi phí trả trước và các bút toán lặp lại định kỳ để sinh kỳ hàng loạt không lo bỏ sót.",
        points: [
          "Tạo lịch mới theo chu kỳ <strong>Hàng tháng</strong> tại tab <strong>Bút toán định kỳ</strong> hoặc <strong>Bút toán phân bổ</strong>.",
          "Theo dõi thanh <strong>Tiến độ phân bổ (0/12 kỳ)</strong> cho từng lịch và bấm <strong>Sinh kỳ</strong> đến ngày chốt kỳ."
        ],
        image: "assets/guides/ts-dinh-ky-phan-bo.png",
        imageAlt: "Màn hình Bút toán định kỳ và phân bổ trên kế toán ONE",
        imageCaption: "Bút toán định kỳ & phân bổ — kiểm soát tiến độ và truy vết lịch sử ghi sổ từng kỳ"
      },
      {
        title: "Lập bảng Dự phòng công nợ & hàng tồn kho",
        badge: "Đánh giá tổn thất",
        summary: "Tính số phải trích lập dự phòng phải thu khó đòi hoặc giảm giá hàng tồn kho, tự động so sánh với số dư kỳ trước để ghi tăng hoặc hoàn nhập.",
        points: [
          "Chọn loại dự phòng (<strong>Phải thu khó đòi</strong>...), ngày trích lập và 3 tài khoản: <strong>TK chi phí dự phòng, TK dự phòng, TK hoàn nhập</strong>.",
          "Chọn đối tượng, nhập <strong>Tỷ lệ %</strong> — hệ thống tự tính <strong>Dự phòng cần có</strong>, bấm <strong>Lập bảng dự phòng</strong> để lưu và ghi sổ."
        ],
        image: "assets/guides/ts-du-phong.png",
        imageAlt: "Màn hình Dự phòng công nợ và hàng tồn kho trên kế toán ONE",
        imageCaption: "Dự phòng công nợ & hàng tồn kho — tự động tính trích lập tăng hoặc hoàn nhập"
      },
      {
        title: "Phân loại Khoản mục chi phí quản trị",
        badge: "Khoản mục chi phí",
        summary: "Tạo hệ thống mã khoản mục chi phí (Chi phí lương, Marketing, Vận chuyển, Bao bì...) để phân tích chi phí chi tiết trên báo cáo quản trị.",
        points: [
          "Bấm <strong>+ Thêm khoản mục</strong> hoặc <strong>Nhập Excel</strong>; hỗ trợ phân cấp cha – con để tổng hợp báo cáo theo nhóm chi phí."
        ],
        image: "assets/guides/ts-khoan-muc-chi-phi.png",
        imageAlt: "Màn hình Khoản mục chi phí trên kế toán ONE",
        imageCaption: "Khoản mục chi phí — chuẩn hóa phân loại chi phí quản trị doanh nghiệp"
      }
    ]
  },
  {
    id: "luong-nhan-su",
    order: "07",
    name: "Lương & nhân sự",
    icon: "fa-money-check-dollar",
    shortDesc: "Quy trình tính lương chuẩn mực từ Chấm công (CONFIRMED) → Dữ liệu lương đầu vào → Tính bảng lương tự động (PAYROLL-F3) → Kê khai thuế TNCN Mẫu 05/KK & 05/QTT xuất XML HTKK.",
    submenus: [
      "Lương, BH & TNCN",
      "Chấm công",
      "Kê khai thuế TNCN",
      "Danh mục khoản lương & Chính sách",
      "Nhân viên & Cơ cấu tổ chức"
    ],
    steps: [
      {
        title: "Bước 1: Thiết lập Chính sách lương, tỷ lệ BHXH & mức giảm trừ TNCN",
        badge: "Chính sách lương",
        summary: "Cấu hình bộ quy tắc chuẩn về mức giảm trừ gia cảnh, tỷ lệ trích BHXH/BHYT/BHTN của NLĐ & doanh nghiệp và bộ tài khoản hạch toán mặc định (334, 3335, 3383).",
        points: [
          "Mở tab <strong>Chính sách</strong>, kiểm tra mã chính sách, ngày hiệu lực, mức giảm trừ cá nhân/người phụ thuộc và tỷ lệ đóng bảo hiểm (NLĐ: 8% / 1,5% / 1%; DN: 17,5% / 3% / 1%).",
          "Chọn 4 tài khoản hạch toán mặc định (<strong>TK chi phí lương, TK phải trả NLĐ 334, TK thuế TNCN 3335, TK bảo hiểm 3383</strong>) rồi bấm <strong>Lưu chính sách</strong>."
        ],
        image: "assets/guides/luong-chinh-sach.png",
        imageAlt: "Màn hình Chính sách lương và bảo hiểm trên kế toán ONE",
        imageCaption: "Tab Chính sách — cấu hình tỷ lệ BHXH, mức giảm trừ TNCN và tài khoản hạch toán lương"
      },
      {
        title: "Bước 2: Định nghĩa Danh mục khoản lương & phụ cấp",
        badge: "Khoản lương",
        summary: "Tùy biến linh hoạt các khoản lương, phụ cấp ăn trưa, điện thoại, thưởng... kèm quy tắc chịu thuế TNCN và đóng bảo hiểm riêng cho từng khoản.",
        points: [
          "Bấm <strong>+ Thêm khoản lương</strong>, nhập <strong>Mã khoản lương</strong> (VD: <code>PHU_CAP_AN_TRUA</code>), <strong>Tên khoản lương</strong>, chọn <strong>Loại khoản lương</strong> và <strong>Cách tính</strong>.",
          "Cấu hình chính xác <strong>Xử lý thuế TNCN</strong> (Chịu thuế toàn bộ / Miễn thuế...) và <strong>Xử lý bảo hiểm (BHXH/BHYT/BHTN)</strong> rồi bấm <strong>Lưu khoản lương</strong>."
        ],
        image: "assets/guides/luong-khoan-luong.png",
        imageAlt: "Màn hình Thêm khoản lương mới trên kế toán ONE",
        imageCaption: "Danh mục khoản lương — cấu hình linh hoạt phụ cấp, thuế TNCN và chế độ đóng BHXH"
      },
      {
        title: "Bước 3: Nhập & xác nhận Bảng chấm công theo kỳ",
        badge: "Chấm công",
        summary: "Quản lý ngày công chuẩn, ngày công thực tế và giờ làm thêm của từng nhân viên, hỗ trợ tải mẫu và đẩy dữ liệu trực tiếp từ Excel.",
        points: [
          "Bấm <strong>Tải mẫu</strong> để lấy file chuẩn, điền công tháng rồi bấm <strong>Nhập Excel</strong>.",
          "Kiểm tra chi tiết và xác nhận bảng công sang trạng thái <strong>CONFIRMED</strong> để làm nguồn đầu vào cho bước tính lương tự động."
        ],
        image: "assets/guides/luong-cham-cong.png",
        imageAlt: "Màn hình Bảng chấm công theo kỳ trên kế toán ONE",
        imageCaption: "Tab Chấm công — nhập Excel và xác nhận trạng thái CONFIRMED"
      },
      {
        title: "Bước 4: Chạy Tính toán bảng lương tự động (PAYROLL-F3)",
        badge: "Tính bảng lương",
        summary: "Engine tự động tổng hợp Chấm công CONFIRMED, Dữ liệu lương CONFIRMED, Hồ sơ nhân viên và Biểu thuế lũy tiến để tính ra bảng lương hoàn chỉnh chỉ trong 1 click.",
        points: [
          "Kiểm tra 2 chỉ báo xanh góc phải: <strong>Chấm công: CONFIRMED</strong> và <strong>Dữ liệu lương: CONFIRMED</strong>.",
          "Chọn <strong>Bộ quy tắc chính sách (Rule Set)</strong>, chọn kỳ lương <strong>Từ ngày – Đến ngày</strong>, ngày thanh toán dự kiến và bấm <strong>Tính bảng lương</strong>."
        ],
        image: "assets/guides/luong-bang-luong.png",
        imageAlt: "Màn hình Tính toán bảng lương tự động trên kế toán ONE",
        imageCaption: "Tab Bảng lương — tính lương tự động theo quy trình Chuẩn mực (CONFIRMED → Duyệt → Khóa)"
      },
      {
        title: "Bước 5: Lập tờ khai thuế TNCN (Mẫu 05/KK & 05/QTT) xuất XML HTKK",
        badge: "Thuế TNCN",
        summary: "Tự động tổng hợp số liệu từ các bảng lương đã khóa (LOCKED), đối chiếu chỉ tiêu CT16–CT41 và xuất tệp XML chuẩn HTKK.",
        points: [
          "Mở tab <strong>Kê khai thuế TNCN</strong>, chọn năm kê khai và bấm <strong>+ Lập tờ khai mới</strong>.",
          "Theo dõi rõ <strong>Loại tờ khai (05/KK-TNCN / 05/QTT-TNCN), Kỳ tính thuế, Trạng thái</strong> và truy ngược <strong>Bảng lương nguồn (Lineage)</strong>."
        ],
        image: "assets/guides/luong-thue-tncn.png",
        imageAlt: "Màn hình Kê khai thuế TNCN trên kế toán ONE",
        imageCaption: "Kê khai thuế TNCN — tự động tổng hợp từ bảng lương đã khóa và xuất XML chuẩn HTKK"
      }
    ]
  },
  {
    id: "ke-toan-tong-hop",
    order: "08",
    name: "Kế toán tổng hợp",
    icon: "fa-book-open",
    shortDesc: "Phân hệ trung tâm gồm Số dư đầu kỳ (wizard 11 bước), Chứng từ nghiệp vụ khác (có Mẫu nhanh & phím tắt), Sổ sách & Cân đối phát sinh, Kết chuyển cuối kỳ 911/4212, Dự toán ngân sách và Hợp nhất báo cáo đa công ty.",
    submenus: [
      "Chứng từ nghiệp vụ khác",
      "Sổ sách & công nợ",
      "Sổ sách pháp định (TT99)",
      "Số dư đầu kỳ",
      "Kết chuyển cuối kỳ",
      "Ngân sách",
      "Hợp nhất báo cáo"
    ],
    steps: [
      {
        title: "Bước 1: Quản lý & mở Bộ số dư đầu kỳ doanh nghiệp",
        badge: "Mở sổ doanh nghiệp",
        summary: "Trước khi hạch toán phát sinh của năm tài chính mới, vào Kế toán tổng hợp → Số dư đầu kỳ để quản lý và mở bộ số dư theo từng chi nhánh.",
        points: [
          "Bấm <strong>+ Tạo bộ số dư</strong> để tạo bộ mới hoặc chọn <strong>Nhập Excel</strong> để đưa nhanh bảng cân đối số phát sinh từ phần mềm cũ.",
          "Kiểm tra cột <strong>Tổng Nợ, Tổng Có</strong> và <strong>Chênh lệch = 0 đ</strong> trước khi xác nhận sang trạng thái <strong>Đã ghi sổ</strong>."
        ],
        image: "assets/guides/ktth-so-du-dau-ky.png",
        imageAlt: "Danh sách bộ số dư đầu kỳ trên kế toán ONE",
        imageCaption: "Danh sách bộ Số dư đầu kỳ — kiểm soát tự động Tổng Nợ = Tổng Có"
      },
      {
        title: "Bước 2: Nhập chi tiết Số dư đầu kỳ theo quy trình 11 tab chuẩn",
        badge: "Wizard 11 bước",
        summary: "Bộ số dư đầu kỳ được chia khoa học thành 11 tab chi tiết từ Tài khoản, Tiền mặt, Ngân hàng, Công nợ KH/NCC, Tạm ứng, Hàng tồn kho, TSCĐ, CCDC đến bước Kiểm tra cân đối.",
        points: [
          "Điền lần lượt từng tab <strong>1. Tổng quan → 2. Tài khoản → ... → 10. CCDC &amp; CPTT</strong> hoặc bấm <strong>Nhập Excel</strong>.",
          "Chuyển sang tab <strong>11. Kiểm tra &amp; Ghi sổ</strong> và bấm nút <strong>Kiểm tra</strong> để hệ thống đối soát tự động (PASS/FAIL) trước khi ghi sổ chính thức."
        ],
        image: "assets/guides/ktth-so-du-chi-tiet.png",
        imageAlt: "Màn hình Bộ số dư đầu kỳ mới 11 tab trên kế toán ONE",
        imageCaption: "Bộ số dư đầu kỳ — chia 11 tab chi tiết kèm kiểm tra tự động PASS/FAIL"
      },
      {
        title: "Bước 3: Lập Chứng từ nghiệp vụ khác với Mẫu nhanh & Phím tắt Ctrl + D",
        badge: "Hạch toán tổng hợp",
        summary: "Dùng cho các bút toán tổng hợp như khấu trừ thuế GTGT, bù trừ công nợ, chênh lệch công nợ hoặc hạch toán chi phí khác.",
        points: [
          "Chọn sẵn <strong>Mẫu nhanh</strong> phía trên: <em>Khấu trừ thuế GTGT (33311 / 1331)</em>, <em>Chênh lệch công nợ KH (811 / 131)</em>, <em>Chênh lệch công nợ NCC (331 / 711)</em> hoặc <em>Bù trừ công nợ (331 / 131)</em>.",
          "Điền các dòng <strong>TK Nợ, TK Có, Số tiền, Đối tượng, Phòng ban</strong> và chuyển sang tab <strong>Kê khai hóa đơn và hạch toán thuế</strong> nếu cần lên bảng kê thuế GTGT.",
          "Nhấn <strong>Lưu nháp</strong> hoặc <strong>Lưu &amp; Ghi sổ</strong>; có thể bấm <strong>In</strong> chứng từ trực tiếp."
        ],
        tip: "Phím tắt hữu ích: nhấn <strong>Ctrl + D</strong> để sao chép nhanh dòng hạch toán phía trên, giúp nhập chứng từ nhiều dòng nhanh gấp đôi.",
        image: "assets/guides/ktth-chung-tu-nvk.png",
        imageAlt: "Màn hình Chứng từ nghiệp vụ khác trên kế toán ONE",
        imageCaption: "Chứng từ nghiệp vụ khác — Mẫu nhanh hạch toán, kê khai thuế GTGT và phím tắt Ctrl + D"
      },
      {
        title: "Bước 4: Tra cứu Sổ sách, Cân đối phát sinh & Đối soát ngân hàng",
        badge: "Sổ sách & Công nợ",
        summary: "Xem đầy đủ Sổ nhật ký & sổ cái, Bảng cân đối phát sinh, Công nợ, Thanh toán và Đối soát ngân hàng trên 5 tab liền mạch.",
        points: [
          "Lọc nhanh theo <strong>Năm nay / Quý này / Tháng này / Tùy chọn</strong>, chọn đơn vị hiển thị (VND / Nghìn / Triệu / Tỷ VND), chi nhánh và bậc tài khoản.",
          "Thanh trạng thái xanh xác nhận ngay <strong>Bảng cân đối phát sinh CÂN ĐỐI</strong> (Tổng phát sinh Nợ = Tổng phát sinh Có) cùng nút <strong>Mở rộng tất cả / Thu gọn tất cả</strong>."
        ],
        image: "assets/guides/ktth-so-sach-cong-no.png",
        imageAlt: "Màn hình Bảng cân đối phát sinh trên kế toán ONE",
        imageCaption: "Sổ sách & công nợ — Bảng cân đối phát sinh tự động kiểm tra cân đối Nợ/Có"
      },
      {
        title: "Bước 5: Kết chuyển cuối kỳ & xác định kết quả kinh doanh",
        badge: "Kế toán cuối kỳ",
        summary: "Tự động khóa số dư doanh thu, chi phí qua TK 911 và kết chuyển lãi/lỗ sang TK 4212 theo đúng nguyên tắc kiểm soát: Lập → Duyệt → Ghi sổ → Đảo.",
        points: [
          "Chọn kỳ <strong>Từ ngày – Đến ngày</strong> và <strong>Ngày kết chuyển</strong> rồi bấm <strong>Lập bảng kết chuyển</strong>.",
          "Xem trước toàn bộ bút toán kết chuyển ở <strong>Bảng xem trước bút toán</strong> (hệ thống chỉ cho phép ghi sổ khi Tổng Nợ = Tổng Có)."
        ],
        image: "assets/guides/ktth-ket-chuyen.png",
        imageAlt: "Màn hình Kết chuyển và xác định KQKD trên kế toán ONE",
        imageCaption: "Kết chuyển cuối kỳ — tự động kết chuyển qua 911/4212 theo quy trình Lập – Duyệt – Ghi sổ – Đảo"
      },
      {
        title: "Bước 6: Lập Dự toán & Ngân sách so sánh với sổ cái",
        badge: "Kế hoạch tài chính",
        summary: "Lập ngân sách theo tháng, từng tài khoản và từng phòng ban để so sánh trực tiếp giữa kế hoạch và thực chi trên sổ cái.",
        points: [
          "Nhập mã ngân sách (VD: <code>NS-2026</code>), chọn tài khoản, phòng ban và số tiền ngân sách; dùng nút <strong>Nhân dòng đầu cho 12 tháng</strong> để lập kế hoạch cả năm chỉ trong 1 click.",
          "Bấm <strong>Lập ngân sách</strong> và quản lý nhiều phiên bản ngân sách (Ngân sách gốc / Điều chỉnh) tại cột <strong>Các phiên bản</strong>."
        ],
        image: "assets/guides/ktth-ngan-sach.png",
        imageAlt: "Màn hình Dự toán và ngân sách trên kế toán ONE",
        imageCaption: "Dự toán & ngân sách — hỗ trợ nhân nhanh 12 tháng và so sánh trực tiếp với số thực tế"
      },
      {
        title: "Bước 7: Hợp nhất báo cáo cho tập đoàn / nhiều công ty",
        badge: "Hợp nhất đa công ty",
        summary: "Thiết lập nhóm công ty hợp nhất, quy đổi tiền tệ, ánh xạ tài khoản khác biệt và tạo snapshot báo cáo hợp nhất loại trừ giao dịch nội bộ.",
        points: [
          "Tích chọn các công ty thành viên trong nhóm (VD: <strong>NOVA – Công ty NovaTech</strong>, công ty con/liên kết...), cấu hình <strong>+ Ánh xạ tài khoản khác biệt</strong> nếu có rồi bấm <strong>Tạo nhóm hợp nhất</strong>.",
          "Chọn nhóm, khoảng thời gian kỳ hợp nhất và bấm <strong>Tạo snapshot</strong> để chốt số liệu báo cáo hợp nhất."
        ],
        image: "assets/guides/ktth-hop-nhat.png",
        imageAlt: "Màn hình Hợp nhất báo cáo trên kế toán ONE",
        imageCaption: "Hợp nhất báo cáo — quản lý nhóm đa công ty, ánh xạ tài khoản và tạo snapshot theo kỳ"
      }
    ]
  },
  {
    id: "thue-bao-cao",
    order: "09",
    name: "Thuế & báo cáo",
    icon: "fa-file-invoice-dollar",
    shortDesc: "Lập Sổ VAT, Tờ khai 01/GTGT, Bảng kê 01/TNDN, Hóa đơn điện tử, Tính giá xuất kho, Báo cáo tài chính pháp định (TT99) và hệ thống Báo cáo & Phân tích quản trị đa chiều.",
    submenus: [
      "Thuế, kho & BCTC",
      "Báo cáo tổng hợp"
    ],
    steps: [
      {
        title: "Quản lý Thuế GTGT, TNDN, Giá xuất kho & Báo cáo tài chính",
        badge: "Thuế & BCTC pháp định",
        summary: "Tập hợp trọn bộ 7 nghiệp vụ báo cáo quan trọng trên 7 tab: Sổ VAT, Tờ khai 01/GTGT, Bảng kê 01/TNDN, Hóa đơn điện tử, Tính giá xuất kho, Kiểm kê và Báo cáo tài chính.",
        points: [
          "Chọn kỳ <strong>Từ ngày – Đến ngày</strong>, chọn loại <strong>VAT đầu ra / VAT đầu vào</strong> và bấm <strong>Xem sổ</strong> — số liệu lấy trực tiếp từ các giao dịch đã ghi sổ (Posted).",
          "Có thể bổ sung nhanh hóa đơn kê khai trực tiếp ngay tại khung phía trên và truy ngược xuống <strong>Chứng từ gốc</strong> chỉ bằng 1 click."
        ],
        image: "assets/guides/thue-so-vat.png",
        imageAlt: "Màn hình Thuế, kho và Báo cáo tài chính trên kế toán ONE",
        imageCaption: "Thuế, kho & BCTC — đầy đủ Sổ VAT, Tờ khai 01/GTGT, 01/TNDN, Tính giá xuất kho và BCTC"
      },
      {
        title: "Phân tích hiệu quả kinh doanh trên Báo cáo tổng hợp",
        badge: "Báo cáo quản trị",
        summary: "Theo dõi đa chiều theo 6 góc nhìn: Tổng quan P&L, Tiền & Công nợ, Kho & Tài sản, Tiền lương, Kế toán & Thuế và Kiểm soát.",
        points: [
          "Lọc linh hoạt theo <strong>Năm tài chính / Quý này / Tháng này</strong>, đơn vị tiền tệ (VND / Triệu / Tỷ) và phạm vi toàn công ty hoặc từng chi nhánh.",
          "Hiển thị trực quan các chỉ số <strong>Doanh thu thuần, Giá vốn (COGS), Lợi nhuận gộp (kèm Biên lợi nhuận %), Lợi nhuận thuần HĐKD, Lợi nhuận sau thuế TNDN, Tiền &amp; tương đương tiền</strong> và <strong>Vốn lưu động ròng</strong>.",
          "Bấm <strong>Xem B02-DNN →</strong> hoặc <strong>Mở Báo cáo tài chính pháp định →</strong> để chuyển sang bộ BCTC chuẩn TT99, và xuất file <strong>CSV</strong> nhanh chóng."
        ],
        image: "assets/guides/thue-bao-cao-tong-hop.png",
        imageAlt: "Màn hình Báo cáo và Phân tích tổng hợp trên kế toán ONE",
        imageCaption: "Báo cáo & Phân tích — theo dõi P&L, biên lợi nhuận và vốn lưu động chuẩn chế độ TT99"
      }
    ]
  },
  {
    id: "kiem-soat-tu-dong",
    order: "10",
    name: "Kiểm soát & tự động",
    icon: "fa-shield-halved",
    shortDesc: "Trợ lý Bác sĩ sổ sách (Pre-Audit) chấm điểm sức khỏe sổ sách trước kỳ quyết toán, trung tâm cảnh báo bất thường, bộ quy tắc, khóa kỳ kế toán và Hộp thư chứng từ tự động.",
    submenus: [
      "Bác sĩ sổ sách",
      "Kiểm soát kế toán",
      "Hộp thư chứng từ"
    ],
    steps: [
      {
        title: "Bước 1: Bác sĩ sổ sách (Pre-Audit) — Chấm điểm & rà soát sức khỏe sổ sách",
        badge: "Pre-Audit tự động",
        summary: "Khám tổng quát sức khỏe sổ sách kế toán trước kỳ thanh tra/quyết toán thuế: tự động chấm điểm trên thang 100, phát hiện sớm lỗi trọng yếu và in báo cáo rà soát chuẩn A4.",
        points: [
          "Chọn kỳ rà soát (<strong>Tháng này / Quý này / Từ đầu năm</strong> hoặc chọn khoảng ngày tùy ý) rồi bấm <strong>Quét sức khỏe sổ sách</strong>.",
          "Xem ngay <strong>Điểm sức khỏe (VD: 94/100 điểm)</strong>, số tiêu chí <strong>Đạt chuẩn (7/8)</strong>, số lỗi <strong>Nghiêm trọng</strong> và <strong>Tổng phát hiện</strong> cần rà soát thêm.",
          "Rà soát tự động 8 nhóm tiêu chí trọng yếu khi thanh tra thuế: <strong>Quỹ tiền mặt (TK 111) bị âm theo ngày</strong>, <strong>Tồn kho âm / xuất vượt tồn</strong>, <strong>Khoản chi/mua hàng ≥ 20 triệu trả bằng tiền mặt</strong>, <strong>Đối chiếu Thuế GTGT giữa Sổ cái (133/3331) và Sổ VAT</strong>, công nợ &amp; khóa sổ.",
          "Lọc nhanh theo từng nhóm (<strong>Chỉ mục có lỗi, Nghiêm trọng, Thuế &amp; Luật, Tiền mặt, Kho, Công nợ, Khóa sổ</strong>) và bấm <strong>In báo cáo rà soát A4</strong> để lưu hồ sơ."
        ],
        tip: "Nên chạy <strong>Bác sĩ sổ sách</strong> vào cuối mỗi tháng/quý trước khi nộp tờ khai thuế và khóa sổ để xử lý sớm toàn bộ sai lệch.",
        image: "assets/guides/ks-bac-si-so-sach.png",
        imageAlt: "Màn hình Bác sĩ sổ sách (Pre-Audit) trên phần mềm kế toán ONE",
        imageCaption: "Bác sĩ sổ sách (Pre-Audit) — chấm điểm 94/100, kiểm tra 8 tiêu chí trọng yếu và in báo cáo rà soát A4"
      },
      {
        title: "Bước 2: Trung tâm cảnh báo, Bộ quy tắc & Khóa kỳ kế toán",
        badge: "Kiểm soát rủi ro",
        summary: "Quản lý tập trung các cảnh báo phát sinh, tùy chỉnh quy tắc kiểm tra nội bộ, khóa sổ kỳ kế toán và lưu vết toàn bộ lịch sử thay đổi chứng từ.",
        points: [
          "Bấm <strong>Chạy kiểm tra ngay</strong> ở góc phải để quét toàn bộ dữ liệu và phân loại cảnh báo theo 4 chỉ số: <strong>Đang mở, Nghiêm trọng, Mức cao, Đã xử lý</strong>.",
          "Tùy chỉnh tiêu chí kiểm soát trong tab <strong>Bộ quy tắc</strong>, chốt sổ trong tab <strong>Khóa kỳ</strong> và truy vết mọi chỉnh sửa tại tab <strong>Lịch sử thay đổi</strong>.",
          "Kết hợp mục <strong>Hộp thư chứng từ</strong> ngay bên thanh trái để tập trung và tự động hóa xử lý chứng từ đầu vào."
        ],
        image: "assets/guides/ks-kiem-soat-canh-bao.png",
        imageAlt: "Màn hình Kiểm soát và cảnh báo kế toán trên kế toán ONE",
        imageCaption: "Kiểm soát & cảnh báo — quét bất thường tự động, khóa kỳ kế toán và lưu vết lịch sử thay đổi"
      }
    ]
  },
  {
    id: "danh-muc-chung",
    order: "11",
    name: "Danh mục chung",
    icon: "fa-folder-open",
    shortDesc: "Chuẩn hóa dữ liệu nền tảng dùng chung toàn hệ thống gồm Hệ thống tài khoản kế toán chuẩn (bật/tắt linh hoạt), Nhóm đối tượng và Nhóm dòng tiền (Mục Thu – Chi).",
    submenus: [
      "Hệ thống tài khoản",
      "Nhóm đối tượng",
      "Nhóm dòng tiền"
    ],
    steps: [
      {
        title: "Cấu hình Hệ thống tài khoản kế toán & mở tài khoản chi tiết",
        badge: "Hệ thống tài khoản",
        summary: "Hệ thống tài khoản chuẩn đã được khởi tạo sẵn đầy đủ — doanh nghiệp chỉ cần bật/tắt tài khoản đang sử dụng hoặc mở thêm tài khoản chi tiết riêng.",
        points: [
          "Dùng nút gạt <strong>Bật/Tắt</strong> ở cột ngoài cùng để bật các tài khoản có phát sinh (<strong>Đang dùng</strong>) và ẩn các tài khoản không dùng để danh sách hạch toán gọn gàng.",
          "Các tài khoản gốc có nhãn <strong>CHUẨN</strong> được bảo vệ không thể xóa nhầm; bấm <strong>+ Mở tài khoản chi tiết</strong> khi cần theo dõi riêng (VD: <code>11211 – Tiền gửi Vietcombank VND</code>).",
          "Hỗ trợ <strong>Nhập Excel / Xuất Excel</strong> nhanh danh mục tài khoản."
        ],
        image: "assets/guides/dm-he-thong-tai-khoan.png",
        imageAlt: "Màn hình Hệ thống tài khoản kế toán trên kế toán ONE",
        imageCaption: "Hệ thống tài khoản — tài khoản chuẩn tạo sẵn, bật/tắt linh hoạt và mở tài khoản chi tiết"
      },
      {
        title: "Quản lý Nhóm dòng tiền (Mục Thu – Chi)",
        badge: "Báo cáo dòng tiền",
        summary: "Khai báo các khoản mục thu – chi (Thu bán hàng, Chi nhà cung cấp, Chi lương, Chi thuế...) để tự động tổng hợp Báo cáo lưu chuyển tiền tệ.",
        points: [
          "Bấm <strong>+ Thêm mục</strong> để tạo mới mã mục, tên mục thu/chi, chọn loại <strong>Thu</strong> hoặc <strong>Chi</strong> và thiết lập tính chất định kỳ.",
          "Quản lý trạng thái <strong>ĐANG HOẠT ĐỘNG</strong> và xuất/nhập danh mục bằng Excel dễ dàng."
        ],
        image: "assets/guides/dm-nhom-dong-tien.png",
        imageAlt: "Màn hình Mục Thu Chi nhóm dòng tiền trên kế toán ONE",
        imageCaption: "Nhóm dòng tiền (Mục Thu – Chi) — nền tảng lập báo cáo dòng tiền tức thời"
      }
    ]
  },
  {
    id: "he-thong",
    order: "12",
    name: "Hệ thống",
    icon: "fa-gear",
    shortDesc: "Thiết lập thông tin pháp lý công ty, kỳ tài chính, chế độ kế toán Thông tư 99/2025/TT-BTC, phân quyền thành viên và quản lý thiết bị đăng nhập an toàn.",
    submenus: [
      "Thành viên & vai trò",
      "Thiết bị đăng nhập",
      "Thiết lập công ty"
    ],
    steps: [
      {
        title: "Bước 1: Cập nhật Thông tin doanh nghiệp",
        badge: "Thiết lập ban đầu",
        summary: "Vào Hệ thống → Thiết lập công ty → Thông tin doanh nghiệp để khai báo đầy đủ thông tin pháp lý hiển thị trên chứng từ, sổ sách và báo cáo.",
        points: [
          "Điền chính xác <strong>Tên doanh nghiệp, Mã công ty, Tên viết tắt, Mã số thuế, Trạng thái hoạt động</strong> và <strong>Địa chỉ trụ sở</strong>.",
          "Sau khi chỉnh sửa, bấm <strong>Lưu thay đổi</strong> ở góc phải trên cùng (hoặc bấm <strong>Khôi phục</strong> để quay lại giá trị trước đó).",
          "Mọi thay đổi thông tin doanh nghiệp đều được ghi nhận lịch sử theo tài khoản thao tác."
        ],
        image: "assets/guides/he-thong-thong-tin-dn.png",
        imageAlt: "Màn hình Thiết lập thông tin doanh nghiệp trên kế toán ONE",
        imageCaption: "Hệ thống → Thiết lập công ty → Thông tin doanh nghiệp"
      },
      {
        title: "Bước 2: Cấu hình Thiết lập kế toán & Chế độ Thông tư 99/2025/TT-BTC",
        badge: "Chế độ kế toán",
        summary: "Chuyển sang tab Thiết lập kế toán để kiểm tra tháng bắt đầu năm tài chính, tiền tệ hạch toán và chế độ kế toán pháp lý đang áp dụng.",
        points: [
          "Chọn <strong>Tháng bắt đầu năm tài chính</strong> (mặc định Tháng 1), <strong>Tiền tệ hạch toán</strong> (VND — Việt Nam Đồng) và <strong>Ngôn ngữ &amp; định dạng</strong> (Tiếng Việt).",
          "Kiểm tra khung <strong>Chế độ kế toán pháp lý</strong> (<strong>Thông tư 99/2025/TT-BTC</strong>, mã chế độ <strong>TT99</strong>, hiệu lực áp dụng và kỳ tài chính hiện tại).",
          "Khi cần chuyển đổi chế độ kế toán (VD: từ TT200 sang TT99), dùng nút <strong>Chuyển đổi chế độ</strong> để thực hiện theo quy trình Cutover chuẩn nhằm bảo toàn tính liên tục của sổ cái."
        ],
        tip: "Phân quyền chi tiết từng kế toán viên tại <strong>Thành viên &amp; vai trò</strong> và kiểm soát phiên đăng nhập an toàn tại <strong>Thiết bị đăng nhập</strong> ngay dưới mục Hệ thống.",
        image: "assets/guides/he-thong-thiet-lap-ke-toan.png",
        imageAlt: "Màn hình Thiết lập kế toán theo Thông tư 99/2025/TT-BTC trên kế toán ONE",
        imageCaption: "Hệ thống → Thiết lập công ty → Thiết lập kế toán (áp dụng Thông tư 99/2025/TT-BTC)"
      }
    ]
  },
  {
    id: "ho-kinh-doanh",
    order: "13",
    name: "Hộ kinh doanh (TT152)",
    icon: "fa-store",
    shortDesc: "Chế độ tinh gọn dành riêng cho Hộ kinh doanh & Cá nhân kinh doanh theo Thông tư 152/2025/TT-BTC: tự động tính thuế GTGT + TNCN theo 4 nhóm ngành nghề, lập Tờ khai 01/CNKD, Phụ lục 01-2/BK-HĐKD, xuất XML chuẩn HTKK và đầy đủ Bộ 7 sổ S1-HKD → S7-HKD.",
    submenus: [
      "Khởi tạo hồ sơ HKD (TT152)",
      "Tổng quan hộ kinh doanh",
      "Tờ khai 01/CNKD & Phụ lục 01-2/BK-HĐKD",
      "Bộ 7 sổ HKD (S1-HKD → S7-HKD)",
      "Thiết lập thuế & ngành nghề TT152"
    ],
    steps: [
      {
        title: "Bước 1: Khởi tạo hồ sơ Hộ kinh doanh chuẩn Thông tư 152/2025/TT-BTC",
        badge: "Thiết lập nhanh 30 giây",
        summary: "Ngay khi tạo mới đơn vị, chọn chế độ TT152 để kích hoạt giao diện tinh gọn dành riêng cho Hộ kinh doanh — ẩn bớt các phân hệ doanh nghiệp phức tạp, chỉ giữ đúng Bộ 7 sổ HKD và tờ khai 01/CNKD.",
        points: [
          "Chọn <strong>Chế độ kế toán áp dụng: TT152 — Thông tư 152/2025/TT-BTC (Hộ kinh doanh, cá nhân kinh doanh)</strong>.",
          "Nhập <strong>Tên hộ kinh doanh / Cửa hàng, Mã hộ kinh doanh</strong> và <strong>MST / CCCD chủ hộ</strong>.",
          "Chọn sẵn <strong>Nhóm ngành nghề tính thuế mặc định</strong> (VD: <em>Hàng hóa: 1% GTGT + 0,5% TNCN</em>), <strong>Kỳ kê khai thuế</strong> (Theo Quý hoặc Theo Tháng) và <strong>Ngành nghề kinh doanh</strong> rồi bấm <strong>Tạo hộ kinh doanh</strong>."
        ],
        image: "assets/guides/hkd-khoi-tao.png",
        imageAlt: "Màn hình khởi tạo hồ sơ Hộ kinh doanh TT152 trên kế toán ONE",
        imageCaption: "Khởi tạo hồ sơ Hộ kinh doanh — chọn chế độ TT152 và nhóm ngành nghề tính thuế ngay từ đầu"
      },
      {
        title: "Bước 2: Theo dõi Tổng quan hộ kinh doanh & Thuế ước tính kỳ này",
        badge: "Giao diện tinh gọn HKD",
        summary: "Màn hình Tổng quan hộ kinh doanh hiển thị doanh thu, chi phí, lợi nhuận, công nợ, tiền mặt, tồn kho cùng thanh ước tính thuế GTGT + TNCN phải nộp ngay trên đầu trang.",
        points: [
          "Thanh xanh <strong>Thuế hộ kinh doanh ước tính kỳ này</strong> tự động cập nhật số thuế GTGT, TNCN và Tổng thuế theo doanh thu thực tế phát sinh.",
          "Truy cập nhanh chỉ với 1 click vào <strong>Bộ 7 sổ HKD (S1 → S7)</strong> hoặc <strong>Lập tờ khai 01/CNKD →</strong> ngay trên banner.",
          "Tích hợp sẵn <strong>Bác sĩ sổ sách (100/100 điểm)</strong> trên thanh topbar và cột <strong>Cần xử lý</strong> để rà soát lỗi trước khi nộp tờ khai."
        ],
        image: "assets/guides/hkd-tong-quan.png",
        imageAlt: "Màn hình Tổng quan hộ kinh doanh trên kế toán ONE",
        imageCaption: "Tổng quan Hộ kinh doanh — ước tính thuế GTGT/TNCN tức thời, truy cập nhanh Bộ 7 sổ & 01/CNKD"
      },
      {
        title: "Bước 3: Lập Tờ khai 01/CNKD, Phụ lục 01-2/BK-HĐKD & xuất XML nộp HTKK",
        badge: "Tờ khai & Bộ 7 sổ HKD",
        summary: "Vào Thuế & Sổ HKD (TT152) để tự động tổng hợp doanh thu từ chứng từ bán hàng vào đúng 4 nhóm ngành nghề tính thuế [28]–[31], xuất file XML chuẩn HTKK hoặc in mẫu A4.",
        points: [
          "Chọn kỳ kê khai (<strong>Theo Quý / Theo Tháng</strong>) và bấm <strong>Lấy tự động từ Bán hàng</strong> — phần mềm tự điền doanh thu vào đúng nhóm ngành nghề (<em>[28] Hàng hóa 1%+0,5%</em>, <em>[29] Dịch vụ 5%+2%</em>, <em>[30] Sản xuất/Vận tải 3%+1,5%</em>, <em>[31] Khác 2%+1%</em>).",
          "Nếu hộ kinh doanh đa ngành, có thể phân bổ trực tiếp doanh thu giữa các dòng [28]–[31] và xem ngay tổng thuế GTGT + TNCN phải nộp tại chỉ tiêu <strong>[32] TỔNG CỘNG</strong>.",
          "Bấm <strong>Xuất XML 01/CNKD (HTKK)</strong> để nạp thẳng vào phần mềm HTKK / Thuế điện tử, hoặc bấm <strong>In Mẫu 01/CNKD (A4)</strong>. Chuyển sang tab <strong>Bộ 7 sổ HKD (S1-HKD → S7-HKD)</strong> để xem đầy đủ 7 sổ theo TT152."
        ],
        tip: "Mọi chứng từ bán hàng ghi sổ đều tự động đổ vào bảng kê <strong>01-2/BK-HĐKD</strong> và chỉ tiêu <strong>[32]</strong> mà không cần gõ tay lại.",
        image: "assets/guides/hkd-thue-01-cnkd.png",
        imageAlt: "Màn hình Thuế và Bộ sổ Hộ kinh doanh Mẫu 01/CNKD trên kế toán ONE",
        imageCaption: "Thuế & Bộ sổ HKD — tự động tính thuế theo 4 nhóm ngành nghề, xuất XML 01/CNKD chuẩn HTKK và in A4"
      },
      {
        title: "Bước 4: Cấu hình lại Thuế & Ngành nghề Hộ kinh doanh khi cần",
        badge: "Thiết lập TT152",
        summary: "Tại Hệ thống → Thiết lập hộ kinh doanh → Thiết lập thuế & sổ HKD, chủ hộ có thể cập nhật nhóm ngành nghề mặc định, kỳ kê khai 01/CNKD và thông tin chủ hộ hiển thị trên tờ khai.",
        points: [
          "Kiểm tra khung <strong>Chế độ kế toán pháp lý: Thông tư 152/2025/TT-BTC (Mã chế độ: TT152)</strong>.",
          "Chỉnh sửa linh hoạt <strong>Nhóm ngành nghề tính thuế mặc định, Kỳ kê khai thuế 01/CNKD (Theo Quý / Tháng), Tên ngành nghề kinh doanh</strong> và <strong>Họ tên chủ hộ kinh doanh</strong> rồi bấm <strong>Lưu thay đổi</strong>."
        ],
        image: "assets/guides/hkd-thiet-lap-tt152.png",
        imageAlt: "Màn hình Thiết lập thuế và sổ Hộ kinh doanh TT152 trên kế toán ONE",
        imageCaption: "Hệ thống → Thiết lập hộ kinh doanh — cấu hình ngành nghề tính thuế và kỳ kê khai 01/CNKD"
      }
    ]
  }
];
