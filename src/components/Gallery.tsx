import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, ZoomIn } from "lucide-react";
import com001 from "@/assets/IMG_3401.webp";
import com002 from "@/assets/IMG_3402.webp";
import com003 from "@/assets/IMG_3403.webp";
import com004 from "@/assets/IMG_3404.webp";
import com005 from "@/assets/IMG_3405.webp";
import com006 from "@/assets/IMG_3406.webp";
import com007 from "@/assets/IMG_3407.webp";
import com008 from "@/assets/IMG_3409.webp";
import com009 from "@/assets/IMG_3410.webp";
const Gallery = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  const galleryImages = [
    {
      src: com001,
      alt: "คอมพิวเตอร์มือสอง 1",
      title: "Desktop คุณภาพดี",
    },
    {
      src: com002,
      alt: "คอมพิวเตอร์มือสอง 2",
      title: "Notebook มือสอง",
    },
    {
      src: com003,
      alt: "คอมพิวเตอร์มือสอง 3",
      title: "คลังสินค้า",
    },
    {
      src: com004,
      alt: "คอมพิวเตอร์มือสอง 4",
      title: "จอมอนิเตอร์",
    },
    {
      src: com005,
      alt: "คอมพิวเตอร์มือสอง 5",
      title: "อุปกรณ์เสริม",
    },
    {
      src: com006,
      alt: "คอมพิวเตอร์มือสอง 6",
      title: "สินค้าหลากหลาย",
    },
    {
      src: com007,
      alt: "คอมพิวเตอร์มือสอง 7",
      title: "สต็อคสินค้า",
    },
    {
      src: com008,
      alt: "คอมพิวเตอร์มือสอง 8",
      title: "คอมพิวเตอร์คุณภาพ",
    },
    {
      src: com009,
      alt: "คอมพิวเตอร์มือสอง 9",
      title: "บริการรับซื้อ",
    },
  ];

  const displayedImages = showAll ? galleryImages : galleryImages.slice(0, 6);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ภาพตัวอย่างสินค้า
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            ตัวอย่างอุปกรณ์ที่เรารับซื้อจากองค์กรและธุรกิจต่างๆ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {displayedImages.map((image, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-300 animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-primary-foreground">
                    <ZoomIn className="w-12 h-12 mx-auto mb-2" />
                    <h3 className="font-bold text-lg">{image.title}</h3>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {!showAll && galleryImages.length > 6 && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setShowAll(true)}
              size="lg"
              className="px-8 py-6 text-lg bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              ดูทั้งหมด ({galleryImages.length} รูป)
            </Button>
          </div>
        )}

        {showAll && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setShowAll(false)}
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-2"
            >
              ย่อกลับ
            </Button>
          </div>
        )}

        <div className="text-center mt-8">
          <p className="text-muted-foreground text-lg">
            ภาพตัวอย่างสินค้าจริงที่เรารับซื้อ
          </p>
        </div>
      </div>

      {/* Image Lightbox Modal */}
      <Dialog
        open={selectedImage !== null}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-5xl p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-2xl font-bold flex items-center justify-between">
              <span>{selectedImage?.title}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedImage(null)}
                className="hover:bg-muted"
              >
                <X className="w-6 h-6" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          <div className="p-6">
            {selectedImage && (
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-lg"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
