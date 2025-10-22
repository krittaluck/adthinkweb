import { Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              เกี่ยวกับเรา
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              บริการรับซื้อคอมพิวเตอร์มือสองด้วยประสบการณ์มากกว่า 10 ปี
              ให้ราคายุติธรรม บริการรวดเร็ว น่าเชื่อถือ
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              ติดต่อเรา
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-5 h-5" />
                <span>085 918 7881</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-5 h-5" />
                <span>adthinkweb@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Line */}
          <div>
            <a
              href="#"
              className="w-16 h-16 rounded-lg overflow-hidden hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg inline-block"
              aria-label="Line"
            >
              <img
                src="/line.jpg"
                alt="Line"
                className="w-full h-full object-cover"
              />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground">
            © {currentYear} รับซื้อคอมพิวเตอร์มือสอง สงวนลิขสิทธิ์
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
