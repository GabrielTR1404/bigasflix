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

const VideoCard = ({ title, channel, thumbnail, duration, views, uploadTime, videoUrl }: VideoCardProps) => {
  const handleVideoClick = () => {
    window.open(videoUrl, '_blank');
  };

  return (
    <Card 
      className="group cursor-pointer bg-card hover:bg-card-hover transition-all duration-300 transform hover:scale-105 hover:shadow-lg overflow-hidden"
      onClick={handleVideoClick}
    >
      <div className="relative">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
          <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {duration}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 text-sm leading-5">
          {title}
        </h3>
        
        <div className="space-y-2">
          <p className="text-primary font-medium text-sm">
            {channel}
          </p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-3">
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
        </div>
      </div>
    </Card>
  );
};

export default VideoCard;