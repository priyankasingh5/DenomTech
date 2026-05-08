import '../Gungun/Globle.css';
import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin, CiYoutube } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { Link, NavLink } from 'react-router-dom';

function Contact() {
  const [newClient, setNewClient] = useState({
    name: '',
    messages: '',
    email: '',
    phone_No: ''
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");

  //  Validation function
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!newClient.name.trim()) {
      tempErrors.name = "Name is required";
      isValid = false;
    }

    if (!newClient.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(newClient.email)) {
      tempErrors.email = "Enter a valid email";
      isValid = false;
    }

    if (!newClient.phone_No.trim()) {
      tempErrors.phone_No = "Phone number is required";
      isValid = false;
    } else if (!/^[0-9]{10}$/.test(newClient.phone_No)) {
      tempErrors.phone_No = "Enter a valid 10-digit number";
      isValid = false;
    }

    if (!newClient.messages.trim()) {
      tempErrors.messages = "Message cannot be empty";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Submit function (Web3Forms API with axios)
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formData = new FormData();
    formData.append("access_key", "25426d1d-672f-4ae4-b5f4-2cba550b0b69");
    formData.append("name", newClient.name);
    formData.append("email", newClient.email);
    formData.append("phone_No", newClient.phone_No);
    formData.append("messages", newClient.messages);

    try {
      const response = await axios.post("https://api.web3forms.com/submit", formData);

      if (response.data.success) {
        setNewClient({ name: '', messages: '', email: '', phone_No: '' });
        setErrors({});
        Swal.fire({
          title: "Submitted Successfully!",
          text: "Your message has been sent!",
          icon: "success",
        });
      } else {
        console.log("Error", response.data);
        setResult(response.data.message);
      }
    } catch (error) {
      console.error("Axios Error:", error);
      setResult("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="page font-syne font-bold ">
      <div className="bg-[#0F0F0F]">
        <div className="row justify-content-center">
          <div className="col-md-11 p-5">
            <div className="row">
              <div className="col-12 mb-4">
                <div className="shadow">
                  <div className='contact-me'>
                    <div className='text-4xl md:text-6xl lg:text-7xl text-[#FFFFFF] font-syne font-bold mb-2 md:text-left'>Contact Us...</div>
                    <div className='text-base md:text-lg text-[#929292] font-medium font-rubik py-2 md:text-left mb-20'>
                      For Any Project Knock Us
                    </div>
                  </div>
                </div>

                <div className="row letwork ">
                  {/* Left section */}
                  <div className="col-12 col-md-6 mb-5 mb-md-0 sec1 ">
                    <div className="letheading">Let's Work Together</div>
                    <div className="letpara font-poppins font-semibold text-[#949494]">
                      Have an idea, project, or just want to say hello? We'd love to hear from you.
                      Reach out to us and let's build something amazing together.
                    </div>
                    <div className="letcont mt-4">CONTACT.</div>
                    <div
                      className="info text-blue-500 hover:underline cursor-pointer"
                      onClick={() => window.location.href = "mailto:info@denomtech.com"}
                    >
                      info@denomtech.com
                    </div>


                    <div className="phnnum">+91 8791709013</div>
                    <div className="phnnum">+91 6395424856</div>
                  </div>

                  {/* Right section - Form */}
                  <div className="col-12 col-md-6 sec2">
                    <form onSubmit={onSubmit}>
                      <p>
                        NAME
                        <input
                          className='outline-none'
                          type="text"
                          value={newClient.name}
                          onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                        />
                        {errors.name && <span className="text-red-500">{errors.name}</span>}
                      </p>

                      <p>
                        E-MAIL
                        <input
                          className='outline-none'
                          type="email"
                          value={newClient.email}
                          onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                        />
                        {errors.email && <span className="text-red-500">{errors.email}</span>}
                      </p>

                      <p>
                        PHONE NUMBER
                        <input
                          className='outline-none'
                          type="text"
                          value={newClient.phone_No}
                          onChange={(e) => setNewClient({ ...newClient, phone_No: e.target.value })}
                        />
                        {errors.phone_No && <span className="text-red-500">{errors.phone_No}</span>}
                      </p>

                      <p>
                        <label className='block'>MESSAGE</label>
                        <textarea
                          className='h-20 w-[100%] border-2 border-gray-400 rounded py-2 px-3 bg-transparent text-[#FFFFFF] leading-tight focus:outline-none'
                          value={newClient.messages}
                          onChange={(e) => setNewClient({ ...newClient, messages: e.target.value })}
                        />
                        {errors.messages && <span className="text-red-500">{errors.messages}</span>}
                      </p>

                      <input className="btn mt-3" type="submit" value="SEND" />
                    </form>
                  </div>
                </div>
                {/* logo work has start */}
                <div className="logo ">
                  <div className='logoimg'></div>
                </div>
                {/* finish of logo's work*/}

                {/* Social links */}
                <div className="flex justify-center items-center md:justify-center space-x-6 sm:space-x-8 mt-6">
                  <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer">
                    <CiYoutube className="text-2xl sm:text-3xl hover:text-red-500 transition" />
                  </Link>
                  <Link to="https://www.linkedin.com/in/denom-tech/">
                    <CiLinkedin className="text-2xl sm:text-3xl hover:text-blue-500 transition" />
                  </Link>
                  <Link to="https://www.instagram.com/denomtech/">
                    <FaInstagram className="text-2xl sm:text-3xl hover:text-pink-500 transition" />
                  </Link>
                  <Link to="">
                    <FaXTwitter className="text-2xl sm:text-3xl hover:text-sky-500 transition" />
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
