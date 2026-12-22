import PathCastAppBar from './pathCastAppBar';
import ReactDOM from 'react-dom/client';
import Home from './Home';
import PathCast from './PathCast';

const isPathCast = new URLSearchParams(window.location.search).get('project') === 'pathcast';

ReactDOM.createRoot(document.getElementById('root')).render(
    <>
        <header className="Header" id="top" tabIndex={-1}>
            <a href="/" aria-label="PathCast AI homepage"><img src="/pathcast-header.png" alt="PathCast AI" /></a>
            <PathCastAppBar />
        </header>
        {isPathCast ? <PathCast /> : <Home />}
        <footer className="Footer">
            <div className="FooterNav">
                <img src="/pathcast-arrow-400.png" width="48" height="48" alt="PathCast AI" />
                <p className="FooterNotice">Copyright (c) 2026 PathCast AI and William Dickey, All Rights Reserved.
                    <br />PathCast AI and the PathCast AI logo are registered trademarks of PathCast AI.
                    <br />Nothing within this site is intended as a recommendation to buy or sell securities.
                    <br />Past performance is never a guarantee of future returns.
                </p>
                <a href="#top">Back to top</a>
            </div>
        </footer>
    </>
);
