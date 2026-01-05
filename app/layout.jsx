import "./globals.css";

export const metadata = {
  title: "Poultry App",
  description: "Welcome to Poultry",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header
          style={{
            backgroundColor: "white",
            borderBottom: "1px solid #e7e5e4",
            padding: "1rem 0",
            position: "sticky",
            top: 0,
            zIndex: 100,
          }}
        >
          <nav
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "0 1.5rem",
            }}
          >
            <a
              href="/"
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "#15803d",
              }}
            >
              🌿 Poultry
            </a>
            <div style={{ display: "flex", gap: "2rem" }}>
              <a
                href="/#products"
                style={{ color: "#78716c", fontWeight: 500 }}
              >
                Products
              </a>
              <a href="/success" style={{ color: "#78716c", fontWeight: 500 }}>
                Success
              </a>
              <a href="/#contact" style={{ color: "#78716c", fontWeight: 500 }}>
                Contact
              </a>
            </div>
          </nav>
        </header>
        {children}
        <footer
          style={{
            backgroundColor: "#1c1917",
            color: "white",
            padding: "2rem",
            textAlign: "center",
            marginTop: "3rem",
          }}
        >
          <p>&copy; 2026 Poultry App. Designed for the planet.</p>
        </footer>
      </body>
    </html>
  );
}
