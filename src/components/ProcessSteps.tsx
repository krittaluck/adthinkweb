import { MessageSquare, ClipboardCheck, Calendar, Banknote } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "1. ติดต่อเรา",
    description: "แจ้งรายละเอียดสินค้าที่ต้องการขาย ผ่าน LINE หรือโทรศัพท์",
  },
  {
    icon: ClipboardCheck,
    title: "2. ประเมินราคา",
    description: "ทีมงานจะประเมินราคาและแจ้งกลับอย่างรวดเร็ว",
  },
  {
    icon: Calendar,
    title: "3. นัดหมาย",
    description: "ถ้าตกลงราคา เรานัดวันเวลาไปรับสินค้าถึงที่",
  },
  {
    icon: Banknote,
    title: "4. รับเงินสด",
    description: "ตรวจสอบสินค้าและจ่ายเงินสดทันที",
  },
];

const ProcessSteps = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ขั้นตอนการขาย
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            ง่ายๆ เพียง 4 ขั้นตอน รวดเร็วไม่ยุ่งยาก
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative text-center animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0" />
                )}

                {/* Step content */}
                <div className="relative z-10">
                  <div className="mb-6 flex justify-center">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 animate-float">
                      <Icon className="w-14 h-14 text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed px-4">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
