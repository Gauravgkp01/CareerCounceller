/**
 * Format price in INR
 */
export function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Format date to readable string
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Format time
 */
export function formatTime(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

/**
 * Get days until date
 */
export function daysUntil(dateStr) {
  const target = new Date(dateStr);
  const now = new Date();
  const diff = target - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * Get relative time
 */
export function getRelativeTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

/**
 * Generate available time slots for a given date
 */
export function generateTimeSlots(date) {
  const slots = [];
  const day = new Date(date).getDay();
  const isWeekend = day === 0 || day === 6;

  const startHour = isWeekend ? 10 : 9;
  const endHour = isWeekend ? 18 : 20;

  for (let hour = startHour; hour < endHour; hour++) {
    // Skip some slots randomly for realism
    if (Math.random() > 0.6) {
      slots.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        available: Math.random() > 0.3
      });
    }
    if (Math.random() > 0.5) {
      slots.push({
        time: `${hour.toString().padStart(2, '0')}:30`,
        available: Math.random() > 0.3
      });
    }
  }

  return slots;
}

/**
 * Generate calendar days for a month
 */
export function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPad = firstDay.getDay();
  const days = [];

  // Previous month padding
  const prevLastDay = new Date(year, month, 0).getDate();
  for (let i = startPad - 1; i >= 0; i--) {
    days.push({ day: prevLastDay - i, currentMonth: false, date: null });
  }

  // Current month
  const today = new Date();
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d);
    const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    days.push({
      day: d,
      currentMonth: true,
      date: date.toISOString().split('T')[0],
      available: !isPast && Math.random() > 0.3,
      isPast
    });
  }

  // Next month padding
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, currentMonth: false, date: null });
  }

  return days;
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text, maxLength = 120) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}
