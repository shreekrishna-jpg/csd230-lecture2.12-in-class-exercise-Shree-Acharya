import { Link } from 'react-router';

import { useAuth } from './provider/AuthProvider';

function Navbar({
                    username,
                    onLogout
                }) {
    const { isAdmin } = useAuth();

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        fontWeight: 'bold'
    };

    return (
        <nav
            style={{
                padding: '1rem',
                backgroundColor: '#222',
                color: 'white',
                marginBottom: '20px',
                display: 'flex',
                justifyContent:
                    'space-between',
                alignItems: 'center',
                borderRadius: '8px'
            }}
        >
            <div
                style={{
                    display: 'flex',
                    gap: '20px'
                }}
            >
                <Link
                    to="/"
                    style={linkStyle}
                >
                    🏠 Home
                </Link>

                <Link
                    to="/inventory"
                    style={linkStyle}
                >
                    📚 View Inventory
                </Link>

                {isAdmin && (
                    <Link
                        to="/add"
                        style={{
                            ...linkStyle,
                            color: '#ffc107'
                        }}
                    >
                        ➕ Admin: Add New Book
                    </Link>
                )}
            </div>

            <div>
        <span
            style={{
                marginRight: '15px'
            }}
        >
          👤 {username}
        </span>

                <button
                    type="button"
                    onClick={onLogout}
                    style={{
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;