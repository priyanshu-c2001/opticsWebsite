import AnnouncementBar from "../components/AnnouncementBar";
import Footer from "../components/Footer";
import LoginRegister from "../components/LoginRegister";
import Navbar from "../components/Navbar";

const LoginRegisterPage = () => {
    return (
        <>
            <AnnouncementBar />
            <Navbar />
            <LoginRegister />
            <Footer/>
        </>
    );
};

export default LoginRegisterPage;