import React, { useState } from 'react';
import { UserPlus, Users, Star, Send, CheckCircle, Mail, BookOpen, Award, X, Clock, DollarSign } from 'lucide-react';

export const FriendsPage: React.FC = () => {
  const [selectedFriend, setSelectedFriend] = useState<number | null>(null);
  const [recommendationSent, setRecommendationSent] = useState<number[]>([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteMessage, setInviteMessage] = useState('');

  const friends = [
    {
      id: 1,
      name: "Meera Gupta",
      email: "meera.gupta@email.com",
      subjects: ["Mathematics", "Physics", "Chemistry"],
      experience: "3 years teaching experience",
      education: "M.S. Mathematics, IIT Kanpur",
      hourlyRate: 45,
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      isAlreadyTutor: false,
      availability: "Evenings & Weekends",
      rating: 4.9,
      description: "Passionate about making complex math concepts easy to understand."
    },
    {
      id: 2,
      name: "Aditya Krishnan",
      email: "aditya.krishnan@email.com",
      subjects: ["Computer Science", "Programming", "Web Development"],
      experience: "5 years industry + 2 years teaching",
      education: "B.Tech Computer Science, IIT Hyderabad",
      hourlyRate: 60,
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      isAlreadyTutor: true,
      availability: "Flexible schedule",
      rating: 4.8,
      description: "Software engineer with expertise in modern web technologies."
    },
    {
      id: 3,
      name: "Ananya Iyer",
      email: "ananya.iyer@email.com",
      subjects: ["Spanish", "English Literature", "Writing"],
      experience: "4 years teaching experience",
      education: "M.A. Literature, Jawaharlal Nehru University",
      hourlyRate: 40,
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      isAlreadyTutor: false,
      availability: "Afternoons & Evenings",
      rating: 4.7,
      description: "Multilingual educator with passion for language education."
    },
    {
      id: 4,
      name: "Rohit Malhotra",
      email: "rohit.malhotra@email.com",
      subjects: ["Biology", "Chemistry", "Pre-Med Prep"],
      experience: "Medical student + 3 years tutoring",
      education: "MBBS Candidate, AIIMS New Delhi",
      hourlyRate: 55,
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      isAlreadyTutor: false,
      availability: "Weekends",
      rating: 4.9,
      description: "Medical student specializing in pre-med and science tutoring."
    }
  ];

  const handleRecommend = (friendId: number) => {
    setRecommendationSent([...recommendationSent, friendId]);
    setSelectedFriend(null);
  };

  const handleInvite = () => {
    // Handle invite logic here
    console.log('Inviting:', inviteEmail, inviteMessage);
    setShowInviteModal(false);
    setInviteEmail('');
    setInviteMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Recommend Friends</h1>
              <p className="text-gray-600">Help build our trusted tutor community by recommending qualified friends</p>
            </div>
            <button
              onClick={() => setShowInviteModal(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <UserPlus className="h-5 w-5" />
              <span>Invite Friend</span>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">24</p>
                <p className="text-sm text-gray-600">Friends in network</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">8</p>
                <p className="text-sm text-gray-600">Successful recommendations</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4.8</p>
                <p className="text-sm text-gray-600">Avg. friend rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Friends Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {friend.isAlreadyTutor && (
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 text-sm font-medium">
                  ✅ Already a tutor on platform
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <img
                    src={friend.image}
                    alt={friend.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{friend.name}</h3>
                    <div className="flex items-center space-x-1 mb-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-900">{friend.rating}</span>
                    </div>
                    <p className="text-sm text-gray-600">{friend.experience}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{friend.education}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{friend.description}</p>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {friend.subjects.map((subject, index) => (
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
                    <span>${friend.hourlyRate}/hour</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{friend.availability}</span>
                  </div>
                </div>

                {recommendationSent.includes(friend.id) ? (
                  <div className="w-full bg-green-100 text-green-700 px-4 py-3 rounded-lg font-medium flex items-center justify-center space-x-2">
                    <CheckCircle className="h-4 w-4" />
                    <span>Recommendation Sent</span>
                  </div>
                ) : friend.isAlreadyTutor ? (
                  <button
                    disabled
                    className="w-full bg-gray-100 text-gray-500 px-4 py-3 rounded-lg font-medium cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Already on Platform</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleRecommend(friend.id)}
                    className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Recommend as Tutor</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State for no friends */}
        {friends.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No friends to recommend yet</h3>
            <p className="text-gray-600 mb-6">Start by inviting friends who could be great tutors</p>
            <button
              onClick={() => setShowInviteModal(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Invite Your First Friend
            </button>
          </div>
        )}
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Invite Friend to Become Tutor</h3>
              <button
                onClick={() => setShowInviteModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Friend's Email
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="friend@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Personal Message (Optional)
                </label>
                <textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Hi! I think you'd be a great tutor on TutorFind..."
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowInviteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleInvite}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Mail className="h-4 w-4" />
                <span>Send Invite</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};