import React from 'react';
import { Link } from 'react-router-dom';
import { BiHome, BiLeaf } from 'react-icons/bi';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-wrapper">
      <div className="container">
        <div className="notfound-code">404</div>
        <h1 className="h2 fw-bold mb-3 text-dark">Oops! Page Not Found</h1>
        <p className="fs-5 text-muted mb-4 max-w-md mx-auto">
          The sprouted nutrition page you are looking for might have been moved or does not exist.
        </p>
        <Link to="/" className="btn btn-verdeva-primary fs-6 px-4 py-3">
          <BiHome className="fs-5" /> Return To Home Page
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
