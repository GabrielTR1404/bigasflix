import { Button } from "@/components/ui/button";
import { Play, Info } from "lucide-react";

const HeroSection = () => {
  const featuredVideo = {
    title: "ALANZOKA: OS MELHORES MOMENTOS DE 2024",
    description: "Uma compilação épica dos momentos mais engraçados e emocionantes do Alanzoka durante o ano de 2024. Prepare-se para rir muito!",
    thumbnail: "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    channel: "Alanzoka",
    duration: "15:42"
  };

  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
      
      {/* Hero content */}
      <div className="relative z-20 container mx-auto px-6">
        <div className="max-w-2xl">
          <div className="mb-4">
            <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
              EM DESTAQUE
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Os Melhores
            </span>
            <br />
            <span className="text-foreground">YouTubers Brasileiros</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Descubra os vídeos mais recentes e populares dos seus criadores de conteúdo favoritos. 
            Do Alanzoka aos maiores gamers do Brasil.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
            >
              <Play className="w-6 h-6 mr-3" />
              Assistir Agora
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-border hover:bg-card px-8 py-6 text-lg"
            >
              <Info className="w-6 h-6 mr-3" />
              Mais Informações
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-32 w-24 h-24 bg-accent/10 rounded-full blur-lg"></div>
    </section>
  );
};

export default HeroSection;