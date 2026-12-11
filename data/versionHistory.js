const item = (text, children = []) => ({ text, children });

module.exports = [
  {
    version: '2.10.6',
    releaseDate: '2027-01-11',
    updateDate: '2026-12-11',
    items: [
      item('Policy, manual & template library', [
        item('Entries - Added category editing without creating a content version'),
        item('Templates - Added multiple explained body options with individual copy buttons'),
      ]),
    ],
  },
  {
    version: '2.10.5',
    releaseDate: '2026-12-01',
    updateDate: '2026-12-01',
    items: [
      item('Country & shipping-method manager', [
        item('Added a Data tools CSV download for the filtered country list that blocks both Unavailable and Unknown shipping methods'),
        item('Highlighted recently updated availability cells and added a shareable URL filter for countries with recent changes'),
      ]),
    ],
  },
  {
    version: '2.10.4',
    releaseDate: '2026-11-30',
    updateDate: '2026-11-16',
    items: [
      item('Country & shipping-method manager', [
        item('Made the availability table, update history, and country details available to all signed-in users while restricting country and shipping-method updates to administrators'),
      ]),
      item('Bin packing', [
        item('Multi-box packer - Added optional wall-scroll detection in Item list mode, assigning free rotation when item width is at least 10 times both height and depth'),
      ]),
    ],
  },
  {
    version: '2.10.3',
    releaseDate: '2026-11-16',
    updateDate: '2026-11-11',
    items: [
      item('Documents', [
        item('Invoice generator - Added optional M-PID, NS-PID, and S-PID item details, a Customs Invoice option with HS codes enabled by default, and an EU-specific PID recommendation'),
      ]),
      item('HS', [
        item('Ireland TARIC queue - Added a page-top warning showing outstanding item counts, oldest waiting time, and time since queue activity'),
        item('Ireland TARIC queue - Added a force-clear action across all running instances after over 15 minutes without activity, with server-side checks and protection while a worker is processing a request'),
        item('Ireland TARIC authentication - Added a reminder to check API keys in all running instances and restart each instance after updating its key'),
      ]),
      item('Runtime stability and monitoring', [
        item('Added a bounded graceful restart that drains active requests, meeting operations, and scheduled work before closing database connections'),
        item('Added a checked PM2 restart script and optional Sunday-night timer, with deployment and gradual-memory-growth investigation instructions'),
        item('Added periodic process-memory and event-loop diagnostics to help investigate resource pressure and freezes'),
        item('Added configurable PM2 memory restart and heap limits, restart delays, and deployment guidance for host memory protection'),
        item('Bounded host-monitoring job runtimes, subprocess execution, and database connection pools, with documented cron overlap protection'),
        item('Loaded environment settings from the project directory regardless of the startup working directory and added an early check for a missing session secret'),
      ]),
      item('Policy, manual & template library', [
        item('Templates - Use Markdown editing and display template content as raw text'),
        item('Added archive and restore controls for all users, with archived status labels, archive attribution, archived policy exclusion from parent selection, and review flags for dependent entries'),
        item('Added administrator deletion of entries with all versions and linked activity and dependency records'),
        item('Legacy entries - Allowed shared entries to be viewed across teams while preserving private-entry visibility and team-scoped editing and deletion'),
        item('Templates - Split a leading title or subject line from the body in previews, supporting common English and Japanese labels with either colon style and optional spacing, separate copy buttons, and preserved single line breaks'),
        item('Templates - Removed leading whitespace when copying the body separately'),
      ]),
      item('Bin packing', [
        item('Smallest box finder - Added a configurable safety margin, API-estimated cushion and shipment weights, and selection among up to three complete packing solutions'),
        item('Multi-box packer - Added /multi-box with paste and CSV item input, millimeter-to-centimeter conversion, background packing across multiple boxes, and per-box 3D previews and weight details'),
      ]),
      item('Japan Post limits', [
        item('Replaced per-CID HTML fetching and parsing with Japan Post CSV uploads that save every source column by country code and keep a version history when any value changes'),
        item('Updated the searchable database to use CSV handling flags for availability, convert parcel and EMS lengths from centimeters to meters, and highlight changed values'),
        item('Added a country details page with all saved CSV fields, interpreted shipping availability, and a history of field changes'),
        item('Retired the previous CID fetch and scheduled HTML-check workflow'),
      ]),
      item('Country & shipping-method manager', [
        item('Rebuilt /country around editable website and internal country lists, explicit internal-to-Japan Post country mappings, and current Japan Post limits data'),
        item('Added DHL, AIT, and ECMS availability, prominent per-country shipping-method exceptions, and clear Available, Unavailable, and Unknown status'),
        item('Added dated history for source-list edits, imports, country mappings, exceptions, and Japan Post availability, with historical per-country views'),
        item('Removed the Japan Post web scraper and kept tracker country autocomplete in sync with the current internal list'),
      ]),
      item('Japan Post shipping rates', [
        item('Added full-chart CSV imports to /shipcost, selecting current zone columns and validating variable weight brackets and zone counts'),
        item('Added complete rate-chart history with comparisons for changed rates, weight rows, and zones; identical uploads leave the saved chart unchanged'),
      ]),
      item('Workflows', [
        item('Added linear workflows with ordered tasks, assigned staff, single-comment handovers, completion and return steps, unique run links, and administrator cancellation'),
        item('Added manual and scheduled starts with daily, weekday, monthly, and quarterly recurrence, plus required and custom run variables'),
        item('Added self-service task membership, locking and archiving, Today reminders, paginated history, and administrator analytics including unassigned tasks'),
        item('Simplified the task view and allowed required and custom variable corrections alongside handover comments when completing or returning tasks, with each variable showing its last editor and edit time'),
        item('Added a compact progress line with return-history indicators, always-visible handover comments, and Markdown overviews and instructions with editor previews and links that open in new tabs'),
        item('Added an optional TEST_WORKFLOW_ID setting to exclude a test workflow from history and administrator analytics while retaining normal task functionality'),
      ]),
      item('Home page', [
        item('Holiday notices - Underlined staff scheduled to work at the office and split copied Body and Chatwork messages into work-from-home and office lists, with a simplified all-office message'),
      ]),
    ],
  },
  {
    version: '2.10.2',
    releaseDate: '2026-10-22',
    updateDate: '2026-10-22',
    items: [
      item('Scheduler', [
        item('Paid leave - Added consumed and scheduled day totals for the current April–March business year, counting full and half days and excluding two-hour leave'),
      ]),
      item('Policy, manual & template library', [
        item('Search - Pressing Escape clears the Type, Category, and Search text filters and focuses Search text for a new search'),
      ]),
      item('Bin packing', [
        item('Added /smallest-box with API-backed box and tag loading, Require/Require not filters, algorithm selection, packing summaries, item placements, and an interactive 3D preview grouped by item bottom height'),
      ]),
    ],
  },
  {
    version: '2.10.1',
    releaseDate: '2026-10-19',
    updateDate: '2026-10-16',
    items: [
      item('Policy, manual & template library', [
        item('Added read-only access to legacy Content entries, with options to create new library entries prefilled from legacy data'),
        item('Details - Added a Related documents section showing documents connected through direct parent policies, with colored type labels for child documents'),
        item('Templates - Added Copy buttons to template previews and detail pages, copying the selected document version'),
        item('Search - Added a text filter alongside Type and Category, requiring every word or quoted phrase to appear in the title or content, including legacy entries'),
        item('Copy - Renamed Copy Markdown to Copy and added distinct styling for library entries, detail pages, and template previews in both themes'),
        item('Library entries - Added a Read content toggle, closed by default, for all entries instead of automatically displaying recently updated content'),
      ]),
      item('Content library', [
        item('Kept legacy entries available for reading alongside library entries and directed new entry creation to the Policy, manual & template library'),
      ]),
      item('Home page', [
        item('News - Combined recent Content and Policy, manual & template library updates with Japan Post news, including expandable policy/manual Markdown and copyable templates'),
        item('Notices - Moved holiday staffing into a pinned news item and kept the Japan Post news archive collapsed by default'),
      ]),
      item('HS', [
        item('Ireland TARIC review - Added an advisory test predictor to manual review, preserving the source JAN and HS and requiring confirmation before use'),
        item('Ireland TARIC feedback - Added durable delivery of final manual choices, including choices made before a prediction completes or after it fails'),
        item('Ireland TARIC export - Added a download for all unique TARIC codes as a single-column CSV'),
        item('Shipping CSV compactor - Added an editable country filter for broad Europe and a standalone HTML download that embeds the current country list'),
      ]),
    ],
  },
  {
    version: '2.10.0',
    releaseDate: '2026-08-24',
    updateDate: '2026-08-17',
    items: [
      item('Design system and themes', [
        item('Introduced a shared token-based design system for page surfaces, typography, forms, buttons, cards, tables, alerts, focus states, spacing, and responsive layouts'),
        item('Standardized a polished dark default and a complete light theme across the application, with persisted theme preference, early theme application, and live theme updates for interactive visualizations'),
      ]),
      item('Task management', [
        item('Added a dedicated daily tasks system for the GCS Mail Team with team-owned task types, admin-only create/archive workflow, role-aware assignments, and schedule-aware assignment warnings for off-days'),
        item('Added assignment pages with role-based staffing visibility, weekly and annual assignment summaries, and a new /daily-tasks management view'),
        item('Integrated assigned daily tasks into the Next 7 days schedule section so each user can see their upcoming task responsibilities directly from the home page'),
      ]),
      item('Shipping', [
        item('Added the /hs/compact shipping CSV compactor utility with automatic deduplication across Japan Post, ePacket, and DHL by order, HS/TARIC, and unit price, preserving first item names and summing quantities'),
        item('Enhanced /hs/compact with side-by-side before/after preview of up to 100 orders, including an on-page toggle, while preserving full CSV download behavior for all entries'),
      ]),
      item('Navigation, notices, and accessibility', [
        item('Redesigned the application shell with grouped navigation, clearer active states, modern language, theme, and user controls, and a consistent footer'),
        item('Unified Japan Post news, application status, holiday, and schedule notices into responsive components with clearer hierarchy and actions'),
        item('Improved keyboard and small-screen usability with skip navigation, visible focus states, accessible labels, responsive menus, tables, controls, and page spacing'),
        item('Limited top-page Japan Post announcements to the latest 30 days by default and added an expand control for older items'),
        item('Simplified news and entry list labels to color-only cues by shortening Master/Private to M/P and removing redundant type labels'),
      ]),
      item('Page modernization', [
        item('Migrated legacy administration, meeting, feedback, ChatGPT, policy/manual/template, DHL compensation, and Ireland/Greece workflows to the shared dual-theme styling standard'),
        item('Refreshed case and return-shipping analytics, shipping monitor comparisons, and bulk tracking visualizations with theme-aware charts, tables, controls, and empty states'),
      ]),
      item('Security and stability', [
        item('Hardened session and logout handling, authenticated upload limits, and same-origin language redirects'),
        item('Strengthened administrator operations with server-side authorization, validated POST requests, bounded inputs, and securely hashed temporary passwords'),
        item('Sanitized rendered policy markdown and removed the exposed destructive reset route'),
        item('Secured meeting updates by deriving identities from authenticated sessions, validating socket payloads and ownership, and rendering user content as text'),
        item('Added focused defensive handling for missing page elements, unavailable data, failed feeds, and asynchronous operation errors'),
        item('Added enforced temporary-password change flow after admin reset, including session blocking until password update'),
        item('Removed the Zendesk Talk status notice and fixed meeting comment and news-body color/overflow regressions'),
      ]),
      item('Scheduler', [
        item('Analyze schedule - Added Sunday/holiday row highlighting, team-member pills (including bordered pills for team leaders), and warning styles with per-team totals for the selected period'),
        item('Analyze schedule - Added support for start-date filtering via query parameter for historical period analysis and improved month/week divider styling for dark/light themes'),
        item('Your schedule - Added a minimize control so the Next 7 days section defaults to a compact today-only view and can be expanded back to the full 7-day layout'),
        item('Your schedule - Updated personal schedule calendar theme support for dark/light modes, moved year navigation above the calendar with styled link buttons, modernized title styling, and improved Work/Telework color distinction while preserving existing status semantics'),
      ]),
    ],
  },
  {
    version: '2.9.16',
    releaseDate: '2026-08-17',
    updateDate: '2026-08-17',
    items: [
      item('Case tracker', [
        item('Case page - Reworked the Open Case block into a compact Navigate section with previous/next case navigation for "My cases" and "All open cases", preserving order-based paging behavior'),
        item('Navigation list behavior - Added end-of-list handling that returns to /ct and excludes solved cases from the All open cases scope'),
      item('Case dashboard - Added a Recent repeat customer section for customers with multiple cases and the latest case opened within the last 7 days'),
      item('Case tracker - Added a customer details page linked from dashboard IDs summarizing all cases for the selected customer'),
      ]),
      item('About', [
        item('About page - Redesigned the /about release history section with cleaner styling, improved upcoming-release highlighting, and clearer placeholder-release messaging for scheduled dates'),
      ]),
      item('Tracker', [
        item('Bulk tracker - Added a new bulk shipment group management tool with landing page and per-group dashboard, including cached analytics, progress-pattern detection, anomaly detection, and shipment update prediction'),
      ]),
      item('HS', [
        item('Ireland TARIC review - Prioritized key fields in the TARIC review modal, moved secondary CSV fields lower, moved review progress into the modal title, and added a row status badge for AmiAmi item-data fetch results'),
      ]),
    ],
  },
  {
    version: '2.9.15',
    releaseDate: '2026-07-27',
    updateDate: '2026-07-24',
    items: [
      item('Case tracker', [
        item('Case saving - Refresh the Last updated time even when no case fields change'),
        item('Case dashboard - Highlight open cases that have not been updated for more than one week as needing review'),
        item('Case dashboard - Added a recent repeated-item list for item codes with at least three cases in six months and a complaint in the last week'),
        item('Case dashboard - Added repeated-item links on /ct with a /7 day recency condition and fixed consistent row-header underlines in related tables'),
        item('Case page - Added an Open Case form on /ct/case/{caseId} for quickly opening or creating the next case without returning to the dashboard'),
      ]),
      item('CT', [
        item('Item analytics - Added product card fetching by item code from the existing AmiAmi details API, including image, name, brand/series, price, and no-data handling'),
      ]),
      item('ChatGPT', [
        item('Shorten item names tool - Persisted the last processed timestamp in app settings so it survives server restarts'),
      ]),
    ],
  },
  {
    version: '2.9.14',
    releaseDate: '2026-07-17',
    updateDate: '2026-07-17',
    items: [
      item('HS', [
        item('Ireland CSV editor - Added step 1 AmiAmi API preview integration for manual review using barcode lookup via Lentmiien proxy endpoint'),
      ]),
      item('Documents', [
        item('Invoice tool - Made shipping methods configurable from app settings using a comma-separated list'),
        item('Invoice PDF - Wrapped long item names into up to two lines and expanded row height to avoid overlap with HS code and adjacent columns'),
      ]),
    ],
  },
  {
    version: '2.9.13',
    releaseDate: '2026-07-16',
    updateDate: '2026-07-15',
    items: [
      item('Case tracker', [
        item('Analytics - Added an item details page with claim history, descriptions, and trend statistics for individual item codes'),
        item('Analytics - Limited the repeated item summary to claims from the last six months, with links to item details'),
        item('Case details - Made real defect item codes link directly to their item analytics page'),
      ]),
      item('ChatGPT', [
        item('Shorten item names tool - Changed the default model to gpt-5.6-luna and added configurable reasoning effort'),
        item('Moved the model and reasoning effort into database-backed app settings'),
        item('Updated the OpenAI SDK to the latest version while retaining Node 16 compatibility'),
      ]),
      item('Admin', [
        item('Added an app settings page for updating settings and adding new key-value pairs'),
      ]),
    ],
  },
  {
    version: '2.9.12',
    releaseDate: '2026-07-13',
    updateDate: '2026-07-13',
    items: [
      item('HS', [
        item('Ireland/Greece CSV editor - Added support for new barcode input format'),
      ]),
      item('Case tracker', [
        item('Case entry - Added a structured defect item and description editor, including a placeholder item option for cases awaiting clarification'),
        item('Case entry - Added complaint-comment guidance and required-field indicators'),
        item('Admin - Added configurable shipping methods and complaint-type required fields'),
      ]),
    ],
  },
  {
    version: '2.9.11',
    releaseDate: '2026-06-15',
    updateDate: '2026-06-15',
    items: [
      item('HS', [
        item('Ireland/Greece CSV editor - Expanded the Ireland CSV workflow to process Greece (GR) rows alongside Ireland (IE) rows'),
        item('Ireland/Greece CSV editor - Start the streamlined workflow automatically after upload: remove Toy prefixes, run HS-to-TARIC automation, open review when needed, save the work summary, and export the CSV'),
        item('Ireland/Greece work summary - Store and export country codes so IE and GR orders can be tracked separately'),
      ]),
      item('DHL Compensation', [
        item('Use safe generated PDF filenames based on order and tracking details, and prevent uploaded PDFs from overwriting existing files'),
        item('Keep PDF download names safe while showing the stored PDF name in the open-entry list'),
      ]),
    ],
  },
  {
    version: '2.9.10',
    releaseDate: '2026-05-22',
    updateDate: '2026-05-22',
    items: [
      item('HS', [
        item('Ireland CSV editor - Added suggested TARIC quick selection from previous mappings, ranked by exact item + HS matches and partial matches'),
        item('Ireland CSV editor - Added TARIC explanation database and management page for codes missing explanations'),
        item('Ireland CSV editor - Added barcode search links in manual review for AmiAmi COM, AmiAmi JP, and Google'),
        item('Ireland CSV editor - Save work summaries to the database instead of copying CSV text to the clipboard'),
        item('Ireland CSV editor - Added tracking number import and monthly order/tracking export pages for saved work summaries'),
      ]),
      item('About', [
        item('Moved version history to a database-backed update log and seeded existing entries'),
      ]),
      item('Tracker', [
        item('Return shipping cost analytics - Added country sections with p95 amount bar charts and detail tables sorted by total entry count'),
      ]),
    ],
  },
  {
    version: '2.9.9',
    releaseDate: '2026-04-23',
    updateDate: '2026-04-23',
    items: [
      item('DHL Compensation', [
        item('Added optional PDF upload and download support for open compensation entries'),
        item('Automatically delete stored PDF files when entries are marked as completed'),
        item('Added a dedicated delete tab for removing incorrectly added entries and their related PDF files'),
      ]),
      item('Tracker', [
        item('Shipping monitor compare - Added a read-only shortcut index and comparison page for opening saved monitor group comparisons from the navbar'),
        item('Shipping monitor compare - Reused shared tracker monitor data without writing cache updates or changing saved group metadata'),
        item('Shipping monitor compare - Added dark mode friendly page styling and updated comparison charts for better readability'),
      ]),
    ],
  },
  {
    version: '2.9.8',
    releaseDate: '2026-04-06',
    updateDate: '2026-04-06',
    items: [
      item('HS', [
        item('Ireland CSV editor - Added TARIC mapping support, manual TARIC review, work summary copy, and item name cleanup tools'),
      ]),
      item('DHL Compensation', [
        item('Added admin tool for tracking DHL compensation entries, estimated transaction dates, and completed transactions'),
      ]),
      item('Lennart', [
        item('Host samples - Added a page for reviewing stored host monitor samples, with hostname filtering and process details'),
      ]),
      item('Server app', [
        item('Added standalone host monitor collection and cleanup scripts for cron jobs, with database storage and 30-day retention support'),
      ]),
      item('Documents', [
        item('Invoice generator - Normalize full-width Japanese spaces to regular spaces in input fields to prevent invoice endpoint crashes'),
      ]),
    ],
  },
  {
    version: '2.9.7',
    releaseDate: '2026-03-03',
    updateDate: '2026-03-03',
    items: [
      item('ChatGPT', [
        item('Shorten item names tool - Remove commas and enforce max length'),
      ]),
      item('HS', [
        item('Ireland CSV editor - Added client-side editor for IE rows with CSV export'),
      ]),
      item('Documents', [
        item('Return request - Updated to new PDF format'),
      ]),
    ],
  },
  {
    version: '2.9.6',
    releaseDate: '2026-02-11',
    updateDate: '2026-02-11',
    items: [
      item('Navbar', [
        item('Hidden label/invoice request controls, as process changed'),
      ]),
      item('Policy Manual Template', [
        item('Added new tool for managing Manual Template, that also manage Policies, with version control'),
      ]),
      item('ChatGPT', [
        item('Shorten item names tool - Add last processed date and additional instructions'),
      ]),
      item('Image PDF tool', [
        item('Added a tool for generating PDF files, with product details and images'),
        item('Linked up to my product summary API'),
      ]),
      item('Lennart', [
        item('Added a tool for converting ZPL to Image'),
      ]),
      item('Tracker', [
        item('Fixed bug from changing database format'),
      ]),
    ],
  },
  {
    version: '2.9.5',
    releaseDate: '2025-03-24',
    updateDate: '2025-03-24',
    items: [
      item('Reminder', [
        item('Allow to set weekdays for reminders'),
      ]),
      item('Shipping method CSV checker', [
        item('A tool for checking the content of CSV files to set available shipping methods for our website, in an easy to read format'),
      ]),
      item('Multi-language', [
        item('Switching from custom solution to use "i18n" instead (content transation planned in small steps going forward)'),
      ]),
      item('Content', [
        item('Switched to use Marked library, when parsing AI responses to HTML'),
      ]),
      item('Server app', [
        item('Updated various dependencies to newer or latest versions'),
      ]),
      item('Case tracker', [
        item('Added first version of a case tracker, for tracking customer cases, including collecting details about items and processing related refunds'),
      ]),
      item('Layout', [
        item('Added additional copy functions for generating massages to share the information, including adding a database for staff member names'),
      ]),
      item('Form', [
        item('Rebrand as feedback function, and enforce type label as required input'),
      ]),
    ],
  },
  {
    version: '2.9.4',
    releaseDate: '2024-05-31',
    updateDate: '2024-05-31',
    items: [
      item('Session', [
        item('Add session store'),
      ]),
      item('ChatGPT', [
        item("Update to use latest 'gpt-4o' model"),
      ]),
    ],
  },
  {
    version: '2.9.3',
    releaseDate: '2024-04-26',
    updateDate: '2024-04-26',
    items: [
      item('ChatGPT', [
        item('Shorten item names tool - Add progress bar'),
      ]),
    ],
  },
  {
    version: '2.9.2',
    releaseDate: '2024-04-17',
    updateDate: '2024-04-17',
    items: [
      item('ChatGPT', [
        item('Shorten item names tool'),
      ]),
      item('Scheduler', [
        item('When staff has over 1 week off, display "-- No work scheduled for next week, or longer --" instead of schedule'),
      ]),
    ],
  },
  {
    version: '2.9.1',
    releaseDate: '2023-11-14',
    updateDate: '2023-11-14',
    items: [
      item('Tracker', [
        item('Bug fixes: Added link to access page'),
      ]),
      item('Documents', [
        item('Bug fixes: Added link to access page and fixed link in form'),
      ]),
      item('Content', [
        item('Increase max length (TEXT[65,535 char] -> LONGTEXT[4,294,967,295 char])'),
      ]),
    ],
  },
  {
    version: '2.9.0',
    releaseDate: '2023-09-22',
    updateDate: '2023-09-22',
    items: [
      item('Country', [
        item('New function as shipping method manager, and assist update process'),
      ]),
      item('Form', [
        item('Work with custom labels, and label based content'),
      ]),
      item('Meeting', [
        item('Store data in database instead of google spredsheet'),
      ]),
      item('Tracker', [
        item('Add tracking functionality'),
      ]),
      item('Documents', [
        item('New document templates: Invoice'),
      ]),
      item('Server - socket.io', [
        item('Handle meeting updates'),
      ]),
    ],
  },
  {
    version: '2.8.0',
    releaseDate: '2023-05-19',
    updateDate: '2023-05-19',
    items: [
      item('Lennart', [
        item('Fix so that my test function for AIT updates can update the manual by the click of a button'),
        item('Added ChatGPT function (view chats, send follow up messages, view monthly cost)'),
      ]),
      item('Add/Update temapltes and manuals', [
        item('Added AI (ChatGPT) assistant, write some instructions and press the "AI" button and ChatGPT will return a text following the instructions (can be used for generating new text or modify existing text)'),
      ]),
      item('Server app', [
        item('Replaced bcrypt with bcryptjs'),
        item('Added appropriate routes for ChatGPT and store data in a database'),
      ]),
    ],
  },
  {
    version: '2.7.4',
    releaseDate: '2023-03-24',
    updateDate: '2023-03-24',
    items: [
      item('Top/Content', [
        item('Highlight "[...]" content in content titles'),
      ]),
    ],
  },
  {
    version: '2.7.3',
    releaseDate: '2023-03-15',
    updateDate: '2023-03-15',
    items: [
      item('Form', [
        item('Added a form route for collecting data on certain specific cases (input form and download data in CSV format)'),
      ]),
    ],
  },
  {
    version: '2.7.2',
    releaseDate: '2023-01-16',
    updateDate: '2023-01-16',
    items: [
      item('Layout', [
        item('Added holiday work notice (shows up if there is 1+ holidays next week, and show a list of staff working those days)'),
        item('Hide Zendesk talk notice'),
      ]),
    ],
  },
  {
    version: '2.7.1',
    releaseDate: '2022-12-02',
    updateDate: '2022-12-02',
    items: [
      item('Shipping costs', [
        item('Cost manager: bugfix for display of DHL and Surface Mail Premium'),
      ]),
      item('Javascript "lg_update.js"', [
        item('Color updated HTML elements *useful for manuals (within 24 hours: yellow border, within 1 week: green background, within 1 month: yellow background, within 3 months: blue background)', [
          item('*Applies for all html with data-update="2022-11-28" attribute set (given date should be update date)'),
        ]),
      ]),
      item('Lennart test endpoint', [
        item('A new endpoint for misc. tools used by Lennart and testing new stuff'),
        item('Tool: convert AIT spredsheet to manual'),
      ]),
    ],
  },
  {
    version: '2.7.0',
    releaseDate: '2022-11-02',
    updateDate: '2022-11-02',
    items: [
      item('HS code', [
        item('Editor version 2 (view and edit list of all unique entries at top, or each order at bottom, also new popup interface for selecting HS codes)'),
        item('Manual editor (copy-paste invoice item names and get HS code output)'),
        item('Checker (For checking output files, verifying HS codes)'),
        item('Database (For editing saved entries)'),
      ]),
      item('Shipping costs', [
        item('Cost tables: A view layout for checking shipping rate charts from different points in time, and downloading csv files with those shipping costs'),
        item('Cost manager: A tool for managing shipping rate tables and generating HTML formated tables for sharing (Automatically acquire latest fees for Japan Post shipping methods)'),
      ]),
      item('Layout', [
        item('Adjust "Test" to English/Japanese, so text lines up better'),
      ]),
      item('Server app', [
        item('Necessary additions for new HS code functionality'),
        item('Necessary additions for Shipping costs functionality'),
      ]),
    ],
  },
  {
    version: '2.6.2',
    releaseDate: '--',
    updateDate: '2022-11-02',
    items: [
      item('Shipping', [
        item('Hide average and last shipped columns (because is not updated)'),
      ]),
      item('Server app', [
        item('Package cleanup and update (removing unused packages and updating old packages)'),
        item('Cleanup and update package.json'),
      ]),
    ],
  },
  {
    version: '2.6.1',
    releaseDate: '2022-05-11',
    updateDate: '2022-05-11',
    items: [
      item('Tracker', [
        item('Show fullscreen popup on top (bug fix, hide "Add" button)'),
      ]),
    ],
  },
  {
    version: '2.6.0',
    releaseDate: '2022-05-10',
    updateDate: '2022-05-10',
    items: [
      item('Scheduler update', [
        item('All staff one year schedule available to everyone'),
        item('JSON file for scheduler settings (days off/holiday count)'),
      ]),
      item('Tracker', [
        item('A tool for keeping track on certain shipments (the list of tracking numbers is saved in the browser for each user)'),
      ]),
      item('Feedback', [
        item('Temporarilly hide feedback function'),
      ]),
    ],
  },
  {
    version: '2.5.0',
    releaseDate: '2021-10-24',
    updateDate: '2021-10-24',
    items: [
      item('HS code tool', [
        item('Tool for editing CSV files, add HS codes to the file'),
      ]),
    ],
  },
  {
    version: '2.4.1',
    releaseDate: '2020-11-26',
    updateDate: '2020-11-26',
    items: [
      item('Japan Post news', [
        item('Show news from Japan Post (updated twice a day)'),
      ]),
      item('Binpacker *Experimental', [
        item('A tool for packing items in boxes and visualize the result'),
      ]),
    ],
  },
  {
    version: '2.4.0',
    releaseDate: '2020-10-12',
    updateDate: '2020-10-12',
    items: [
      item('Scheduler update', [
        item('Remove team schedule and added 2 weeks schedule'),
        item('All translation done'),
      ]),
      item('Feedback function added', [
        item('Every one can add feedback to feedback database (intended for renewal feedback)'),
        item('English only'),
      ]),
      item('Timekeeper (prototype)', [
        item('Auto logging function for start/end using the tool every day per user'),
        item('English only'),
      ]),
    ],
  },
  {
    version: '2.3.0',
    releaseDate: '2020-06-17',
    updateDate: '2020-06-17',
    items: [
      item('Shipping average times function', [
        item('per country and shipping method'),
        item('Shows which shipping methods that are available and if there are any delays'),
        item('Average shipping time graph'),
      ]),
      item('Document creating function', [
        item('DHL return request'),
        item('DHL import tax'),
      ]),
    ],
  },
  {
    version: '2.2.0',
    releaseDate: '2020-04-15',
    updateDate: '2020-04-15',
    items: [
      item('Changed to user login system', [
        item('Non-logged in users can only access login page'),
      ]),
    ],
  },
  {
    version: '2.1',
    releaseDate: null,
    updateDate: null,
    items: [
      item('Sound effects for reminders'),
      item('Licence details on about page'),
      item('Scheduler added Holiday (national holidays) and Vacation (additional days off)'),
      item('Added yearly schedule'),
      item('Schedule main layout shows 1 week schedule for all staff members'),
      item('Possible to do a search on Content page on open page, through GET parameters'),
    ],
  },
  {
    version: '2.0',
    releaseDate: null,
    updateDate: null,
    items: [
      item('Some parts of the tool moved to server side (Using Node.js, Express, Sequalize(MySQL))'),
      item('Dynamic HTML page with dynamic content loaded from database on server (Personal data also saved on server)'),
      item('Handling Templates, Manuals, Company Contact Templates data'),
      item('Add/Edit function within the tool, with data saved automatically on server'),
      item('Includes Dark color mode and Scheduler function', [
        item('Scheduler function supports: Work full day, 2hrs off in morning/evening, half day off in morning/evening, full day off'),
      ]),
      item('Used by international customer support mail team'),
    ],
  },
  {
    version: '1.5',
    releaseDate: null,
    updateDate: null,
    items: [
      item('Static HTML page with dynamic content loaded from server (Master data) and browser memory (Personal data)'),
      item('Handling Templates, Manuals, Company Contact Templates data'),
      item('Add/Edit function within the tool, where Personal data is saved automatically, but Master data need to be saved manually and the file needs to be manually updated on the server'),
      item('Search function for finding templates/manuals/assistance calculators/company contact templates'),
      item('Dark color mode added'),
      item('Scheduler function added (data handled the same way as Master data)'),
      item('Used by international customer support mail team'),
    ],
  },
  {
    version: '1.0',
    releaseDate: null,
    updateDate: null,
    items: [
      item('Static HTML page with dynamic content loaded by copy-pasting data from a local text file'),
      item('Handling Templates, Manuals, Assistance Calculator, Company Contact Templates data'),
      item('Add/Edit function within the tool, but need to manually save data to local text file'),
      item('Search function for finding templates/manuals/assistance calculators/company contact templates'),
      item('Used by international customer support mail team'),
    ],
  },
  {
    version: '0.5',
    releaseDate: null,
    updateDate: null,
    items: [
      item('Static HTML page with dynamic content loaded by copy-pasting data from a local text file'),
      item('Function for adding templates within tool, but need to manually save data to local text file'),
      item('Search function for finding templates'),
      item('Only used by Lennart'),
    ],
  },
  {
    version: '0.1',
    releaseDate: null,
    updateDate: null,
    items: [
      item('Static HTML page with some links and sections for easier navigation to the various templates'),
      item('Only used by Lennart'),
    ],
  },
];
