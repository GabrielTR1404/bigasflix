import SimpleVideoCard from "@/components/SimpleVideoCard";
import { realVideos } from "@/data/youtubers";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Simple Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-primary">
            BIGAS FLIX
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            YouTubers Brasileiros
          </p>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Vídeos Recentes
          </h2>
          <p className="text-muted-foreground text-sm">
            Os melhores vídeos do Alanzoka, Cellbit e outros
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {realVideos.map((video, index) => (
            <SimpleVideoCard key={index} {...video} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;