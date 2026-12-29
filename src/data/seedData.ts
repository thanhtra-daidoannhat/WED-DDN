import { Article, BookingInquiry, GalleryAsset, Project, ServiceItem, SiteConfig } from '../types/cms';

export const DDN_LOGO = '/assets/aistudio/logo_f8644ba7.png';

export const GALLERY_ASSETS: GalleryAsset[] = [
  { url: '/assets/aistudio/ro1_13fef72a.jpg', label: 'Hệ thống lọc màng R.O công nghiệp', group: 'Nước cấp R.O' },
  { url: '/assets/aistudio/ro2_ad614873.jpg', label: 'Bồn lọc áp lực & trao đổi ion', group: 'Nước cấp R.O' },
  { url: '/assets/aistudio/ro3_5b5a0e7e.jpg', label: 'Hệ thống tái sử dụng nước R.O', group: 'Nước cấp R.O' },
  { url: '/assets/aistudio/wwtp_0520f53f.jpg', label: 'Trạm xử lý nước thải bể lắng tròn', group: 'Nước thải' },
  { url: '/assets/aistudio/wwtp-3d_6b54347a.jpg', label: 'Mô hình 3D trạm xử lý nước thải', group: 'Nước thải' },
  { url: '/assets/aistudio/clarifier_57687a40.jpg', label: 'Cụm bể lắng khu công nghiệp', group: 'Nước thải' },
  { url: '/assets/aistudio/plant-room_402adba7.jpg', label: 'Phòng bơm & bồn lọc inox', group: 'Nước thải' },
  { url: '/assets/aistudio/emission1_34617741.jpg', label: 'Tháp xử lý khí thải & lọc bụi', group: 'Khí thải' },
  { url: '/assets/aistudio/emission2_24a447b8.jpg', label: 'Hệ thống tháp hấp thụ khí thải', group: 'Khí thải' },
  { url: '/assets/aistudio/consulting_c7235c40.jpg', label: 'Tư vấn hồ sơ môi trường & ĐTM', group: 'Tư vấn' },
  { url: '/assets/aistudio/engineer-meter_d53c14ca.jpg', label: 'Kỹ sư đo kiểm chất lượng nước', group: 'Vận hành' },
  { url: '/assets/aistudio/engineer-pump_4c425a6f.jpg', label: 'Kỹ sư kiểm tra áp lực đường ống', group: 'Vận hành' },
  { url: '/assets/aistudio/hero-engineers_e7dfa28f.jpg', label: 'Đội ngũ kỹ sư khảo sát công trình', group: 'Vận hành' },
  { url: '/assets/aistudio/household_b69e28f6.jpg', label: 'Hệ thống lọc tổng gia đình', group: 'Gia đình' },
  { url: '/assets/aistudio/undersink_9335c9cc.jpg', label: 'Máy lọc nước R.O dưới bồn rửa', group: 'Gia đình' },
  { url: '/assets/aistudio/filter-parts_b879c69f.jpg', label: 'Lõi lọc, màng RO & vật tư chính hãng', group: 'Gia đình' },
];

export const INITIAL_SITE_CONFIG: SiteConfig = {
  companyName: {
    vi: 'Công ty Cổ phần Đại Đoàn Nhất',
    en: 'Dai Doan Nhat Joint Stock Company',
  },
  shortName: 'Đại Đoàn Nhất',
  taxCode: '0318442708',
  taxRepCode: '0318442708-001',
  foundedDate: '07/05/2024',
  legalRep: 'Mai Thanh Trà',
  officeRep: 'Nguyễn Huỳnh Khánh Băng',
  phoneDisplay: '0933633539',
  phoneRaw: '0933633539',
  email: 'info@daidoannhatjsc.com',
  zaloUrl: 'https://zalo.me/0962638358',
  motto: {
    vi: 'Chất lượng tạo niềm tin',
    en: 'Quality creates trust',
  },
  heroTitle: {
    vi: 'Giải pháp nước và môi trường trọn gói cho doanh nghiệp',
    en: 'Turnkey water and environmental solutions for industry',
  },
  heroSubtitle: {
    vi: 'Thiết kế, thi công và vận hành hệ thống xử lý nước thải, khí thải, nước cấp R.O và hồ sơ pháp lý môi trường đạt chuẩn QCVN.',
    en: 'Design, build and operate wastewater, air emission, R.O water reuse systems and environmental permitting to QCVN standards.',
  },
  seoTitle: 'Đại Đoàn Nhất (DDN) – Giải pháp Nước & Môi trường Trọn gói',
  seoDescription:
    'Công ty Cổ phần Đại Đoàn Nhất chuyên thiết kế, thi công, vận hành hệ thống xử lý nước thải, khí thải, nước cấp R.O và tư vấn giấy phép môi trường. Đặt lịch khảo sát ngay.',
  seoKeywords:
    'Đại Đoàn Nhất, DDN, xử lý nước thải, xử lý khí thải, nước cấp R.O, tái sử dụng nước, tư vấn môi trường, ĐTM, giấy phép môi trường, lọc nước gia đình',
  offices: [
    {
      id: 'hq',
      title: { vi: 'Trụ sở chính', en: 'Head Office' },
      address: {
        vi: 'Số 160/1/28 đường số 11, P. Bình Hưng Hòa, Q. Bình Tân, TP. Hồ Chí Minh',
        en: '160/1/28 Street No. 11, Binh Hung Hoa Ward, Binh Tan District, Ho Chi Minh City',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=160%2F1%2F28+%C4%91%C6%B0%E1%BB%9Dng+s%E1%BB%91+11+B%C3%ACnh+H%C6%B0ng+H%C3%B2a+B%C3%ACnh+T%C3%A2n',
    },
    {
      id: 'rep',
      title: { vi: 'Văn phòng đại diện', en: 'Representative Office' },
      address: {
        vi: 'Số 26C Quốc lộ 13, P. Lái Thiêu, TP. Hồ Chí Minh',
        en: '26C National Road 13, Lai Thieu Ward, Ho Chi Minh City',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=26C+Qu%E1%BB%91c+l%E1%BB%99+13+L%C3%A1i+Thi%C3%AAu',
    },
  ],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ww',
    img: '/assets/aistudio/wwtp_0520f53f.jpg',
    title: { vi: 'Xử lý nước thải', en: 'Wastewater Treatment' },
    description: {
      vi: 'Giải pháp thoát nước và xử lý nước thải toàn diện cho khu công nghiệp, nhà máy, khu đô thị và cơ sở sản xuất: từ khảo sát, tư vấn, thiết kế, lắp đặt đến vận hành và bảo trì trong suốt vòng đời hệ thống.',
      en: 'Complete drainage and wastewater treatment for industrial parks, factories, urban areas and plants: surveying, consulting, design, installation, operation and maintenance across the system lifecycle.',
    },
    items: [
      { vi: 'Nước thải công nghiệp', en: 'Industrial wastewater' },
      { vi: 'Nước thải sinh hoạt', en: 'Domestic wastewater' },
      { vi: 'Nước thải chế biến thực phẩm, gia súc, thủy sản', en: 'Food, livestock & seafood processing wastewater' },
    ],
  },
  {
    id: 'air',
    img: '/assets/aistudio/emission2_24a447b8.jpg',
    title: { vi: 'Xử lý khí thải', en: 'Air Emission Treatment' },
    description: {
      vi: 'Tư vấn, thiết kế và lắp đặt hệ thống xử lý khí thải (bụi, SOx, NOx, VOC, khí độc…) đáp ứng QCVN 19 cho đa dạng ngành sản xuất công nghiệp.',
      en: 'Consulting, design and installation of emission treatment systems (dust, SOx, NOx, VOCs, toxic gases…) meeting QCVN 19 across manufacturing sectors.',
    },
    items: [
      { vi: 'Sơn, giấy, phân bón, hóa chất, dung môi', en: 'Paint, paper, fertilizer, chemicals, solvents' },
      { vi: 'Luyện kim, vật liệu xây dựng', en: 'Metallurgy, building materials' },
      { vi: 'Chế biến gỗ', en: 'Wood processing' },
      { vi: 'Thực phẩm, thức ăn gia súc', en: 'Food & animal feed' },
      { vi: 'Cơ khí, giặt ủi', en: 'Mechanical engineering, laundry' },
    ],
  },
  {
    id: 'ro',
    img: '/assets/aistudio/ro1_13fef72a.jpg',
    title: { vi: 'Nước cấp R.O & tái sử dụng nước', en: 'R.O Water & Reuse' },
    description: {
      vi: 'Thiết kế hệ thống hoàn chỉnh cho từng yêu cầu: thiết bị xử lý nước công nghiệp, trao đổi ion, sản xuất nước tinh khiết – siêu tinh khiết dùng màng vi lọc và R.O.',
      en: 'Complete systems tailored to each plant: industrial water treatment, filtration, ion exchange, pure and ultrapure water production using microfiltration and R.O membranes.',
    },
    items: [
      { vi: 'Nước cấp sản xuất', en: 'Process water' },
      { vi: 'Trao đổi ion, làm mềm', en: 'Ion exchange & softening' },
      { vi: 'Nước tinh khiết – siêu tinh khiết', en: 'Pure & ultrapure water' },
      { vi: 'Tái sử dụng nước thải', en: 'Wastewater reuse' },
    ],
  },
  {
    id: 'env',
    img: '/assets/aistudio/consulting_c7235c40.jpg',
    title: { vi: 'Tư vấn môi trường', en: 'Environmental Consulting' },
    description: {
      vi: 'Tư vấn pháp lý môi trường; lập dự án tiền khả thi và khả thi cho nhà máy, xưởng sản xuất, công trình công cộng, công trình công ích và trạm xử lý.',
      en: 'Environmental compliance consulting; pre-feasibility and feasibility dossiers for factories, workshops, public utilities and treatment facilities.',
    },
    items: [
      { vi: 'Lập báo cáo ĐTM', en: 'Environmental Impact Assessment (EIA)' },
      { vi: 'Giấy phép môi trường', en: 'Environmental permits' },
      { vi: 'Đăng ký môi trường', en: 'Environmental registration' },
      { vi: 'Báo cáo công tác bảo vệ môi trường', en: 'Periodic protection reports' },
    ],
  },
  {
    id: 'home',
    img: '/assets/aistudio/household_b69e28f6.jpg',
    title: { vi: 'Lọc nước hộ gia đình', en: 'Household Filtration' },
    description: {
      vi: 'Hệ thống lọc nước theo tiêu chuẩn chung hoặc yêu cầu riêng, kèm dịch vụ lắp đặt và thay lõi định kỳ. Loại bỏ tạp chất, kim loại nặng và vi sinh vật.',
      en: 'Residential filtration systems built to standard or custom water profiles, with installation and scheduled cartridge service removing impurities and heavy metals.',
    },
    items: [
      { vi: 'Màng lọc UF, MF, NF, RO', en: 'UF, MF, NF, RO membranes' },
      { vi: 'Bồn lọc, vật tư, linh kiện chính hãng', en: 'Genuine tanks, media and parts' },
      { vi: 'Trọn gói: khảo sát → lắp đặt → bảo trì', en: 'Turnkey: survey → install → maintain' },
    ],
  },
  {
    id: 'om',
    img: '/assets/aistudio/engineer-pump_4c425a6f.jpg',
    title: { vi: 'Vận hành & bảo trì hệ thống', en: 'Operation & Maintenance' },
    description: {
      vi: 'Nhận vận hành thuê ngoài, cải tạo, nâng công suất và bảo trì định kỳ hệ thống xử lý nước thải, nước cấp; đào tạo chuyển giao công nghệ cho nhân sự nhà máy.',
      en: 'Outsourced operation, retrofit, capacity upgrade and scheduled maintenance of wastewater and water systems, plus technology transfer training.',
    },
    items: [
      { vi: 'Vận hành thuê ngoài', en: 'Outsourced operation' },
      { vi: 'Cải tạo, nâng công suất', en: 'Retrofit & capacity upgrade' },
      { vi: 'Bảo trì định kỳ', en: 'Scheduled maintenance' },
      { vi: 'Đào tạo chuyển giao', en: 'Transfer training' },
    ],
  },
];

export const ABOUT_CONTENT = {
  letter: {
    vi: 'Công ty Cổ phần Đại Đoàn Nhất trân trọng cảm ơn sự quan tâm, tin tưởng và đồng hành của Quý cơ quan, doanh nghiệp. Chúng tôi luôn kiên định với phương châm “Chất lượng tạo niềm tin”, lấy chất lượng và uy tín làm nền tảng để phát triển bền vững.',
    en: 'Dai Doan Nhat Joint Stock Company sincerely thanks you for your interest, trust and partnership. We uphold the motto “Quality creates trust”, taking quality and reputation as the foundation for sustainable development.',
  },
  vision: {
    vi: 'Trở thành doanh nghiệp uy tín hàng đầu trong lĩnh vực hoạt động, tạo giá trị bền vững cho khách hàng, cổ đông và cộng đồng.',
    en: 'To become a leading reputable enterprise in our field, creating sustainable value for customers, shareholders and the community.',
  },
  mission: {
    vi: 'Cung cấp giải pháp và dịch vụ chất lượng, đáp ứng nhu cầu của khách hàng; phát triển nguồn lực con người; đóng góp tích cực cho sự phát triển kinh tế – xã hội.',
    en: 'To provide quality solutions and services that meet customer needs, develop human resources and contribute actively to socio-economic development.',
  },
  promises: [
    { vi: 'Nhanh', en: 'Fast' },
    { vi: 'Hiệu quả', en: 'Effective' },
    { vi: 'Tiết kiệm', en: 'Economical' },
  ],
  values: [
    {
      vi: 'Nhân',
      en: 'Humanity',
      dvi: 'Tôn trọng con người: khách hàng, đối tác và đội ngũ.',
      den: 'Respect for people: clients, partners and our team.',
    },
    {
      vi: 'Tâm',
      en: 'Dedication',
      dvi: 'Làm việc tận tâm, đến nơi đến chốn trên từng công trình.',
      den: 'Wholehearted work, seen through on every site.',
    },
    {
      vi: 'Tầm',
      en: 'Vision',
      dvi: 'Nhìn xa, chọn giải pháp bền cho cả vòng đời hệ thống.',
      den: 'Long-term thinking for the whole system lifecycle.',
    },
    {
      vi: 'Tín',
      en: 'Prestige',
      dvi: 'Giữ chữ tín: đúng cam kết, đúng tiến độ, đạt quy chuẩn.',
      den: 'Keeping our word: on spec, on time, to standard.',
    },
  ],
  steps: [
    {
      vi: 'Khảo sát',
      en: 'Survey',
      dvi: 'Khảo sát hiện trạng, lấy mẫu, xác định lưu lượng và quy chuẩn đầu ra.',
      den: 'Site survey, sampling, flow rate and discharge standard.',
    },
    {
      vi: 'Lên hồ sơ',
      en: 'Documentation',
      dvi: 'Lập phương án công nghệ, thiết kế, dự toán và hồ sơ pháp lý.',
      den: 'Process option, design, cost estimate and permits.',
    },
    {
      vi: 'Tư vấn',
      en: 'Consulting',
      dvi: 'Trao đổi, tối ưu chi phí đầu tư và vận hành cùng khách hàng.',
      den: 'Review and optimise capital and operating cost with you.',
    },
    {
      vi: 'Thực hiện',
      en: 'Delivery',
      dvi: 'Thi công, lắp đặt, chạy thử, bàn giao, vận hành và bảo trì.',
      den: 'Build, install, commission, hand over, operate, maintain.',
    },
  ],
  departments: [
    {
      vi: 'Phòng Hành chính',
      en: 'Administration',
      sub: [
        { vi: 'Hành chính', en: 'Administration' },
        { vi: 'Kế toán', en: 'Accounting' },
      ],
    },
    {
      vi: 'Phòng Thiết kế',
      en: 'Design',
      sub: [
        { vi: 'Lập dự án', en: 'Project planning' },
        { vi: 'Thiết kế', en: 'Design' },
        { vi: 'Dự toán', en: 'Cost estimation' },
      ],
    },
    {
      vi: 'Phòng Kỹ thuật',
      en: 'Engineering',
      sub: [
        { vi: 'Thi công xây dựng', en: 'Construction' },
        { vi: 'Vận hành hệ thống', en: 'System operation' },
        { vi: 'Bảo trì, bảo dưỡng', en: 'Maintenance' },
      ],
    },
    {
      vi: 'Phòng Kinh doanh Môi trường',
      en: 'Environmental Business',
      sub: [
        { vi: 'Kinh doanh', en: 'Sales' },
        { vi: 'Tư vấn môi trường', en: 'Environmental consulting' },
        { vi: 'Đào tạo chuyển giao công nghệ', en: 'Technology transfer training' },
      ],
    },
  ],
  faqs: [
    {
      qvi: 'Đại Đoàn Nhất nhận những loại nước thải nào?',
      qen: 'Which wastewater types do you handle?',
      avi: 'Nước thải sinh hoạt, công nghiệp (kể cả xi mạ), chế biến thực phẩm, gia súc và thủy sản. Chúng tôi thiết kế mới, cải tạo, nâng công suất và nhận vận hành hệ thống có sẵn.',
      aen: 'Domestic, industrial (including electroplating), food, livestock and seafood processing. We design new plants, retrofit, upgrade capacity and operate existing systems.',
    },
    {
      qvi: 'Có hỗ trợ hồ sơ ĐTM, giấy phép môi trường không?',
      qen: 'Do you prepare EIA reports and environmental permits?',
      avi: 'Có. Phòng Kinh doanh Môi trường lập báo cáo ĐTM, hồ sơ cấp giấy phép môi trường, đăng ký môi trường và báo cáo công tác bảo vệ môi trường định kỳ.',
      aen: 'Yes. Our Environmental Business department prepares EIA reports, environmental permit dossiers, environmental registration and periodic protection reports.',
    },
    {
      qvi: 'Khảo sát và báo giá có mất phí không?',
      qen: 'Is the site survey and quotation free?',
      avi: 'Liên hệ hotline 0933633539 hoặc đặt lịch trực tuyến ngay trên website để được hẹn lịch khảo sát và tư vấn phương án phù hợp với lưu lượng, quy chuẩn đầu ra và ngân sách.',
      aen: 'Call 0933633539 or book online directly to arrange a site survey and receive a tailored option for your flow rate, discharge standard and budget.',
    },
    {
      qvi: 'Sau bàn giao, ai vận hành hệ thống?',
      qen: 'Who runs the system after handover?',
      avi: 'Chúng tôi đào tạo chuyển giao công nghệ cho nhân sự của khách hàng, hoặc nhận vận hành và bảo trì định kỳ theo hợp đồng.',
      aen: 'We train your staff through technology transfer, or operate and maintain the system under contract.',
    },
  ],
  jobs: [
    {
      vi: 'Kỹ sư môi trường (thiết kế XLNT)',
      en: 'Environmental engineer (WWTP design)',
      place: 'TP.HCM',
      type: { vi: 'Toàn thời gian', en: 'Full-time' },
    },
    {
      vi: 'Kỹ thuật viên vận hành hệ thống',
      en: 'System operation technician',
      place: 'Bình Dương',
      type: { vi: 'Toàn thời gian', en: 'Full-time' },
    },
    {
      vi: 'Chuyên viên tư vấn hồ sơ môi trường',
      en: 'Environmental permit consultant',
      place: 'TP.HCM',
      type: { vi: 'Toàn thời gian', en: 'Full-time' },
    },
  ],
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-11',
    cat: 'ww',
    img: '/assets/aistudio/ro1_13fef72a.jpg',
    title: {
      vi: 'Nâng cấp hệ thống xử lý nước thải 2.000 m³/ngày đêm',
      en: 'Upgrade of a 2,000 m³/day wastewater treatment plant',
    },
    summary: {
      vi: 'Cải tạo, tối ưu cụm xử lý sinh học và thiết bị cơ điện nhằm đáp ứng lưu lượng sản xuất mở rộng, duy trì ổn định chỉ tiêu đầu ra theo QCVN 40:2011/BTNMT (Cột A/B).',
      en: 'Upgraded biological treatment units and electromechanical equipment to handle expanded production load while meeting QCVN 40:2011/BTNMT (Column A/B).',
    },
    loc: 'KCN Mỹ Phước 1 – Bến Cát, Bình Dương',
    client: 'Công ty CP Thực phẩm Dinh dưỡng Nutifood (Tổng thầu: Viet Water)',
    std: { vi: 'QCVN 40:2011/BTNMT (Cột A/B)', en: 'QCVN 40:2011/BTNMT (Column A/B)' },
    cap: 2000,
    year: '2026',
    featured: true,
    published: true,
  },
  {
    id: 'proj-06',
    cat: 'ww',
    img: '/assets/aistudio/clarifier_57687a40.jpg',
    title: {
      vi: 'Thiết kế, thi công hệ thống xử lý nước thải & quan trắc tự động',
      en: 'Design and build of wastewater treatment with automatic monitoring',
    },
    summary: {
      vi: 'Trọn gói thiết kế công nghệ, xây lắp trạm xử lý nước thải sản xuất nhựa kết hợp trạm quan trắc nước thải tự động liên tục truyền dữ liệu về cơ quan quản lý.',
      en: 'Turnkey process design and construction for plastics manufacturing wastewater paired with continuous automatic effluent monitoring.',
    },
    loc: 'KCN Mỹ Phước 2 – Bình Dương',
    client: 'Công ty TNHH Nhựa Đạt Hòa',
    std: { vi: 'QCVN 40:2011/BTNMT', en: 'QCVN 40:2011/BTNMT' },
    year: '2025',
    featured: true,
    published: true,
  },
  {
    id: 'proj-07',
    cat: 'water',
    img: '/assets/aistudio/ro3_5b5a0e7e.jpg',
    title: {
      vi: 'Thiết kế, thi công hệ thống tái sử dụng nước R.O 50 m³/ngày đêm',
      en: 'Design and build of a 50 m³/day R.O water reuse system',
    },
    summary: {
      vi: 'Thu hồi và xử lý nước sau hệ thống XLNT qua cụm tiền lọc và màng R.O giúp nhà máy tiết kiệm đáng kể chi phí nước cấp đầu vào.',
      en: 'Recovers treated effluent via pretreatment and R.O membranes, significantly reducing municipal freshwater intake costs.',
    },
    loc: 'KCN Mỹ Phước 2 – Bình Dương',
    client: 'Công ty TNHH Nhựa Đạt Hòa',
    std: { vi: 'Nước tái sử dụng đạt chuẩn kỹ thuật', en: 'Reuse water to technical spec' },
    cap: 50,
    year: '2025',
    featured: true,
    published: true,
  },
  {
    id: 'proj-05',
    cat: 'ww',
    img: '/assets/aistudio/plant-room_402adba7.jpg',
    title: {
      vi: 'Vận hành hệ thống xử lý nước thải xi mạ 250 m³/ngày',
      en: 'Operation of a 250 m³/day electroplating wastewater system',
    },
    summary: {
      vi: 'Vận hành chuyên trách hàng ngày, kiểm soát hóa chất keo tụ tạo bông kim loại nặng và bảo dưỡng định kỳ thiết bị bơm định lượng, bồn phản ứng.',
      en: 'Daily dedicated plant operation, heavy-metal coagulation dosing control and scheduled maintenance of dosing pumps and reactors.',
    },
    loc: 'KCN Đồng An 1 – Bình Dương',
    client: 'Công ty CP Anotech Bình Dương',
    std: { vi: 'QCVN 40:2011/BTNMT', en: 'QCVN 40:2011/BTNMT' },
    cap: 250,
    year: '2025',
    featured: false,
    published: true,
  },
  {
    id: 'proj-01',
    cat: 'ww',
    img: '/assets/aistudio/engineer-meter_d53c14ca.jpg',
    title: {
      vi: 'Cải tạo, vận hành hệ thống xử lý nước thải sinh hoạt',
      en: 'Retrofit and operation of a domestic wastewater system',
    },
    summary: {
      vi: 'Rà soát, thay thế thiết bị xuống cấp, nuôi cấy lại vi sinh và đảm nhận vận hành ổn định đạt quy chuẩn xả thải sinh hoạt.',
      en: 'Audited aging equipment, replaced key units, re-seeded biomass and took over stable operation to domestic discharge standards.',
    },
    loc: 'KCNC – TP.HCM',
    client: 'Công ty TNHH MTV Công nghệ cao Điện Quang',
    std: { vi: 'QCVN 14:2008/BTNMT', en: 'QCVN 14:2008/BTNMT' },
    year: '2025',
    featured: false,
    published: true,
  },
  {
    id: 'proj-02',
    cat: 'ww',
    img: '/assets/aistudio/wwtp-3d_6b54347a.jpg',
    title: {
      vi: 'Cung cấp vật tư thiết bị, thi công lắp đặt trạm xử lý nước thải',
      en: 'Equipment supply and installation of a wastewater treatment station',
    },
    summary: {
      vi: 'Cung cấp đồng bộ thiết bị cơ điện, tủ điều khiển tự động và lắp đặt hoàn thiện trạm xử lý nước thải sinh hoạt cho tổ hợp giáo dục.',
      en: 'Supplied electromechanical equipment, automation cabinets and installed a complete domestic wastewater treatment station for the campus.',
    },
    loc: 'Vị Thủy – Hậu Giang',
    client: 'Công ty TNHH Giáo dục FPT – Tập đoàn FPT',
    std: { vi: 'QCVN 14:2008/BTNMT', en: 'QCVN 14:2008/BTNMT' },
    year: '2025',
    featured: false,
    published: true,
  },
  {
    id: 'proj-03',
    cat: 'air',
    img: '/assets/aistudio/emission1_34617741.jpg',
    title: {
      vi: 'Cung cấp, lắp đặt hệ thống xử lý khí thải máy phát điện',
      en: 'Supply and installation of generator exhaust treatment',
    },
    summary: {
      vi: 'Thiết kế cụm hấp thụ ướt xử lý khói bụi, khí SOx và NOx từ máy phát điện dự phòng tại tòa nhà cao tầng khu vực nội đô.',
      en: 'Engineered wet scrubbing treatment removing particulate matter, SOx and NOx from backup diesel generators in an urban tower.',
    },
    loc: 'Q. Tân Phú – TP.HCM',
    client: 'Ban quản trị – Ban quản lý Tòa nhà Oriental',
    std: { vi: 'QCVN 19:2009/BTNMT', en: 'QCVN 19:2009/BTNMT' },
    year: '2024',
    featured: true,
    published: true,
  },
  {
    id: 'proj-04',
    cat: 'water',
    img: '/assets/aistudio/ro2_ad614873.jpg',
    title: {
      vi: 'Gia công bồn lọc áp lực, bồn vi lọc, cung cấp thiết bị đo pH, lõi lọc',
      en: 'Pressure and micro-filter tanks, pH meters and cartridges',
    },
    summary: {
      vi: 'Gia công cơ khí chính xác bồn lọc inox áp lực, bồn vi lọc kết hợp cung cấp đồng bộ thiết bị đo kiểm pH và vật tư lõi lọc thay thế.',
      en: 'Fabricated stainless pressure vessels and micro-filter housings alongside pH instrumentation and replacement filter cartridges.',
    },
    loc: 'KCN Trà Đa – Gia Lai',
    client: 'Công ty CP Thực phẩm Dinh dưỡng Nutifood Cao Nguyên',
    std: { vi: 'Đạt chuẩn nước cấp sinh hoạt', en: 'Domestic water standard' },
    year: '2024',
    featured: false,
    published: true,
  },
  {
    id: 'proj-08',
    cat: 'ww',
    img: '/assets/aistudio/wwtp_0520f53f.jpg',
    title: {
      vi: 'Thiết kế, thi công hệ thống xử lý nước thải sinh hoạt 5 m³/ngày đêm',
      en: 'Design and build of a 5 m³/day domestic wastewater system',
    },
    summary: {
      vi: 'Giải pháp hợp khối gọn nhẹ, dễ vận hành và tối ưu diện tích lắp đặt cho nhà xưởng quy mô vừa và nhỏ.',
      en: 'Compact packaged biological treatment unit designed for minimal footprint and straightforward operation.',
    },
    loc: 'KCN Rạch Bắp – An Tây, Bến Cát',
    client: 'Công ty TNHH Meng Kang Việt Nam',
    std: { vi: 'QCVN 14:2008/BTNMT', en: 'QCVN 14:2008/BTNMT' },
    cap: 5,
    year: '2024',
    featured: false,
    published: true,
  },
  {
    id: 'proj-09',
    cat: 'water',
    img: '/assets/aistudio/engineer-pump_4c425a6f.jpg',
    title: {
      vi: 'Thi công tuyến ống HDPE cấp nước tái sử dụng',
      en: 'HDPE pipeline for reuse water supply',
    },
    summary: {
      vi: 'Hàn nối, lắp đặt và thử áp lực tuyến ống HDPE truyền tải nước tái sử dụng phục vụ sản xuất và phụ trợ nhà máy.',
      en: 'Welded, laid and pressure-tested HDPE piping delivering reclaimed water to plant production and utility lines.',
    },
    loc: 'KCN Mỹ Phước 1 – Bến Cát, Bình Dương',
    client: 'Công ty CP Thực phẩm Dinh dưỡng Nutifood (Tổng thầu: Viet Water)',
    std: { vi: 'Đảm bảo áp lực và an toàn đường ống', en: 'Pipeline pressure and safety assured' },
    year: '2025',
    featured: false,
    published: true,
  },
  {
    id: 'proj-10',
    cat: 'water',
    img: '/assets/aistudio/hero-engineers_e7dfa28f.jpg',
    title: {
      vi: 'Di dời cầu ống, đường ống công nghệ, thiết bị phụ trợ, bình tích áp',
      en: 'Relocation of pipe racks, process piping, auxiliaries and pressure vessels',
    },
    summary: {
      vi: 'Tổ chức thi công an toàn trong nhà máy đang vận hành, đảm bảo tiến độ đấu nối không làm gián đoạn sản xuất.',
      en: 'Executed safe relocation inside an active plant with staged tie-ins preventing production downtime.',
    },
    loc: 'KCN Mỹ Phước 1 – Bến Cát, Bình Dương',
    client: 'Công ty CP Thực phẩm Dinh dưỡng Nutifood (Tổng thầu: Viet Water)',
    std: { vi: 'Vận hành ổn định hệ thống cấp nước sản xuất', en: 'Stable process water supply' },
    year: '2025',
    featured: false,
    published: true,
  },
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'khi-nao-can-giay-phep-moi-truong',
    category: { vi: 'Pháp lý môi trường', en: 'Environmental law' },
    img: '/assets/aistudio/consulting_c7235c40.jpg',
    title: {
      vi: 'Khi nào doanh nghiệp cần giấy phép môi trường, khi nào chỉ cần đăng ký?',
      en: 'When does a business need an environmental permit, and when is registration enough?',
    },
    excerpt: {
      vi: 'Phân biệt rõ đối tượng phải xin cấp Giấy phép môi trường và đối tượng chỉ cần Đăng ký môi trường theo Luật Bảo vệ Môi trường hiện hành.',
      en: 'Understand which industrial facilities require an Environmental Permit versus a simpler Environmental Registration under current regulations.',
    },
    content: {
      vi: 'Theo quy định của Luật Bảo vệ Môi trường 2020 và các nghị định hướng dẫn, việc phân nhóm dự án đầu tư dựa trên quy mô, công suất, loại hình sản xuất và mức độ phát sinh chất thải.\n\nDoanh nghiệp thuộc nhóm có phát sinh nước thải, bụi, khí thải xả ra môi trường phải được xử lý hoặc phát sinh chất thải nguy hại từ ngưỡng quy định trở lên bắt buộc phải lập hồ sơ đề nghị cấp Giấy phép môi trường trước khi vận hành chính thức.\n\nNgược lại, các cơ sở quy mô nhỏ, ít phát sinh chất thải hoặc đã đấu nối vào hạ tầng xử lý tập trung đạt chuẩn thường chỉ cần thực hiện thủ tục Đăng ký môi trường tại UBND cấp xã/phường hoặc cơ quan có thẩm quyền.\n\nĐội ngũ tư vấn của Đại Đoàn Nhất hỗ trợ rà soát miễn phí hồ sơ pháp lý hiện hữu, xác định chính xác thủ tục cần làm để doanh nghiệp tiết kiệm thời gian và tuân thủ đúng quy định.',
      en: 'Under the Law on Environmental Protection, projects are grouped by scale, capacity, industry type and waste generation level.\n\nFacilities generating wastewater, dust or emissions that require treatment—or hazardous waste above regulatory thresholds—must obtain a formal Environmental Permit prior to commercial operation.\n\nSmaller operations with minimal waste or pre-approved industrial park sewer connections typically only need an Environmental Registration.\n\nDai Doan Nhat supports businesses in reviewing existing dossiers and mapping the exact compliance pathway to avoid delays and penalties.',
    },
    author: 'Phòng Kinh doanh Môi trường',
    publishedAt: '2026-10-18',
    readMinutes: 4,
    published: true,
  },
  {
    id: 'art-2',
    slug: 'tai-su-dung-nuoc-bang-ro',
    category: { vi: 'Kỹ thuật', en: 'Engineering' },
    img: '/assets/aistudio/ro2_ad614873.jpg',
    title: {
      vi: 'Tái sử dụng nước bằng R.O: tính bài toán chi phí cho nhà máy',
      en: 'Water reuse with R.O: working out the cost for a factory',
    },
    excerpt: {
      vi: 'Phân tích chi phí đầu tư ban đầu (CAPEX), chi phí vận hành (OPEX) và thời gian hoàn vốn khi đầu tư hệ thống thu hồi nước R.O.',
      en: 'A practical look at CAPEX, OPEX and payback periods when deploying an industrial R.O wastewater reclamation system.',
    },
    content: {
      vi: 'Với xu hướng tăng giá nước cấp công nghiệp và phí bảo vệ môi trường đối với nước thải, nhiều nhà máy tại TP.HCM và Bình Dương đang chuyển sang đầu tư hệ thống tái sử dụng nước sau xử lý bằng màng R.O.\n\nBài toán kinh tế cần tính đủ ba nhóm chi phí: điện năng tiêu thụ cho bơm cao áp, hóa chất rửa màng/chống cáu cặn, và chi phí thay thế màng định kỳ sau 2–4 năm. Khi lưu lượng tái sử dụng từ 50 m³/ngày trở lên, chi phí sản xuất mỗi mét khối nước tái sử dụng thường thấp hơn đáng kể so với mua nước cấp mới.\n\nNgoài lợi ích trực tiếp về chi phí, tái sử dụng nước còn giúp doanh nghiệp đáp ứng các tiêu chuẩn phát triển bền vững (ESG) từ đối tác xuất khẩu.',
      en: 'Rising municipal water tariffs and discharge fees are prompting factories across Ho Chi Minh City and Binh Duong to invest in R.O water reclamation.\n\nEvaluating payback requires tallying three core operating costs: high-pressure pump electricity, antiscalant and cleaning chemicals, and periodic membrane replacement every 2–4 years. At 50 m³/day or above, reclaimed water cost per cubic meter is typically well below fresh utility water.\n\nBeyond cost savings, closed-loop reuse strengthens ESG credentials for export-oriented manufacturers.',
    },
    author: 'Phòng Thiết kế DDN',
    publishedAt: '2026-10-05',
    readMinutes: 5,
    published: true,
  },
  {
    id: 'art-3',
    slug: '5-loi-van-hanh-be-vi-sinh',
    category: { vi: 'Vận hành', en: 'Operation' },
    img: '/assets/aistudio/engineer-meter_d53c14ca.jpg',
    title: {
      vi: '5 lỗi vận hành bể vi sinh thường gặp và cách khắc phục',
      en: 'Five common biological tank operating faults and how to fix them',
    },
    excerpt: {
      vi: 'Nhận diện sớm các dấu hiệu sốc tải, bùn nổi, thiếu oxy hòa tan và sự cố pH để giữ nước đầu ra luôn ổn định đạt chuẩn QCVN.',
      en: 'Spot early signs of shock loading, rising sludge, low dissolved oxygen and pH drift to keep effluent strictly within QCVN limits.',
    },
    content: {
      vi: 'Bể sinh học hiếu khí (Aerotank) là trái tim của nhiều trạm xử lý nước thải. Trong thực tế vận hành, năm lỗi phổ biến nhất gồm:\n\n1. Sốc tải hữu cơ hoặc lưu lượng đột ngột tăng cao do xả thải không qua bể điều hòa đúng giờ.\n2. Oxy hòa tan (DO) thấp dưới 1,5 mg/L khiến vi sinh hoạt động kém, phát sinh mùi và nước sau lắng đục.\n3. Sai lệch pH đầu vào (quá axit hoặc quá kiềm) làm chết bùn hoạt tính.\n4. Tuổi bùn quá cao hoặc bơm tuần hoàn bùn bị nghẹt dẫn đến hiện tượng bùn nổi thành mảng ở bể lắng.\n5. Thiếu hụt dinh dưỡng N, P đối với nước thải công nghiệp ít chất hữu cơ tự nhiên.\n\nViệc đo kiểm pH, DO, SV30 hằng ngày và bảo trì định kỳ đĩa phân phối khí sẽ giúp hệ thống vận hành êm và tiết kiệm hóa chất.',
      en: 'The aerobic biological reactor is the heart of most wastewater treatment plants. Five recurring operating mistakes include:\n\n1. Organic or hydraulic shock loads when equalization tanks are bypassed.\n2. Low dissolved oxygen (<1.5 mg/L), reducing removal efficiency and causing odor.\n3. Extreme influent pH swings harming activated sludge bacteria.\n4. Excessive sludge age or clogged return pumps causing floating sludge blankets.\n5. Nitrogen and phosphorus nutrient deficiencies in industrial streams.\n\nDaily pH, DO and SV30 checks combined with scheduled diffuser maintenance keep plants stable and economical.',
    },
    author: 'Phòng Kỹ thuật DDN',
    publishedAt: '2026-09-22',
    readMinutes: 4,
    published: true,
  },
  {
    id: 'art-4',
    slug: 'nang-cap-tram-xlnt-2000m3-my-phuoc-1',
    category: { vi: 'Dự án', en: 'Projects' },
    img: '/assets/aistudio/clarifier_57687a40.jpg',
    title: {
      vi: 'Nâng cấp hệ thống xử lý nước thải 2.000 m³/ngày đêm tại KCN Mỹ Phước 1',
      en: 'Upgrading a 2,000 m³/day wastewater plant at My Phuoc 1 IP',
    },
    excerpt: {
      vi: 'Điểm lại giải pháp thi công và tối ưu công nghệ giúp trạm xử lý 2.000 m³/ngày đêm vận hành liên tục mà không dừng sản xuất.',
      en: 'A summary of the phased construction and process optimization keeping a 2,000 m³/day plant running during upgrade.',
    },
    content: {
      vi: 'Dự án nâng cấp hệ thống xử lý nước thải công suất 2.000 m³/ngày đêm tại KCN Mỹ Phước 1 đòi hỏi yêu cầu kỹ thuật nghiêm ngặt: vừa nâng hiệu suất xử lý đạt QCVN 40:2011/BTNMT (Cột A/B), vừa đảm bảo nhà máy thực phẩm vận hành bình thường.\n\nĐại Đoàn Nhất phối hợp cùng tổng thầu Viet Water triển khai thi công theo từng phân đoạn, kiểm soát chặt chất lượng vật tư cơ điện, đường ống và chạy thử liên động trước khi bàn giao đưa vào khai thác ổn định.',
      en: 'Upgrading the 2,000 m³/day wastewater plant at My Phuoc 1 Industrial Park required expanding removal capacity to QCVN 40:2011/BTNMT (Column A/B) without interrupting food production.\n\nWorking alongside general contractor Viet Water, Dai Doan Nhat delivered phased mechanical, piping and commissioning works on schedule.',
    },
    author: 'Ban Dự án DDN',
    publishedAt: '2026-09-10',
    readMinutes: 3,
    published: true,
  },
  {
    id: 'art-5',
    slug: 'he-thong-tai-su-dung-ro-50m3-nha-may-nhua',
    category: { vi: 'Dự án', en: 'Projects' },
    img: '/assets/aistudio/ro3_5b5a0e7e.jpg',
    title: {
      vi: 'Hệ thống tái sử dụng nước R.O 50 m³/ngày đêm cho nhà máy nhựa',
      en: 'A 50 m³/day R.O water reuse system for a plastics plant',
    },
    excerpt: {
      vi: 'Thu hồi nước sau xử lý phục vụ sản xuất tại KCN Mỹ Phước 2, giảm áp lực xả thải và tiết kiệm chi phí vận hành.',
      en: 'Reclaiming treated plant effluent for production reuse at My Phuoc 2 Industrial Park.',
    },
    content: {
      vi: 'Tại Công ty TNHH Nhựa Đạt Hòa (KCN Mỹ Phước 2, Bình Dương), Đại Đoàn Nhất đã thiết kế và lắp đặt trọn gói hệ thống tái sử dụng nước R.O công suất 50 m³/ngày đêm.\n\nHệ thống được tích hợp tủ điều khiển tự động giúp theo dõi áp suất, lưu lượng và độ dẫn điện theo thời gian thực, đảm bảo chất lượng nước sau màng luôn đạt tiêu chuẩn kỹ thuật sử dụng lại trong nhà máy.',
      en: 'At Dat Hoa Plastics Co., Ltd. (My Phuoc 2 IP, Binh Duong), Dai Doan Nhat engineered and installed a turnkey 50 m³/day R.O water reuse plant.\n\nAn automated PLC panel monitors pressure, flow rate and conductivity continuously to keep reclaimed water within technical specifications.',
    },
    author: 'Ban Dự án DDN',
    publishedAt: '2026-08-29',
    readMinutes: 3,
    published: true,
  },
  {
    id: 'art-6',
    slug: 'khi-nao-can-thay-loi-loc-nuoc-gia-dinh',
    category: { vi: 'Gia đình', en: 'Home' },
    img: '/assets/aistudio/undersink_9335c9cc.jpg',
    title: {
      vi: 'Khi nào cần thay lõi lọc nước gia đình?',
      en: 'When should household filter cartridges be replaced?',
    },
    excerpt: {
      vi: 'Lịch trình thay thế các lõi lọc thô PP, than hoạt tính CTO và màng lọc R.O để bảo vệ sức khỏe gia đình và độ bền của máy.',
      en: 'Recommended replacement intervals for PP sediment, activated carbon and R.O membrane cartridges to protect drinking water quality.',
    },
    content: {
      vi: 'Chất lượng nước lọc uống trực tiếp phụ thuộc lớn vào việc thay lõi đúng hạn:\n\n• Lõi lọc thô số 1 (PP 5 micron): 3 – 6 tháng.\n• Lõi than hoạt tính số 2, 3 (UDF/CTO): 6 – 9 tháng.\n• Màng lọc chính R.O: 18 – 36 tháng tùy độ cứng và TDS nước đầu vào.\n• Lõi chức năng tạo khoáng, diệt khuẩn UV: 12 – 18 tháng.\n\nLiên hệ hotline 0933633539 để đặt lịch kiểm tra TDS miễn phí và thay lõi chính hãng tận nhà.',
      en: 'Consistent drinking water quality depends on timely cartridge replacement:\n\n• Stage 1 PP sediment (5 micron): every 3–6 months.\n• Stages 2 & 3 carbon filters: every 6–9 months.\n• R.O membrane: every 18–36 months depending on raw TDS.\n• Post-carbon / mineral / UV cartridges: every 12–18 months.\n\nCall 0933633539 to schedule a TDS check and genuine cartridge service at home.',
    },
    author: 'Bộ phận CSKH DDN',
    publishedAt: '2026-08-14',
    readMinutes: 3,
    published: true,
  },
];

export const INITIAL_BOOKINGS: BookingInquiry[] = [
  {
    id: 'bk-sample-1',
    code: 'DDN-2026-1042',
    name: 'Nguyễn Văn Minh',
    phone: '0912345678',
    email: 'minh.nguyen@example.vn',
    company: 'Nhà máy Bao bì Nam Việt',
    serviceId: 'ww',
    serviceLabel: 'Xử lý nước thải',
    mode: 'onsite',
    preferredDate: '2026-12-30',
    preferredSlot: '09:00 – 10:30',
    location: 'KCN Tân Bình, TP.HCM',
    message: 'Cần khảo sát cải tạo hệ thống xử lý nước thải sản xuất công suất khoảng 120 m³/ngày đêm.',
    status: 'pending',
    adminNote: '',
    createdAt: '2026-12-28T03:15:00.000Z',
  },
];
