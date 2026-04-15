import React from 'react';
import RepoCard from './RepoCard';

const RepositoryList = ({ repositories }) => {
    return (
        <div className="repository-list">
            {repositories.map((repo, index) => (
                <RepoCard
                    key={index}
                    repoName={repo.name}
                    description={repo.description}
                    language={repo.language}
                    stars={repo.stars}
                >
                    {repo.children}
                </RepoCard>
            ))}
        </div>
    );
};

export default RepositoryList;