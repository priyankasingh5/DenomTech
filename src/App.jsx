import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import WhatsAppFloating from "./components/WhatsApp/WhatsAppFloating";



export default function App() {
  return (
    <>
     
    <Navbar />
     <Outlet />
     <Footer />
     <WhatsAppFloating phone="+91 8791709013" message="Hi, I came from your website!" />
     
    </>
  );
}
