const predictionService = require("../services/prediction.service");

// Comprobar el estado del microservicio
function health(req, res) {
    res.status(200).json({
        status: "ok",
        service: "prediction-service"
    });
}

// Comprobar si el modelo está cargado
function ready(req, res) {
    if (predictionService.isReady()) {
        return res.status(200).json({
            ready: true,
            modelVersion: "v1.0"
        });
    }

    return res.status(503).json({
        ready: false,
        modelVersion: "v1.0",
        message: "Model is not ready"
    });
}

// Consultar características
function getFeatures(req, res) {
    res.json({
        features: predictionService.getFeatures()
    });
}

// Procesar petición de predicción
async function predict(req, res) {
    try {
        const { features, meta = {} } = req.body || {};

        const { prediction, latencyMs } =
            await predictionService.predict(features);

        const prediccionGuardada = await predictionService.savePrediction({
            dataId: meta.dataId,
            features: features,
            prediction: prediction,
            featureCount: meta.featureCount || features.length,
            source: meta.source,
            correlationId: meta.correlationId,
            latencyMs: latencyMs
        });

        res.status(201).json({
            predictionId: prediccionGuardada._id,
            prediction: prediccionGuardada.prediction,
            timestamp: prediccionGuardada.createdAt,
            latencyMs: prediccionGuardada.latencyMs
        });

    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            error: error.status === 400 || error.status === 503
                ? error.message
                : "Error al ejecutar la predicción"
        });
    }
}

module.exports = {
    health,
    ready,
    getFeatures,
    predict
};
