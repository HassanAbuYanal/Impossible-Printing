import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const Home = () => {
  const [language, setLanguage] = useState('ar');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRTL = language === 'ar';

  const translations = {
    ar: {
      home: 'الرئيسية',
      services: 'خدماتنا',
      portfolio: 'معرض الأعمال',
      about: 'من نحن',
      contact: 'تواصل معنا',
      heroTitle: 'اطبع المستحيل',
      heroSubtitle: 'أخبرنا عن مشروعك وسنحوّله إلى واقع مبهر',
      sendOrder: 'أرسل طلبك عبر واتساب',
      whatsappBtn: 'واتساب',
      callBtn: 'اتصل بنا',
      addressBtn: 'العنوان',
      directContact: 'تواصل مباشرة عبر واتساب',
      orderForm: 'اطلب المستحيل',
      name: 'اسمك الكريم',
      phone: 'رقم الهاتف',
      serviceType: 'اختر الخدمة',
      projectDetails: 'وصف المشروع والتفاصيل...',
      aboutTitle: 'من نحن؟',
      aboutText: 'Impossible Printing ليست مجرد مطبعة — إنها شريكك الإبداعي الذي يبدأ معك من الفكرة الأولى وينتهي بتركيب لوحاتك الضخمة بأعلى جودة في السوق.',
      aboutText2: 'نمتلك أحدث ماكينات الطباعة العالمية من Mimaki و Phaeton، ونعمل بفريق من المصممين والفنيين المحترفين لتحول رؤيتك إلى واقع مبهر. من البروشورات الصغيرة إلى اللوحات الإعلانية العملاقة — نتحدى المعتاد ونطبع المستحيل.',
      projects: 'مشروع منجز',
      clients: 'عميل سعيد',
      experience: 'سنوات خبرة',
      quality: 'الالتزام بالجودة',
      portfolioTitle: 'معرض أعمالنا',
      servicesTitle: 'خدماتنا',
      digitalPrint: 'طباعة ديجيتال',
      offsetPrint: 'طباعة أوفست',
      banners: 'البانرات واللافتات',
      booksMagazines: 'الكتب والمجلات',
      graphicDesign: 'تصميم جرافيك',
      luxuryPackaging: 'تغليف فاخر',
      footerText: '© Impossible Printing 2026. جميع الحقوق محفوظة',
      address: 'الأردن - حي الرشيد، شارع ياجوز',
      brandingText: 'IMPOSSIBLE',
      brandingSubtext: 'نتحدى المعتاد، نطبع المستحيل',
    },
    en: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About',
      contact: 'Contact',
      heroTitle: 'Print the Impossible',
      heroSubtitle: 'Tell us about your project and we\'ll turn it into stunning reality',
      sendOrder: 'Send Order via WhatsApp',
      whatsappBtn: 'WhatsApp',
      callBtn: 'Call Us',
      addressBtn: 'Address',
      directContact: 'Contact Directly via WhatsApp',
      orderForm: 'Order the Impossible',
      name: 'Your Name',
      phone: 'Phone Number',
      serviceType: 'Select Service',
      projectDetails: 'Project description and details...',
      aboutTitle: 'About Us?',
      aboutText: 'Impossible Printing is not just a print shop — it\'s your creative partner that starts with you from the first idea and ends with installing your massive signage with the highest quality in the market.',
      aboutText2: 'We own the latest international printing machines from Mimaki and Phaeton, and work with a team of professional designers and technicians to turn your vision into stunning reality. From small brochures to giant billboards — we challenge the ordinary and print the impossible.',
      projects: 'Completed Projects',
      clients: 'Happy Clients',
      experience: 'Years of Experience',
      quality: 'Quality Commitment',
      portfolioTitle: 'Our Work Gallery',
      servicesTitle: 'Our Services',
      digitalPrint: 'Digital Printing',
      offsetPrint: 'Offset Printing',
      banners: 'Banners & Signs',
      booksMagazines: 'Books & Magazines',
      graphicDesign: 'Graphic Design',
      luxuryPackaging: 'Luxury Packaging',
      footerText: '© Impossible Printing 2026. All rights reserved',
      address: 'Jordan - Al Rashid, Yajoz Street',
      brandingText: 'IMPOSSIBLE',
      brandingSubtext: 'We challenge the ordinary, we print the impossible',
    }
  };

  const t = translations[language];

  const portfolioImages = [
    { url: 'https://images.unsplash.com/photo-1773525912476-213bff96b8a4', title: t.digitalPrint },
    { url: 'https://images.unsplash.com/photo-1773525912442-b11c83d11d0c', title: t.offsetPrint },
    { url: 'https://images.unsplash.com/photo-1581079289196-67865ea83118', title: t.graphicDesign },
    { url: 'https://images.unsplash.com/photo-1503694978374-8a2fa686963a', title: t.banners },
    { url: 'https://images.pexels.com/photos/1440504/pexels-photo-1440504.jpeg', title: t.booksMagazines },
    { url: 'https://images.pexels.com/photos/23534042/pexels-photo-23534042.jpeg', title: t.luxuryPackaging },
  ];

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const service = formData.get('service');
    const message = formData.get('message');
    
    const whatsappMessage = `الاسم: ${name}%0Aرقم الهاتف: ${phone}%0Aنوع الخدمة: ${service}%0Aتفاصيل المشروع: ${message}`;
    window.open(`https://wa.me/962797760562?text=${whatsappMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="fixed top-0 w-full bg-black shadow-lg z-50">
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Hamburger Menu */}
            <button
              className="text-white text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="/images/logo.jpg" 
                alt="Impossible Printing" 
                className="h-14 w-auto rounded-full"
              />
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mt-4 pb-4">
              <ul className="flex flex-col gap-3">
                {['home', 'services', 'portfolio', 'about', 'contact'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item}`}
                      className="text-white hover:text-[#FFD700] font-medium block text-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t[item]}
                    </a>
                  </li>
                ))}
                <li>
                  <Button
                    onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                    className="bg-[#FFD700] text-black hover:bg-white w-full"
                  >
                    {language === 'ar' ? 'EN' : 'عربي'}
                  </Button>
                </li>
              </ul>
            </div>
          )}
        </nav>
      </header>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/962797760562"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 ${isRTL ? 'left-6' : 'right-6'} bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50`}
      >
        <MessageCircle size={32} />
      </a>

      {/* Hero Section with Branding Card */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-black pt-20 pb-12 px-4">
        <div className="container mx-auto max-w-5xl">
          {/* Large Yellow Branding Card */}
          <Card className="bg-[#FFD700] border-none shadow-2xl mb-8 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <img 
                  src="/images/logo.jpg" 
                  alt="Impossible Logo" 
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-xl"
                />
                <div className="text-center md:text-right">
                  <h2 className="text-4xl md:text-6xl font-black text-black mb-2">
                    {t.brandingText}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-800 font-semibold">
                    {t.brandingSubtext}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hero Content */}
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl md:text-6xl font-black mb-4 text-[#FFD700]">
              {t.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Contact Buttons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Button
              onClick={() => window.open('https://wa.me/962797760562', '_blank')}
              className="bg-[#FFD700] hover:bg-white text-black font-bold py-8 text-lg rounded-2xl shadow-xl"
            >
              <MessageCircle className="ml-2" size={24} />
              {t.whatsappBtn}
              <div className="text-sm mt-1">0562 776 79 962+</div>
            </Button>

            <Button
              onClick={() => window.open('tel:+962797760562', '_blank')}
              className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-8 text-lg rounded-2xl shadow-xl"
            >
              <Phone className="ml-2" size={24} />
              {t.callBtn}
              <div className="text-sm mt-1">0562 776 79 962+</div>
            </Button>

            <Button
              onClick={() => window.open('https://maps.google.com/?q=الأردن حي الرشيد شارع ياجوز', '_blank')}
              className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-8 text-lg rounded-2xl shadow-xl"
            >
              <MapPin className="ml-2" size={24} />
              {t.addressBtn}
              <div className="text-sm mt-1">{t.address}</div>
            </Button>
          </div>

          {/* Large WhatsApp CTA */}
          <Button
            onClick={() => window.open('https://wa.me/962797760562?text=أريد طلب خدمة طباعة', '_blank')}
            className="w-full bg-[#25D366] hover:bg-[#20b358] text-white font-black py-8 text-xl rounded-2xl shadow-2xl"
          >
            <MessageCircle className="ml-3" size={28} />
            {t.directContact}
          </Button>
        </div>
      </section>

      {/* Order Form Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12 text-white">
            <span className="text-[#FFD700]">{language === 'ar' ? 'اطبع' : 'Print'}</span>{' '}
            <span className="text-white">{language === 'ar' ? 'المستحيل' : 'the Impossible'}</span>
          </h2>

          <Card className="bg-gray-800 border-2 border-[#FFD700] shadow-2xl">
            <CardContent className="p-8">
              <form onSubmit={handleOrderSubmit} className="space-y-6">
                <div>
                  <Input
                    name="name"
                    required
                    placeholder={t.name}
                    className="bg-gray-700 text-white border-gray-600 focus:border-[#FFD700] py-6 text-lg rounded-xl"
                  />
                </div>

                <div>
                  <Input
                    name="phone"
                    type="tel"
                    required
                    placeholder={t.phone}
                    className="bg-gray-700 text-white border-gray-600 focus:border-[#FFD700] py-6 text-lg rounded-xl"
                  />
                </div>

                <div>
                  <Select name="service" required>
                    <SelectTrigger className="bg-gray-700 text-white border-gray-600 focus:border-[#FFD700] py-6 text-lg rounded-xl">
                      <SelectValue placeholder={t.serviceType} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={t.digitalPrint}>{t.digitalPrint}</SelectItem>
                      <SelectItem value={t.offsetPrint}>{t.offsetPrint}</SelectItem>
                      <SelectItem value={t.banners}>{t.banners}</SelectItem>
                      <SelectItem value={t.booksMagazines}>{t.booksMagazines}</SelectItem>
                      <SelectItem value={t.graphicDesign}>{t.graphicDesign}</SelectItem>
                      <SelectItem value={t.luxuryPackaging}>{t.luxuryPackaging}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Textarea
                    name="message"
                    required
                    rows={5}
                    placeholder={t.projectDetails}
                    className="bg-gray-700 text-white border-gray-600 focus:border-[#FFD700] text-lg rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#FFD700] hover:bg-white text-black font-black py-7 text-xl rounded-xl shadow-2xl transform hover:scale-105 transition-all"
                >
                  <Send className="ml-3" size={24} />
                  {t.sendOrder}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-8">
            <span className="text-black">{language === 'ar' ? 'من' : 'About'}</span>{' '}
            <span className="text-[#FFD700]">{language === 'ar' ? 'نحن؟' : 'Us?'}</span>
          </h2>

          <div className="text-center mb-12 space-y-4">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {t.aboutText}
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {t.aboutText2}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-[#FFD700] hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">🏆</div>
                <div className="text-4xl font-black text-black mb-2">+500</div>
                <div className="text-base text-gray-700 font-semibold">{t.projects}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-[#FFD700] hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">👥</div>
                <div className="text-4xl font-black text-black mb-2">+200</div>
                <div className="text-base text-gray-700 font-semibold">{t.clients}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-[#FFD700] hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">🎯</div>
                <div className="text-4xl font-black text-black mb-2">%100</div>
                <div className="text-base text-gray-700 font-semibold">{t.quality}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-[#FFD700] hover:shadow-xl transition-all">
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">⏰</div>
                <div className="text-4xl font-black text-black mb-2">+10</div>
                <div className="text-base text-gray-700 font-semibold">{t.experience}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-black">
            {t.portfolioTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {portfolioImages.map((item, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl group cursor-pointer shadow-lg hover:shadow-2xl transition-all"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <img 
            src="/images/logo.jpg" 
            alt="Impossible Printing" 
            className="h-20 w-auto mx-auto mb-6 rounded-full"
          />
          <p className="text-[#FFD700] text-xl font-bold mb-4">IMPOSSIBLE PRINTING</p>
          <p className="text-gray-400 mb-6">{t.footerText}</p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-gray-300">
            <div className="flex items-center gap-2">
              <Phone size={20} className="text-[#FFD700]" />
              <span>+962 797 760 562</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={20} className="text-[#FFD700]" />
              <span>+962 791 873 061</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-[#FFD700]" />
              <span>{t.address}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
