import { Link } from 'react-router-dom';
import { Home, RotateCcw, Search } from 'lucide-react';
import Button from '../components/Button';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content fade-in">
        <div className="error-code" aria-hidden="true">404</div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary btn-lg">
            <Home size={20} aria-hidden="true" />
            Back to Home
          </Link>
          <Button variant="secondary" size="lg" onClick={() => window.history.back()}>
            <RotateCcw size={20} aria-hidden="true" />
            Go Back
          </Button>
        </div>
        <div className="not-found-help">
          <p>Or explore our popular pages:</p>
          <nav aria-label="Popular pages">
            <ul>
              <li><Link to="/menu">Our Menu</Link></li>
              <li><Link to="/about">About AMUTHAN'S HALL OF FLAVOUR</Link></li>
              <li><Link to="/reservation">Make a Reservation</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}