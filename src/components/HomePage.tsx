import React, { useState } from 'react';
import { TutorCard } from './TutorCard';
import { Search, Filter, MapPin, DollarSign } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [location, setLocation] = useState('');

  const tutors = [
    {
      id: 1,
      name: "Dr. Srinivas Reddy",
      subjects: ["Mathematics", "Calculus", "Statistics"],
      rating: 4.9,
      reviewCount: 127,
      hourlyRate: 65,
      location: "Downtown, NY",
      availability: "Mon-Fri evenings",
      image: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      experience: "PhD Mathematics from IIT Delhi, 8+ years teaching"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      subjects: ["Physics", "Chemistry", "Engineering"],
      rating: 4.8,
      reviewCount: 89,
      hourlyRate: 55,
      location: "Brooklyn, NY",
      availability: "Flexible schedule",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      experience: "MS Physics from IIT Bombay, Former ISRO engineer"
    },
    {
      id: 3,
      name: "Priya Sharma",
      subjects: ["Computer Science", "Python", "Web Development"],
      rating: 4.9,
      reviewCount: 156,
      hourlyRate: 70,
      location: "Manhattan, NY",
      availability: "Weekends & evenings",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      experience: "Senior Software Engineer at Google, IIT Madras graduate"
    },
    {
      id: 4,
      name: "Arjun Patel",
      subjects: ["English", "Literature", "Writing"],
      rating: 4.7,
      reviewCount: 203,
      hourlyRate: 45,
      location: "Queens, NY",
      availability: "Afternoons & evenings",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      experience: "MA English Literature from JNU, Published author"
    },
    {
      id: 5,
      name: "Kavya Nair",
      subjects: ["Spanish", "French", "ESL"],
      rating: 4.8,
      reviewCount: 142,
      hourlyRate: 40,
      location: "Bronx, NY",
      availability: "Mornings & afternoons",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      experience: "Multilingual expert, 6 years experience",
      isRecommendedByFriend: true,
      recommendedBy: "Meera Gupta"
    },
    {
      id: 6,
      name: "Dr. Vikram Singh",
      subjects: ["Biology", "Chemistry", "Pre-Med"],
      rating: 4.9,
      reviewCount: 98,
      hourlyRate: 80,
      location: "Staten Island, NY",
      availability: "Weekends only",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
      experience: "MBBS from AIIMS Delhi, Practicing physician"
    }
  ];

  const subjects = [
    "All Subjects", "Mathematics", "Physics", "Chemistry", "Biology", 
    "Computer Science", "English", "Spanish", "French", "History"
  ];

  const handleContact = (tutorId: number) => {
    console.log('Contacting tutor:', tutorId);
    // Handle contact logic here
  };

  const filteredTutors = tutors.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tutor.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSubject = !selectedSubject || selectedSubject === 'All Subjects' ||
                          tutor.subjects.includes(selectedSubject);
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Find Your Perfect <span className="text-blue-600">Home Tutor</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with qualified, experienced tutors in your area. Get personalized learning support for every subject.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search tutors or subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            
            <div className="relative">
              <MapPin className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Price Range</option>
              <option value="0-30">$0 - $30/hour</option>
              <option value="30-50">$30 - $50/hour</option>
              <option value="50-70">$50 - $70/hour</option>
              <option value="70+">$70+/hour</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredTutors.length} of {tutors.length} tutors
          </p>
        </div>

        {/* Tutors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <TutorCard
              key={tutor.id}
              tutor={tutor}
              onContact={handleContact}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredTutors.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tutors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or browse all tutors</p>
          </div>
        )}
      </div>
    </div>
  );
};