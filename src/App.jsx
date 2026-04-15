import React from 'react';
import ProfileHeader from './components/ProfileHeader';
import ProfileSidebar from './components/ProfileSidebar';
import RepositoryList from './components/RepositoryList';
import './App.css';

function App() {
  const profileData = {
    profileImage: 'https://avatars.githubusercontent.com/u/1024025?v=4', // Linus Torvalds avatar
    name: 'Linus Torvalds',
    username: 'torvalds',
    bio: 'Creator of Linux and Git'
  };

  const sidebarData = {
    followers: '200k',
    following: '0',
    location: 'Finland',
    website: 'https://linuxfoundation.org'
  };

  const repositories = [
    {
      name: 'linux',
      description: 'Linux kernel source tree',
      language: 'C',
      stars: '150k',
      children: 'Open Source Project'
    },
    {
      name: 'git',
      description: 'Git Source Code Mirror',
      language: 'C',
      stars: '45k',
      children: 'Version Control System'
    },
    {
      name: 'subsurface',
      description: 'Scuba dive logbook',
      language: 'C++',
      stars: '2.5k',
      children: 'Diving Application'
    },
    {
      name: 'util-linux',
      description: 'Collection of Linux utilities',
      language: 'C',
      stars: '1.8k',
      children: 'System Utilities'
    },
    {
      name: 'gitk',
      description: 'Git repository browser',
      language: 'Tcl',
      stars: '1.2k',
      children: 'Git GUI Tool'
    }
  ];

  return (
    <div className="app">
      <ProfileHeader
        profileImage={profileData.profileImage}
        name={profileData.name}
        username={profileData.username}
        bio={profileData.bio}
      />
      <div className="main-content">
        <ProfileSidebar
          followers={sidebarData.followers}
          following={sidebarData.following}
          location={sidebarData.location}
          website={sidebarData.website}
        />
        <RepositoryList repositories={repositories} />
      </div>
    </div>
  );
}

export default App;
