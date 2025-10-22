import { Card } from "@/components/ui/card";
import { BadgeCheck, TrendingUp, MapPin, Clock } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "ราคายุติธรรม",
    description: "ประเมินราคาอย่างเป็นกลาง ให้ราคาที่ดีที่สุดในตลาด",
    color: "from-accent to-accent/70",
  },
  {
    icon: BadgeCheck,
    title: "น่าเชื่อถือ",
    description: "มีประสบการณ์มากกว่า 10 ปี ลูกค้าเชื่อใจนับพัน",
    color: "from-primary to-primary-glow",
  },
  {
    icon: MapPin,
    title: "รับถึงที่",
    description: "บริการไปรับสินค้าถึงหน้าบ้าน สะดวก ปลอดภัย",
    color: "from-secondary to-secondary/80",
  },
  {
    icon: Clock,
    title: "รวดเร็ว",
    description: "ประเมินราคาไว ตอบกลับภายใน 1 ชั่วโมง",
    color: "from-purple-500 to-purple-600",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ทำไมต้องเลือกเรา
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            บริการที่ครบครัน ด้วยความใส่ใจในทุกรายละเอียด
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 hover:border-primary/50 group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6 flex justify-center">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:shadow-lg transition-all duration-300 group-hover:rotate-6`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
