import React from "react";

const TopBar = () => {
  return (
    <div className="container-fluid bg-light border-bottom d-none d-lg-block">
      <div className="container">
        <div className="row align-items-center py-2">
          {/* Opening Hours */}
          <div className="col-lg-4 text-start">
            <small className="text-muted">
              <i className="far fa-clock text-primary me-2"></i>
              Mon – Fri: 8:00 AM – 9:00 PM
            </small>
          </div>

          {/* Email */}
          <div className="col-lg-4 text-center">
            <small className="text-muted">
              <i className="fa fa-envelope text-primary me-2"></i>
              support@medicare.com
            </small>
          </div>

          {/* Phone + Social */}
          <div className="col-lg-4 text-end">
            <small className="text-muted me-3">
              <i className="fa fa-phone-alt text-primary me-2"></i>
              +91 9887456321
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
