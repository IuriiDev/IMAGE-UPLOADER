/**
 * FormaFit Backend - ImageKit Authentication Service
 * 
 * Provides secure authentication tokens for ImageKit client-side uploads.
 * Designed for deployment on Render.com
 */

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

// ============================================================================
// Configuration
// ============================================================================

const config = {
    port: process.env.PORT || 3000,
    imagekit: {
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'private_oHjofq1iQEG7sW2nx30jYF8pO0I=',
        tokenExpireSeconds: 600 // 10 minutes
    }
};

// ============================================================================
// App Initialization
// ============================================================================

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ============================================================================
// Routes
// ============================================================================

/**
 * Health Check
 * GET /
 */
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        service: 'FormaFit ImageKit Auth',
        version: '1.0.0'
    });
});

/**
 * ImageKit Authentication
 * GET /imagekit-auth
 * 
 * Returns: { token, expire, signature }
 */
app.get('/imagekit-auth', (req, res) => {
    try {
        const authParams = generateImageKitAuth();
        res.json(authParams);
    } catch (error) {
        console.error('[ImageKit Auth Error]', error.message);
        res.status(500).json({
            error: 'Authentication generation failed',
            message: error.message
        });
    }
});

// ============================================================================
// ImageKit Authentication Logic
// ============================================================================

/**
 * Generates ImageKit authentication parameters
 * @returns {{ token: string, expire: number, signature: string }}
 */
function generateImageKitAuth() {
    const token = crypto.randomUUID();
    const expire = Math.floor(Date.now() / 1000) + config.imagekit.tokenExpireSeconds;
    const signature = createSignature(token, expire);

    return { token, expire, signature };
}

/**
 * Creates HMAC-SHA1 signature for ImageKit
 * @param {string} token - Unique token
 * @param {number} expire - Expiration timestamp
 * @returns {string} - Hex-encoded signature
 */
function createSignature(token, expire) {
    return crypto
        .createHmac('sha1', config.imagekit.privateKey)
        .update(token + expire)
        .digest('hex');
}

// ============================================================================
// Error Handling
// ============================================================================

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.method} ${req.path} not found`
    });
});

// Global Error Handler
app.use((error, req, res, next) => {
    console.error('[Server Error]', error);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'production' ? 'An error occurred' : error.message
    });
});

// ============================================================================
// Server Start
// ============================================================================

app.listen(config.port, () => {
    console.log(`[FormaFit Backend] Server running on port ${config.port}`);
    console.log(`[FormaFit Backend] Environment: ${process.env.NODE_ENV || 'development'}`);
});
