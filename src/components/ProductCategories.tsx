import { Card } from "@/components/ui/card";
import iconDesktop from "@/assets/icon-desktop.png";
import iconNotebook from "@/assets/icon-notebook.png";
import iconMonitor from "@/assets/icon-monitor.png";
import iconAccessories from "@/assets/icon-accessories.png";

const categories = [
  {
    title: "Desktop PC",
    description: "คอมพิวเตอร์ตั้งโต๊ะ ทุกยี่ห้อ ทุกรุ่น",
    icon: iconDesktop,
  },
  {
    title: "Notebook",
    description: "โน๊ตบุค แล็ปท็อป ทุกสภาพ",
    icon: iconNotebook,
  },
  {
    title: "Monitor",
    description: "จอมอนิเตอร์ LCD, LED ทุกขนาด",
    icon: iconMonitor,
  },
  {
    title: "Accessories",
    description: "คีย์บอร์ด เมาส์ และอุปกรณ์เสริม",
    icon: iconAccessories,
  },
];

const ProductCategories = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            สินค้าที่เรารับซื้อ
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            รับซื้ออุปกรณ์คอมพิวเตอร์ทุกประเภท ไม่ว่าจะสภาพใหม่หรือเก่า
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 hover:border-primary/50 bg-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 flex justify-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                  <img
                    src={category.icon}
                    alt={category.title}
                    className="w-16 h-16 object-contain"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {category.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
