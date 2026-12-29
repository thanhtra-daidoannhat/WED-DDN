/* Nội dung dùng chung cho 3 mẫu website Đại Đoàn Nhất — lấy từ Hồ sơ năng lực song ngữ (10/2026) */
window.DDN = {
  co: {
    vi: "Công ty Cổ phần Đại Đoàn Nhất", en: "Dai Doan Nhat Joint Stock Company",
    tax: "0318442708", taxRep: "0318442708-001", founded: "07/05/2024",
    legal: "Mai Thanh Trà", rep: "Nguyễn Huỳnh Khánh Băng",
    hq: { vi: "Số 160/1/28 đường số 11, P. Bình Hưng Hòa, Q. Bình Tân, TP. Hồ Chí Minh", en: "160/1/28 Street No. 11, Binh Hung Hoa Ward, Binh Tan District, Ho Chi Minh City" },
    office: { vi: "Số 26C Quốc lộ 13, P. Lái Thiêu, TP. Hồ Chí Minh", en: "26C National Road 13, Lai Thieu Ward, Ho Chi Minh City" },
    phone: "0962 638 358", tel: "0962638358", email: "info.daidoannhat@gmail.com",
    motto: { vi: "Chất lượng tạo niềm tin", en: "Quality creates trust" }
  },
  letter: {
    vi: "Công ty Cổ phần Đại Đoàn Nhất trân trọng cảm ơn sự quan tâm, tin tưởng và đồng hành của Quý cơ quan, doanh nghiệp. Chúng tôi luôn kiên định với phương châm “Chất lượng tạo niềm tin”, lấy chất lượng và uy tín làm nền tảng để phát triển bền vững.",
    en: "Dai Doan Nhat Joint Stock Company sincerely thanks you for your interest, trust and partnership. We always uphold the motto “Quality creates trust”, taking quality and reputation as the foundation for sustainable development."
  },
  promise: [
    { vi: "Nhanh", en: "Fast" }, { vi: "Hiệu quả", en: "Effective" }, { vi: "Tiết kiệm", en: "Economical" }
  ],
  vision: { vi: "Trở thành doanh nghiệp uy tín hàng đầu trong lĩnh vực hoạt động, tạo giá trị bền vững cho khách hàng, cổ đông và cộng đồng.", en: "To become a leading reputable enterprise in our field, creating sustainable value for customers, shareholders and the community." },
  mission: { vi: "Cung cấp giải pháp và dịch vụ chất lượng, đáp ứng nhu cầu của khách hàng; phát triển nguồn lực con người; đóng góp tích cực cho sự phát triển kinh tế – xã hội.", en: "To provide quality solutions and services that meet customer needs, develop human resources and contribute actively to socio-economic development." },
  values: [
    { vi: "Nhân", en: "Humanity", dvi: "Tôn trọng con người: khách hàng, đối tác và đội ngũ.", den: "Respect for people: clients, partners and our team." },
    { vi: "Tâm", en: "Dedication", dvi: "Làm việc tận tâm, đến nơi đến chốn trên từng công trình.", den: "Wholehearted work, seen through on every site." },
    { vi: "Tầm", en: "Vision", dvi: "Nhìn xa, chọn giải pháp bền cho cả vòng đời hệ thống.", den: "Long-term thinking for the whole system lifecycle." },
    { vi: "Tín", en: "Prestige", dvi: "Giữ chữ tín: đúng cam kết, đúng tiến độ, đạt quy chuẩn.", den: "Keeping our word: on spec, on time, to standard." }
  ],
  services: [
    { id: "ww", img: "assets/wwtp.jpg", vi: "Xử lý nước thải", en: "Wastewater treatment",
      dvi: "Giải pháp thoát nước và xử lý nước thải toàn diện cho khu công nghiệp, nhà máy, khu đô thị và cơ sở sản xuất: từ khảo sát, tư vấn, thiết kế, lắp đặt đến vận hành và bảo trì trong suốt vòng đời hệ thống.",
      den: "Complete drainage and wastewater treatment for industrial parks, factories, urban areas and plants: surveying, consulting, design, installation, operation and maintenance across the system lifecycle.",
      items: [["Nước thải công nghiệp", "Industrial wastewater"], ["Nước thải sinh hoạt", "Domestic wastewater"], ["Nước thải chế biến thực phẩm, gia súc, thủy sản", "Food, livestock & seafood processing wastewater"]] },
    { id: "air", img: "assets/emission2.jpg", vi: "Xử lý khí thải", en: "Air emission treatment",
      dvi: "Tư vấn, thiết kế và lắp đặt hệ thống xử lý khí thải (bụi, SOx, NOx, VOC, khí độc…) cho nhiều ngành công nghiệp.",
      den: "Consulting, design and installation of emission treatment systems (dust, SOx, NOx, VOCs, toxic gases…) across industries.",
      items: [["Sơn, giấy, phân bón, hóa chất, dung môi", "Paint, paper, fertilizer, chemicals, solvents"], ["Luyện kim, vật liệu xây dựng", "Metallurgy, building materials"], ["Chế biến gỗ", "Wood processing"], ["Thực phẩm, thức ăn gia súc", "Food & animal feed"], ["Cơ khí, giặt ủi", "Mechanical engineering, laundry"]] },
    { id: "ro", img: "assets/ro1.jpg", vi: "Nước cấp R.O & tái sử dụng nước", en: "R.O water & water reuse",
      dvi: "Hệ thống hoàn chỉnh cho từng yêu cầu: thiết bị xử lý nước công nghiệp, thiết bị lọc, trao đổi ion, sản xuất nước tinh khiết – siêu tinh khiết dùng màng vi lọc, R.O.",
      den: "Complete systems for each requirement: industrial water treatment, filtration, ion exchange, pure and ultrapure water production with microfiltration and R.O membranes.",
      items: [["Nước cấp sản xuất", "Process water"], ["Trao đổi ion, làm mềm", "Ion exchange, softening"], ["Nước tinh khiết – siêu tinh khiết", "Pure & ultrapure water"], ["Tái sử dụng nước thải", "Wastewater reuse"]] },
    { id: "env", img: "assets/consulting.jpg", vi: "Tư vấn môi trường", en: "Environmental consulting",
      dvi: "Tư vấn môi trường; lập dự án tiền khả thi và khả thi cho nhà máy, xưởng sản xuất, công trình công cộng, công trình công ích và công trình xử lý môi trường.",
      den: "Environmental consulting; pre-feasibility and feasibility studies for factories, workshops, public and public-utility works and environmental facilities.",
      items: [["Lập báo cáo ĐTM", "Environmental Impact Assessment (EIA)"], ["Giấy phép môi trường", "Environmental permits"], ["Đăng ký môi trường", "Environmental registration"], ["Báo cáo công tác bảo vệ môi trường", "Environmental protection reports"]] },
    { id: "home", img: "assets/household.jpg", vi: "Lọc nước hộ gia đình", en: "Household water filtration",
      dvi: "Hệ thống xử lý nước theo tiêu chuẩn chung hoặc yêu cầu riêng, kèm dịch vụ vận hành, bảo trì. Loại bỏ tạp chất, kim loại nặng và vi sinh vật.",
      den: "Water treatment systems to general standards or custom requirements, with operation and maintenance. Removes impurities, heavy metals and microorganisms.",
      items: [["Màng lọc UF, MF, NF, RO", "UF, MF, NF, RO membranes"], ["Bồn lọc, vật tư, linh kiện chính hãng", "Genuine tanks, media and parts"], ["Trọn gói: khảo sát → lắp đặt → bảo trì", "Turnkey: survey → install → maintain"]] },
    { id: "om", img: "assets/engineer-pump.jpg", vi: "Vận hành & bảo trì hệ thống", en: "Operation & maintenance",
      dvi: "Nhận vận hành, cải tạo, nâng cấp và bảo trì định kỳ hệ thống xử lý nước thải, nước cấp; đào tạo chuyển giao công nghệ cho nhân sự nhà máy.",
      den: "Operation, retrofit, upgrade and scheduled maintenance of wastewater and water systems; technology transfer training for plant staff.",
      items: [["Vận hành thuê ngoài", "Outsourced operation"], ["Cải tạo, nâng công suất", "Retrofit & capacity upgrade"], ["Bảo trì định kỳ", "Scheduled maintenance"], ["Đào tạo chuyển giao", "Transfer training"]] }
  ],
  steps: [
    { vi: "Khảo sát", en: "Survey", dvi: "Khảo sát hiện trạng, lấy mẫu, xác định lưu lượng và quy chuẩn đầu ra.", den: "Site survey, sampling, flow rate and discharge standard." },
    { vi: "Lên hồ sơ", en: "Documentation", dvi: "Lập phương án công nghệ, thiết kế, dự toán và hồ sơ pháp lý.", den: "Process option, design, cost estimate and permits." },
    { vi: "Tư vấn", en: "Consulting", dvi: "Trao đổi, tối ưu chi phí đầu tư và vận hành cùng khách hàng.", den: "Review and optimise capital and operating cost with you." },
    { vi: "Thực hiện", en: "Delivery", dvi: "Thi công, lắp đặt, chạy thử, bàn giao, vận hành và bảo trì.", den: "Build, install, commission, hand over, operate, maintain." }
  ],
  // cat: ww = nước thải, air = khí thải, water = nước cấp/RO/đường ống
  projects: [
    { cat: "ww", img: "assets/engineer-meter.jpg", vi: "Cải tạo, vận hành hệ thống xử lý nước thải sinh hoạt", en: "Retrofit and operation of a domestic wastewater system", loc: "KCNC – TP.HCM", client: "Công ty TNHH MTV Công nghệ cao Điện Quang", std: "QCVN 14:2008/BTNMT" },
    { cat: "ww", img: "assets/wwtp-3d.jpg", vi: "Cung cấp vật tư thiết bị, thi công lắp đặt trạm xử lý nước thải", en: "Equipment supply and installation of a wastewater treatment station", loc: "Vị Thủy – Hậu Giang", client: "Công ty TNHH Giáo dục FPT – Tập đoàn FPT", std: "QCVN 14:2008/BTNMT" },
    { cat: "air", img: "assets/emission1.jpg", vi: "Cung cấp, lắp đặt hệ thống xử lý khí thải máy phát điện", en: "Supply and installation of generator exhaust treatment", loc: "Q. Tân Phú – TP.HCM", client: "Ban quản trị – Ban quản lý Tòa nhà Oriental", std: "QCVN 19:2009/BTNMT" },
    { cat: "water", img: "assets/ro2.jpg", vi: "Gia công bồn lọc áp lực, bồn vi lọc, cung cấp thiết bị đo pH, lõi lọc", en: "Pressure and micro-filter tanks, pH meters and cartridges", loc: "KCN Trà Đa – Gia Lai", client: "Công ty CP Thực phẩm Dinh dưỡng Nutifood Cao Nguyên", std: { vi: "Đạt chuẩn nước cấp sinh hoạt", en: "Domestic water standard" } },
    { cat: "ww", img: "assets/plant-room.jpg", vi: "Vận hành hệ thống xử lý nước thải xi mạ 250 m³/ngày", en: "Operation of a 250 m³/day electroplating wastewater system", loc: "KCN Đồng An 1 – Bình Dương", client: "Công ty CP Anotech Bình Dương", std: "QCVN 40:2011/BTNMT", cap: 250 },
    { cat: "ww", img: "assets/clarifier.jpg", vi: "Thiết kế, thi công hệ thống xử lý nước thải & quan trắc tự động", en: "Design and build of wastewater treatment with automatic monitoring", loc: "KCN Mỹ Phước 2 – Bình Dương", client: "Công ty TNHH Nhựa Đạt Hòa", std: "QCVN 40:2011/BTNMT" },
    { cat: "water", img: "assets/ro3.jpg", vi: "Thiết kế, thi công hệ thống tái sử dụng nước R.O 50 m³/ngày đêm", en: "Design and build of a 50 m³/day R.O water reuse system", loc: "KCN Mỹ Phước 2 – Bình Dương", client: "Công ty TNHH Nhựa Đạt Hòa", std: { vi: "Nước tái sử dụng đạt chuẩn kỹ thuật", en: "Reuse water to technical spec" }, cap: 50 },
    { cat: "ww", img: "assets/wwtp.jpg", vi: "Thiết kế, thi công hệ thống xử lý nước thải sinh hoạt 5 m³/ngày đêm", en: "Design and build of a 5 m³/day domestic wastewater system", loc: "KCN Rạch Bắp – An Tây, Bến Cát", client: "Công ty TNHH Meng Kang Việt Nam", std: "QCVN 14:2008/BTNMT", cap: 5 },
    { cat: "water", img: "assets/engineer-pump.jpg", vi: "Thi công tuyến ống HDPE cấp nước tái sử dụng", en: "HDPE pipeline for reuse water supply", loc: "KCN Mỹ Phước 1 – Bến Cát, Bình Dương", client: "Công ty CP Thực phẩm Dinh dưỡng Nutifood (Tổng thầu: Viet Water)", std: { vi: "Đảm bảo áp lực và an toàn đường ống", en: "Pipeline pressure and safety assured" } },
    { cat: "water", img: "assets/hero-engineers.jpg", vi: "Di dời cầu ống, đường ống công nghệ, thiết bị phụ trợ, bình tích áp", en: "Relocation of pipe racks, process piping, auxiliaries and pressure vessels", loc: "KCN Mỹ Phước 1 – Bến Cát, Bình Dương", client: "Công ty CP Thực phẩm Dinh dưỡng Nutifood (Tổng thầu: Viet Water)", std: { vi: "Vận hành ổn định hệ thống cấp nước sản xuất", en: "Stable process water supply" } },
    { cat: "ww", img: "assets/ro1.jpg", vi: "Nâng cấp hệ thống xử lý nước thải 2.000 m³/ngày đêm", en: "Upgrade of a 2,000 m³/day wastewater treatment plant", loc: "KCN Mỹ Phước 1 – Bến Cát, Bình Dương", client: "Công ty CP Thực phẩm Dinh dưỡng Nutifood (Tổng thầu: Viet Water)", std: "QCVN 40:2011/BTNMT (Cột A/B)", cap: 2000 }
  ],
  cats: { all: ["Tất cả", "All"], ww: ["Nước thải", "Wastewater"], air: ["Khí thải", "Air emission"], water: ["Nước cấp & đường ống", "Water supply & piping"] },
  org: [
    { vi: "Phòng Hành chính", en: "Administration", sub: [["Hành chính", "Administration"], ["Kế toán", "Accounting"]] },
    { vi: "Phòng Thiết kế", en: "Design", sub: [["Lập dự án", "Project planning"], ["Thiết kế", "Design"], ["Dự toán", "Cost estimation"]] },
    { vi: "Phòng Kỹ thuật", en: "Engineering", sub: [["Thi công xây dựng", "Construction"], ["Vận hành hệ thống", "System operation"], ["Bảo trì, bảo dưỡng", "Maintenance"]] },
    { vi: "Phòng Kinh doanh Môi trường", en: "Environmental Business", sub: [["Kinh doanh", "Sales"], ["Tư vấn môi trường", "Environmental consulting"], ["Đào tạo chuyển giao công nghệ", "Technology transfer training"]] }
  ],
  news: [
    { tag: ["Pháp lý môi trường", "Environmental law"], img: "assets/consulting.jpg", vi: "Khi nào doanh nghiệp cần giấy phép môi trường, khi nào chỉ cần đăng ký?", en: "When does a business need an environmental permit, and when is registration enough?" },
    { tag: ["Kỹ thuật", "Engineering"], img: "assets/ro2.jpg", vi: "Tái sử dụng nước bằng R.O: tính bài toán chi phí cho nhà máy", en: "Water reuse with R.O: working out the cost for a factory" },
    { tag: ["Vận hành", "Operation"], img: "assets/engineer-meter.jpg", vi: "5 lỗi vận hành bể vi sinh thường gặp và cách khắc phục", en: "Five common biological tank operating faults and how to fix them" }
  ],
  news2: [
    { tag: ["Dự án", "Projects"], img: "assets/clarifier.jpg", vi: "Nâng cấp hệ thống xử lý nước thải 2.000 m³/ngày đêm tại KCN Mỹ Phước 1", en: "Upgrading a 2,000 m³/day wastewater plant at My Phuoc 1 IP" },
    { tag: ["Dự án", "Projects"], img: "assets/ro3.jpg", vi: "Hệ thống tái sử dụng nước R.O 50 m³/ngày đêm cho nhà máy nhựa", en: "A 50 m³/day R.O water reuse system for a plastics plant" },
    { tag: ["Thông báo", "Notice"], img: "assets/hero-engineers.jpg", vi: "Đại Đoàn Nhất tuyển kỹ sư môi trường và kỹ thuật viên vận hành", en: "Dai Doan Nhat is hiring environmental engineers and operators" },
    { tag: ["Gia đình", "Home"], img: "assets/undersink.jpg", vi: "Khi nào cần thay lõi lọc nước gia đình?", en: "When should household filter cartridges be replaced?" }
  ],
  jobs: [
    { vi: "Kỹ sư môi trường (thiết kế XLNT)", en: "Environmental engineer (WWTP design)", place: "TP.HCM", type: ["Toàn thời gian", "Full-time"] },
    { vi: "Kỹ thuật viên vận hành hệ thống", en: "System operation technician", place: "Bình Dương", type: ["Toàn thời gian", "Full-time"] },
    { vi: "Chuyên viên tư vấn hồ sơ môi trường", en: "Environmental permit consultant", place: "TP.HCM", type: ["Toàn thời gian", "Full-time"] }
  ],
  offices: [
    { vi: "Trụ sở chính", en: "Head office", addr: { vi: "Số 160/1/28 đường số 11, P. Bình Hưng Hòa, Q. Bình Tân, TP. Hồ Chí Minh", en: "160/1/28 Street No. 11, Binh Hung Hoa Ward, Binh Tan District, Ho Chi Minh City" }, map: "https://www.google.com/maps/search/?api=1&query=160%2F1%2F28+%C4%91%C6%B0%E1%BB%9Dng+s%E1%BB%91+11+B%C3%ACnh+H%C6%B0ng+H%C3%B2a+B%C3%ACnh+T%C3%A2n" },
    { vi: "Văn phòng đại diện", en: "Representative office", addr: { vi: "Số 26C Quốc lộ 13, P. Lái Thiêu, TP. Hồ Chí Minh", en: "26C National Road 13, Lai Thieu Ward, Ho Chi Minh City" }, map: "https://www.google.com/maps/search/?api=1&query=26C+Qu%E1%BB%91c+l%E1%BB%99+13+L%C3%A1i+Thi%C3%AAu" }
  ],
  faq: [
    { qvi: "Đại Đoàn Nhất nhận những loại nước thải nào?", qen: "Which wastewater types do you handle?", avi: "Nước thải sinh hoạt, công nghiệp (kể cả xi mạ), chế biến thực phẩm, gia súc và thủy sản. Chúng tôi thiết kế mới, cải tạo, nâng công suất và nhận vận hành hệ thống có sẵn.", aen: "Domestic, industrial (including electroplating), food, livestock and seafood processing. We design new plants, retrofit, upgrade capacity and operate existing systems." },
    { qvi: "Có hỗ trợ hồ sơ ĐTM, giấy phép môi trường không?", qen: "Do you prepare EIA reports and environmental permits?", avi: "Có. Phòng Kinh doanh Môi trường lập báo cáo ĐTM, hồ sơ cấp giấy phép môi trường, đăng ký môi trường và báo cáo công tác bảo vệ môi trường định kỳ.", aen: "Yes. Our Environmental Business department prepares EIA reports, environmental permit dossiers, environmental registration and periodic protection reports." },
    { qvi: "Khảo sát và báo giá có mất phí không?", qen: "Is the site survey and quotation free?", avi: "Liên hệ hotline 0962 638 358 để được hẹn lịch khảo sát và tư vấn phương án phù hợp với lưu lượng, quy chuẩn đầu ra và ngân sách.", aen: "Call 0962 638 358 to book a site survey and get an option that fits your flow rate, discharge standard and budget." },
    { qvi: "Sau bàn giao, ai vận hành hệ thống?", qen: "Who runs the system after handover?", avi: "Chúng tôi đào tạo chuyển giao công nghệ cho nhân sự của khách hàng, hoặc nhận vận hành và bảo trì định kỳ theo hợp đồng.", aen: "We train your staff through technology transfer, or operate and maintain the system under contract." }
  ]
};

/* Ngôn ngữ, biểu mẫu, tiện ích */
window.L = (vi, en) => `<span class="vi">${vi}</span><span class="en">${en}</span>`;
window.Lo = o => L(o.vi, o.en);
window.Ls = s => typeof s === "string" ? s : L(s.vi, s.en);
window.ddnInit = function () {
  const root = document.documentElement;
  const set = lang => {
    root.dataset.lang = lang; root.lang = lang;
    document.querySelectorAll("[data-ph-vi]").forEach(el => el.placeholder = el.dataset["ph" + (lang === "en" ? "En" : "Vi")]);
    document.querySelectorAll(".lang-btn").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
    try { localStorage.setItem("ddn-lang", lang) } catch (e) {}
  };
  let saved = "vi"; try { saved = localStorage.getItem("ddn-lang") || "vi" } catch (e) {}
  set(saved);
  document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => set(b.dataset.l)));
  document.querySelectorAll("form.ddn-form").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    const out = f.querySelector(".form-msg"); const d = new FormData(f);
    if (!String(d.get("name") || "").trim() || !String(d.get("phone") || "").trim()) {
      out.innerHTML = L("Vui lòng nhập họ tên và số điện thoại.", "Please enter your name and phone number."); out.dataset.state = "err"; return;
    }
    out.innerHTML = L("Đã ghi nhận yêu cầu (bản mẫu: biểu mẫu chưa nối máy chủ). Gọi ngay 0962 638 358 để được tư vấn nhanh.", "Request noted (demo: the form is not yet connected to a server). Call 0962 638 358 for a quick answer.");
    out.dataset.state = "ok"; f.reset();
  }));
};
