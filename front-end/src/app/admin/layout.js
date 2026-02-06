import Sidebar from "@/components/admin-components/Sidebar";
import Topbar from "@/components/admin-components/Topbar";


import { Toaster } from "sonner";
export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className="h-screen flex flex-col bg-gray-100">
        {/* TOPBAR */}
        
        <Topbar />

        {/* CONTENT */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          <main className="flex-1 p-6 overflow-y-auto">
            {children}
          </main>
        </div>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}