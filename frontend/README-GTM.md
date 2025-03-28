# Google Tag Manager Integration

This project uses Google Tag Manager (GTM) to manage tracking scripts and events.

## Setup

1. The GTM container ID (`GTM-TLB8N8FN`) is configured in the following files:

   - `/frontend/index.html`
   - `/frontend/public/index.html`

2. The GTM implementation includes:
   - Core GTM script in the `<head>` section
   - Noscript fallback in the `<body>` section (important for tracking users with JavaScript disabled)
   - JavaScript utility functions in `/src/utils/gtm.js`

## Usage

### Track Page Views

Page views are automatically tracked on route changes using the `PageViewTracker` component in `App.jsx`.

### Track Events

Use the GTM utility functions to track custom events:

```javascript
import { pushEvent, trackFormSubmission, trackTourInteraction } from '@/utils/gtm';

// Generic event
pushEvent('custom_event', { property: 'value' });

// Form submission
trackFormSubmission('contact_form', 'success');

// Tour interaction
trackTourInteraction('tour123', 'Luxury Sri Lanka Tour', 'view');
```

### Custom Data Layer Events

You can push custom events to the data layer:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'custom_event',
  customProperty: 'customValue'
});
```

## Testing

To verify that GTM is working correctly:

1. Install the [Tag Assistant Chrome extension](https://chrome.google.com/webstore/detail/tag-assistant-legacy-by-g/kejbdjndbnbjgmefkgdddjlbokphdefk)
2. Open your website
3. Click the Tag Assistant extension icon
4. Verify that GTM is loading correctly

For detailed event debugging, check the browser console in development mode where all GTM events are logged.
