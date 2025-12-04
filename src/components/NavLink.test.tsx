import { describe, it, expect } from 'vitest';
import NavLink from './NavLink';

describe('NavLink Component', () => {
    it('renders correctly', () => {
        const { getByText } = render(<NavLink to="/home">Home</NavLink>);
        expect(getByText('Home')).toBeInTheDocument();
    });

    it('navigates to the correct route', () => {
        const { getByText } = render(<NavLink to="/about">About</NavLink>);
        expect(getByText('About').closest('a')).toHaveAttribute('href', '/about');
    });
});