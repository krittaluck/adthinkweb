import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Phone, MessageCircle, FileText } from "lucide-react";
import heroImage from "@/assets/hero-computers.jpg";
import QuoteRequest from "@/components/QuoteRequest";

const Hero = () => {
  const [showLineDialog, setShowLineDialog] = useState(false);
  const [showQuoteDialog, setShowQuoteDialog] = useState(false);
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Computer Equipment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            บริการรับซื้ออุปกรณ์คอมพิวเตอร์
            <br />
            <span className="bg-gradient-to-r from-secondary via-secondary to-accent bg-clip-text text-transparent">
              สำหรับองค์กรและธุรกิจ
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 leading-relaxed">
            รับซื้อเซิร์ฟเวอร์ คอมพิวเตอร์ โน๊ตบุ๊ค และอุปกรณ์ไอทีองค์กร
            <br />
            ประเมินราคายุติธรรม ดำเนินการรวดเร็ว บริการรับถึงสถานที่
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => setShowQuoteDialog(true)}
              className="text-lg px-8 py-6 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <FileText className="mr-2 h-5 w-5" />
              ขอใบเสนอราคา
            </Button>
            <Button
              size="lg"
              onClick={() => setShowLineDialog(true)}
              className="text-lg px-8 py-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              ติดต่อทาง LINE
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground hover:text-primary backdrop-blur-sm transition-all duration-300 hover:scale-105"
              onClick={() => window.location.href = 'tel:0859187881'}
            >
              <Phone className="mr-2 h-5 w-5" />
              โทรสอบถาม 085 918 7881
            </Button>
          </div>
        </div>
      </div>

      {/* Floating decoration */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full animate-pulse" />
        </div>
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

      {/* Quote Request Dialog */}
      <QuoteRequest open={showQuoteDialog} onOpenChange={setShowQuoteDialog} />
    </section>
  );
};

export default Hero;
