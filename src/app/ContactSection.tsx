import React, { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  AlertCircle,
  Utensils,
  Star,
  ExternalLink,
} from "lucide-react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useLoadScript,
} from "@react-google-maps/api";

// Google Maps configuration
const libraries: (
  | "places"
  | "drawing"
  | "geometry"
  | "localContext"
  | "visualization"
)[] = ["places"];
const mapContainerStyle = {
  width: "100%",
  height: "28rem",
};

// Krishna Veg restaurant location
const restaurantLocation = {
  id: 1,
  name: "Krishna Veg Restaurant",
  address: "Plot No 166, Sector 25, Appu Ghar Road",
  area: "Nigdi Pradhikaran, Pune - 411044",
  landmark: "Lig Colony, Near Transport Nagar",
  phone: "+91-9876543210",
  email: "info@krishnaveg.com",
  coordinates: { lat: 18.6298, lng: 73.7997 }, // Nigdi coordinates
  rating: 3.8,
  reviews: 8834,
  hours: "Mon-Sun: 8:00 AM - 11:00 PM",
  cuisine: "Pure Vegetarian • North Indian • South Indian • Chinese",
  priceRange: "₹500 for two",
  specialties: "Krishna Special Ghee Biryani, Dosas, Unlimited Breakfast",
};

// Map center
const center = restaurantLocation.coordinates;

// Map styles with restaurant theme
const mapStyles = [
  {
    featureType: "poi.business",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.medical",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#f5f1e8" }],
  },
  {
    featureType: "water",
    stylers: [{ color: "#aadaff" }],
  },
];

const mapOptions = {
  styles: mapStyles,
  disableDefaultUI: true,
  zoomControl: true,
  mapTypeControl: false,
  scaleControl: false,
  streetViewControl: false,
  rotateControl: false,
  fullscreenControl: true,
};

// Form validation schema for restaurant inquiries
const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^(\+91|91)?[6-9]\d{9}$/,
      "Please enter a valid Indian phone number (10 digits starting with 6-9)"
    ),
  inquiryType: z.string().min(1, "Please select inquiry type"),
  partySize: z.string().min(1, "Please select party size"),
  message: z
    .string()
    .min(1, "Message is required")
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

// Google Maps Component
const GoogleMapSection = () => {
  const [map, setMap] = useState<any>(null);
  const [showInfoWindow, setShowInfoWindow] = useState(true);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
      "YOUR_GOOGLE_MAPS_API_KEY") as any,
    libraries: libraries as any,
  });

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback(map: google.maps.Map) {
    setMap(null);
  }, []);

  if (loadError) {
    return (
      <div className="h-96 w-full rounded-lg overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-12 w-12 text-orange-400 mx-auto mb-2" />
          <p className="text-gray-500">Error loading map</p>
          <p className="text-xs text-gray-400 mt-1">
            Krishna Veg Restaurant, Nigdi, Pune
          </p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="h-96 w-full rounded-lg overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-2"></div>
          <p className="text-gray-500">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={16}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={mapOptions}
      >
        <Marker
          position={restaurantLocation.coordinates}
          onClick={() => setShowInfoWindow(true)}
          icon={{
            path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
            fillColor: "#ea580c",
            fillOpacity: 1,
            strokeWeight: 0,
            scale: 1.8,
            anchor: new window.google.maps.Point(12, 24),
          }}
        />

        {showInfoWindow && (
          <InfoWindow
            position={restaurantLocation.coordinates}
            onCloseClick={() => setShowInfoWindow(false)}
          >
            <div className="p-4 max-w-sm">
              <div className="flex items-start space-x-3">
                <div className="bg-orange-600 p-2 rounded-full flex-shrink-0">
                  <Utensils className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">
                    {restaurantLocation.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-1">
                    {restaurantLocation.address}
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    {restaurantLocation.area}
                  </p>
                  <p className="text-xs text-orange-600 mb-3">
                    {restaurantLocation.landmark}
                  </p>

                  <div className="mb-3">
                    <div className="flex items-center mb-1">
                      <div className="flex text-yellow-400">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                        <Star className="w-3 h-3 fill-current text-yellow-200" />
                      </div>
                      <span className="text-xs text-gray-500 ml-1">
                        {restaurantLocation.rating} (
                        {restaurantLocation.reviews}+ reviews)
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">
                      {restaurantLocation.cuisine}
                    </p>
                    <p className="text-xs text-orange-600 font-medium mb-1">
                      {restaurantLocation.priceRange}
                    </p>
                  </div>

                  <p className="text-xs text-gray-500 mb-3">
                    {restaurantLocation.hours}
                  </p>

                  <div className="flex space-x-2">
                    <a
                      href={`tel:${restaurantLocation.phone}`}
                      className="inline-flex items-center space-x-1 text-xs bg-orange-600 text-white px-3 py-1 rounded-full hover:bg-orange-700 transition-colors"
                    >
                      <Phone className="h-3 w-3" />
                      <span>Call</span>
                    </a>
                    <a
                      href="https://zomato.com/krishna-veg-nigdi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs bg-red-600 text-white px-3 py-1 rounded-full hover:bg-red-700 transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

// Contact Section Component
const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      const cleanedPhone = data.phone.replace(/[\s-]/g, "");

      const subject = encodeURIComponent(
        `${data.inquiryType} Inquiry from ${data.name} - Krishna Veg Restaurant`
      );

      const body = encodeURIComponent(
        `Hello Krishna Veg Team,\n\n` +
          `I would like to make an inquiry about your restaurant.\n\n` +
          `Name: ${data.name}\n` +
          `Email: ${data.email}\n` +
          `Phone: ${cleanedPhone}\n` +
          `Inquiry Type: ${data.inquiryType}\n` +
          `Party Size: ${data.partySize}\n\n` +
          `Message:\n${data.message}\n\n` +
          `Please contact me with more information.\n\n` +
          `Thank you,\n${data.name}`
      );

      const mailtoLink = `mailto:${restaurantLocation.email}?subject=${subject}&body=${body}`;
      window.location.href = mailtoLink;

      reset();

      alert(
        "Your email client has been opened with the message. Please send the email to complete your inquiry!"
      );
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(
        "There was an error processing your request. Please try calling us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
            <MapPin className="h-8 w-8 text-orange-400 mx-6" />
            <div className="w-20 h-px bg-gradient-to-r from-orange-400 via-transparent to-orange-400"></div>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-orange-400 to-gray-900 bg-clip-text text-transparent">
            VISIT KRISHNA VEG
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience authentic pure vegetarian cuisine at our restaurant in
            Nigdi, Pune. We're here to serve you delicious meals in a welcoming
            atmosphere.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Restaurant Information & Map */}
          <div className="space-y-8">
            {/* Google Maps */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-wide">
                FIND US ON MAP
              </h3>
              <GoogleMapSection />
              <p className="text-sm text-gray-500 mt-3 text-center">
                Click on the marker to view restaurant details
              </p>
            </div>

            {/* Restaurant Details */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-3 rounded-full">
                  <Utensils className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-orange-400 tracking-wide">
                    KRISHNA VEG
                  </h3>
                  <p className="text-sm text-gray-600">
                    Pure Vegetarian Restaurant
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        ADDRESS
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {restaurantLocation.address}
                        <br />
                        {restaurantLocation.area}
                        <br />
                        <span className="text-orange-400 font-medium">
                          {restaurantLocation.landmark}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        PHONE
                      </h4>
                      <a
                        href={`tel:${restaurantLocation.phone}`}
                        className="text-orange-400 hover:text-orange-600 transition-colors text-lg font-medium"
                      >
                        {restaurantLocation.phone}
                      </a>
                      <p className="text-gray-500 text-sm">
                        Call for reservations & takeaway
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Star className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        RATING
                      </h4>
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-2">
                          {[...Array(4)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                          <Star className="w-4 h-4 fill-current text-yellow-200" />
                        </div>
                        <span className="text-gray-600 text-sm">
                          {restaurantLocation.rating}/5 (
                          {restaurantLocation.reviews}+ reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        HOURS
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Monday - Sunday
                        <br />
                        <span className="font-medium">8:00 AM - 11:00 PM</span>
                      </p>
                      <p className="text-orange-400 text-xs font-medium mt-1">
                        Open All Days
                      </p>
                      <p className="text-gray-500 text-xs mt-2">
                        Breakfast: 8:00 AM - 11:00 AM
                        <br />
                        Lunch & Dinner: All day
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        EMAIL
                      </h4>
                      <a
                        href={`mailto:${restaurantLocation.email}`}
                        className="text-orange-400 hover:text-orange-600 transition-colors text-sm"
                      >
                        {restaurantLocation.email}
                      </a>
                      <p className="text-gray-500 text-xs">
                        For inquiries & feedback
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Utensils className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        SPECIALTIES
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {restaurantLocation.specialties}
                      </p>
                      <p className="text-orange-400 text-sm font-medium mt-1">
                        {restaurantLocation.priceRange}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Order Actions */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">
                  QUICK ORDER
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://zomato.com/krishna-veg-nigdi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Order on Zomato</span>
                  </a>
                  <a
                    href="https://swiggy.com/restaurants/krishna-veg-nigdi-pune-39771"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-orange-500 text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Order on Swiggy</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 shadow-xl border border-gray-100 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-wide">
              GET IN TOUCH
            </h3>
            <p className="text-gray-600 mb-6">
              Have questions or special requests? We'd love to hear from you!
            </p>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input
                  {...register("name")}
                  type="text"
                  placeholder="Full Name *"
                  className={`w-full p-4 border ${
                    errors.name ? "border-red-500" : "border-gray-200"
                  } bg-white rounded-lg focus:outline-none focus:border-orange-400 transition-colors`}
                />
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="Phone Number *"
                  className={`w-full p-4 border ${
                    errors.phone ? "border-red-500" : "border-gray-200"
                  } bg-white rounded-lg focus:outline-none focus:border-orange-400 transition-colors`}
                />
              </div>
              {(errors.name || errors.phone) && (
                <div className="text-red-600 text-sm">
                  {errors.name && (
                    <div className="flex items-center mb-1">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      <span>{errors.name.message}</span>
                    </div>
                  )}
                  {errors.phone && (
                    <div className="flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      <span>{errors.phone.message}</span>
                    </div>
                  )}
                </div>
              )}

              <div>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="Email Address *"
                  className={`w-full p-4 border ${
                    errors.email ? "border-red-500" : "border-gray-200"
                  } bg-white rounded-lg focus:outline-none focus:border-orange-400 transition-colors`}
                />
                {errors.email && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    <span>{errors.email.message}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <select
                    {...register("inquiryType")}
                    className={`w-full p-4 border ${
                      errors.inquiryType ? "border-red-500" : "border-gray-200"
                    } bg-white rounded-lg focus:outline-none focus:border-orange-400 transition-colors`}
                  >
                    <option value="">Inquiry Type *</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Catering Order">Catering Order</option>
                    <option value="Party Booking">Party Booking</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Special Dietary Needs">
                      Special Dietary Needs
                    </option>
                    <option value="Bulk Order">Bulk Order</option>
                  </select>
                </div>
                <div>
                  <select
                    {...register("partySize")}
                    className={`w-full p-4 border ${
                      errors.partySize ? "border-red-500" : "border-gray-200"
                    } bg-white rounded-lg focus:outline-none focus:border-orange-400 transition-colors`}
                  >
                    <option value="">Party Size *</option>
                    <option value="1-2 people">1-2 people</option>
                    <option value="3-4 people">3-4 people</option>
                    <option value="5-8 people">5-8 people</option>
                    <option value="9-15 people">9-15 people</option>
                    <option value="16+ people">16+ people</option>
                    <option value="Large Event">Large Event (50+)</option>
                  </select>
                </div>
              </div>
              {(errors.inquiryType || errors.partySize) && (
                <div className="text-red-600 text-sm">
                  {errors.inquiryType && (
                    <div className="flex items-center mb-1">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      <span>{errors.inquiryType.message}</span>
                    </div>
                  )}
                  {errors.partySize && (
                    <div className="flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      <span>{errors.partySize.message}</span>
                    </div>
                  )}
                </div>
              )}

              <div>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder="Your message, special requests, preferred timing, or dietary requirements *"
                  className={`w-full p-4 border ${
                    errors.message ? "border-red-500" : "border-gray-200"
                  } bg-white rounded-lg focus:outline-none focus:border-orange-400 transition-colors resize-none`}
                />
                {errors.message && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    <span>{errors.message.message}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                onClick={handleSubmit(onSubmit)}
                className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white py-4 text-sm tracking-widest font-bold hover:shadow-lg transition-all duration-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {isSubmitting ? "OPENING EMAIL..." : "SEND MESSAGE"}
              </button>

              <p className="text-gray-500 text-sm text-center leading-relaxed">
                We'll respond to your inquiry within 24 hours during business
                hours. For immediate assistance, please call us directly.
              </p>
            </div>

            {/* Direct Contact Actions */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="space-y-3">
                <a
                  href={`tel:${restaurantLocation.phone}`}
                  className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now - {restaurantLocation.phone}</span>
                </a>
                <a
                  href="https://krishnaveg-menu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-400 to-orange-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300"
                >
                  <Utensils className="h-4 w-4" />
                  <span>View Our Menu</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
