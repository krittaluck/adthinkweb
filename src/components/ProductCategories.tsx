import { Card } from "@/components/ui/card";
import { Server, Monitor, Laptop, TabletSmartphone, Printer, HardDrive } from "lucide-react";
import iconDesktop from "@/assets/icon-desktop.png";
import iconNotebook from "@/assets/icon-notebook.png";
import iconMonitor from "@/assets/icon-monitor.png";
import iconAccessories from "@/assets/icon-accessories.png";

const categories = [
  {
    title: "Server",
    description: "รับซื้อเซิร์ฟเวอร์ ราคาสูงสุด! ทุกยี่ห้อ Dell, HP, IBM",
    icon: iconDesktop,
    lucideIcon: Server,
    highlight: "💰 ราคาพิเศษ",
  },
  {
    title: "Desktop PC",
    description: "คอมพิวเตอร์องค์กร ธุรกิจ ไฟแนนซ์ ราคาสูงสุด!",
    icon: iconDesktop,
    lucideIcon: HardDrive,
    highlight: "⚡ จ่ายสดทันที",
  },
  {
    title: "Notebook / Mac",
    description: "โน๊ตบุค MacBook ทุกรุ่น ทุกสภาพ ให้ราคาสูงกว่าใคร",
    icon: iconNotebook,
    lucideIcon: Laptop,
    highlight: "🍎 รับ Mac ราคาดี",
  },
  {
    title: "Tablet",
    description: "iPad, Samsung Galaxy Tab, Surface ทุกรุ่น",
    icon: iconAccessories,
    lucideIcon: TabletSmartphone,
    highlight: "📱 รับจำนวนมาก",
  },
  {
    title: "Monitor",
    description: "จอมอนิเตอร์ ทุกขนาด LCD LED 4K Monitor",
    icon: iconMonitor,
    lucideIcon: Monitor,
    highlight: "🖥️ รับจำนวนมาก",
  },
  {
    title: "Printer",
    description: "เครื่องปริ้นท์ เครื่องสแกน เครื่องถ่าย ให้ราคายุติธรรม",
    icon: iconAccessories,
    lucideIcon: Printer,
    highlight: "🖨️ เฉพาะรุ่นที่กำหนด",
  },
];

const ProductCategories = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            อุปกรณ์ไอทีที่เรารับซื้อ
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span className="font-semibold text-primary">Server • Desktop PC • Notebook • Mac • Tablet • Monitor • Printer</span>
            <br />
            รับซื้อทุกยี่ห้อ ทุกรุ่น ประเมินราคายุติธรรม ชำระเงินทันที
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {categories.map((category, index) => {
            const LucideIcon = category.lucideIcon;
            return (
              <Card
                key={index}
                className="group p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 hover:border-primary/50 bg-card animate-fade-in relative overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Highlight Badge */}
                <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  {category.highlight}
                </div>

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                      <LucideIcon className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 animate-fade-in">
          <div className="inline-block bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-6 border-2 border-primary/20">
            <p className="text-lg font-semibold text-foreground mb-2">
              รับซื้อจำนวนมาก ราคาพิเศษ • โทรสอบถาม 085 918 7881
            </p>
            <p className="text-sm text-muted-foreground">
              สำหรับองค์กรธุรกิจ สถาบันการศึกษา หน่วยงานภาครัฐ • บริการประเมินราคาถึงสถานที่ (ฟรี)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
