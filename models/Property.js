const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
  title: String,
  location: String,
  price: Number,
  type: String,
  bedrooms: Number,
  bathrooms: Number,
  area: String,
  areaNum: Number,
  perSqft: Number,
  status: String,
  furnishing: String,
  purchase: String,
  verified: Boolean,
  featured: Boolean,
  views: Number,
  dealer: {
    name: String,
    tag: String,
    logo: String,
  },
  builder: String,
  image: String,
  gallaryimages: [String],
  sectionImages: {
    overview: String,
    highlights: String,
    amenities: String,
    reviews: String,
    faqs: String,
    agent: String,
    enquiry: String,
  },
  description: String,
  highlights: [String],
  amenities: [String],
  specifications: {
    flooring: String,
    doors: String,
    windows: String,
    kitchen: String,
  },
  video: String,
  reviews: [String],
  faqs: [
    {
      q: String,
      a: String,
    },
  ],
  agent: {
    name: String,
    email: String,
    phone: String,
    image: String,
  },
});

const Property = mongoose.model("Property", propertySchema);

module.exports = Property;
