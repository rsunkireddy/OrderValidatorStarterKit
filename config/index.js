"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const default_1 = __importDefault(require("./default"));
// Determine the environment (default to 'development' if not set)
const env = process.env.NODE_ENV || 'development';
// Environment-specific configurations
const envConfigs = {
    development: {},
    staging: {},
    production: {
        fraudValidationApi: {
            url: 'https://api-internal.twmlabs.com/fraud/kiboforter-forter/v1/kibovalidations'
        }
    }
};
// Merge configurations
const config = {
    ...default_1.default,
    ...(envConfigs[env] || {})
};
exports.default = config;
