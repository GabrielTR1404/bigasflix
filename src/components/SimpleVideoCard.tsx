import { Card } from "@/components/ui/card";
import { Play, Clock, Eye } from "lucide-react";

interface VideoCardProps {
  title: string;
  channel: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadTime: string;
  videoUrl: string;
}

const SimpleVideoCard = ({ title, channel, thumbnail, duration, views, uploadTime, videoUrl }: VideoCardProps) => {
  const handleVideoClick = () => {
    window.open(videoUrl, '_blank');
  };

  return (
    <Card 
      className="bg-card hover:bg-secondary cursor-pointer transition-all duration-200 overflow-hidden border border-border"
      onClick={handleVideoClick}
    >
      <div className="relative">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-40 object-cover"
        />
        <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-200 flex items-center justify-center group">
          <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="absolute bottom-2 right-2 bg-black/90 text-white text-xs px-2 py-1 rounded">
          {duration}
        </div>
      </div>
      
      <div className="p-3">
        <h3 className="font-medium text-foreground mb-2 text-sm line-clamp-2">
          {title}
        </h3>
        
        <p className="text-primary text-xs mb-2">
          {channel}
        </p>
        
        <div className="flex items-center text-xs text-muted-foreground space-x-3">
          <div className="flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>{views}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{uploadTime}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SimpleVideoCard;