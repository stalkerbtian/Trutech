
interface AnalyticsEvent {
  eventName: string;
  timestamp: string;
  data?: Record<string, any>;
}

/**
 * Tracks a user interaction event and saves it to localStorage.
 * @param eventName - The name of the event (e.g., 'page_view', 'button_click').
 * @param data - An optional object containing additional event data.
 */
export const trackEvent = (eventName: string, data?: Record<string, any>): void => {
  try {
    const existingEventsString = localStorage.getItem('userInteractions');
    const existingEvents: AnalyticsEvent[] = existingEventsString ? JSON.parse(existingEventsString) : [];

    const newEvent: AnalyticsEvent = {
      eventName,
      timestamp: new Date().toISOString(),
      data,
    };

    const updatedEvents = [...existingEvents, newEvent];
    localStorage.setItem('userInteractions', JSON.stringify(updatedEvents));
  } catch (error) {
    console.error('Failed to track event:', error);
  }
};
