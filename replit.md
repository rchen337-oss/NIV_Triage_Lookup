# Overview

This is a single-page web application called "Non Invasive Cardiology Triage Lookup (POC)" built with pure HTML, CSS, and JavaScript. The application serves as a proof-of-concept tool for healthcare professionals to input a diagnosis and receive recommendations for the appropriate cardiology clinic. It categorizes diagnoses into specific clinical areas: Structural, IC (Interventional Cardiology), NI or IC (Non-Invasive or Interventional Cardiology), Heart Failure, EP - AFib (Electrophysiology - Atrial Fibrillation), and EP (Electrophysiology).

The system uses local dictionaries of medical terms and implements fuzzy matching algorithms to handle typos, synonyms, and abbreviations commonly found in medical diagnoses. It's designed as a static POC with no external APIs, PHI handling, or EHR integration. The app is currently running on port 5000 and fully functional.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Single-Page Application**: Pure HTML/CSS/JavaScript implementation without frameworks or bundlers
- **Static Assets**: Self-contained application with all resources embedded
- **Responsive Design**: CSS-based responsive layout optimized for healthcare professional workflows

## Data Management
- **In-Memory Dictionaries**: Six JavaScript arrays containing medical terminology for each cardiology specialty
- **Runtime Deduplication**: Automatic removal of duplicate entries from medical term arrays
- **Data Normalization**: Lowercase conversion, whitespace trimming, and punctuation removal for consistent matching

## Matching Algorithm Architecture
- **Multi-Tier Matching Strategy**: 
  1. Substring matching (exact partial matches)
  2. Fuzzy matching using Levenshtein distance (≤2 for whole strings, ≤1 for individual tokens)
- **Synonym Expansion System**: Pre-processing layer that expands common medical abbreviations and synonyms
- **Specialized AFib Logic**: Whitelist-based detection with negative rules for ventricular procedures
- **Priority-Based Classification**: Fixed hierarchy (EP-AFib > EP > Structural > Heart Failure > IC > NI or IC)

## Text Processing Engine
- **Input Sanitization**: Normalization of user input including case conversion and punctuation handling
- **Abbreviation Expansion**: Dictionary-based expansion of medical abbreviations (af→atrial fibrillation, svt→supraventricular tachycardia, etc.)
- **Negative Rule Processing**: Special handling for ventricular ablation cases that override standard AFib classification

## User Interface Components
- **Input Processing**: Real-time diagnosis input with validation
- **Example Testing**: Pre-defined test cases for common diagnoses
- **Manual Lookup Panel**: Collapsible reference showing all categorized terms with counts
- **Results Display**: Categorization results with confidence scoring and match explanations

## Business Logic
- **Clinical Decision Rules**: Implemented medical logic for proper referral routing
- **AFib Gating**: Specialized logic to distinguish AFib cases from general EP cases
- **Match Confidence Scoring**: Ranking system prioritizing exact matches over fuzzy matches

# External Dependencies

This application is designed to be completely self-contained with no external dependencies:

- **No Framework Dependencies**: Pure JavaScript implementation
- **No External APIs**: All medical term matching performed locally
- **No Database**: In-memory data storage using JavaScript arrays
- **No Build Tools**: Direct HTML/CSS/JavaScript without bundlers
- **No External Libraries**: Custom Levenshtein distance implementation
- **No EHR Integration**: Standalone POC application
- **No Patient Data Storage**: No PHI handling or persistent data storage