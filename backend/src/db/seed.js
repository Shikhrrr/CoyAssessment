import { ProfileRepository } from '../repositories/profileRepository.js';

export const SEED_PROFILES = [
  { id: 'p-01', name: 'Aarav', age: 22, photo: 'https://i.pravatar.cc/500?img=11', bio: 'Building indie apps by day, hunting the best filter coffee by night.', location: 'IIT Bombay', interests: ['Coffee', 'Indie Tech', 'Running'], likedUser: false },
  { id: 'p-02', name: 'Meera', age: 21, photo: 'https://i.pravatar.cc/500?img=5', bio: 'Film photography, rainy walks, and way too many Spotify playlists.', location: 'Bengaluru', interests: ['Photography', 'Indie Music', 'Matcha'], likedUser: true },
  { id: 'p-03', name: 'Kabir', age: 24, photo: 'https://i.pravatar.cc/500?img=12', bio: 'Climbing rocks and cooking pasta from scratch.', location: 'Mumbai', interests: ['Bouldering', 'Cooking', 'Cinema'], likedUser: false },
  { id: 'p-04', name: 'Ananya', age: 22, photo: 'https://i.pravatar.cc/500?img=9', bio: 'Design student obsessed with typography and late-night momos.', location: 'NID Ahmedabad', interests: ['Design', 'Sketching', 'Street Food'], likedUser: true },
  { id: 'p-05', name: 'Rohan', age: 23, photo: 'https://i.pravatar.cc/500?img=13', bio: 'Always down for a spontaneous road trip or board game night.', location: 'Pune', interests: ['Road Trips', 'Board Games', 'Jazz'], likedUser: false },
  { id: 'p-06', name: 'Ishita', age: 21, photo: 'https://i.pravatar.cc/500?img=16', bio: 'Reading sci-fi novels and pretending I understand modern art.', location: 'Delhi University', interests: ['Sci-Fi', 'Museums', 'Podcasts'], likedUser: true },
  { id: 'p-07', name: 'Vivaan', age: 25, photo: 'https://i.pravatar.cc/500?img=14', bio: 'Product designer who still prefers paper notebooks.', location: 'Bengaluru', interests: ['UI/UX', 'Cycling', 'Espresso'], likedUser: false },
  { id: 'p-08', name: 'Tara', age: 22, photo: 'https://i.pravatar.cc/500?img=20', bio: 'Dog mom, amateur ceramicist, and sunset chaser.', location: 'Goa', interests: ['Ceramics', 'Dogs', 'Surfing'], likedUser: true },
  { id: 'p-09', name: 'Dev', age: 24, photo: 'https://i.pravatar.cc/500?img=15', bio: 'Half marathoner trying to justify eating dessert every day.', location: 'Hyderabad', interests: ['Running', 'Baking', 'Formula 1'], likedUser: false },
  { id: 'p-10', name: 'Sana', age: 23, photo: 'https://i.pravatar.cc/500?img=23', bio: 'Architecture grad who judges buildings on first dates.', location: 'Mumbai', interests: ['Architecture', 'Vinyl', 'Thrift'], likedUser: true },
  { id: 'p-11', name: 'Arjun', age: 22, photo: 'https://i.pravatar.cc/500?img=17', bio: 'Guitarist in a bedroom band nobody has heard yet.', location: 'BITS Pilani', interests: ['Guitar', 'Alt Rock', 'Tennis'], likedUser: false },
  { id: 'p-12', name: 'Naina', age: 21, photo: 'https://i.pravatar.cc/500?img=24', bio: 'Bookstore browser and iced-latte enthusiast.', location: 'Kolkata', interests: ['Literature', 'Cafes', 'Poetry'], likedUser: false },
  { id: 'p-13', name: 'Reyansh', age: 24, photo: 'https://i.pravatar.cc/500?img=18', bio: 'Data nerd by profession, stand-up comedy fan by choice.', location: 'Gurugram', interests: ['Comedy', 'Chess', 'Travel'], likedUser: true },
  { id: 'p-14', name: 'Kavya', age: 22, photo: 'https://i.pravatar.cc/500?img=25', bio: 'Looking for someone to split dumplings and playlists with.', location: 'Christ University', interests: ['Foodie', 'Dance', 'K-Dramas'], likedUser: false },
  { id: 'p-15', name: 'Siddharth', age: 25, photo: 'https://i.pravatar.cc/500?img=33', bio: 'Minimalist apartment, maximalist sneaker collection.', location: 'Mumbai', interests: ['Sneakers', 'Basketball', 'Hip-Hop'], likedUser: false },
  { id: 'p-16', name: 'Zoya', age: 23, photo: 'https://i.pravatar.cc/500?img=26', bio: 'Journalism grad who asks way too many curious questions.', location: 'New Delhi', interests: ['Writing', 'Documentaries', 'Chai'], likedUser: true },
  { id: 'p-17', name: 'Neel', age: 22, photo: 'https://i.pravatar.cc/500?img=51', bio: 'Stargazing, astrophotography, and midnight Maggi.', location: 'IIT Madras', interests: ['Astronomy', 'Camping', 'Physics'], likedUser: false },
  { id: 'p-18', name: 'Rhea', age: 21, photo: 'https://i.pravatar.cc/500?img=29', bio: 'Plant parent to 14 succulents and counting.', location: 'Pune', interests: ['Plants', 'Yoga', 'Indie Films'], likedUser: true },
  { id: 'p-19', name: 'Karan', age: 24, photo: 'https://i.pravatar.cc/500?img=52', bio: 'Can teach you how to make the crispiest dosa.', location: 'Chennai', interests: ['Cooking', 'Badminton', 'Cricket'], likedUser: false },
  { id: 'p-20', name: 'Diya', age: 22, photo: 'https://i.pravatar.cc/500?img=31', bio: 'Thrifting vintage jackets and collecting postcards.', location: 'Jaipur', interests: ['Fashion', 'Art', 'Travel'], likedUser: false },
  { id: 'p-21', name: 'Aditya', age: 23, photo: 'https://i.pravatar.cc/500?img=53', bio: 'Weekend hiker, weekday software engineer.', location: 'Bengaluru', interests: ['Trekking', 'Rust', 'Coffee'], likedUser: true },
  { id: 'p-22', name: 'Maya', age: 24, photo: 'https://i.pravatar.cc/500?img=32', bio: 'Learning French and failing gracefully at sourdough.', location: 'Mumbai', interests: ['Languages', 'Baking', 'Theater'], likedUser: false },
  { id: 'p-23', name: 'Pranav', age: 21, photo: 'https://i.pravatar.cc/500?img=54', bio: 'Always has a camera in my backpack.', location: 'Manipal', interests: ['Filmmaking', 'Skateboarding', 'Music'], likedUser: false },
  { id: 'p-24', name: 'Ira', age: 23, photo: 'https://i.pravatar.cc/500?img=36', bio: 'Museum dates > clubbing. Let us debate our top 5 movies.', location: 'New Delhi', interests: ['Cinema', 'History', 'Art'], likedUser: true },
  { id: 'p-25', name: 'Varun', age: 25, photo: 'https://i.pravatar.cc/500?img=55', bio: 'Triathlete-in-training who still naps on Sundays.', location: 'Hyderabad', interests: ['Swimming', 'Cycling', 'Podcasts'], likedUser: false },
  { id: 'p-26', name: 'Nisha', age: 22, photo: 'https://i.pravatar.cc/500?img=38', bio: 'Graphic novelist sketching strangers at coffee shops.', location: 'Bengaluru', interests: ['Illustration', 'Comics', 'Tea'], likedUser: false },
  { id: 'p-27', name: 'Harsh', age: 23, photo: 'https://i.pravatar.cc/500?img=57', bio: 'Quizbowl champion and trivia night regular.', location: 'IIT Delhi', interests: ['Trivia', 'Squash', 'Reading'], likedUser: false },
  { id: 'p-28', name: 'kiara', age: 21, photo: 'https://i.pravatar.cc/500?img=41', bio: 'Sunset walks at Marine Drive and spicy ramen.', location: 'Mumbai', interests: ['Ramen', 'Running', 'Pop Culture'], likedUser: true },
  { id: 'p-29', name: 'Omkar', age: 24, photo: 'https://i.pravatar.cc/500?img=58', bio: 'Building sustainable furniture and listening to Lo-Fi.', location: 'Pune', interests: ['Woodworking', 'Design', 'Cycling'], likedUser: false },
  { id: 'p-30', name: 'Pooja', age: 22, photo: 'https://i.pravatar.cc/500?img=44', bio: 'Classical dancer with a soft spot for indie pop.', location: 'Chennai', interests: ['Dance', 'Music', 'Photography'], likedUser: false },
  { id: 'p-31', name: 'Yash', age: 23, photo: 'https://i.pravatar.cc/500?img=59', bio: 'Always looking for the next great taco spot.', location: 'Bengaluru', interests: ['Food', 'Gaming', 'Volleyball'], likedUser: false },
  { id: 'p-32', name: 'Alisha', age: 24, photo: 'https://i.pravatar.cc/500?img=47', bio: 'Weekend potter, dog fosterer, and playlist curator.', location: 'Chandigarh', interests: ['Pottery', 'Dogs', 'Indie Rock'], likedUser: true },
];

// Seed database with initial profiles only when empty
export function seedProfiles(db) {
  const repo = new ProfileRepository(db);
  if (repo.count() === 0) {
    repo.insertMany(SEED_PROFILES);
  }
}
