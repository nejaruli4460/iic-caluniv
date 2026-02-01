import MainNav from "../../components/MainNav";
import Footer from "../../components/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <MainNav />
      {children}
      <Footer />
    </>
  );
}
