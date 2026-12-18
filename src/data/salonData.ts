export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServicePackage {
  name: string;
  duration: string;
  priceNote: string;
  features: string[];
  highlighted?: boolean;
}

export interface ServiceGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  image: string;
  imageAlt: string;
  gallery?: ServiceGalleryItem[];
  highlights: string[];
  overviewTitle: string;
  overviewText: string;
  benefits: { title: string; detail: string }[];
  steps: ServiceStep[];
  packages: ServicePackage[];
  faqs: ServiceFaq[];
  ctaText: string;
}

export const SALON_INFO = {
  brandName: 'Sevda Güzellik Salonu',
  shortName: 'Sevda',
  tagline: 'Bilimsel Estetik, Zamansız Zarafet',
  phoneDisplay: '+90 535 776 67 41',
  phoneHref: 'tel:+905357766741',
  whatsappNumber: '905357766741',
  whatsappHref:
    'https://wa.me/905357766741?text=Merhaba%2C%20Sevda%20G%C3%BCzellik%20Salonu%20hizmetleri%20ve%20randevu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.',
  email: 'randevu@sevdaguzelliksalonu.com',
  address: 'Şahveli Mah. Değirmen Sk. Murat Paşa Vakfı Otopark No:5/J, Şahinbey / Gaziantep',
  district: 'Şahinbey / Gaziantep',
  hours: [
    { days: 'Pazartesi – Cumartesi', time: '09:30 – 20:30' },
    { days: 'Pazar', time: '11:00 – 18:00 (Randevulu)' },
  ],
  instagram: 'https://instagram.com/sevdaaguzellik',
  rating: '4.9',
  reviewCount: '380+',
  experienceYears: '12+',
};

export const SERVICES: ServiceDetail[] = [
  {
    id: 'lazer-epilasyon',
    slug: '/lazer-epilasyon',
    shortTitle: 'UMEX Plus Alexandrite Hibrit Lazer',
    seoTitle: 'UMEX Plus Alexandrite Hibrit Lazer Epilasyon | Sevda Güzellik Salonu',
    seoDescription:
      'Gaziantep Şahinbey Sevda Güzellik Salonu’nda soğuk hava üflemeli UMEX Plus Alexandrite Hibrit lazer epilasyon. Kıl ve cilt tipinize özel analiz, tek kişilik steril süitler ve ücretsiz ön görüşme.',
    badge: 'UMEX Plus • Soğuk Hava Üflemeli',
    heroTitle: 'UMEX Plus Alexandrite Hibrit ile Konforlu Pürüzsüzlük',
    heroSubtitle:
      'Soğuk hava üflemeli başlık teknolojisine sahip UMEX Plus Alexandrite Hibrit sistemi ile cilt yüzeyini serin tutarak dört mevsim güvenli, hızlı ve yüksek konforlu lazer epilasyon protokolleri.',
    image: '/images/lazer-epilasyon.jpg',
    imageAlt: 'Sevda Güzellik Salonu UMEX Plus Alexandrite Hibrit lazer epilasyon uygulama odası',
    highlights: [
      'UMEX Plus Hibrit Teknoloji',
      'Soğuk Hava Üflemeli Başlık',
      'Tek Kişilik Steril Süit',
      'Ücretsiz Test Atışı',
    ],
    overviewTitle: 'Neden Sevda Güzellik Salonu’nda UMEX Plus Alexandrite Hibrit?',
    overviewText:
      'Lazer epilasyonda kalıcı ve sağlıklı sonuçlar, doğru dalga boyu ve güçlü soğutma sistemiyle elde edilir. Salonumuzda kullandığımız soğuk hava üflemeli UMEX Plus Alexandrite Hibrit teknolojisi, jel gerektirmeyen konforlu atış yapısı ve her kıl tipine uyum sağlayan enerjisiyle ilk ziyaret öncesi ücretsiz analiz eşliğinde uygulanır.',
    benefits: [
      {
        title: 'Soğuk Hava Üflemeli Başlık Konforu',
        detail:
          'Atış esnasında cilde kesintisiz soğuk hava üfleyerek ısı hissini ve hassasiyeti minimuma indirir.',
      },
      {
        title: 'Alexandrite Hibrit Dalga Boyu',
        detail:
          'Kalın ve koyu kıllardan ince ve açık renkli tüylere kadar farklı kıl yapılarına yüksek etki sağlayan hibrit sistem.',
      },
      {
        title: 'Hijyenik ve Jel Gerektirmeyen Uygulama',
        detail:
          'Temassız / hijyenik başlık yapısı ve her seans öncesi tek kullanımlık koruyucu örtülerle üst düzey hijyen.',
      },
      {
        title: 'Seans Takip & Kontrol Seansı',
        detail:
          'Düzenli aralık takibi ve ihtiyaç halinde uygulanan kontrol rötuşları ile istikrarlı ilerleme sağlanır.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Cilt & Kıl Analizi',
        description:
          'Uzman estetisyenimiz cilt tonunuzu, kıl yapınızı ve hassasiyet bölgelerinizi değerlendirir; dilerseniz ücretsiz deneme atışı uygulanır.',
      },
      {
        step: '02',
        title: 'Kişisel Seans Planı',
        description:
          'Bölgeye göre 6 ila 8 seans aralığında ideal takvim ve seans öncesi hazırlık rehberi oluşturulur.',
      },
      {
        step: '03',
        title: 'Soğuk Hava Eşliğinde Uygulama',
        description:
          'UMEX Plus Alexandrite Hibrit başlık ve güçlü soğuk hava üfleme sistemiyle hızlı, konforlu tarama gerçekleştirilir.',
      },
      {
        step: '04',
        title: 'Seans Sonrası Bakım',
        description:
          'Yatıştırıcı nemlendirici bakım uygulanır ve güneş koruma/bakım önerileri paylaşılır.',
      },
    ],
    packages: [
      {
        name: 'Bölgesel Başlangıç Paketi',
        duration: '6 Seans • Tek Bölge',
        priceNote: 'Ön Görüşmede Özel Fiyat',
        features: [
          'Koltuk altı, bıyık veya bikini bölgesi seçenekleri',
          'Ücretsiz cilt analizi ve test atışı',
          'Seans sonrası yatıştırıcı bakım',
        ],
      },
      {
        name: 'Komple Vücut Konfor Paketi',
        duration: '8 Seans • 3 Ana Bölge + Koltuk Altı',
        priceNote: 'En Çok Tercih Edilen Paket',
        highlighted: true,
        features: [
          'Tüm bacak + genital + koltuk altı kapsamı',
          'Kişiye özel tek kullanımlık başlık hijyeni',
          'Taksitli ve peşin ödeme avantajları',
          'Düzenli seans hatırlatma asistanı',
        ],
      },
      {
        name: 'Tam Vücut VIP Süit Paketi',
        duration: '8 Seans + 2 Kontrol Seansı',
        priceNote: 'Kapsamlı Bakım Planı',
        features: [
          'Yüz hariç tüm vücut bölgeleri',
          'Öncelikli randevu saati seçimi',
          'Seans aralarında nem bariyeri bakımı',
        ],
      },
    ],
    faqs: [
      {
        question: 'UMEX Plus Alexandrite Hibrit lazer yaz aylarında yapılabilir mi?',
        answer:
          'Evet. Soğuk hava üflemeli başlık teknolojisi ve hibrit dalga boyu ayarı sayesinde yoğun güneş yanığı olmadığı sürece dört mevsim güvenle uygulanabilir. Uygulama öncesi ve sonrası yüksek faktörlü güneş koruyucu kullanımı önerilir.',
      },
      {
        question: 'Ortalama kaç seans gerekir ve sonuçlar kalıcı mıdır?',
        answer:
          'Kıl rengi, yoğunluğu ve hormonal yapıya bağlı olarak genellikle 6–8 seans sonunda tüylerde belirgin ve uzun süreli azalma gözlemlenir. Her bireyin biyolojik yanıtı farklı olduğu için ilk görüşmede size özel öngörü paylaşılır.',
      },
      {
        question: 'Seans öncesinde nasıl hazırlanmalıyım?',
        answer:
          'Randevudan 24 saat önce uygulama bölgesindeki tüylerin jilet ile kısaltılması gerekir. Ağda, cımbız veya epilatör gibi kökten alan yöntemler seans öncesi kullanılmamalıdır.',
      },
    ],
    ctaText: 'Lazer Epilasyon İçin Ücretsiz Analiz Al',
  },
  {
    id: 'cilt-bakimi',
    slug: '/cilt-bakimi',
    shortTitle: 'Medikal & Hydrafacial Cilt Bakımı',
    seoTitle: 'Medikal Cilt Bakımı & Hydrafacial | Sevda Güzellik Salonu',
    seoDescription:
      'Derinlemesine gözenek temizliği, hydrafacial nem terapisi, leke ve akne karşıtı protokoller ile cildinize ışıltılı ve sağlıklı bir denge kazandırın.',
    badge: 'Dermokozmetik Protokoller',
    heroTitle: 'Işıltısını Geri Kazanan, Dengeli Bir Cilt',
    heroSubtitle:
      'Hydrafacial vakum teknolojisi ve profesyonel dermokozmetik aktiflerle gözenekleri arındıran, nem bariyerini onaran kişiye özel medikal cilt bakımı seansları.',
    image: '/images/cilt-bakimi.jpg',
    imageAlt: 'Sevda Güzellik Salonu medikal cilt bakımı ve nem terapisi',
    highlights: [
      '6 Aşamalı Derin Bakım',
      'Acısız Vakum Arındırma',
      'Cilt Tipine Özel Serumlar',
      'Anında Canlı Görünüm',
    ],
    overviewTitle: 'Cildinizin Gerçek İhtiyacına Göre Planlanan Bakım',
    overviewText:
      'Her cilt aynı değildir; yağ dengesi, hassasiyet düzeyi ve nem kapasitesi mevsime göre dahi değişir. Sevda Güzellik Salonu’nda standart tek tip bakımlar yerine, cilt analizi sonrası cildinizin o günkü ihtiyacına göre özelleştirilen aktif içerikli protokoller uygulanır.',
    benefits: [
      {
        title: 'Vakumlu Gözenek Temizliği',
        detail:
          'Cildi tahriş eden sıkma işlemlerini en aza indirerek siyah nokta ve sebum birikimini nazikçe arındırır.',
      },
      {
        title: 'Hyaluronik Asit & Peptid Yüklemesi',
        detail:
          'Cilt bariyerini derinlemesine nemlendirir, ince çizgi görünümünün yumuşamasına destek olur.',
      },
      {
        title: 'Leke & Ton Eşitsizliği Protokolü',
        detail:
          'Nazik enzimatik peeling ve C vitamini kompleksleri ile daha aydınlık ve homojen bir cilt tonu hedefler.',
      },
      {
        title: 'LED Fototerapi Desteği',
        detail:
          'Bakım sonunda uygulanan LED ışık terapisi cildi yatıştırır ve kolajen sentezini destekler.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Cilt Analizi & Arındırma',
        description:
          'Cilt tipi ve bariyer durumu analiz edilir; pH dengeli temizleyici ile makyaj ve yüzey kirleri arındırılır.',
      },
      {
        step: '02',
        title: 'Enzimatik Yumuşatma',
        description: 'Buhar veya oksijen spreyi ile gözenekler tahriş edilmeden nazikçe açılır.',
      },
      {
        step: '03',
        title: 'Hydrafacial / Aktif Bakım',
        description:
          'Vakum başlığı ve yüksek frekans / ultrason desteği ile gözenekler temizlenip vitamin serumları iletilir.',
      },
      {
        step: '04',
        title: 'Maske & LED Terapi',
        description:
          'Yatıştırıcı kolajen maske, lenfatik yüz masajı ve güneş koruyucu ile seans tamamlanır.',
      },
    ],
    packages: [
      {
        name: 'Signature Hydrafacial Bakım',
        duration: '60 Dakika • Tek Seans',
        priceNote: 'İlk Ziyaret Avantajlı',
        features: [
          '6 aşamalı vakumlu temizlik ve nem yüklemesi',
          'Hyaluronik asit + antioksidan serum kokteyli',
          'LED fototerapi ve yüz masajı',
        ],
      },
      {
        name: 'Glass Skin 4 Seanslık Kür',
        duration: '4 Seans • Ayda 1 Bakım',
        priceNote: 'Mevsimlik Yenilenme',
        highlighted: true,
        features: [
          'Her seansta cildin güncel ihtiyacına göre serum seçimi',
          'Ölü deriden arındırıcı nazik peeling',
          'Ev devam ürünü danışmanlığı',
        ],
      },
      {
        name: 'Leke & Akne Dengeleme Programı',
        duration: '6 Seans • Uzman Takibi',
        priceNote: 'Kişiye Özel Plan',
        features: [
          'Sebum dengeleyici veya aydınlatıcı aktif protokoller',
          'Yüksek frekans antibakteriyel destek',
          'Düzenli gelişim fotoğraf takibi',
        ],
      },
    ],
    faqs: [
      {
        question: 'Medikal cilt bakımı sonrası yüzümde kızarıklık kalır mı?',
        answer:
          'Uygulamalarımız cildi travmatize etmeden çalışacak şekilde tasarlanır. Hassas ciltlerde ilk 1–2 saat hafif pembeleşme görülebilir ancak aynı gün sosyal hayatınıza rahatlıkla devam edebilirsiniz.',
      },
      {
        question: 'Hangi sıklıkla cilt bakımı yaptırmalıyım?',
        answer:
          'Cildin hücresel yenilenme döngüsü yaklaşık 28 gündür. Sağlıklı cilt dengesini korumak için ayda 1 kez düzenli profesyonel bakım önerilir.',
      },
      {
        question: 'Hamilelik döneminde cilt bakımı yapılabilir mi?',
        answer:
          'Evet, hamilelik ve emzirme dönemine özel olarak salisilik asit veya retinol içermeyen, tamamen güvenli nem ve oksijen bazlı bakım protokollerimiz mevcuttur.',
      },
    ],
    ctaText: 'Cilt Analizi & Bakım Randevusu Al',
  },
  {
    id: 'bolgesel-incelme',
    slug: '/bolgesel-incelme',
    shortTitle: 'Bölgesel İncelme (EMS · G9 · Hobraz · Çatlak)',
    seoTitle: 'Bölgesel İncelme, EMS, G9, Hobraz & Çatlak Bakımı | Sevda Güzellik',
    seoDescription:
      'Gaziantep Sevda Güzellik Salonu’nda EMS kas aktivasyonu, G9 derin titreşim, Hobraz şekillendirme ve çatlak uygulamaları ile sıkılaşma ve bölgesel incelme.',
    badge: 'EMS • G9 • Hobraz • Çatlak Bakımı',
    heroTitle: 'EMS, G9 ve Hobraz ile Hedefe Yönelik Şekillenme',
    heroSubtitle:
      'Kas sıkılaşması sağlayan EMS, derin doku masajı sunan G9, bölgesel toparlanmaya destek olan Hobraz ve cilt dokusunu yenileyen çatlak uygulamalarıyla kişiye özel vücut protokolleri.',
    image: '/images/bolgesel-incelme.jpg',
    imageAlt: 'Sevda Güzellik Salonu EMS G9 Hobraz bölgesel incelme ve çatlak bakımı süiti',
    highlights: [
      'EMS Kas Aktivasyonu',
      'G9 Derin Doku Masajı',
      'Hobraz Şekillendirme',
      'Çatlak Uygulamaları',
    ],
    overviewTitle: 'Teknolojileri Hedefinize Göre Birleştiren Vücut Programları',
    overviewText:
      'Bölgesel incelme, sıkılaşma ve çatlak görünümünü hafifletme süreçleri; her vücudun ihtiyacına göre ayrı planlanmalıdır. Salonumuzda karın, basen, bacak ve kol bölgelerine yönelik EMS, G9, Hobraz ve çatlak onarım uygulamaları ölçümlü takip eşliğinde kişiye özel programlanır.',
    benefits: [
      {
        title: 'EMS ile Kas Tonusu & Sıkılaşma',
        detail:
          'Elektromanyetik kas uyarımı sayesinde karın, kalça ve bacak kaslarını yoğun biçimde çalıştırarak sıkılaşmayı destekler.',
      },
      {
        title: 'G9 Titreşimli Doku Terapisi',
        detail:
          'Selülit görünümüne yol açan sertleşmiş dokuyu yumuşatır, dolaşımı hızlandırır ve pürüzsüzlüğü artırır.',
      },
      {
        title: 'Hobraz Bölgesel Şekillendirme',
        detail:
          'İnatçı bölgesel fazlalıkların toparlanmasına ve vücut hatlarının belirginleşmesine yardımcı olur.',
      },
      {
        title: 'Çatlak Uygulamaları',
        detail:
          'Kilo değişimi veya doğum sonrası oluşan cilt çatlaklarının görünümünü hafifletmeye yönelik yenileyici bakım protokolleri.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Vücut & Hedef Analizi',
        description:
          'Bölgesel doku yapısı, cilt elastikiyeti ve çatlak durumu incelenerek EMS, G9 veya Hobraz kombinasyonu planlanır.',
      },
      {
        step: '02',
        title: 'Doku Hazırlığı',
        description:
          'Uygulama bölgesine uygun aktif serum veya bakım yağı ile cilt hazırlanır.',
      },
      {
        step: '03',
        title: 'Kombine Cihaz Uygulaması',
        description:
          'Programınıza göre EMS, G9, Hobraz veya çatlak yenileme uygulaması gerçekleştirilir.',
      },
      {
        step: '04',
        title: 'Ölçüm & Bakım Takibi',
        description:
          'Düzenli aralıklarla mezura ölçümü yapılır ve seans yoğunluğu gelişiminize göre güncellenir.',
      },
    ],
    packages: [
      {
        name: 'G9 & Hobraz Toparlanma Paketi',
        duration: '8 Seans • Bölgesel Odak',
        priceNote: 'Selülit & Şekillenme',
        features: [
          'G9 derin doku masajı + Hobraz kombinasyonu',
          'Basen, bacak veya karın bölgesi seçimi',
          'Başlangıç ve bitiş mezura ölçümü',
        ],
      },
      {
        name: 'EMS + G9 + Hobraz Kombine Program',
        duration: '12 Seans • 3 Teknolojili Plan',
        priceNote: 'En Kapsamlı Program',
        highlighted: true,
        features: [
          'Kas sıkılaşması (EMS) ve bölgesel şekillendirme (G9 + Hobraz)',
          'Kişiye özel haftalık seans takibi',
          'Sıkılaştırıcı bakım desteği dahil',
        ],
      },
      {
        name: 'Çatlak Uygulamaları Programı',
        duration: '6–8 Seans • Doku Yenileme',
        priceNote: 'Kişiye Özel Plan',
        features: [
          'Kırmızı ve beyaz çatlak görünümüne özel protokol',
          'Kolajen sentezini destekleyen aktif bakım',
          'Seanslar arası ev bakım önerileri',
        ],
      },
    ],
    faqs: [
      {
        question: 'EMS, G9 ve Hobraz uygulamaları birlikte yapılabilir mi?',
        answer:
          'Evet. Birçok danışanımızda yağ dokusu toparlanmasını destekleyen G9 ve Hobraz uygulamalarını, kas sıkılaşması sağlayan EMS ile kombine ederek daha dengeli sonuçlar alıyoruz.',
      },
      {
        question: 'Çatlak uygulamaları ne kadar sürede etki gösterir?',
        answer:
          'Çatlağın rengi, derinliği ve süresine bağlı olarak genellikle 3–4. seanstan itibaren cilt dokusunda pürüzsüzleşme ve ton bütünlüğü gözlemlenmeye başlar.',
      },
      {
        question: 'Uygulamalar ağrılı mıdır?',
        answer:
          'Hayır. Cihaz şiddeti sizin konfor eşiğinize göre kademeli ayarlanır; seanslar günlük yaşantınızı etkilemez.',
      },
    ],
    ctaText: 'Ücretsiz Vücut Analizi Randevusu Al',
  },
  {
    id: 'kalici-makyaj',
    slug: '/kalici-makyaj',
    shortTitle: 'Microblading, Dudak Renklendirme & Dövme Silme',
    seoTitle: 'Microblading Kıl Tekniği Kaş, Dudak Renklendirme & Dövme Silme | Sevda Güzellik',
    seoDescription:
      'Altın oran yüz ölçümüyle doğal Microblading kıl tekniği kaş, dudak renklendirme ve güvenli dövme silme uygulamaları.',
    badge: 'Microblading • Dudak • Dövme Silme',
    heroTitle: 'Microblading Kıl Tekniği ile Doğal Yüz İfadesi',
    heroSubtitle:
      'Kendi kaş kıllarınızdan ayırt edilemeyen ince çizimlerle Microblading kıl tekniği kaş, canlı tonlarda dudak renklendirme ve istenmeyen pigmentler için profesyonel dövme silme uygulamaları.',
    image: '/images/microblading-1.jpg',
    imageAlt: 'Sevda Güzellik Salonu gerçek Microblading kıl tekniği kaş uygulaması',
    gallery: [
      {
        src: '/images/microblading-1.jpg',
        alt: 'Microblading kıl tekniği kaş uygulama örneği 1',
        caption: 'Microblading Kıl Tekniği • Doğal Kaş Formu',
      },
      {
        src: '/images/microblading-2.jpg',
        alt: 'Microblading kıl tekniği kaş uygulama örneği 2',
        caption: 'Microblading Kıl Tekniği • Kıl Yönü Uyumu',
      },
    ],
    highlights: [
      'Microblading Kıl Tekniği Kaş',
      'Dudak Renklendirme',
      'Profesyonel Dövme Silme',
      'Altın Oran Ön Çizim',
    ],
    overviewTitle: 'Yüzünüze Özgün, Gerçek Kıl Dokusunda Microblading & Kalıcı Makyaj',
    overviewText:
      'Kalıcı makyajda doğallık; doğru kıl yönü, altın oran ölçümü ve cilt alt tonuyla uyumlu organik pigment seçimiyle başlar. Salonumuzda gerçekleştirdiğimiz Microblading kıl tekniği kaş ve dudak renklendirme işlemlerinde ön çizim onayınız olmadan işleme başlanmaz. Eski veya hatalı uygulamalar için de kontrollü dövme silme seansları sunuyoruz.',
    benefits: [
      {
        title: 'Microblading Kıl Tekniği Kaş',
        detail:
          'Boşlukları dolduran, kalın ve yapay blok görünümünden uzak, tek tek doğal kıl efektli kaş tasarımı.',
      },
      {
        title: 'Dudak Renklendirme',
        detail:
          'Solgun veya sınırları belirsiz dudaklara kendi doğal tonunuzda canlılık ve simetri kazandıran pigmentasyon.',
      },
      {
        title: 'Dövme Silme Uygulaması',
        detail:
          'İstenmeyen vücut dövmeleri veya eski hatalı kalıcı makyaj pigmentlerinin kontrollü seanslarla açılması.',
      },
      {
        title: 'Steril Tek Kullanımlık Kartuş',
        detail:
          'Her danışan için açılmamış steril iğne/blade ve renk dönüşümü yapmayan sertifikalı pigmentler kullanılır.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Yüz Analizi & Ön Çizim',
        description:
          'Yüz simetriniz dikkate alınarak kaş veya dudak formu kalemle tasarlanır; onayınız alınır.',
      },
      {
        step: '02',
        title: 'Pigment Tonu Seçimi',
        description:
          'Saç, göz ve cilt alt tonunuza en uygun doğal pigment karışımı hazırlanır.',
      },
      {
        step: '03',
        title: 'Hassas Mikro Uygulama',
        description:
          'Lokal yatıştırıcı destekle tek tek kıl çizimi, dudak renklendirme veya dövme silme işlemi uygulanır.',
      },
      {
        step: '04',
        title: '4. Hafta Rötuş Kontrolü',
        description:
          'İyileşme tamamlandığında pigment tutulumunu mükemmelleştiren kontrol rötuşunuz gerçekleştirilir.',
      },
    ],
    packages: [
      {
        name: 'Microblading Kıl Tekniği Kaş',
        duration: '90 Dakika + Rötuş Dahil',
        priceNote: 'Doğal Kıl Dokusu',
        highlighted: true,
        features: [
          'Altın oran kaş ölçümü ve ön çizim onayı',
          'Doğal kıl yönünde tek tek çizim',
          '4 hafta sonra kontrol rötuşu dahil',
        ],
      },
      {
        name: 'Dudak Renklendirme',
        duration: '120 Dakika + Rötuş Dahil',
        priceNote: 'Taze & Canlı İfade',
        features: [
          'Asimetri dengeleme ve canlı renk tonu',
          'İyileşme bakım kremi hediyesi',
          'Rötuş seansı dahil',
        ],
      },
      {
        name: 'Dövme Silme Seansları',
        duration: 'Seanslık / Paket',
        priceNote: 'Bölgeye Göre Analiz',
        features: [
          'Vücut dövmesi ve eski kaş pigmenti silme',
          'Cilt yapısını koruyan kontrollü aralıklar',
          'Ücretsiz ön değerlendirme',
        ],
      },
    ],
    faqs: [
      {
        question: 'Microblading kıl tekniği kaş ne kadar süre kalıcıdır?',
        answer:
          'Cilt tipi ve bakım rutinine bağlı olarak ortalama 12–18 ay boyunca doğal görünümünü korur.',
      },
      {
        question: 'Dövme silme kaç seans sürer?',
        answer:
          'Dövmenin boya yoğunluğuna, derinliğine ve rengine göre değişir. Ön görüşmede dövmeniz incelenerek tahmini seans aralığı paylaşılır.',
      },
      {
        question: 'İşlem sonrası hemen sosyal hayata dönebilir miyim?',
        answer:
          'Evet. İlk birkaç gün renk hedeflenenden bir miktar daha koyu görünebilir; 1 hafta içinde tamamen doğal tonuna oturur.',
      },
    ],
    ctaText: 'Microblading & Kalıcı Makyaj Randevusu Al',
  },
  {
    id: 'protez-tirnak',
    slug: '/protez-tirnak',
    shortTitle: 'Protez Tırnak & El-Ayak Bakımı',
    seoTitle: 'Protez Tırnak, Kalıcı Oje & El-Ayak Bakımı | Sevda Güzellik Salonu',
    seoDescription:
      'Gaziantep Sevda Güzellik Salonu’nda otoklav sterilizasyonlu protez tırnak, kalıcı oje ve profesyonel el & ayak bakımı uygulamaları.',
    badge: 'Protez Tırnak • El & Ayak Bakımı',
    heroTitle: 'Kusursuz Formda Protez Tırnak ve El-Ayak Bakımı',
    heroSubtitle:
      'Her işlem sonrası medikal otoklavda sterilize edilen ekipmanlarla; ince yapılı doğal protez tırnak, parlaklığını haftalarca koruyan kalıcı oje ve derinlemesine el & ayak bakımı.',
    image: '/images/protez-tirnak.jpg',
    imageAlt: 'Sevda Güzellik Salonu gerçek protez tırnak ve kalıcı oje uygulaması',
    highlights: [
      'Otoklav Steril Ekipman',
      'İnce & Doğal Protez Tırnak',
      'El & Ayak Bakımı',
      '3–4 Hafta Kalıcı Parlaklık',
    ],
    overviewTitle: 'Estetik Form Kadar Tırnak ve Cilt Sağlığını da Koruyoruz',
    overviewText:
      'Stüdyomuzda tırnak plağını inceltmeyen özenli kuru manikür ve pedikür teknikleri, tırnak yapısını koruyan kaliteli jeller ve cildi yumuşatan el & ayak bakım ritüelleri uygulanır. Tüm metal ekipmanlar her misafirimiz için özel steril poşette yanınızda açılır.',
    benefits: [
      {
        title: 'Hastane Standartlarında Sterilizasyon',
        detail:
          'Tüm manikür ve pedikür pensleri ultrasonik temizlik sonrası otoklavda sterilize edilip tek kullanımlık poşetlerde saklanır.',
      },
      {
        title: 'Doğal ve Dayanıklı Protez Tırnak',
        detail:
          'Kalın ve kaba durmayan, kırılmaya dirençli, ince ve estetik formda jel/akrigel protez tırnak uygulamaları.',
      },
      {
        title: 'Kapsamlı El & Ayak Bakımı',
        detail:
          'Tırnak eti temizliği, topuk ve nasır bakımı, peeling ve nemlendirici masajla baştan sona yenilenmiş eller ve ayaklar.',
      },
      {
        title: 'Zengin Kalıcı Oje Renk Kartelası',
        detail:
          'Klasik kırmızı ve nude tonlardan sezonun modern renklerine ve minimalist nail art dokunuşlarına kadar geniş seçenek.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Hijyen & Tırnak Analizi',
        description:
          'Steril poşetiniz yanınızda açılır; tırnak yatağınız ve istediğiniz tırnak formu belirlenir.',
      },
      {
        step: '02',
        title: 'Kuru Manikür / Hazırlık',
        description:
          'Kütiküller tahriş edilmeden temizlenir ve doğal tırnağı koruyan güçlendirici baz hazırlanır.',
      },
      {
        step: '03',
        title: 'Şekillendirme & Tırnak Bakımı',
        description:
          'Seçtiğiniz formda protez tırnak, kalıcı oje ve özenli el/ayak tırnak bakımı uygulanır.',
      },
      {
        step: '04',
        title: 'Besleyici El & Ayak Bakımı',
        description:
          'Kütikül bakım yağı ve yoğun nemlendirici el/ayak kremi ile işlem tamamlanır.',
      },
    ],
    packages: [
      {
        name: 'Kuru Manikür & Kalıcı Oje',
        duration: '60 Dakika',
        priceNote: '3 Hafta Parlaklık',
        features: [
          'Kombine kuru manikür & tırnak güçlendirici baz',
          '150+ renk seçeneği',
          'Otoklav steril ekipman garantisi',
        ],
      },
      {
        name: 'Jel Protez Tırnak & Tırnak Bakımı',
        duration: '90–110 Dakika',
        priceNote: 'En Çok Tercih Edilen',
        highlighted: true,
        features: [
          'Şablon ile kişiye özel form (Kare, Badem, Balerin)',
          'Kuru manikür ve tırnak bakımı dahil',
          'Kalıcı oje ve minimal nail art seçenekleri',
        ],
      },
      {
        name: 'Detaylı El & Ayak Bakımı',
        duration: '75 Dakika',
        priceNote: 'Komple Bakım',
        features: [
          'Medikal / kuru pedikür ve topuk bakımı',
          'Tırnak şekillendirme ve el bakımı',
          'Peeling ve besleyici nem maskesi',
        ],
      },
    ],
    faqs: [
      {
        question: 'Protez tırnak kendi tırnağıma zarar verir mi?',
        answer:
          'Doğru teknikle uygulanan ve çıkarma işlemi kazınmadan uzman tarafından yapılan protez tırnak uygulamaları doğal tırnağınıza zarar vermez.',
      },
      {
        question: 'Aletlerinizin hijyeninden nasıl emin olabilirim?',
        answer:
          'Tüm metal penslerimiz ve uçlarımız her işlem sonrasında yıkanıp dezenfekte edilir, otoklav cihazında sterilize edilir ve işlem başında tek kullanımlık poşeti yanınızda açılır.',
      },
      {
        question: 'Protez tırnak bakımı ne sıklıkla yapılmalıdır?',
        answer:
          'Tırnak uzama hızınıza bağlı olarak ortalama 3–4 haftada bir dolgu/tırnak bakımı randevusu önerilir.',
      },
    ],
    ctaText: 'Protez Tırnak & Bakım Randevusu Al',
  },
  {
    id: 'kirpik-ve-kas-tasarimi',
    slug: '/kirpik-ve-kas-tasarimi',
    shortTitle: 'Kirpik Lifting, İpek Kirpik & Kaş Laminasyonu',
    seoTitle: 'Kirpik Lifting, İpek Kirpik, Kaş Laminasyonu & Keratin Botox | Sevda Güzellik',
    seoDescription:
      'Gaziantep Sevda Güzellik Salonu’nda doğal kıvrımlı kirpik lifting, ipek kirpik, kaş laminasyonu ve besleyici keratin botox uygulamaları.',
    badge: 'Kirpik Lifting • İpek Kirpik • Keratin Botox',
    heroTitle: 'Maskarasız Çarpıcı Bakışlar ve Dolgun Kaşlar',
    heroSubtitle:
      'Kendi kirpiklerinizi dipten kıvırıp güçlendiren Kirpik Lifting & Keratin Botox, hacimli bakışlar için İpek Kirpik ve kaşları düzenli yukarı sabitleyen Kaş Laminasyonu uygulamaları.',
    image: '/images/ipek-kirpik-1.jpg',
    gallery: [
      {
        src: '/images/ipek-kirpik-1.jpg',
        alt: 'Sevda Güzellik Salonu ipek kirpik uygulama örneği 1',
        caption: 'İpek Kirpik • Doğal Kıvrım ve Hacim',
      },
      {
        src: '/images/ipek-kirpik-2.jpg',
        alt: 'Sevda Güzellik Salonu ipek kirpik uygulama örneği 2',
        caption: 'İpek Kirpik • Belirgin ve Uzun Bakışlar',
      },
    ],
    imageAlt: 'Sevda Güzellik Salonu gerçek kirpik lifting ve keratin botox uygulaması',
    highlights: [
      'Kirpik Lifting',
      'İpek Kirpik',
      'Kaş Laminasyonu',
      'Keratin Botox Besleme',
    ],
    overviewTitle: 'Kirpik ve Kaş Yapınızı Besleyerek Şekillendiriyoruz',
    overviewText:
      'Göz çevresi son derece hassas bir bölgedir. Kirpik lifting, ipek kirpik ve kaş laminasyonu işlemlerimizde kıl köklerini yıpratmayan, keratin ve vitamin içerikli keratin botox formülleri kullanarak hem estetik hem de sağlıklı sonuçlar elde ediyoruz.',
    benefits: [
      {
        title: 'Kirpik Lifting + Keratin Botox',
        detail:
          'Doğal kirpiklerinizi kökten kaldırıp siyah pigment ve keratin botox ile besleyerek 6–8 hafta kıvrımlı görünüm sağlar.',
      },
      {
        title: 'İpek Kirpik Uygulaması',
        detail:
          'Göz şeklinize uygun uzunluk ve yoğunlukta, ağırlık yapmayan tek tek uygulama ile doğal veya dolgun bakışlar.',
      },
      {
        title: 'Kaş Laminasyonu',
        detail:
          'Aşağı yönlü veya dağınık kaş tellerini besleyici solüsyonlarla yukarı yönlü sabitleyerek dolgun ve düzenli bir çerçeve sunar.',
      },
      {
        title: 'Keratin Botox Bakımı',
        detail:
          'İşlem sonrası uygulanan keratin botox ile zayıflamış kirpik ve kaş tellerinin kalınlaşıp güçlenmesine destek olur.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Göz & Kaş Analizi',
        description:
          'Göz yapınız ve kirpik/kaş yoğunluğunuz incelenerek en uygun kıvrım veya yoğunluk seçilir.',
      },
      {
        step: '02',
        title: 'Hassas Arındırma',
        description:
          'Göz çevresi yağ ve makyaj kalıntılarından nazikçe arındırılarak işleme hazırlanır.',
      },
      {
        step: '03',
        title: 'Lifting / İpek Kirpik / Laminasyon',
        description:
          'Tercihinize göre kirpik lifting, ipek kirpik veya kaş laminasyonu işlemi özenle uygulanır.',
      },
      {
        step: '04',
        title: 'Keratin Botox Finali',
        description:
          'Vitamin ve keratin botox serumu ile teller beslenip mühürlenir.',
      },
    ],
    packages: [
      {
        name: 'Kirpik Lifting & Keratin Botox',
        duration: '60 Dakika',
        priceNote: '6–8 Hafta Kalıcılık',
        highlighted: true,
        features: [
          'Kökten kıvırma + siyah kirpik pigmentasyonu',
          'Keratin botox güçlendirici bakım dahil',
          'Maskarasız belirgin ve doğal görünüm',
        ],
      },
      {
        name: 'İpek Kirpik Tasarımı',
        duration: '90–120 Dakika',
        priceNote: 'Kişiye Özel Yoğunluk',
        features: [
          'Natural, 2D/3D veya Volume seçenekleri',
          'Hafif ve gözü yormayan ipek teller',
          'Göz yapısına göre özel haritalama',
        ],
      },
      {
        name: 'Kaş Laminasyonu + Keratin Botox',
        duration: '50 Dakika',
        priceNote: 'Dolgun Kaş Formu',
        features: [
          'Kaş laminasyonu ve şekillendirme',
          'Keratin botox ile kaş teli besleme',
          '4–6 hafta düzenli form',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kirpik lifting mi yoksa ipek kirpik mi yaptırmalıyım?',
        answer:
          'Kendi kirpiklerinizin doğal kıvrımını ve uzunluğunu ortaya çıkarmak istiyorsanız Kirpik Lifting + Keratin Botox idealdir. Daha uzun ve yoğun hacimli bir görünüm için İpek Kirpik tercih edebilirsiniz.',
      },
      {
        question: 'Keratin botox ne işe yarar?',
        answer:
          'Kirpik ve kaş tellerinin içine nüfuz eden keratin ve vitamin kompleksi sayesinde tellerin kurumasını önler, daha dolgun ve parlak görünmesini sağlar.',
      },
      {
        question: 'Kaş laminasyonu sonrası kaşlarım sertleşir mi?',
        answer:
          'Hayır. İşlem sonunda uyguladığımız keratin botox bakımı sayesinde kaşlarınız yumuşak kalır ancak gün boyu taranmış ve kalkık formunu korur.',
      },
    ],
    ctaText: 'Kirpik & Kaş Randevusu Al',
  },
];

export interface ReviewItem {
  name: string;
  service: string;
  quote: string;
  rating: number;
  date: string;
  source: 'google' | 'website';
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    name: 'Selin Y.',
    service: 'UMEX Plus Alexandrite Hibrit Lazer',
    quote:
      'Gaziantep’te denediğim en konforlu cihaz. Soğuk hava üflemeli UMEX Plus başlık sayesinde neredeyse hiç acı hissetmedim, 3. seanstan itibaren fark inanılmaz.',
    rating: 5,
    date: '1 hafta önce',
    source: 'google',
  },
  {
    name: 'Merve A.',
    service: 'Microblading Kıl Tekniği Kaş',
    quote:
      'Kaşlarımın yapay durmasından çok korkuyordum ama Sevda Hanım kıl yönüme göre o kadar doğal çizdi ki kendi kaşımdan ayırt edilmiyor. Emeğinize sağlık.',
    rating: 5,
    date: '2 hafta önce',
    source: 'google',
  },
  {
    name: 'Zeynep K.',
    service: 'Protez Tırnak & El-Ayak Bakımı',
    quote:
      'Hijyen benim için her şeyden önemli; bütün aletleri steril poşetten gözümün önünde açtılar. Protez tırnağım 4 hafta hiç kalkmadan tertemiz kaldı.',
    rating: 5,
    date: '1 ay önce',
    source: 'google',
  },
];

export const WEBSITE_REVIEWS: ReviewItem[] = [
  {
    name: 'Elif D.',
    service: 'Kirpik Lifting & Keratin Botox',
    quote:
      'Maskara sürmeyi bıraktım resmen! Kirpik lifting ve keratin botox sonrası kirpiklerim hem kıvrık hem de çok sağlıklı görünüyor.',
    rating: 5,
    date: 'Web Sitesi Danışan Görüşü',
    source: 'website',
  },
  {
    name: 'Büşra T.',
    service: 'EMS, G9 & Hobraz Bölgesel İncelme',
    quote:
      'Doğum sonrası karın ve basen bölgemdeki toparlanma için geldim. EMS ve Hobraz kombinasyonundan 6 seansta bile gözle görülür sıkılaşma aldım.',
    rating: 5,
    date: 'Web Sitesi Danışan Görüşü',
    source: 'website',
  },
  {
    name: 'Gamze Ö.',
    service: 'Dudak Renklendirme & Cilt Bakımı',
    quote:
      'Hem hydrafacial cilt bakımım hem de dudak renklendirme işlemim çok özenliydi. Salonun sakin ve güler yüzlü ortamı insanı gerçekten iyi hissettiriyor.',
    rating: 5,
    date: 'Web Sitesi Danışan Görüşü',
    source: 'website',
  },
];

export const TESTIMONIALS = GOOGLE_REVIEWS;

export const PRICING_CATEGORIES = [
  {
    category: 'UMEX Plus Alexandrite Hibrit Lazer',
    slug: '/lazer-epilasyon',
    items: [
      { name: 'Koltuk Altı / Bıyık / Bikini (6 Seans)', duration: '15 dk', price: 'Özel Paket' },
      { name: 'Tüm Bacak (6 Seans Paketi)', duration: '35 dk', price: 'Özel Paket' },
      { name: 'Komple Vücut Konfor Paketi (8 Seans)', duration: '60 dk', price: 'Kampanyalı' },
    ],
  },
  {
    category: 'Medikal & Hydrafacial Cilt Bakımı',
    slug: '/cilt-bakimi',
    items: [
      { name: 'Signature Hydrafacial (6 Aşama)', duration: '60 dk', price: 'İlk Ziyaret Avantajlı' },
      { name: 'Medikal Derin Gözenek & Akne Bakımı', duration: '65 dk', price: 'Tek / 4 Seans' },
      { name: 'Leke Aydınlatıcı & Anti-Aging Protokol', duration: '60 dk', price: '4–6 Seans Kür' },
    ],
  },
  {
    category: 'Bölgesel İncelme (EMS · G9 · Hobraz · Çatlak)',
    slug: '/bolgesel-incelme',
    items: [
      { name: 'EMS Kas Sıkılaşma Programı (8–12 Seans)', duration: '30 dk', price: 'Özel Paket' },
      { name: 'G9 & Hobraz Kombine Şekillendirme', duration: '45 dk', price: 'Kampanyalı' },
      { name: 'Çatlak Uygulamaları Doku Yenileme', duration: '45 dk', price: '6–8 Seans Kür' },
    ],
  },
  {
    category: 'Kalıcı Makyaj & Dövme Silme',
    slug: '/kalici-makyaj',
    items: [
      { name: 'Microblading Kıl Tekniği Kaş (Rötuş Dahil)', duration: '90 dk', price: 'Ön Görüşme' },
      { name: 'Dudak Renklendirme (Rötuş Dahil)', duration: '120 dk', price: 'Ön Görüşme' },
      { name: 'Profesyonel Dövme Silme', duration: '30–45 dk', price: 'Bölgeye Göre' },
    ],
  },
  {
    category: 'Protez Tırnak & El-Ayak Bakımı',
    slug: '/protez-tirnak',
    items: [
      { name: 'Protez Tırnak (Kuru Manikür Dahil)', duration: '100 dk', price: 'Standart' },
      { name: 'Kuru Manikür & Kalıcı Oje', duration: '60 dk', price: 'Standart' },
      { name: 'Detaylı El & Ayak Bakımı', duration: '75 dk', price: 'Standart' },
    ],
  },
  {
    category: 'Kirpik & Kaş Tasarımı',
    slug: '/kirpik-ve-kas-tasarimi',
    items: [
      { name: 'Kirpik Lifting + Keratin Botox', duration: '60 dk', price: 'Kombine Avantaj' },
      { name: 'İpek Kirpik Uygulaması', duration: '100 dk', price: 'Yoğunluğa Göre' },
      { name: 'Kaş Laminasyonu + Keratin Botox', duration: '50 dk', price: 'Kombine Avantaj' },
    ],
  },
];
