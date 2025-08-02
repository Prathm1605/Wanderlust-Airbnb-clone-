const Joi = require('joi');
/*This is for listing schema */
//This is server side validation so that no one can send an empty request or other data type
module.exports.listingSchema = Joi.object({
  listings: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().min(0).required(),
    image: Joi.object({
      url: Joi.string().allow('', null).uri(), 
      filename: Joi.string().allow('', null), 
    }).optional(),
  }).required(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().required(), // <--- Double-check this is Joi.string()
  }).required(),
});

