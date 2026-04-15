import React from 'react';

const RepoCard = ({ repoName, description, language, stars, children }) => {
    return (
        <div className="repo-card">
            <h3>{repoName}</h3>
            <p>{description}</p>
            <p><strong>Language:</strong> {language}</p>
            <p>⭐ Stars: {stars}</p>
            {children && <div className="repo-footer">{children}</div>}
        </div>
    );
};

export default RepoCard;