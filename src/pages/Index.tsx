import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import VideoSection from "@/components/VideoSection";
import { alanzokVideos, gamersVideos, commentaryVideos, trendingVideos } from "@/data/youtubers";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        
        <div className="container mx-auto px-6 py-12 space-y-16">
          <VideoSection 
            title="🎮 Novos vídeos do Alanzoka" 
            videos={alanzokVideos}
            channelColor="text-primary"
          />
          
          <VideoSection 
            title="🔥 Em Alta - YouTubers Brasileiros" 
            videos={trendingVideos}
            channelColor="text-accent"
          />
          
          <VideoSection 
            title="🎯 Gamers Brasileiros" 
            videos={gamersVideos}
            channelColor="text-primary"
          />
          
          <VideoSection 
            title="💬 Comentários e Análises" 
            videos={commentaryVideos}
            channelColor="text-muted-foreground"
          />
        </div>
      </main>
      
      <footer className="bg-card border-t border-border mt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              BIGAS FLIX
            </h3>
            <p className="text-muted-foreground mb-6">
              Sua plataforma favorita para descobrir os melhores vídeos de YouTubers brasileiros
            </p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <span>Sobre</span>
              <span>Contato</span>
              <span>Privacidade</span>
              <span>Termos</span>
            </div>
            <p className="text-xs text-muted-foreground mt-6">
              © 2024 Bigas Flix. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;