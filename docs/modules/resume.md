# Resume Page & Print Architecture

## Overview
The **Resume Page** (`/resume`) presents Shrinath Bhosale's professional resume with interactive summary sections, PDF download triggers, and `@media print` CSS engine for clean paper output.

## Key Features
1. **Resume PDF Download**: Direct download trigger for `/DevOpsEngineer.pdf`.
2. **Print Support**: `window.print()` trigger and CSS print utilities (`print:hidden`, `print:block`, `print:p-0`, `print:shadow-none`) that strip background decorations, header, and footer during printing.
3. **Structured Content**: Reuses `content/profile/*.json` data for summary, experience, skills, and education.
