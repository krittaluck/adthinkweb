import { Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About - กินพื้นที่ 2 คอลัมน์ */}
          <div className="sm:col-span-2">
            <h3 className="text-xl font-bold text-foreground mb-4">
              เกี่ยวกับเรา
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              บริการรับซื้ออุปกรณ์ไอทีสำหรับองค์กรด้วยประสบการณ์มากกว่า 10 ปี
              ประเมินราคายุติธรรม ดำเนินการรวดเร็ว น่าเชื่อถือ
            </p>
            <p className="text-muted-foreground leading-relaxed">
              รับซื้อเซิร์ฟเวอร์ คอมพิวเตอร์ โน๊ตบุ๊ค จอมอนิเตอร์ และอุปกรณ์ไอทีองค์กร
              ชำระเงินทันที พร้อมบริการรับถึงสถานที่
            </p>
          </div>

          {/* Contact - 1 คอลัมน์ */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              ติดต่อเรา
            </h3>
            <div className="space-y-3">
              <a
                href="tel:0859187881"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>085 918 7881</span>
              </a>
              <a
                href="mailto:adthinkweb@gmail.com"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>adthinkweb@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Line - 1 คอลัมน์ */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              ติดต่อทาง LINE
            </h3>
            <a
              href="https://line.me/R/ti/p/@krit.park"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <div className="w-20 h-20 rounded-lg overflow-hidden hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg">
                <img
                  src="/line.jpg"
                  alt="Line QR Code"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                LINE ID: krit.park
              </p>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground">
            © {currentYear} AdThink - บริการรับซื้ออุปกรณ์ไอทีองค์กร สงวนลิขสิทธิ์
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
