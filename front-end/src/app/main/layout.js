import MainNav from "../../components/MainNav";
import Footer from "../../components/Footer";

export const metadata = {
  title: {
    template: "%s | IIC CU",
    default: "IIC CU",
  },
  description:
    "Institute Innovation Cell, University of Calcutta: council, events, innovation initiatives, collaborations, announcements, gallery, and contact information.",
};

export default function MainLayout({ children }) {
  return (
    <>
      <MainNav />
      {children}
      <Footer />
    </>
  );
}
