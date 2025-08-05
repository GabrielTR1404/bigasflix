import VideoCard from "./VideoCard";
import { ChevronRight } from "lucide-react";

interface Video {
  title: string;
  channel: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadTime: string;
  videoUrl: string;
}

interface VideoSectionProps {
  title: string;
  videos: Video[];
  channelColor?: string;
}

const VideoSection = ({ title, videos, channelColor = "text-primary" }: VideoSectionProps) => {
  return (
    <section className="mb-12 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-2xl font-bold ${channelColor}`}>
          {title}
        </h2>
        <button className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
          Ver todos
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {videos.map((video, index) => (
          <div key={index} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <VideoCard {...video} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default VideoSection;