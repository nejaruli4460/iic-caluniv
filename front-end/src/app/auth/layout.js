
export const metadata = {
  title: "IIC, Calcutta University",
  description: "Innovation and Incubation Cell, Calcutta University",
  icons: {
    icon: "/images/iic-logo.png",
  }
};

export default function AuthLayout({ children }) {
  
  return (
    <html lang="en">
      <body>
       
        {children}
        
      </body>
    </html>
  );
}
