const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true,"Please enter the title"],
        trim: true
    },

    description: {
        type: String,
        required: [true,"Please enter the description"]
    },

    category: {
        type: String,
        required: [true,"please enter the category"]
    },

    imageUrl: {
        type: String,
        required: [true,"please enter the imageUrl"]
    },

    venue: {
        type: String,
        required: [true,"Please enter the venue"]
    },

    location: {
        city: {
            type: String,
            required:[true,"Please enter the city"]
        },
        state: {
            type: String,
            required: [true,"Please enter the state"]
        },
        country: {
            type: String,
            required: [true,"Please enter the country"]
        },
        address: {
            type: String,
            required: [true,"Please enter the address"]
        }
    },

    startDate: {
        type: Date,
        required: [true,"Please enter the startDate"]
    },

    endDate: {
        type: Date,
        required: [true,"Please enter the endDate"]
    },

    mode: {
        type: String,
        enum: ["Online", "Offline", "Hybrid"],
        required: [true,"Please enter the mode"]
    },

    capacity: {
        type: Number,
        required: [true,"Please enter the capacity"],
        min: [1,"Capacity must be atleast 1"]
    },

    registeredCount: {
        type: Number,
        default: 0,
        required: [true,"Please enter the registered count"],
        min: [0,"Capacity must be atleast 1"]
    },

    registrationDeadline: {
        type: Date,
        required: [true,"Please enter the registration Dead line"]
    },

    registrationFee: {
        amount: {
            type: Number,
            required: [true,"Please enter the amount"],
            min: [0,"Capacity must be atleast 1"]
        },
        currency: {
            type: String,
            default: "INR"
        }
    },

    organizer: {
        name: {
            type: String,
            required: [true,"Please enter the name"]
        },
        email: {
            type: String,
            required: [true,"Please enter the email"]
        }
    },

    tags: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ["published", "draft", "archived"],
        default: "draft"
    },

    featured: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });


const eventModel = mongoose.model('events',eventSchema);
module.exports = eventModel;
