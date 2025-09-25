// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import "@fortawesome/fontawesome-free/css/all.min.css";

// const Home = () => {
//   return (
//     <>
    

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="hero d-flex align-items-center justify-content-center text-center text-white"
//         style={{
//           background:
//             "url('https://wallpapercave.com/wp/wp1933315.jpg') center/cover no-repeat",
//           height: "100vh",
//         }}
//       >
//         <div className="container">
//           <h1
//             className="fw-bold"
//             style={{ fontSize: "4rem", textShadow: "2px 2px 5px black" }}
//           >
//             Rent Professional Cameras with Ease
//           </h1>
//           <p style={{ fontSize: "1.4rem", textShadow: "1px 1px 4px black" }}>
//             Affordable, Reliable, and Hassle-free Photography Equipment Rentals
//           </p>
//           <a href="#services" className="btn btn-primary btn-lg mt-3">
//             Explore Rentals
//           </a>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-5 bg-light">
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <img
//                 src="https://www.inspiretbb.com/wp-content/uploads/2015/08/02-captured-logo-1290x605.jpg"
//                 className="img-fluid rounded shadow"
//                 alt="About ITS_CAPTURED"
//               />
//             </div>
//             <div className="col-md-6">
//               <h2 className="fw-bold">About ITS_CAPTURED</h2>
//               <p className="text-muted fs-5">
//                 At <strong>ITS_CAPTURED</strong>, we believe that every photographer
//                 deserves access to the best equipment without spending a
//                 fortune. Whether you are a beginner, professional, or hobbyist,
//                 we provide top-notch DSLR cameras, mirrorless cameras, lenses,
//                 drones, and accessories at affordable prices.
//               </p>
//               <p className="text-muted fs-5">
//                 Our mission is to empower storytellers by giving them access to
//                 world-class gear whenever they need it. We also provide doorstep
//                 delivery, 24/7 customer support, and flexible rental plans
//                 tailored to your needs.
//               </p>
//               <a href="#contact" className="btn btn-dark btn-lg mt-3">
//                 Get in Touch
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section id="services" className="py-5">
//         <div className="container">
//           <h2 className="text-center fw-bold mb-5">Our Rental Services</h2>
//           <div className="row g-4">
//             <div className="col-md-4">
//               <div className="card shadow border-0 h-100">
//                 <img
//                   src="https://png.pngtree.com/background/20230425/original/pngtree-man-holds-up-a-canon-dslr-camera-picture-image_2473772.jpg"
//                   className="card-img-top"
//                   alt="Camera Rentals"
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">Camera Rentals</h5>
//                   <p className="card-text">
//                     Choose from a wide range of DSLR and mirrorless cameras from
//                     brands like Canon, Sony, and Nikon. Perfect for weddings,
//                     events, and travel.
//                   </p>
//                   <a href="#" className="btn btn-outline-primary">
//                     View Options
//                   </a>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-4">
//               <div className="card shadow border-0 h-100">
//                 <img
//                   src="https://static2.makeuseofimages.com/wordpress/wp-content/uploads/2018/06/best-camera-lenses.jpg"
//                   className="card-img-top"
//                   alt="Lens Rentals"
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">Lens Rentals</h5>
//                   <p className="card-text">
//                     From wide-angle to telephoto lenses, we have the perfect
//                     lens for every project. Rent premium lenses for sharp,
//                     high-quality results.
//                   </p>
//                   <a href="#" className="btn btn-outline-primary">
//                     View Options
//                   </a>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-4">
//               <div className="card shadow border-0 h-100">
//                 <img
//                   src="https://cdn.pixabay.com/photo/2017/08/27/23/03/drone-2687890_1280.jpg"
//                   className="card-img-top"
//                   alt="Drone Rentals"
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">Drone Rentals</h5>
//                   <p className="card-text">
//                     Capture breathtaking aerial shots with our high-end drones.
//                     Ideal for travel vloggers, filmmakers, and adventure
//                     enthusiasts.
//                   </p>
//                   <a href="#" className="btn btn-outline-primary">
//                     View Options
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-5 bg-light">
//         <div className="container">
//           <h2 className="text-center fw-bold mb-4">Get in Touch</h2>
//           <p className="text-center text-muted fs-5 mb-5">
//             Have questions or need a custom rental plan? Fill out the form
//             below, and our team will reach out to you within 24 hours.
//           </p>
//           <div className="row justify-content-center">
//             <div className="col-md-8">
//               <form className="shadow p-4 bg-white rounded">
//                 <div className="mb-3">
//                   <label className="form-label">Your Name</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Enter your name"
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Email address</label>
//                   <input
//                     type="email"
//                     className="form-control"
//                     placeholder="Enter your email"
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Message</label>
//                   <textarea
//                     className="form-control"
//                     rows="4"
//                     placeholder="Type your message"
//                   ></textarea>
//                 </div>
//                 <button type="submit" className="btn btn-primary btn-lg w-100">
//                   Send Message
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="text-center" style={{ background: "#222", color: "white", padding: "20px" }}>
//         <p>&copy; 2025 LensRent. All rights reserved. | Designed with ❤ by Team ITS_CAPTURED</p>
//         <div>
//           <a href="#" className="text-white me-3">
//             <i className="fab fa-facebook"></i>
//           </a>
//           <a href="#" className="text-white me-3">
//             <i className="fab fa-instagram"></i>
//           </a>
//           <a href="#" className="text-white me-3">
//             <i className="fab fa-twitter"></i>
//           </a>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Home;
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Home = () => {
  // State for contact form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // clear form
      } else {
        setStatus("❌ Failed to send message. Try again.");
      }
    } catch (error) {
      console.error(error);
      setStatus("⚠️ Server error. Please try later.");
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="hero d-flex align-items-center justify-content-center text-center text-white"
        style={{
          background:
            "url('https://wallpapercave.com/wp/wp1933315.jpg') center/cover no-repeat",
          height: "100vh",
        }}
      >
        <div className="container">
          <h1
            className="fw-bold"
            style={{ fontSize: "4rem", textShadow: "2px 2px 5px black" }}
          >
            Rent Professional Cameras with Ease
          </h1>
          <p style={{ fontSize: "1.4rem", textShadow: "1px 1px 4px black" }}>
            Affordable, Reliable, and Hassle-free Photography Equipment Rentals
          </p>
          <a href="#services" className="btn btn-primary btn-lg mt-3">
            Explore Rentals
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="https://www.inspiretbb.com/wp-content/uploads/2015/08/02-captured-logo-1290x605.jpg"
                className="img-fluid rounded shadow"
                alt="About ITS_CAPTURED"
              />
            </div>
            <div className="col-md-6">
              <h2 className="fw-bold">About ITS_CAPTURED</h2>
              <p className="text-muted fs-5">
                At <strong>ITS_CAPTURED</strong>, we believe that every photographer
                deserves access to the best equipment without spending a
                fortune. Whether you are a beginner, professional, or hobbyist,
                we provide top-notch DSLR cameras, mirrorless cameras, lenses,
                drones, and accessories at affordable prices.
              </p>
              <p className="text-muted fs-5">
                Our mission is to empower storytellers by giving them access to
                world-class gear whenever they need it. We also provide doorstep
                delivery, 24/7 customer support, and flexible rental plans
                tailored to your needs.
              </p>
              <a href="#contact" className="btn btn-dark btn-lg mt-3">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Services Section */}
           <section id="services" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Our Rental Services</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow border-0 h-100">
                <img
                  src="https://png.pngtree.com/background/20230425/original/pngtree-man-holds-up-a-canon-dslr-camera-picture-image_2473772.jpg"
                  className="card-img-top"
                  alt="Camera Rentals"
                />
                <div className="card-body">
                  <h5 className="card-title">Camera Rentals</h5>
                  <p className="card-text">
                    Choose from a wide range of DSLR and mirrorless cameras from
                    brands like Canon, Sony, and Nikon. Perfect for weddings,
                    events, and travel.
                  </p>
                  <a href="/camera" className="btn btn-outline-primary">
                    View Options
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow border-0 h-100">
                <img
                  src="https://static2.makeuseofimages.com/wordpress/wp-content/uploads/2018/06/best-camera-lenses.jpg"
                  className="card-img-top"
                  alt="Lens Rentals"
                />
                <div className="card-body">
                  <h5 className="card-title">Find Photographer</h5>
                  <p className="card-text">
                    From wide-angle to telephoto lenses, we have the perfect
                    photographers for every project. Rent premium photographers for sharp,
                    high-quality results.
                  </p>
                  <a href="/user-photographers" className="btn btn-outline-primary">
                    View Options
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow border-0 h-100">
                <img
                  src="https://cdn.pixabay.com/photo/2017/08/27/23/03/drone-2687890_1280.jpg"
                  className="card-img-top"
                  alt="Drone Rentals"
                />
                <div className="card-body">
                  <h5 className="card-title">Others </h5>
                  <p className="card-text">
                   Loading soon...
                  </p>
                  <a href="#" className="btn btn-outline-primary">
                    View Options
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> 


      {/* Contact Section */}
      <section id="contact" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Get in Touch</h2>
          <p className="text-center text-muted fs-5 mb-5">
            Have questions or need a custom rental plan? Fill out the form
            below, and our team will reach out to you within 24 hours.
          </p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <form
                className="shadow p-4 bg-white rounded"
                onSubmit={handleSubmit}
              >
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Send Message
                </button>
              </form>

              {/* Status Message */}
              {status && (
                <p className="mt-3 text-center fw-bold">
                  {status}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="text-center"
        style={{ background: "#222", color: "white", padding: "20px" }}
      >
        <p>
          &copy; 2025 LensRent. All rights reserved. | Designed with ❤ by Team
          ITS_CAPTURED
        </p>
        <div>
          <a href="#" className="text-white me-3">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="fab fa-twitter"></i>
          </a>
        </div>
      </footer>
    </>
  );
};

export default Home;
