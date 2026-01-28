import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Layout } from "@/components/layout/Layout";

// Pages
import Index from "@/pages/Index";
import Login from "@/pages/Login";
import Torneos from "@/pages/Torneos";
import TorneoDetalle from "@/pages/TorneoDetalle";
import Sedes from "@/pages/Sedes";

import Reglamento from "@/pages/Reglamento";
import Sanciones from "@/pages/Sanciones";
import Recategorizaciones from "@/pages/Recategorizaciones";
import Contacto from "@/pages/Contacto";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/torneos" element={<Torneos />} />
                <Route path="/torneos/:id" element={<TorneoDetalle />} />
                <Route path="/sedes" element={<Sedes />} />
                <Route path="/reglamento" element={<Reglamento />} />
                <Route path="/sanciones" element={<Sanciones />} />
                <Route path="/recategorizaciones" element={<Recategorizaciones />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/admin" element={<Admin />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
