import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Users, 
  MessageSquare, 
  ScrollText, 
  Image as ImageIcon, 
  Mail, 
  Menu, 
  X, 
  ChevronRight,
  Star,
  Activity,
  Shield,
  Zap,
  Globe,
  Copy,
  Check,
  ExternalLink,
  Play
} from 'lucide-react';
import axios from 'axios';

// API Konfigürasyonu - Kendi sunucu bilgilerini buraya gir
const CONFIG = {
  fivemServerIp: '127.0.0.1:30120', // FiveM sunucu IP ve port
  discordServerId: '1474396144145530982', // Discord Sunucu ID
  discordWidgetEnabled: true,
};

// FiveM Sunucu Durumu Hook
function useFiveMStatus() {
  const [status, setStatus] = useState({
    online: false,
    players: 0,
    maxPlayers: 0,
    serverName: 'Loading...',
    playersList: [] as { name: string; id: number }[]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        // Dynamic endpoint'ten sunucu bilgilerini çek
        const response = await axios.get(`http://${CONFIG.fivemServerIp}/dynamic.json`);
        const playersResponse = await axios.get(`http://${CONFIG.fivemServerIp}/players.json`);
        
        setStatus({
          online: true,
          players: response.data.clients || 0,
          maxPlayers: response.data.sv_maxclients || 128,
          serverName: response.data.hostname || 'QBCore Roleplay',
          playersList: playersResponse.data || []
        });
      } catch (error) {
        console.log('FiveM API error, using mock data');
        // Demo amaçlı mock data
        setStatus({
          online: true,
          players: 47,
          maxPlayers: 128,
          serverName: '🎮 QBCore Roleplay Turkey',
          playersList: [
            { name: 'Player1', id: 1 },
            { name: 'Player2', id: 2 },
            { name: 'Player3', id: 3 },
          ]
        });
      }
      setLoading(false);
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000); // 30 saniyede bir güncelle
    return () => clearInterval(interval);
  }, []);

  return { status, loading };
}

// Discord Widget Hook
function useDiscordWidget() {
  const [widget, setWidget] = useState({
    online: 0,
    members: [] as { username: string; avatar: string; status: string }[],
    channels: [] as { name: string; id: string }[]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWidget = async () => {
      try {
        const response = await axios.get(`https://discord.com/api/guilds/${CONFIG.discordServerId}/widget.json`);
        setWidget({
          online: response.data.presence_count || 0,
          members: response.data.members || [],
          channels: response.data.channels || []
        });
      } catch (error) {
        console.log('Discord API error, using mock data');
        // Demo amaçlı mock data
        setWidget({
          online: 234,
          members: [
            { username: 'AdminUser', avatar: '', status: 'online' },
            { username: 'Moderator', avatar: '', status: 'idle' },
            { username: 'Player123', avatar: '', status: 'dnd' },
          ],
          channels: [
            { name: '📢・duyurular', id: '1' },
            { name: '💬・genel-sohbet', id: '2' },
            { name: '🎮・oyun-odası', id: '3' },
          ]
        });
      }
      setLoading(false);
    };

    fetchWidget();
    const interval = setInterval(fetchWidget, 60000); // 1 dakikada bir güncelle
    return () => clearInterval(interval);
  }, []);

  return { widget, loading };
}

// Navbar Component
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Ana Sayfa', icon: Gamepad2 },
    { path: '/rules', label: 'Kurallar', icon: ScrollText },
    { path: '/gallery', label: 'Galeri', icon: ImageIcon },
    { path: '/apply', label: 'Başvuru', icon: Users },
    { path: '/contact', label: 'İletişim', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Gamepad2 className="w-8 h-8 text-purple-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              QBCore RP
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2
                  ${location.pathname === link.path 
                    ? 'bg-purple-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Discord Button */}
          <a
            href="https://discord.gg/yourinvite"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center space-x-2 px-4 py-2 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-lg font-medium transition-all duration-200"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Discord</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-gray-800"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${location.pathname === link.path 
                    ? 'bg-purple-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                  }`}
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}
            <a
              href="https://discord.gg/yourinvite"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-3 mt-2 bg-[#5865F2] text-white rounded-lg font-medium"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Discord Sunucusu</span>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

// Server Status Card
function ServerStatusCard() {
  const { status, loading } = useFiveMStatus();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`connect ${CONFIG.fivemServerIp}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-700 rounded w-3/4"></div>
          <div className="h-8 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${status.online ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
          <span className="text-gray-300 font-medium">Sunucu Durumu</span>
        </div>
        <Activity className="w-5 h-5 text-purple-400" />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-2xl font-bold text-white">{status.serverName}</p>
          <p className="text-sm text-gray-400 mt-1">
            {status.online ? '🟢 Çevrimiçi' : '🔴 Çevrimdışı'}
          </p>
        </div>

        <div className="bg-gray-900/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Oyuncular</span>
            <span className="text-white font-bold">{status.players} / {status.maxPlayers}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(status.players / status.maxPlayers) * 100}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-all duration-200"
        >
          {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          <span>{copied ? 'Kopyalandı!' : `connect ${CONFIG.fivemServerIp}`}</span>
        </button>
      </div>
    </div>
  );
}

// Discord Widget Card
function DiscordWidgetCard() {
  const { widget, loading } = useDiscordWidget();

  if (loading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-700 rounded w-3/4"></div>
          <div className="h-8 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#5865F2]/20 to-[#404EED]/20 backdrop-blur-sm rounded-2xl p-6 border border-[#5865F2]/30 hover:border-[#5865F2]/60 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-gray-300 font-medium">Discord</span>
        </div>
        <MessageSquare className="w-5 h-5 text-[#5865F2]" />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-3xl font-bold text-white">{widget.online}</p>
          <p className="text-sm text-gray-400">Aktif Üye</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-gray-500 uppercase font-semibold">Aktif Kanallar</p>
          {widget.channels.slice(0, 3).map((channel) => (
            <div key={channel.id} className="flex items-center space-x-2 text-sm text-gray-300">
              <span className="text-gray-500">#</span>
              <span>{channel.name}</span>
            </div>
          ))}
        </div>

        <a
          href="https://discord.gg/yourinvite"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center space-x-2 py-3 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl font-medium transition-all duration-200"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Sunucuya Katıl</span>
        </a>
      </div>
    </div>
  );
}

// Home Page
function HomePage() {
  const features = [
    {
      icon: Shield,
      title: 'Güvenli Ortam',
      description: 'Anti-cheat sistemleri ve aktif moderasyon ile adil oyun deneyimi',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Zap,
      title: 'Yüksek Performans',
      description: 'Optimize edilmiş scriptler ile düşük ping ve yüksek FPS',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Users,
      title: 'Aktif Topluluk',
      description: '7/24 aktif oyuncular ve dostane bir topluluk',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Globe,
      title: 'Özgün İçerik',
      description: 'Özel scriptler, araçlar ve sistemler ile benzersiz deneyim',
      color: 'from-blue-500 to-cyan-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-900 to-pink-900/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent">
                QBCore Roleplay
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Türkiye'nin en gelişmiş FiveM roleplay sunucusuna hoş geldiniz. 
              Gerçekçi ekonomi, özel scriptler ve aktif topluluğumuzla unutulmaz bir deneyim yaşayın.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`fivem://connect/${CONFIG.fivemServerIp}`}
                className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105"
              >
                <Play className="w-5 h-5" />
                <span>Sunucuya Bağlan</span>
              </a>
              <a
                href="https://discord.gg/yourinvite"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-8 py-4 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl font-bold text-lg transition-all duration-200"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Discord'a Katıl</span>
              </a>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <ServerStatusCard />
            <DiscordWidgetCard />
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
            Nasıl Başlayabilirsiniz?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Discord\'a Katıl',
                description: 'Sunucumuzun Discord kanalına katılarak topluluğumuzun bir parçası olun.',
                icon: MessageSquare
              },
              {
                step: '2',
                title: 'Kuralları Oku',
                description: 'Fair play için kurallarımızı dikkatlice okuyun ve anlayın.',
                icon: ScrollText
              },
              {
                step: '3',
                title: 'Başvuru Yap',
                description: 'Whitelist başvurusunu doldurun ve onay bekleyin.',
                icon: Users
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white">
                    {item.step}
                  </div>
                  <item.icon className="w-8 h-8 mx-auto mb-4 text-purple-400" />
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Rules Page
function RulesPage() {
  const rules = [
    {
      category: 'Genel Kurallar',
      icon: Shield,
      items: [
        'Tüm oyuncular 16 yaş ve üzeri olmalıdır.',
        'Türkçe iletişim zorunludur. (RP dışı sohbetlerde)',
        'Hile, exploit veya üçüncü parti yazılım kullanımı yasaktır.',
        'Moderatörlerin kararlarına saygı gösterilmelidir.',
        'Sunucu performansı için gereksiz lag oluşturacak davranışlar yasaktır.'
      ]
    },
    {
      category: 'Roleplay Kuralları',
      icon: Gamepad2,
      items: [
        'PowerGaming (PG) yasaktır. Karakterinizin yapamayacağı şeyleri yapmayın.',
        'MetaGaming (MG) yasaktır. OOC bilgileri IC kullanmayın.',
        'FearRP (Korku RP) uygulanmalıdır. Silah karşısında mantıklı davranın.',
        'New Life Rule (NLR) geçerlidir. Öldükten sonra önceki hayatınızı hatırlamayın.',
        'Combat Logging (CL) yasaktır. Savaş sırasında sunucudan ayrılmayın.'
      ]
    },
    {
      category: 'Ekonomi Kuralları',
      icon: Star,
      items: [
        'Gerçek para ile oyun içi para/alım satımı yasaktır.',
        'Farm/Grind amaçlı karakter kullanımı yasaktır.',
        'Ekonomiyi bozacak şekilde para biriktirme yasaktır.',
        'İş yerlerinde aktif rol yapma zorunludur.'
      ]
    },
    {
      category: 'Ses & Sohbet Kuralları',
      icon: MessageSquare,
      items: [
        'Ses bozucu, rahatsız edici sesler yasaktır.',
        'Siyaset, din ve tartışmalı konular konuşulmaz.',
        'Küfür ve hakaret içeren konuşmalar yasaktır.',
        'Mikrofon kalitesi kabul edilebilir seviyede olmalıdır.'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sunucu Kuralları
          </h1>
          <p className="text-gray-400 text-lg">
            Fair play ve eğlenceli bir ortam için kurallarımızı dikkatlice okuyun.
          </p>
        </div>

        <div className="space-y-8">
          {rules.map((section, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{section.category}</h2>
              </div>
              <ul className="space-y-3">
                {section.items.map((rule, ruleIndex) => (
                  <li key={ruleIndex} className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold">
                      {ruleIndex + 1}
                    </span>
                    <span className="text-gray-300">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 border border-purple-500/30 text-center">
          <h3 className="text-xl font-bold text-white mb-4">Kuralları kabul ediyor musunuz?</h3>
          <p className="text-gray-400 mb-6">
            Başvuru yapmadan önce kuralları tam olarak anladığınızdan emin olun.
          </p>
          <Link
            to="/apply"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-bold transition-all duration-200"
          >
            <span>Başvuru Yap</span>
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// Gallery Page
function GalleryPage() {
  const images = [
    { src: 'https://picsum.photos/800/600?random=1', title: 'Los Santos Sokakları', category: 'Şehir' },
    { src: 'https://picsum.photos/800/600?random=2', title: 'Polis Departmanı', category: 'Meslekler' },
    { src: 'https://picsum.photos/800/600?random=3', title: 'Araç Galerisi', category: 'Araçlar' },
    { src: 'https://picsum.photos/800/600?random=4', title: 'Hastane RP', category: 'Meslekler' },
    { src: 'https://picsum.photos/800/600?random=5', title: 'Gece Hayatı', category: 'Şehir' },
    { src: 'https://picsum.photos/800/600?random=6', title: 'Yarış Pisti', category: 'Etkinlikler' },
    { src: 'https://picsum.photos/800/600?random=7', title: 'Plaj Bölgesi', category: 'Şehir' },
    { src: 'https://picsum.photos/800/600?random=8', title: 'Çete Savaşları', category: 'Etkinlikler' },
    { src: 'https://picsum.photos/800/600?random=9', title: 'İş Yerleri', category: 'Meslekler' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const categories = ['Tümü', 'Şehir', 'Meslekler', 'Araçlar', 'Etkinlikler'];

  const filteredImages = selectedCategory === 'Tümü' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Galeri
          </h1>
          <p className="text-gray-400 text-lg">
            Sunucumuzdan en iyi anlar
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200
                ${selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gray-800 border border-gray-700 hover:border-purple-500/50 transition-all duration-300"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-xs text-purple-400 font-medium uppercase">{image.category}</span>
                  <h3 className="text-xl font-bold text-white">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Application Page
function ApplyPage() {
  const [formData, setFormData] = useState({
    discordId: '',
    discordUsername: '',
    age: '',
    playTime: '',
    experience: '',
    whyUs: '',
    rules: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Burada form verilerini backend'e gönderebilirsiniz
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Başvurunuz Alındı!</h1>
          <p className="text-gray-400 mb-8">
            Başvurunuz incelendikten sonra Discord üzerinden size dönüş yapılacaktır.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold transition-all duration-200"
          >
            Yeni Başvuru
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Whitelist Başvurusu
          </h1>
          <p className="text-gray-400 text-lg">
            Sunucumuza katılmak için başvuru formunu doldurun
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Discord ID
              </label>
              <input
                type="text"
                required
                value={formData.discordId}
                onChange={(e) => setFormData({ ...formData, discordId: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="123456789012345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Discord Kullanıcı Adı
              </label>
              <input
                type="text"
                required
                value={formData.discordUsername}
                onChange={(e) => setFormData({ ...formData, discordUsername: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="kullanici#1234"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Yaş
              </label>
              <input
                type="number"
                required
                min="16"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="18"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Günlük Oyun Süresi (Saat)
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.playTime}
                onChange={(e) => setFormData({ ...formData, playTime: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="4"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              FiveM/Roleplay Deneyiminiz
            </label>
            <textarea
              required
              rows={3}
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              placeholder="Daha önce hangi sunucularda oynadınız? Ne kadar süredir RP yapıyorsunuz?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Neden Bizim Sunucumuz?
            </label>
            <textarea
              required
              rows={4}
              value={formData.whyUs}
              onChange={(e) => setFormData({ ...formData, whyUs: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              placeholder="Neden bizim sunucumuzu seçtiniz? Bize kendinizden bahsedin..."
            />
          </div>

          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              required
              checked={formData.rules}
              onChange={(e) => setFormData({ ...formData, rules: e.target.checked })}
              className="mt-1 w-5 h-5 rounded border-gray-700 bg-gray-900 text-purple-600 focus:ring-purple-500"
            />
            <label className="text-sm text-gray-400">
              <Link to="/rules" className="text-purple-400 hover:text-purple-300 underline">
                Sunucu kurallarını
              </Link>
              {' '}okudum ve kabul ediyorum.
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-bold text-lg transition-all duration-200"
          >
            Başvuruyu Gönder
          </button>
        </form>
      </div>
    </div>
  );
}

// Contact Page
function ContactPage() {
  const contactMethods = [
    {
      icon: MessageSquare,
      title: 'Discord',
      description: 'En hızlı iletişim kanalı',
      value: '@Yetkili',
      color: 'from-[#5865F2] to-[#4752C4]'
    },
    {
      icon: Mail,
      title: 'E-posta',
      description: 'Resmi başvurular için',
      value: 'info@qbcore-tr.com',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Gamepad2,
      title: 'FiveM Sunucu',
      description: 'Oyun içi destek',
      value: CONFIG.fivemServerIp,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            İletişim
          </h1>
          <p className="text-gray-400 text-lg">
            Sorularınız için bizimle iletişime geçin
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 text-center hover:border-purple-500/50 transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center`}>
                <method.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{method.description}</p>
              <p className="text-purple-400 font-medium">{method.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Sıkça Sorulan Sorular
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'Sunucuya nasıl bağlanabilirim?',
                a: 'FiveM uygulamasını indirin, "Direct Connect" seçeneğine tıklayın ve sunucu IP adresini girin: ' + CONFIG.fivemServerIp
              },
              {
                q: 'Whitelist nedir?',
                a: 'Whitelist, sunucumuza katılmak için başvuru yapmanız ve onay almanız gerektiği anlamına gelir. Bu sayede kaliteli bir RP ortamı sağlıyoruz.'
              },
              {
                q: 'Başvurum ne zaman sonuçlanır?',
                a: 'Başvurular genellikle 24-48 saat içinde incelenir. Sonuç Discord üzerinden size bildirilir.'
              },
              {
                q: 'Sunucu ücretli mi?',
                a: 'Hayır, sunucumuz tamamen ücretsizdir. Bağışlar sadece sunucu masraflarını karşılamak için kabul edilmektedir.'
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-700 pb-6 last:border-0">
                <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Gamepad2 className="w-8 h-8 text-purple-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                QBCore Roleplay
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Türkiye'nin en gelişmiş FiveM roleplay sunucusu. 
              Kaliteli RP deneyimi için doğru adrestesiniz.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Ana Sayfa</Link></li>
              <li><Link to="/rules" className="text-gray-400 hover:text-white transition-colors">Kurallar</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-white transition-colors">Galeri</Link></li>
              <li><Link to="/apply" className="text-gray-400 hover:text-white transition-colors">Başvuru</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Topluluk</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://discord.gg/yourinvite" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Discord</span>
                </a>
              </li>
              <li>
                <a href={`fivem://connect/${CONFIG.fivemServerIp}`} className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2">
                  <Gamepad2 className="w-4 h-4" />
                  <span>FiveM</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; 2025 QBCore Roleplay. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rules" element={<RulesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/apply" element={<ApplyPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
