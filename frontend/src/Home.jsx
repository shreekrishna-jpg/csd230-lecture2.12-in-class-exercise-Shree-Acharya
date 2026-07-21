import { useLocation } from 'react-router';

function Home() {
    const location = useLocation();

    const queryParameters =
        new URLSearchParams(
            location.search
        );

    const sessionExpired =
        queryParameters.get('expired') ===
        'true';

    return (
        <div
            style={{
                textAlign: 'center',
                padding: '50px'
            }}
        >
            <h1>
                Welcome to DigitalReads Admin
            </h1>

            {sessionExpired && (
                <div
                    style={{
                        backgroundColor: '#fff3cd',
                        color: '#856404',
                        padding: '15px',
                        marginBottom: '25px',
                        border:
                            '1px solid #ffeeba',
                        borderRadius: '8px'
                    }}
                >
                    <strong>
                        Security alert:
                    </strong>{' '}

                    Your RSA session expired or
                    became invalid. Please log in
                    again.
                </div>
            )}

            <p>
                Use the navigation bar above to
                manage your Digital Library.
            </p>

            <div
                style={{
                    fontSize: '100px',
                    margin: '40px 0'
                }}
            >
                📖🚀
            </div>

            <p style={{ marginTop: '20px' }}>
                System Status:{' '}

                <span
                    style={{
                        color: '#28a745',
                        fontWeight: 'bold'
                    }}
                >
          ● Connected to RSA Resource
          Server
        </span>
            </p>
        </div>
    );
}

export default Home;