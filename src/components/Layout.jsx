import Navbar from './Navbar';

const Layout = ({ children, onOpenSettings }) => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navbar onOpenSettings={onOpenSettings} />
            <main>{children}</main>
            <footer className="py-6 text-center text-sm text-muted-foreground border-t">
                <p>© {new Date().getFullYear()} Hamido Teck. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
