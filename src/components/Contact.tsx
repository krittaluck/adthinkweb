import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const [showLineDialog, setShowLineDialog] = useState(false);
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ติดต่อเรา
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            ช่องทางติดต่อและสอบถามเพิ่มเติม
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 shadow-2xl border-2 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Contact Info */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      โทรศัพท์
                    </h3>
                    <p className="text-muted-foreground">085 918 7881</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      LINE ID
                    </h3>
                    <p className="text-muted-foreground">krit.park</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      อีเมล
                    </h3>
                    <p className="text-muted-foreground">adthinkweb@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      เวลาทำการ
                    </h3>
                    <p className="text-muted-foreground">จันทร์ - เสาร์: 9:00 - 18:00</p>
                    <p className="text-muted-foreground">อาทิตย์: 10:00 - 16:00</p>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="flex flex-col justify-center space-y-6 bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-2xl">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    พื้นที่ให้บริการ
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    กรุงเทพและปริมณฑล
                    <br />
                    ต่างจังหวัด (ติดต่อสอบถาม)
                  </p>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={() => setShowLineDialog(true)}
                    className="w-full py-6 text-lg bg-secondary hover:bg-secondary/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    ติดต่อทาง LINE
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full py-6 text-lg border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    onClick={() => window.location.href = 'tel:0859187881'}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    โทรสอบถาม
                  </Button>
                </div>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <p className="text-muted-foreground">
                <strong className="text-foreground">กลุ่มลูกค้า:</strong> บริษัท องค์กรธุรกิจ สถาบันการศึกษา หน่วยงานภาครัฐและเอกชน
                <br />
                สำหรับการซื้อจำนวนมาก ติดต่อเพื่อขอราคาพิเศษ
              </p>
            </div>
          </Card>
        </div>

        {/* Line QR Code Dialog */}
        <Dialog open={showLineDialog} onOpenChange={setShowLineDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center">
                เพิ่มเพื่อนทาง LINE
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center space-y-4 py-6">
              <img
                src="/line.jpg"
                alt="Line QR Code"
                className="w-full max-w-sm rounded-lg shadow-lg"
              />
              <p className="text-center text-muted-foreground">
                สแกน QR Code เพื่อเพิ่มเพื่อนและติดต่อเรา
              </p>
              <p className="text-center font-semibold text-lg">
                LINE ID: krit.park
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Contact;
