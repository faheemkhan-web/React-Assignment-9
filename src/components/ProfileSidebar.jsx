import React from 'react';

const ProfileSidebar = ({ followers, following, location, website }) => {
    return (
        <div className="profile-sidebar">
            <div className="sidebar-item">
                <strong>Followers:</strong> {followers}
            </div>
            <div className="sidebar-item">
                <strong>Following:</strong> {following}
            </div>
            <div className="sidebar-item">
                <strong>Location:</strong> {location}
            </div>
            <div className="sidebar-item">
                <strong>Website:</strong> <a href={website} target="_blank" rel="noopener noreferrer">{website}</a>
            </div>
        </div>
    );
};

export default ProfileSidebar;