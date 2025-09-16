import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) onSearch(searchTerm);
        setSearchTerm('');
    };

    return (
        <form onSubmit={handleSubmit} className="d-flex flex-grow-1 ms-2">
            <input
                type="text"
                placeholder="Enter city"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
            />
            <button className="btn btn-success ms-2" type="submit">Search</button>
        </form>
    );
};

export default SearchBar;
