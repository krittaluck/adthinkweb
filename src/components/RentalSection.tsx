import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CalendarClock, Gauge, ShieldCheck, MessageCircle, Phone } from "lucide-react";

const packageOptions = [
  {
    title: "แพ็กเกจเช่า 6 เดือน",
    subtitle: "เหมาะกับบริษัททีมเล็กที่ต้องการเพิ่มเครื่องแบบไม่ผูกมัดยาว",
    points: [
      "เหมาะกับทีม 5-20 คน ที่ต้องการเครื่องเพิ่มทันที",
      "ยืดหยุ่นเรื่องงบประมาณ ไม่ต้องจ่ายก้อนใหญ่",
      "พร้อมใช้งานด้วย Windows ปรับจูนให้ลื่นสำหรับงานออฟฟิศ",
    ],
  },
  {
    title: "แพ็กเกจเช่า 12 เดือน",
    subtitle: "เหมาะกับธุรกิจที่มีพนักงานไม่เกิน 30 คนและต้องคุมต้นทุนรายเดือน",
    points: [
      "ต้นทุนต่อเดือนคุ้มค่ากว่าเมื่อเทียบกับระยะสั้น",
      "ลดภาระลงทุนเครื่องใหม่ในช่วงราคาอะไหล่สูง",
      "เหมาะกับทีม 15-30 คน ที่ต้องการสเปกมาตรฐานทั้งออฟฟิศ",
    ],
  },
];

const lineMessage = encodeURIComponent(
  "สวัสดีครับ สนใจแพ็กเกจเช่าคอมพิวเตอร์ 6-12 เดือน รบกวนแนะนำรุ่นที่เหมาะกับงานให้หน่อยครับ"
);

const RentalSection = () => {
  const openLineChat = () => {
    window.open(`https://line.me/R/oaMessage/@krit.park/?${lineMessage}`, "_blank");
  };

  const goToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              โซลูชันเช่าคอมสำหรับองค์กรขนาดเล็ก
              <br />
              รองรับทีมงานไม่เกิน 30 คน
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              ทางออกสำหรับช่วงที่ราคา RAM และอุปกรณ์ M.2 สูงขึ้น
              ช่วยให้ธุรกิจเริ่มใช้งานได้ทันทีโดยไม่ต้องลงทุนเครื่องใหม่ทั้งชุด
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 animate-fade-in">
            <Card className="p-5 border-2 bg-card/90">
              <div className="flex items-center gap-3 mb-2">
                <CalendarClock className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">เหมาะกับทีมเล็ก</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                ออกแบบแพ็กเกจให้ธุรกิจที่มีพนักงานไม่เกิน 30 คน
              </p>
            </Card>
            <Card className="p-5 border-2 bg-card/90">
              <div className="flex items-center gap-3 mb-2">
                <Gauge className="w-5 h-5 text-accent" />
                <h3 className="font-bold text-lg">พร้อมทำงานได้ทันที</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                เหมาะกับงานเอกสาร บัญชี ฝ่ายขาย และระบบหลังบ้าน
              </p>
            </Card>
            <Card className="p-5 border-2 bg-card/90">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <h3 className="font-bold text-lg">คุมงบง่าย</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                จ่ายรายเดือน วางแผนค่าใช้จ่ายได้ชัดเจนในแต่ละไตรมาส
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {packageOptions.map((pkg) => (
              <Card key={pkg.title} className="p-7 border-2 hover:border-primary/40 transition-colors animate-fade-in">
                <h3 className="text-2xl font-bold text-foreground mb-2">{pkg.title}</h3>
                <p className="text-muted-foreground mb-5">{pkg.subtitle}</p>
                <ul className="space-y-3">
                  {pkg.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-foreground/90">
                      <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <Card className="p-8 border-2 border-primary/20 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 animate-fade-in">
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                แจ้งจำนวนพนักงาน แล้วเราจัดแพ็กเกจให้เหมาะกับทีมคุณ
              </h3>
              <p className="text-muted-foreground mb-6">
                เหมาะสำหรับบริษัทที่มีทีมงานไม่เกิน 30 คน
                ระบุจำนวนเครื่องและลักษณะงานเพื่อรับข้อเสนอที่พอดีกับงบ
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={openLineChat}
                  className="text-base py-6 px-7 bg-secondary hover:bg-secondary/90 shadow-lg"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  คุยแพ็กเกจทาง LINE
                </Button>
                <Button
                  variant="outline"
                  onClick={goToContact}
                  className="text-base py-6 px-7 border-2"
                >
                  ดูช่องทางติดต่อทั้งหมด
                </Button>
                <Button
                  variant="outline"
                  onClick={() => (window.location.href = "tel:0859187881")}
                  className="text-base py-6 px-7 border-2"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  โทร 085 918 7881
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default RentalSection;
