import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import logo from '../../assets/images/Logo.png';

export function BrandLogo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`} aria-label="E-Connect home">
      <img src={logo} alt="" className="h-8 w-auto" />
      <span className="text-lg font-semibold text-gray-900">E-Connect</span>
    </Link>
  );
}

BrandLogo.propTypes = { className: PropTypes.string };
