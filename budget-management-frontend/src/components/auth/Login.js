// import React, { useState } from 'react';
// import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import { toast } from 'react-toastify';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: 'admin@corp.com', // Pre-fill for testing
//     password: 'Admin@123'    // Pre-fill for testing
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [connectionStatus, setConnectionStatus] = useState('checking');
  
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   // Test backend connection on component mount
//   React.useEffect(() => {
//     testConnection();
//   }, []);

//   const testConnection = async () => {
//     try {
//       const response = await fetch('http://localhost:5022/api/categories', {
//         method: 'GET',
//         headers: { 'Content-Type': 'application/json' }
//       });
      
//       if (response.status === 401 || response.status === 200) {
//         // 401 or 200 means backend is running (401 is expected without auth)
//         setConnectionStatus('connected');
//       } else {
//         setConnectionStatus('error');
//       }
//     } catch (err) {
//       console.error('Connection test failed:', err);
//       setConnectionStatus('disconnected');
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     if (error) setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!formData.email || !formData.password) {
//       setError('Please enter both email and password');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       console.log('Login attempt with:', {
//         email: formData.email,
//         password: '***' // Don't log password
//       });
      
//       await login(formData.email, formData.password);
//       toast.success('Login successful!');
//       navigate('/dashboard');
//     } catch (err) {
//       console.error('Login error details:', err);
      
//       let errorMessage = 'Login failed. ';
      
//       if (err.message) {
//         errorMessage += err.message;
//       } else if (err.response?.data?.message) {
//         errorMessage += err.response.data.message;
//       } else if (err.code === 'NETWORK_ERROR' || err.message.includes('Network Error')) {
//         errorMessage += 'Cannot connect to server. Please check if the backend is running on http://localhost:5022';
//       } else {
//         errorMessage += 'Please check your credentials and try again.';
//       }
      
//       setError(errorMessage);
//       toast.error(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getConnectionStatusBadge = () => {
//     switch (connectionStatus) {
//       case 'connected':
//         return <span className="badge bg-success">Connected</span>;
//       case 'disconnected':
//         return <span className="badge bg-danger">Disconnected</span>;
//       case 'error':
//         return <span className="badge bg-warning">Error</span>;
//       default:
//         return <span className="badge bg-info">Checking...</span>;
//     }
//   };

//   return (
//     <Container fluid className="min-vh-100 d-flex align-items-center bg-light">
//       <Row className="justify-content-center w-100">
//         <Col xs={12} sm={8} md={6} lg={4}>
//           <Card className="shadow-lg border-0 rounded-lg">
//             <Card.Header className="text-center bg-primary text-white py-4">
//               <div className="mb-3">
//                 <i className="bi bi-pie-chart fs-1"></i>
//               </div>
//               <h3 className="fw-light mb-0">Simple Budget Allocation Tool</h3>
//               <p className="mb-0">Please sign in to your account</p>
//             </Card.Header>
            
//             <Card.Body className="p-4">
//               {/* Connection Status */}
//               <div className="mb-3 text-center">
//                 <small className="text-muted">
//                   Backend Status: {getConnectionStatusBadge()}
//                   <br />
//                   <code>http://localhost:5022</code>
//                 </small>
//               </div>

//               {error && (
//                 <Alert variant="danger" className="mb-3">
//                   <i className="bi bi-exclamation-triangle me-2"></i>
//                   {error}
//                 </Alert>
//               )}

//               {connectionStatus === 'disconnected' && (
//                 <Alert variant="warning" className="mb-3">
//                   <i className="bi bi-exclamation-triangle me-2"></i>
//                   <strong>Backend Not Running!</strong><br />
//                   Please start your .NET backend server:
//                   <code className="d-block mt-1">dotnet run</code>
//                 </Alert>
//               )}

//               <Form onSubmit={handleSubmit}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>
//                     <i className="bi bi-envelope me-2"></i>
//                     Email Address
//                   </Form.Label>
//                   <Form.Control
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="Enter your email"
//                     required
//                     disabled={loading}
//                     className="form-control-lg"
//                   />
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label>
//                     <i className="bi bi-lock me-2"></i>
//                     Password
//                   </Form.Label>
//                   <div className="input-group">
//                     <Form.Control
//                       type={showPassword ? 'text' : 'password'}
//                       name="password"
//                       value={formData.password}
//                       onChange={handleChange}
//                       placeholder="Enter your password"
//                       required
//                       disabled={loading}
//                       className="form-control-lg"
//                     />
//                     <Button
//                       variant="outline-secondary"
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       disabled={loading}
//                     >
//                      👁
//                     </Button>
//                   </div>
//                 </Form.Group>

//                 <div className="d-grid mb-3">
//                   <Button 
//                     type="submit" 
//                     variant="primary" 
//                     size="lg"
//                     disabled={loading || connectionStatus === 'disconnected'}
//                   >
//                     {loading ? (
//                       <>
//                         <Spinner
//                           as="span"
//                           animation="border"
//                           size="sm"
//                           role="status"
//                           className="me-2"
//                         />
//                         Signing in...
//                       </>
//                     ) : (
//                       <>
//                         <i className="bi bi-box-arrow-in-right me-2"></i>
//                         Sign In
//                       </>
//                     )}
//                   </Button>
//                 </div>
//               </Form>
// {/* 
//               Demo Credentials
//               <div className="mt-4 pt-3 border-top">
//                 <h6 className="text-center mb-3">Demo Accounts:</h6>
//                 <div className="row g-2">
//                   <div className="col-12">
//                     <small className="text-muted">Finance Admin:</small><br />
//                     <code>admin@corp.com / Admin@123</code>
//                   </div>
//                   <div className="col-12">
//                     <small className="text-muted">Department Head:</small><br />
//                     <code>eng@corp.com / Dept@123</code>
//                   </div>
//                   <div className="col-12">
//                     <small className="text-muted">Management:</small><br />
//                     <code>mgmt@corp.com / Mgmt@123</code>
//                   </div>
//                 </div> */}
//               {/* </div> */}
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({
    email: 'admin@corp.com', // Pre-fill for testing
    password: 'Admin@123'    // Pre-fill for testing
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('checking');
  
  // Forgot Password Modal States
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
  const [forgotData, setForgotData] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // Test backend connection on component mount
  React.useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      const response = await fetch('http://localhost:5022/api/categories', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.status === 401 || response.status === 200) {
        setConnectionStatus('connected');
      } else {
        setConnectionStatus('error');
      }
    } catch (err) {
      console.error('Connection test failed:', err);
      setConnectionStatus('disconnected');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleForgotChange = (e) => {
    const { name, value } = e.target;
    setForgotData(prev => ({
      ...prev,
      [name]: value
    }));
    if (forgotError) setForgotError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Login attempt with:', {
        email: formData.email,
        password: '***'
      });
      
      await login(formData.email, formData.password);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error details:', err);
      
      let errorMessage = 'Login failed. ';
      
      if (err.message) {
        errorMessage += err.message;
      } else if (err.response?.data?.message) {
        errorMessage += err.response.data.message;
      } else if (err.code === 'NETWORK_ERROR' || err.message.includes('Network Error')) {
        errorMessage += 'Cannot connect to server. Please check if the backend is running on http://localhost:5022';
      } else {
        errorMessage += 'Please check your credentials and try again.';
      }
      
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Forgot Password Functions
  const handleForgotPasswordSubmit = async () => {
    if (forgotStep === 1) {
      // Send OTP
      if (!forgotData.email) {
        setForgotError('Please enter your email address');
        return;
      }

      setForgotLoading(true);
      setForgotError('');

      try {
        const response = await fetch('http://localhost:5022/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: forgotData.email })
        });

        const data = await response.json();

        if (response.ok) {
          setOtpSent(true);
          setForgotStep(2);
          toast.success('OTP sent to your email');
        } else {
          setForgotError(data.message || 'Failed to send OTP');
        }
      } catch (err) {
        setForgotError('Network error. Please try again.');
      } finally {
        setForgotLoading(false);
      }
    } else if (forgotStep === 2) {
      // Verify OTP
      if (!forgotData.otp || forgotData.otp.length !== 6) {
        setForgotError('Please enter a valid 6-digit OTP');
        return;
      }

      setForgotLoading(true);
      setForgotError('');

      try {
        const response = await fetch('http://localhost:5022/api/auth/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            email: forgotData.email, 
            otp: forgotData.otp 
          })
        });

        const data = await response.json();

        if (response.ok) {
          setForgotStep(3);
          toast.success('OTP verified successfully');
        } else {
          setForgotError(data.message || 'Invalid or expired OTP');
        }
      } catch (err) {
        setForgotError('Network error. Please try again.');
      } finally {
        setForgotLoading(false);
      }
    } else if (forgotStep === 3) {
      // Reset Password
      if (!forgotData.newPassword || forgotData.newPassword.length < 6) {
        setForgotError('Password must be at least 6 characters long');
        return;
      }

      if (forgotData.newPassword !== forgotData.confirmPassword) {
        setForgotError('Passwords do not match');
        return;
      }

      setForgotLoading(true);
      setForgotError('');

      try {
        const response = await fetch('http://localhost:5022/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: forgotData.email,
            newPassword: forgotData.newPassword,
            confirmPassword: forgotData.confirmPassword
          })
        });

        const data = await response.json();

        if (response.ok) {
          toast.success('Password reset successfully');
          handleCloseForgotModal();
        } else {
          setForgotError(data.message || 'Failed to reset password');
        }
      } catch (err) {
        setForgotError('Network error. Please try again.');
      } finally {
        setForgotLoading(false);
      }
    }
  };

  const handleCloseForgotModal = () => {
    setShowForgotModal(false);
    setForgotStep(1);
    setForgotData({
      email: '',
      otp: '',
      newPassword: '',
      confirmPassword: ''
    });
    setForgotError('');
    setOtpSent(false);
  };

  const handleResendOtp = async () => {
    setForgotLoading(true);
    try {
      const response = await fetch('http://localhost:5022/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotData.email })
      });

      if (response.ok) {
        toast.success('New OTP sent to your email');
      } else {
        toast.error('Failed to resend OTP');
      }
    } catch (err) {
      toast.error('Network error');
    } finally {
      setForgotLoading(false);
    }
  };

  const getConnectionStatusBadge = () => {
    switch (connectionStatus) {
      case 'connected':
        return <span className="badge bg-success">Connected</span>;
      case 'disconnected':
        return <span className="badge bg-danger">Disconnected</span>;
      case 'error':
        return <span className="badge bg-warning">Error</span>;
      default:
        return <span className="badge bg-info">Checking...</span>;
    }
  };

  const getForgotModalTitle = () => {
    switch (forgotStep) {
      case 1: return 'Forgot Password';
      case 2: return 'Verify OTP';
      case 3: return 'Reset Password';
      default: return 'Forgot Password';
    }
  };

  return (
    <>
      <Container fluid className="min-vh-100 d-flex align-items-center bg-light">
        <Row className="justify-content-center w-100">
          <Col xs={12} sm={8} md={6} lg={4}>
            <Card className="shadow-lg border-0 rounded-lg">
              <Card.Header className="text-center bg-primary text-white py-4">
                <div className="mb-3">
                  <i className="bi bi-pie-chart fs-1"></i>
                </div>
                <h3 className="fw-light mb-0">Simple Budget Allocation Tool</h3>
                <p className="mb-0">Please sign in to your account</p>
              </Card.Header>
              
              <Card.Body className="p-4">
                {/* Connection Status */}
                <div className="mb-3 text-center">
                  <small className="text-muted">
                    Backend Status: {getConnectionStatusBadge()}
                    <br />
                    <code>http://localhost:5022</code>
                  </small>
                </div>

                {error && (
                  <Alert variant="danger" className="mb-3">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                  </Alert>
                )}

                {connectionStatus === 'disconnected' && (
                  <Alert variant="warning" className="mb-3">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    <strong>Backend Not Running!</strong><br />
                    Please start your .NET backend server:
                    <code className="d-block mt-1">dotnet run</code>
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>
                      <i className="bi bi-envelope me-2"></i>
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      disabled={loading}
                      className="form-control-lg"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>
                      <i className="bi bi-lock me-2"></i>
                      Password
                    </Form.Label>
                    <div className="input-group">
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                        disabled={loading}
                        className="form-control-lg"
                      />
                      <Button
                        variant="outline-secondary"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={loading}
                      >
                       👁
                      </Button>
                    </div>
                  </Form.Group>

                  <div className="d-grid mb-3">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      disabled={loading || connectionStatus === 'disconnected'}
                    >
                      {loading ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            className="me-2"
                          />
                          Signing in...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2"></i>
                          Sign In
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Forgot Password Link */}
                  <div className="text-center">
                    <Button
                      variant="link"
                      onClick={() => setShowForgotModal(true)}
                      className="text-decoration-none"
                      disabled={loading || connectionStatus === 'disconnected'}
                    >
                      <i className="bi bi-key me-1"></i>
                      Forgot Password?
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Forgot Password Modal */}
      <Modal show={showForgotModal} onHide={handleCloseForgotModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="bi bi-key me-2"></i>
            {getForgotModalTitle()}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {forgotError && (
            <Alert variant="danger" className="mb-3">
              <i className="bi bi-exclamation-triangle me-2"></i>
              {forgotError}
            </Alert>
          )}

          {/* Step 1: Enter Email */}
          {forgotStep === 1 && (
            <div>
              <p className="text-muted mb-3">
                Enter your email address and we'll send you a 6-digit OTP to reset your password.
              </p>
              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={forgotData.email}
                  onChange={handleForgotChange}
                  placeholder="Enter your email"
                  required
                  disabled={forgotLoading}
                />
              </Form.Group>
            </div>
          )}

          {/* Step 2: Enter OTP */}
          {forgotStep === 2 && (
            <div>
              <p className="text-muted mb-3">
                We've sent a 6-digit OTP to <strong>{forgotData.email}</strong>. 
                Please enter it below to verify your identity.
              </p>
              <Form.Group className="mb-3">
                <Form.Label>Enter OTP</Form.Label>
                <Form.Control
                  type="text"
                  name="otp"
                  value={forgotData.otp}
                  onChange={handleForgotChange}
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  required
                  disabled={forgotLoading}
                  className="text-center fs-4 letter-spacing-wide"
                />
              </Form.Group>
              <div className="text-center">
                <Button
                  variant="link"
                  onClick={handleResendOtp}
                  disabled={forgotLoading}
                  className="text-decoration-none"
                >
                  <i className="bi bi-arrow-clockwise me-1"></i>
                  Resend OTP
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Set New Password */}
          {forgotStep === 3 && (
            <div>
              <p className="text-muted mb-3">
                Please enter your new password. Make sure it's at least 6 characters long.
              </p>
              <Form.Group className="mb-3">
                <Form.Label>New Password</Form.Label>
                <Form.Control
                  type="password"
                  name="newPassword"
                  value={forgotData.newPassword}
                  onChange={handleForgotChange}
                  placeholder="Enter new password"
                  minLength={6}
                  required
                  disabled={forgotLoading}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Confirm New Password</Form.Label>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  value={forgotData.confirmPassword}
                  onChange={handleForgotChange}
                  placeholder="Confirm new password"
                  minLength={6}
                  required
                  disabled={forgotLoading}
                />
              </Form.Group>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseForgotModal} disabled={forgotLoading}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleForgotPasswordSubmit}
            disabled={forgotLoading}
          >
            {forgotLoading ? (
              <>
                <Spinner as="span" animation="border" size="sm" className="me-2" />
                {forgotStep === 1 ? 'Sending...' : forgotStep === 2 ? 'Verifying...' : 'Resetting...'}
              </>
            ) : (
              <>
                {forgotStep === 1 ? 'Send OTP' : forgotStep === 2 ? 'Verify OTP' : 'Reset Password'}
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Login;
