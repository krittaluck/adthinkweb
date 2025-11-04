import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FileText, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

interface QuoteRequestProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QuoteRequest = ({ open, onOpenChange }: QuoteRequestProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [productTypes, setProductTypes] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    brand: "",
    model: "",
    quantity: "1",
    details: "",
    contactMethod: "line",
  });

  const productOptions = [
    { id: "server", label: "Server (เซิร์ฟเวอร์)" },
    { id: "desktop", label: "Desktop PC (คอมพิวเตอร์ตั้งโต๊ะ)" },
    { id: "notebook", label: "Notebook (โน๊ตบุ๊ค)" },
    { id: "mac", label: "MacBook / iMac" },
    { id: "tablet", label: "Tablet (iPad / Android Tablet)" },
    { id: "monitor", label: "Monitor (จอมอนิเตอร์)" },
    { id: "printer", label: "Printer (เครื่องปริ้นท์ / สแกน / ถ่ายเอกสาร)" },
    { id: "accessories", label: "อุปกรณ์เสริม (คีย์บอร์ด เมาส์ ฯลฯ)" },
    { id: "other", label: "อื่นๆ" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // แปลง productTypes เป็นข้อความ
    const selectedProducts = productTypes
      .map((id) => productOptions.find((opt) => opt.id === id)?.label)
      .join(", ");

    // สร้างข้อความสำหรับส่งทาง LINE
    const message = `🔔 ขอใบเสนอราคา

👤 ชื่อ: ${formData.name}
📞 เบอร์โทร: ${formData.phone}
📧 อีเมล: ${formData.email}

📦 ประเภทสินค้า: ${selectedProducts || "-"}
🏷️ ยี่ห้อ: ${formData.brand || "-"}
📱 รุ่น: ${formData.model || "-"}
🔢 จำนวน: ${formData.quantity} เครื่อง

📝 รายละเอียดเพิ่มเติม:
${formData.details || "-"}

📞 ติดต่อกลับทาง: ${formData.contactMethod === "line" ? "LINE" : formData.contactMethod === "phone" ? "โทรศัพท์" : "อีเมล"}`;

    // ส่งอีเมลผ่าน EmailJS
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_phone: formData.phone,
            from_email: formData.email,
            product_types: selectedProducts,
            brand: formData.brand || "-",
            model: formData.model || "-",
            quantity: formData.quantity,
            details: formData.details || "-",
            contact_method: formData.contactMethod === "line" ? "LINE" : formData.contactMethod === "phone" ? "โทรศัพท์" : "อีเมล",
            to_email: "adthinkweb@gmail.com",
          },
          publicKey
        );
        console.log("Email sent successfully!");
        setEmailSent(true);
      }
    } catch (error) {
      console.error("Failed to send email:", error);
      setEmailSent(false);
      // ไม่แสดง error ให้ user เพราะยังมี LINE เป็น fallback
    }

    // เปิด LINE เฉพาะเมื่อผู้ใช้เลือกติดต่อผ่าน LINE
    if (formData.contactMethod === "line") {
      const lineUrl = `https://line.me/R/oaMessage/@krit.park/?${encodeURIComponent(message)}`;
      window.open(lineUrl, "_blank");
    }

    // แสดงข้อความสำเร็จ
    setSubmitted(true);

    // รีเซ็ตฟอร์มหลัง 3 วินาที
    setTimeout(() => {
      setSubmitted(false);
      setEmailSent(false);
      setProductTypes([]);
      setFormData({
        name: "",
        phone: "",
        email: "",
        brand: "",
        model: "",
        quantity: "1",
        details: "",
        contactMethod: "line",
      });
      onOpenChange(false);
    }, 3000);
  };

  const handleProductTypeChange = (productId: string, checked: boolean) => {
    if (checked) {
      setProductTypes((prev) => [...prev, productId]);
    } else {
      setProductTypes((prev) => prev.filter((id) => id !== productId));
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <CheckCircle className="w-16 h-16 text-accent animate-bounce" />
            <h3 className="text-2xl font-bold text-center">ส่งข้อมูลสำเร็จ!</h3>
            {emailSent && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">ส่งอีเมลสำเร็จแล้ว</span>
              </div>
            )}
            <p className="text-center text-muted-foreground">
              เราจะติดต่อกลับภายใน 24 ชั่วโมง
              <br />
              ขอบคุณที่ใช้บริการค่ะ
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            ขอใบเสนอราคา
          </DialogTitle>
          <DialogDescription>
            กรอกข้อมูลด้านล่าง เราจะติดต่อกลับภายใน 24 ชั่วโมง
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          {/* ข้อมูลส่วนตัว */}
          <Card className="p-6 space-y-4">
            <h3 className="font-semibold text-lg">ข้อมูลติดต่อ</h3>

            <div className="space-y-2">
              <Label htmlFor="name">ชื่อ-นามสกุล *</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="กรอกชื่อ-นามสกุล"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">เบอร์โทรศัพท์ *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="08X-XXX-XXXX"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">อีเมล</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="example@email.com"
                />
              </div>
            </div>
          </Card>

          {/* ข้อมูลสินค้า */}
          <Card className="p-6 space-y-4">
            <h3 className="font-semibold text-lg">ข้อมูลสินค้า</h3>

            <div className="space-y-3">
              <Label>ประเภทสินค้า *</Label>
              <div className="space-y-2">
                {productOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={option.id}
                      checked={productTypes.includes(option.id)}
                      onCheckedChange={(checked) => handleProductTypeChange(option.id, checked as boolean)}
                    />
                    <label
                      htmlFor={option.id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">ยี่ห้อ</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => handleChange("brand", e.target.value)}
                  placeholder="เช่น Dell, HP, Lenovo"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">รุ่น</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) => handleChange("model", e.target.value)}
                  placeholder="เช่น Latitude 7490"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">จำนวน (เครื่อง)</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="details">รายละเอียดเพิ่มเติม</Label>
              <Textarea
                id="details"
                value={formData.details}
                onChange={(e) => handleChange("details", e.target.value)}
                placeholder="สเปค, สภาพสินค้า, อุปกรณ์ที่มี หรือข้อมูลอื่นๆ"
                rows={4}
              />
            </div>
          </Card>

          {/* ช่องทางติดต่อกลับ */}
          <Card className="p-6 space-y-4">
            <h3 className="font-semibold text-lg">ติดต่อกลับทาง</h3>
            <Select
              value={formData.contactMethod}
              onValueChange={(value) => handleChange("contactMethod", value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="line">LINE</SelectItem>
                <SelectItem value="phone">โทรศัพท์</SelectItem>
                <SelectItem value="email">อีเมล</SelectItem>
              </SelectContent>
            </Select>
          </Card>

          {/* ปุ่มส่ง */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              ยกเลิก
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              ส่งข้อมูล
            </Button>
          </div>

          <p className="text-sm text-center text-muted-foreground">
            * กรอกข้อมูลที่มีเครื่องหมาย * ให้ครบถ้วน
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default QuoteRequest;
