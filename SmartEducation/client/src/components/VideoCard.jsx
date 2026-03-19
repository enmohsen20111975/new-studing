import React from 'react';
import { useTranslation } from 'react-i18next';

function VideoCard({ video }) {
    const { t } = useTranslation();
    const { title, lesson_title, subject, grade, video_purpose, trainer_name, duration, youtube_id }
} video, {
    return(
      <div className = "bg-white rounded-xl shadow-card overflow-hidden hover:shadow-soft transition-all duration-300 cursor-pointer" >
            <Link to={`/lesson/${video.id}`} className="block">
            </div>
      </div>
    );
  },  </>
    <div className="aspect-video w-full relative mb-4">
        <div className="p-4">
            <p className="text-sm text-gray-600">
                {t('videos.noVideos')}</p>
        </div>
    </div>
    );
  }
}

export default VideoCard;
