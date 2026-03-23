import React from "react";
import FacebookLogin from "react-facebook-login";

function SignIn(props) {
  const { handleFBResponse } = props;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Sign In</h4>
            </div>
            <div className="card-body text-center py-4">
              <p className="mb-4 text-muted">
                Please sign in to continue to checkout.
              </p>

              {/* Standard Login Form (UI only) */}
              <form className="text-start mb-4">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Sign In
                </button>
              </form>

              <hr />
              <p className="text-muted mb-3">Or sign in with Facebook</p>

              {/* Facebook Login Button */}
              <FacebookLogin
                appId="YOUR_FACEBOOK_APP_ID"
                autoLoad={false}
                fields="name,email,picture"
                scope="public_profile,user_friends"
                callback={handleFBResponse}
                icon="fa-facebook"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
