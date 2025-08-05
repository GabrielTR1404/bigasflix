import { Button } from "@/components/ui/button";
import { Search, Play } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              BIGAS FLIX
            </h1>
            <nav className="hidden md:flex space-x-6">
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Início
              </Button>
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Alanzoka
              </Button>
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Gamers
              </Button>
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Comentários
              </Button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar vídeos..."
                className="bg-card border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Play className="w-4 h-4 mr-2" />
              Assistir
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;