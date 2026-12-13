export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__bottom-inner" style={{ justifyContent: "center", textAlign: "center" }}>
        <p style={{ margin: 0 }}>© {year} GOALX.az — Bütün hüquqlar qorunur.</p>
      </div>
    </footer>
  );
}
