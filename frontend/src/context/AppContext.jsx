import { createContext, useState, useContext } from 'react';
import { users as initialUsers } from '../data/users';
import { posts as initialPosts } from '../data/posts';
import { clubs as initialClubs } from '../data/clubs';
import { events as initialEvents } from '../data/events';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [selectedCampus, setSelectedCampus] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState(initialPosts);
  const [users, setUsers] = useState(initialUsers);
  const [clubs, setClubs] = useState(initialClubs);
  const [events, setEvents] = useState(initialEvents);
  const [joinedClubs, setJoinedClubs] = useState(['gfg', 'gdg']); // Default joined clubs
  const [attendingEvents, setAttendingEvents] = useState(['ev-hack-25']); // Default attending events
  const [completedQuests, setCompletedQuests] = useState(['q1']); // Default completed quests
  const [auraScore, setAuraScore] = useState(1250);

  const addPost = (post) => {
    setPosts([post, ...posts]);
    setAuraScore(prev => prev + 50); // Reward for posting
  };

  const likePost = (postId, userId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const likes = post.likes.includes(userId)
          ? post.likes.filter(id => id !== userId)
          : [...post.likes, userId];
        return { ...post, likes };
      }
      return post;
    }));
  };

  const addComment = (postId, comment) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, comments: [...post.comments, comment] };
      }
      return post;
    }));
    setAuraScore(prev => prev + 10); // Reward for commenting
  };

  const joinClub = (clubId) => {
    if (!joinedClubs.includes(clubId)) {
      setJoinedClubs([...joinedClubs, clubId]);
      setAuraScore(prev => prev + 100); // Reward for joining club
      return true;
    }
    return false;
  };

  const leaveClub = (clubId) => {
    setJoinedClubs(joinedClubs.filter(id => id !== clubId));
  };

  const attendEvent = (eventId) => {
    if (!attendingEvents.includes(eventId)) {
      setAttendingEvents([...attendingEvents, eventId]);
      setAuraScore(prev => prev + 75); // Reward for attending event
      return true;
    }
    return false;
  };

  const unattendEvent = (eventId) => {
    setAttendingEvents(attendingEvents.filter(id => id !== eventId));
  };

  const completeQuest = (questId, points) => {
    if (!completedQuests.includes(questId)) {
      setCompletedQuests([...completedQuests, questId]);
      setAuraScore(prev => prev + points);
      return true;
    }
    return false;
  };

  const value = {
    selectedCampus,
    setSelectedCampus,
    currentUser,
    setCurrentUser,
    posts,
    addPost,
    likePost,
    addComment,
    users,
    clubs,
    events,
    joinedClubs,
    joinClub,
    leaveClub,
    attendingEvents,
    attendEvent,
    unattendEvent,
    completedQuests,
    completeQuest,
    auraScore,
    setAuraScore
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
