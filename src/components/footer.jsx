function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-3">
            <h3>📍 ReFind</h3>
            <p>
              Helping people reconnect with their lost belongings using
              smart matching technology.
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h4>Quick Links</h4>

            <p>Home</p>
            <p>Report Lost Item</p>
            <p>Report Found Item</p>
            <p>Dashboard</p>
          </div>

          <div className="col-md-4 mb-3">
            <h4>Contact</h4>

            <p>📧 support@refind.com</p>
            <p>📍 Chennai, India</p>
            <p>📞 +91 9876543210</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 ReFind | Lost & Found Management System
        </p>

      </div>
    </footer>
  );
}

export default Footer;