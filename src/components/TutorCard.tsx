import React from 'react';
import { Star, MapPin, Clock, DollarSign, MessageCircle } from 'lucide-react';

interface TutorCardProps {
  tutor: {
    id: number;
    name: string;
    subjects: string[];
    rating: number;
    reviewCount: number;
    hourlyRate: number;
    location: string;
    availability: string;
    image: string;
    experience: string;
    isRecommendedByFriend?: boolean;
    recommendedBy?: string;
  };
  onContact: (tutorId: number) => void;
}

export const TutorCard: React.FC<TutorCardProps> = ({ tutor, onContact }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {tutor.isRecommendedByFriend && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 text-sm font-medium">
          👥 Recommended by {tutor.recommendedBy}
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <img
            src={tutor.image}
            alt={tutor.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{tutor.name}</h3>
            <div className="flex items-center space-x-1 mb-2">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-900">{tutor.rating}</span>
              <span className="text-sm text-gray-500">({tutor.reviewCount} reviews)</span>
            </div>
            <p className="text-sm text-gray-600">{tutor.experience}</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {tutor.subjects.map((subject, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <DollarSign className="h-4 w-4" />
            <span>${tutor.hourlyRate}/hour</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{tutor.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>{tutor.availability}</span>
          </div>
        </div>

        <button
          onClick={() => onContact(tutor.id)}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Contact Tutor</span>
        </button>
      </div>
    </div>
  );
};