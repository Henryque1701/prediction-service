const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({
    dataId: {
        type: String
    },
    features: {
        type: [Number],
        required: true
    },
    prediction: {
        type: Number,
        required: true
    },
    featureCount: {
        type: Number
    },
    source: {
        type: String
    },
    correlationId: {
        type: String
    },
    latencyMs: {
        type: Number
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Prediction", predictionSchema);
