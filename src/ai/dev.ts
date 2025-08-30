'use server';

/**
 * @fileOverview Development entrypoint for Genkit.
 *
 * This file should not be included in production builds.
 */

import {config} from 'dotenv';
config();

import './flows/generate-book-cover';
