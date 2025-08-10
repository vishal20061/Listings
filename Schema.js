const Joi = require("joi");

const listingSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  latitude:Joi.number(),
  longitude:Joi.number(),
  options:Joi.array(),
  image: Joi.string().allow("", null),
  price: Joi.number().required().min(100),
  country: Joi.string().required(),
  location: Joi.string().required(),
});


const reviewSchema = Joi.object({
  review:Joi.object({
    rating:Joi.number().required().min(1).max(100),
    comment:Joi.string().required(),
  }).required()
})

module.exports = { listingSchema, reviewSchema };