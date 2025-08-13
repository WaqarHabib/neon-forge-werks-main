import { MapPin, MessageCircle, Phone } from "lucide-react";

const ContactBanner = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Location */}
          <div className="flex items-center space-x-3 text-sm lg:text-base">
            <MapPin size={20} className="text-primary flex-shrink-0" />
            <span className="text-muted-foreground">
              <span className="hidden sm:inline">
                23Km Multan Road, near Diamond Foam factory, Sayyad Nagar Plot #10, Mohlanwal, Lahore
              </span>
              <span className="sm:hidden">
                Mohlanwal, Lahore
              </span>
            </span>
          </div>

          {/* Contact Actions */}
          <div className="flex items-center space-x-4">
            {/* WhatsApp */}
            <a
              href="https://wa.me/923207459601"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
            >
              <MessageCircle size={18} />
              <span className="font-medium">WhatsApp</span>
            </a>

            {/* Phone */}
            <a
              href="tel:+923207459601"
              className="flex items-center space-x-2 btn-neon"
            >
              <Phone size={18} />
              <span className="font-medium">Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactBanner;