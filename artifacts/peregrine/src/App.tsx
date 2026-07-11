import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FaqWidget } from '@/components/widgets/FaqWidget';
import { WhatsAppWidget } from '@/components/widgets/WhatsAppWidget';

// Pages
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import Products from '@/pages/Products';
import Achievements from '@/pages/Achievements';
import Partners from '@/pages/Partners';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import SectorsHub from '@/pages/sectors/SectorsHub';
import SectorPage from '@/pages/sectors/SectorPage';
import WhatWeDo from '@/pages/WhatWeDo';

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/what-we-do" component={WhatWeDo} />
          <Route path="/services" component={Services} />
          <Route path="/products" component={Products} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/partners" component={Partners} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          
          <Route path="/sectors" component={SectorsHub} />
          <Route path="/sectors/:id" component={SectorPage} />
          
          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
      <FaqWidget />
      <WhatsAppWidget />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;