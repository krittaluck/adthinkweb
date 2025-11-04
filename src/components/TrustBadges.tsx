import { Card } from "@/components/ui/card";
import {
  Shield,
  Clock,
  DollarSign,
  Truck,
  Award,
  Users,
  CheckCircle,
  Star,
} from "lucide-react";

const TrustBadges = () => {
  const badges = [
    {
      icon: Award,
      title: "ประสบการณ์ 10+ ปี",
      description: "รับซื้อคอมพิวเตอร์มาอย่างต่อเนื่อง",
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      icon: DollarSign,
      title: "ราคายุติธรรม",
      description: "ประเมินราคาตามสภาพจริง โปร่งใส",
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      icon: Clock,
      title: "จ่ายเงินทันที",
      description: "โอนเงินเข้าบัญชีหรือเงินสดทันที",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: Truck,
      title: "รับถึงที่ ฟรี!",
      description: "บริการรับซื้อถึงหน้าบ้าน ไม่มีค่าใช้จ่าย",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      icon: Shield,
      title: "ปลอดภัย มั่นใจ",
      description: "ลบข้อมูลให้เรียบร้อย 100%",
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
    {
      icon: Users,
      title: "ลูกค้าองค์กรมากมาย",
      description: "บริษัท โรงเรียน หน่วยงานรัฐ ไว้วางใจ",
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
    },
    {
      icon: CheckCircle,
      title: "ตรวจสอบทุกชิ้น",
      description: "ทีมช่างมืออาชีพตรวจสภาพอย่างละเอียด",
      color: "text-teal-500",
      bg: "bg-teal-500/10",
    },
    {
      icon: Star,
      title: "รับซื้อจำนวนมาก",
      description: "ราคาพิเศษ สำหรับจำนวนมากกว่า 10 เครื่อง",
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            จุดเด่นบริการของเรา
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            บริการมาตรฐาน ประเมินราคายุติธรรม พร้อมความน่าเชื่อถือกว่า 10 ปี
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in border-2 hover:border-primary/50"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-full ${badge.bg} flex items-center justify-center`}
                  >
                    <Icon className={`w-8 h-8 ${badge.color}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-2">
                      {badge.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-2 border-primary/20">
            <div className="text-center space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                นโยบายการให้บริการ
              </h3>
              <p className="text-lg text-muted-foreground">
                หากท่านไม่พอใจกับราคาที่เสนอ เราจะไม่เรียกเก็บค่าใช้จ่ายใดๆ
                <br />
                <span className="font-semibold text-foreground">
                  ไม่มีค่าเดินทาง • ไม่มีค่าประเมิน
                </span>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
