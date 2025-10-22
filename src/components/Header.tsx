import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src="/adthinkslogo.png"
              alt="AdThink Logo"
              className="h-16 w-auto object-contain"
            />
            <div>
              <h1 className="text-4xl font-bold text-primary">
                adthink
              </h1>
              <p className="text-sm text-foreground">รับซื้อคอมพิวเตอร์</p>
            </div>
          </div>

          {/* Contact Button */}
          <Button
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-lg px-6 py-6"
          >
            <Phone className="mr-2 h-5 w-5" />
            <span className="hidden sm:inline">085 918 7881</span>
            <span className="sm:hidden">โทร</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
