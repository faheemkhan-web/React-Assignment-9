import React from 'react';

const ProfileHeader = ({ profileImage, name, username, bio }) => {
    return (
        <div className="profile-header">
            <img src={profileImage} alt={`${name}'s profile`} className="profile-image" />
            <h1>{name}</h1>
            <p className="username">@{username}</p>
            <p className="bio">{bio}</p>
        </div>
    );
};

export default ProfileHeader;